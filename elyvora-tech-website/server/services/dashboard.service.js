import pool from "../config/db.js";
import { parseRowJson } from "../utils/normalize.js";
import { moduleConfigs } from "../repositories/configs/index.js";

async function countRows(table, where = "") {
  const [rows] = await pool.query(`SELECT COUNT(*) AS c FROM \`${table}\` ${where}`);
  return Number(rows[0]?.c || 0);
}

async function latestRows(table, configKey, limit = 5) {
  const [rows] = await pool.query(`SELECT * FROM \`${table}\` ORDER BY id DESC LIMIT ?`, [limit]);
  const config = moduleConfigs[configKey];
  return rows.map((row) => {
    const normalized = parseRowJson({ ...row }, config.jsonFields);
    // Resume files are downloaded through their own endpoint; the
    // blob must never ride along in a dashboard list response.
    if ("resume_data" in normalized) {
      normalized.has_resume = Boolean(normalized.resume_data?.length);
      delete normalized.resume_data;
    }
    return normalized;
  });
}

// Keys are exactly what src/admin/api.ts DashboardSummary declares.
export async function summary() {
  const [
    totalProjects, totalServices, teamMembers, testimonials, blogPosts,
    jobs, applications, newMessages, quoteRequests, totalTechnologies,
  ] = await Promise.all([
    countRows("projects"),
    countRows("services"),
    countRows("team_members"),
    countRows("testimonials"),
    countRows("blog_posts"),
    countRows("jobs", "WHERE LOWER(COALESCE(status, 'Published')) IN ('published', 'open')"),
    countRows("job_applications"),
    countRows("contact_messages", "WHERE LOWER(status) IN ('new', 'unread')"),
    countRows("quote_requests"),
    countRows("technologies"),
  ]);
  return {
    totalProjects, totalServices, teamMembers, testimonials, blogPosts,
    jobs, applications, newMessages, quoteRequests, totalTechnologies,
  };
}

export async function recent() {
  const [projects, messages, applications] = await Promise.all([
    latestRows("projects", "projects"),
    latestRows("contact_messages", "messages"),
    latestRows("job_applications", "applications"),
  ]);
  return { projects, messages, applications };
}

const DAY_MS = 24 * 60 * 60 * 1000;

export async function chart(days = 30) {
  const totalDays = Math.min(Math.max(Number(days) || 30, 1), 90);
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setTime(start.getTime() - (totalDays - 1) * DAY_MS);

  const labels = [];
  const keys = [];
  for (let i = 0; i < totalDays; i += 1) {
    const d = new Date(start.getTime() + i * DAY_MS);
    keys.push(d.toISOString().slice(0, 10));
    labels.push(d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }));
  }

  async function perDay(table) {
    const [rows] = await pool.query(
      `SELECT DATE(created_at) AS day, COUNT(*) AS c FROM \`${table}\`
       WHERE created_at >= ? GROUP BY DATE(created_at)`,
      [start]
    );
    const counts = new Map(rows.map((r) => [String(r.day).slice(0, 10), Number(r.c)]));
    return keys.map((key) => counts.get(key) || 0);
  }

  const [messages, quotes, applications] = await Promise.all([
    perDay("contact_messages"),
    perDay("quote_requests"),
    perDay("job_applications"),
  ]);
  return { labels, messages, quotes, applications };
}

// Activity and notifications are derived from the inbox/content tables 
// there is no separate log table, so both feeds always reflect real rows.
export async function activity() {
  const sources = [
    ["contact_messages", "message", (r) => `New message from ${r.name}`],
    ["quote_requests", "quote", (r) => `Quote request from ${r.name}`],
    ["job_applications", "application", (r) => `${r.name} applied for ${r.job_title || "a position"}`],
    ["projects", "project", (r) => `Project added: ${r.name}`],
    ["blog_posts", "blog", (r) => `Blog post: ${r.title}`],
  ];
  const items = [];
  for (const [table, type, describe] of sources) {
    const [rows] = await pool.query(
      `SELECT * FROM \`${table}\` ORDER BY created_at DESC, id DESC LIMIT 8`
    );
    for (const row of rows) {
      items.push({
        id: `${type}-${row.id}`,
        entity_type: type,
        description: describe(row),
        created_at: row.created_at,
      });
    }
  }
  items.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  return items.slice(0, 12);
}

