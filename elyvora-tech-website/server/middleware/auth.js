import jwt from "jsonwebtoken";
import env from "../config/env.js";
import pool from "../config/db.js";
import { parsePermissions } from "../services/auth.service.js";

// Guards every /api/admin/* and /api/dashboard/* route. The admin panel
// stores the token from POST /api/auth/login and sends it as a Bearer token.
//
// The token only proves identity. Role, permissions and account status
// are re-read from the database on every request, so disabling an
// account, demoting it or changing its modules takes effect at once
// instead of whenever the token happens to expire. The token also
// carries the account's token_version; changing or resetting the
// password bumps that version and revokes every older session.
export async function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";

  if (!token || token.length > 4096) {
    return res.status(401).json({ error: "Authentication required" });
  }

  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret, { algorithms: ["HS256"] });
  } catch {
    return res.status(401).json({ error: "Invalid or expired session. Please sign in again." });
  }

  try {
    let rows;
    try {
      [rows] = await pool.query(
        "SELECT id, email, role, permissions, status, token_version FROM admins WHERE id = ? LIMIT 1",
        [payload.sub]
      );
    } catch (error) {
      // Older database that the startup migration has not reached yet.
      if (error.code !== "ER_BAD_FIELD_ERROR") throw error;
      [rows] = await pool.query(
        "SELECT id, email, role, permissions, status FROM admins WHERE id = ? LIMIT 1",
        [payload.sub]
      );
    }
    const admin = rows[0];
    if (!admin || String(admin.status).toLowerCase() !== "active") {
      return res.status(401).json({ error: "Invalid or expired session. Please sign in again." });
    }
    if (Number(payload.tv || 0) !== Number(admin.token_version || 0)) {
      return res.status(401).json({ error: "Your session was signed out. Please sign in again." });
    }
    req.admin = {
      id: admin.id,
      email: admin.email,
      role: admin.role,
      permissions: parsePermissions(admin.permissions),
    };
    return next();
  } catch (error) {
    console.error("AUTH CHECK ERROR:", error.message);
    return res.status(503).json({ error: "The server is temporarily unavailable. Please try again." });
  }
}
