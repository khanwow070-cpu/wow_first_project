import pool from "../config/db.js";

function toApi(row) {
  return {
    id: row.id,
    adminId: row.admin_id,
    adminName: row.admin_name,
    action: row.action,
    module: row.module,
    detail: row.detail,
    isAlert: Boolean(row.is_alert),
    isRead: Boolean(row.is_read),
    createdAt: row.created_at,
  };
}

export async function listActivity({ adminName = "", module = "", limit = 200 } = {}) {
  const where = [];
  const params = [];
  if (adminName) { where.push("admin_name = ?"); params.push(adminName); }
  if (module) { where.push("module = ?"); params.push(module); }
  const safeLimit = Math.min(Math.max(Number(limit) || 200, 1), 500);
  const [rows] = await pool.query(
    `SELECT * FROM admin_activity ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY id DESC LIMIT ${safeLimit}`,
    params
  );
  const [admins] = await pool.query("SELECT DISTINCT admin_name FROM admin_activity WHERE admin_name <> '' ORDER BY admin_name");
  const [modules] = await pool.query("SELECT DISTINCT module FROM admin_activity WHERE module <> '' ORDER BY module");
  return {
    rows: rows.map(toApi),
    admins: admins.map((r) => r.admin_name),
    modules: modules.map((r) => r.module),
  };
}

// The bell feed for the Super Admin: other admins' recent activity.
// The viewer's own actions never appear here.
export async function alertsFeed(viewerId) {
  const [rows] = await pool.query(
    "SELECT * FROM admin_activity WHERE (admin_id IS NULL OR admin_id <> ?) ORDER BY id DESC LIMIT 10",
    [viewerId]
  );
  const [[unread]] = await pool.query(
    "SELECT COUNT(*) AS c FROM admin_activity WHERE (admin_id IS NULL OR admin_id <> ?) AND is_read = 0",
    [viewerId]
  );
  const [[alerts]] = await pool.query(
    "SELECT COUNT(*) AS c FROM admin_activity WHERE (admin_id IS NULL OR admin_id <> ?) AND is_alert = 1 AND is_read = 0",
    [viewerId]
  );
  return { rows: rows.map(toApi), unread: Number(unread.c || 0), unreadAlerts: Number(alerts.c || 0) };
}

export async function markAlertRead(id) {
  await pool.query("UPDATE admin_activity SET is_read = 1 WHERE id = ?", [id]);
  return { success: true };
}

export async function markAllAlertsRead(viewerId) {
  await pool.query("UPDATE admin_activity SET is_read = 1 WHERE (admin_id IS NULL OR admin_id <> ?)", [viewerId]);
  return { success: true };
}