// Read state: messages use their workflow status; quotes/applications
// carry an is_read flag so marking a notification read survives
// restarts without touching the workflow status.

export async function notifications(admin) {
  const items = [];
  const [messages] = await pool.query(
    "SELECT id, name, subject, message, status, created_at FROM contact_messages ORDER BY id DESC LIMIT 6"
  );
  for (const row of messages) {
    const unread = ["new", "unread"].includes(String(row.status).toLowerCase());
    items.push({
      id: `message-${row.id}`,
      title: `New message from ${row.name}`,
      message: row.subject || row.message,
      is_read: !unread,
      created_at: row.created_at,
    });
  }
  const [quotes] = await pool.query("SELECT id, name, service, message, status, is_read, created_at FROM quote_requests ORDER BY id DESC LIMIT 4");
  for (const row of quotes) {
    const id = `quote-${row.id}`;
    items.push({
      id,
      title: `Quote request from ${row.name}`,
      message: row.service || row.message,
      is_read: String(row.status).toLowerCase() !== "new" || Boolean(row.is_read),
      created_at: row.created_at,
    });
  }
  const [apps] = await pool.query("SELECT id, name, job_title, status, is_read, created_at FROM job_applications ORDER BY id DESC LIMIT 4");
  for (const row of apps) {
    const id = `application-${row.id}`;
    items.push({
      id,
      title: `New application from ${row.name}`,
      message: row.job_title || "",
      is_read: String(row.status).toLowerCase() !== "new" || Boolean(row.is_read),
      created_at: row.created_at,
    });
  }
  // Each admin only sees notifications for modules they can open;
  // the Super Admin (and full-access accounts) see everything.
  const perms = !admin || admin.role === "Super Admin"
    ? null
    : Array.isArray(admin.permissions) ? admin.permissions : [];
  const visible = perms
    ? items.filter((item) => {
        const need = { message: "messages", quote: "quotes", application: "applications" }[item.id.split("-")[0]];
        return need ? perms.includes(need) : true;
      })
    : items;
  visible.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  return visible.slice(0, 10);
}

const NOTIFICATION_MODULES = { message: "messages", quote: "quotes", application: "applications" };

function canTouchNotifications(admin, source) {
  if (!admin || admin.role === "Super Admin") return true;
  const need = NOTIFICATION_MODULES[source];
  const perms = Array.isArray(admin.permissions) ? admin.permissions : [];
  return need ? perms.includes(need) : false;
}

export async function markNotificationRead(id, admin) {
  const [source, rawId] = String(id).split(/-(.+)/);
  if (!/^\d+$/.test(rawId || "")) return { success: true };
  // Marking read changes shared inbox state, so it needs the same
  // module permission as viewing that notification.
  if (!canTouchNotifications(admin, source)) {
    const err = new Error("Access denied for this module.");
    err.status = 403;
    throw err;
  }
  if (source === "message") {
    await pool.query(
      "UPDATE contact_messages SET status = 'Read' WHERE id = ? AND LOWER(status) IN ('new', 'unread')",
      [Number(rawId)]
    );
  } else if (source === "quote") {
    await pool.query("UPDATE quote_requests SET is_read = 1 WHERE id = ?", [Number(rawId)]);
  } else if (source === "application") {
    await pool.query("UPDATE job_applications SET is_read = 1 WHERE id = ?", [Number(rawId)]);
  }
  return { success: true };
}

export async function markAllNotificationsRead(admin) {
  if (canTouchNotifications(admin, "message")) {
    await pool.query(
      "UPDATE contact_messages SET status = 'Read' WHERE LOWER(status) IN ('new', 'unread')"
    );
  }
  if (canTouchNotifications(admin, "quote")) {
    await pool.query("UPDATE quote_requests SET is_read = 1");
  }
  if (canTouchNotifications(admin, "application")) {
    await pool.query("UPDATE job_applications SET is_read = 1");
  }
  return { success: true };
}
