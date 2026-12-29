import { logAccessDenied } from "../utils/activity.js";

// Module keys match the admin panel's tab ids. A "Super Admin" account
// bypasses every check; an "Admin" account only passes the modules the
// Super Admin granted in its permissions list.
export const MODULE_KEYS = [
  "dashboard", "projects", "services", "team", "testimonials", "blog",
  "jobs", "applications", "messages", "quotes", "settings", "technologies",
];

export function isSuperAdmin(req) {
  return req.admin?.role === "Super Admin";
}

export function requirePermission(key) {
  return (req, res, next) => {
    if (!req.admin) return res.status(401).json({ error: "Authentication required" });
    if (isSuperAdmin(req)) return next();
    const perms = Array.isArray(req.admin.permissions) ? req.admin.permissions : [];
    if (perms.includes(key)) return next();
    logAccessDenied(req.admin, key);
    return res.status(403).json({ error: "Access denied for this module." });
  };
}

export function requireSuperAdmin(req, res, next) {
  if (!req.admin) return res.status(401).json({ error: "Authentication required" });
  if (isSuperAdmin(req)) return next();
  return res.status(403).json({ error: "Super Admin access required." });
}
