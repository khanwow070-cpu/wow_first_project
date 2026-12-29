import pool from "../config/db.js";

// Records one admin action for the Activity Log and the Super Admin's
// alert feed. Logging must never break the real request, so every
// failure here is swallowed.
export async function logActivity({ adminId = null, adminName = "", action, module = "", detail = "", isAlert = false }) {
  try {
    await pool.query(
      "INSERT INTO admin_activity (admin_id, admin_name, action, module, detail, is_alert) VALUES (?, ?, ?, ?, ?, ?)",
      [adminId, String(adminName || "").slice(0, 255), action, module, String(detail || "").slice(0, 500), isAlert ? 1 : 0]
    );
  } catch {
    // ignore. The panel keeps working even if a log row fails
  }
}

// A blocked module attempt raises ONE alert per admin + module per 10
// minutes, so repeated tries do not spam the Super Admin.
export async function logAccessDenied(admin, moduleKey) {
  try {
    const [rows] = await pool.query(
      "SELECT COUNT(*) AS c FROM admin_activity WHERE admin_id = ? AND action = 'access_denied' AND module = ? AND created_at > DATE_SUB(NOW(), INTERVAL 10 MINUTE)",
      [admin.id, moduleKey]
    );
    if (Number(rows[0]?.c || 0) > 0) return;
    await logActivity({
      adminId: admin.id,
      adminName: admin.email,
      action: "access_denied",
      module: moduleKey,
      detail: "Tried to open a module without access",
      isAlert: true,
    });
  } catch {
    // ignore
  }
}
