import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import pool from "../config/db.js";
import env from "../config/env.js";
import { sendPasswordResetEmail } from "../utils/mailer.js";
import { logActivity } from "../utils/activity.js";
import { isSafeLink } from "../utils/normalize.js";

// New hashes use cost 12; older cost-10 hashes still verify and are
// upgraded naturally the next time the password is changed.
export const BCRYPT_COST = 12;
// Compared against when the email does not exist, so a login attempt
// takes the same time either way and cannot probe which admin emails
// are registered. This hash belongs to no account.
const DUMMY_HASH = "$2b$12$WwsuU0rHBDWVWEmBUK9aJO7AjKvGNb4o903bRgxiXRk/ps9FFlymi";

export function passwordProblem(password) {
  const value = String(password || "");
  if (value.length < 8) return "Password must be at least 8 characters long.";
  // bcrypt only reads the first 72 bytes; reject longer passwords
  // instead of silently ignoring the rest.
  if (Buffer.byteLength(value, "utf8") > 72) return "Password must be 72 characters or less.";
  return "";
}

function badRequest(message) {
  const err = new Error(message);
  err.status = 400;
  return err;
}

// Revokes every session issued before now (see middleware/auth.js).
// Tolerates a database the startup migration has not reached yet.
export async function bumpTokenVersion(adminId) {
  try {
    await pool.query("UPDATE admins SET token_version = token_version + 1 WHERE id = ?", [adminId]);
  } catch (error) {
    if (error.code !== "ER_BAD_FIELD_ERROR") throw error;
  }
}

export function parsePermissions(raw) {
  if (!raw) return null;
  try {
    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    return Array.isArray(parsed) ? parsed.map(String) : null;
  } catch {
    return null;
  }
}

// Verifies credentials against the admins table and issues a JWT.
// Passwords are only ever stored as bcrypt hashes.
export async function login(email, password) {
  const [rows] = await pool.query(
    "SELECT * FROM admins WHERE email = ? LIMIT 1",
    [String(email || "").trim().toLowerCase()]
  );
  const admin = rows[0];
  // Always run one bcrypt comparison, even for an unknown email, and
  // check the account status only after it, so neither the response
  // nor its timing reveals whether the account exists or is disabled.
  const candidate = String(password || "").slice(0, 256);
  const matches = await bcrypt.compare(candidate, admin?.password || DUMMY_HASH);
  if (!admin || !admin.password || !matches) {
    if (admin && admin.password) await noteFailedLogin(admin);
    return null;
  }
  if (String(admin.status).toLowerCase() !== "active") return null;

  await pool.query("UPDATE admins SET last_login = NOW() WHERE id = ?", [admin.id]);
  await logActivity({ adminId: admin.id, adminName: admin.name, action: "login", module: "auth", detail: "Signed in to the admin panel" });

  const permissions = parsePermissions(admin.permissions);
  const token = jwt.sign(
    { sub: admin.id, email: admin.email, role: admin.role, permissions, tv: Number(admin.token_version || 0) },
    env.jwtSecret,
    { expiresIn: "24h", algorithm: "HS256" }
  );

  return {
    token,
    admin: { id: admin.id, name: admin.name, email: admin.email, role: admin.role, permissions, avatar: admin.avatar || "", mustChangePassword: Boolean(admin.must_change_password) },
  };
}

// Changes the signed-in admin's password after verifying the current one.
export async function changePassword(adminId, email, currentPassword, newPassword) {
  const next = String(newPassword || "");
  const problem = passwordProblem(next);
  if (problem) throw badRequest(problem.replace("Password", "New password"));
  const [rows] = await pool.query("SELECT * FROM admins WHERE id = ? LIMIT 1", [adminId]);
  const admin = rows[0];
  if (!admin) {
    const err = new Error("Admin account not found.");
    err.status = 404;
    throw err;
  }
  if (String(admin.email).toLowerCase() !== String(email || "").trim().toLowerCase()) {
    throw badRequest("Email does not match this account.");
  }
  const matches = await bcrypt.compare(String(currentPassword || "").slice(0, 256), admin.password);
  if (!matches) throw badRequest("Current password is incorrect.");
  if (next === String(currentPassword || "")) {
    throw badRequest("New password must be different from the current password.");
  }
  const hash = await bcrypt.hash(next, BCRYPT_COST);
  await pool.query("UPDATE admins SET password = ?, must_change_password = 0 WHERE id = ?", [hash, adminId]);
  await bumpTokenVersion(adminId);
  return { success: true };
}

// Starts a password reset. The response is the same whether or not the
// email belongs to an admin, so the endpoint never reveals accounts.
export async function requestPasswordReset(email) {
  const clean = String(email || "").trim().toLowerCase();
  const [rows] = await pool.query("SELECT * FROM admins WHERE email = ? LIMIT 1", [clean]);
  const admin = rows[0];
  if (!admin || String(admin.status).toLowerCase() !== "active") return { success: true };

  const token = crypto.randomBytes(32).toString("hex");
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
  await pool.query("UPDATE password_resets SET used_at = NOW() WHERE admin_id = ? AND used_at IS NULL", [admin.id]);
  await pool.query(
    "INSERT INTO password_resets (admin_id, token_hash, expires_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 30 MINUTE))",
    [admin.id, tokenHash]
  );
  try {
    await sendPasswordResetEmail(admin.email, `${env.appUrl}/#/admin?reset=${token}`);
  } catch (error) {
    // A mail failure must look exactly like the unknown-email path,
    // otherwise the 500 would reveal that the account exists.
    console.error("PASSWORD RESET EMAIL ERROR:", error.message);
  }
  return { success: true };
}

export async function resetPassword(token, newPassword) {
  const next = String(newPassword || "");
  const problem = passwordProblem(next);
  if (problem) throw badRequest(problem.replace("Password", "New password"));
  const tokenHash = crypto.createHash("sha256").update(String(token || "")).digest("hex");
  const [rows] = await pool.query(
    "SELECT * FROM password_resets WHERE token_hash = ? AND used_at IS NULL AND expires_at > NOW() LIMIT 1",
    [tokenHash]
  );
  const row = rows[0];
  if (!row) {
    const err = new Error("This reset link is invalid or has expired. Please request a new one.");
    err.status = 400;
    throw err;
  }
  const hash = await bcrypt.hash(next, BCRYPT_COST);
  // Claim the token atomically so two simultaneous requests with the
  // same link cannot both succeed.
  const [claimed] = await pool.query(
    "UPDATE password_resets SET used_at = NOW() WHERE id = ? AND used_at IS NULL",
    [row.id]
  );
  if (!claimed.affectedRows) {
    throw badRequest("This reset link is invalid or has expired. Please request a new one.");
  }
  await pool.query("UPDATE admins SET password = ?, must_change_password = 0 WHERE id = ?", [hash, row.admin_id]);
  await pool.query("UPDATE password_resets SET used_at = NOW() WHERE admin_id = ? AND used_at IS NULL", [row.admin_id]);
  await bumpTokenVersion(row.admin_id);
  return { success: true };
}

export async function getMe(adminId) {
  const [rows] = await pool.query("SELECT * FROM admins WHERE id = ? LIMIT 1", [adminId]);
  const admin = rows[0];
  if (!admin || String(admin.status).toLowerCase() !== "active") return null;
  return {
    id: admin.id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
    permissions: parsePermissions(admin.permissions),
    avatar: admin.avatar || "",
    mustChangePassword: Boolean(admin.must_change_password),
  };
}

// Saves the signed-in admin's own profile photo (an uploaded image URL,
// or an empty string to remove it).
export async function updateAvatar(adminId, avatar) {
  const value = String(avatar || "").trim().slice(0, 500);
  if (value && !isSafeLink(value)) {
    throw badRequest("Profile photo must be an uploaded image or an https:// link.");
  }
  await pool.query("UPDATE admins SET avatar = ? WHERE id = ?", [value || null, adminId]);
  return { avatar: value };
}

// Wrong-password attempts are logged; three or more within 15 minutes
// raise a single security alert for the Super Admin.
async function noteFailedLogin(admin) {
  try {
    await logActivity({ adminId: admin.id, adminName: admin.name, action: "failed_login", module: "auth", detail: "Tried to sign in with a wrong password" });
    const [[fails]] = await pool.query(
      "SELECT COUNT(*) AS c FROM admin_activity WHERE admin_id = ? AND action = 'failed_login' AND created_at > DATE_SUB(NOW(), INTERVAL 15 MINUTE)",
      [admin.id]
    );
    if (Number(fails.c || 0) < 3) return;
    const [[alerts]] = await pool.query(
      "SELECT COUNT(*) AS c FROM admin_activity WHERE admin_id = ? AND action = 'failed_login_alert' AND created_at > DATE_SUB(NOW(), INTERVAL 15 MINUTE)",
      [admin.id]
    );
    if (Number(alerts.c || 0) > 0) return;
    await logActivity({ adminId: admin.id, adminName: admin.name, action: "failed_login_alert", module: "auth", detail: "3 or more wrong-password attempts within 15 minutes", isAlert: true });
  } catch {
    // logging must never change the login outcome
  }
}

// The signed-in admin updates their OWN account: name, email and
// (optionally) a new password. The current password is always required
// as proof. Changing the password clears the first-login flag.
export async function updateProfile(adminId, body) {
  const [rows] = await pool.query("SELECT * FROM admins WHERE id = ? LIMIT 1", [adminId]);
  const admin = rows[0];
  if (!admin) {
    const err = new Error("Admin account not found.");
    err.status = 404;
    throw err;
  }
  const matches = await bcrypt.compare(String(body.currentPassword || "").slice(0, 256), admin.password);
  if (!matches) {
    const err = new Error("Current password is incorrect.");
    err.status = 400;
    throw err;
  }
  const updates = {};
  const name = String(body.name || "").trim().slice(0, 120);
  if (name && name !== admin.name) updates.name = name;
  const email = String(body.email || "").trim().toLowerCase();
  if (email && email !== String(admin.email).toLowerCase()) {
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      const err = new Error("Please enter a valid email address.");
      err.status = 400;
      throw err;
    }
    const [dup] = await pool.query("SELECT id FROM admins WHERE email = ? AND id <> ? LIMIT 1", [email, adminId]);
    if (dup.length) {
      const err = new Error("This email is already used by another admin account.");
      err.status = 400;
      throw err;
    }
    updates.email = email;
  }
  const next = String(body.newPassword || "");
  if (next) {
    const problem = passwordProblem(next);
    if (problem) throw badRequest(problem.replace("Password", "New password"));
    if (next === String(body.currentPassword || "")) {
      throw badRequest("New password must be different from the current password.");
    }
    updates.password = await bcrypt.hash(next, BCRYPT_COST);
    updates.must_change_password = 0;
  }
  if (!Object.keys(updates).length) return getMe(adminId);
  const cols = Object.keys(updates);
  await pool.query(
    `UPDATE admins SET ${cols.map((c) => "\`" + c + "\` = ?").join(", ")} WHERE id = ?`,
    [...cols.map((c) => updates[c]), adminId]
  );
  const changed = [
    updates.name ? "name" : null,
    updates.email ? "email" : null,
    updates.password ? "password" : null,
  ].filter(Boolean).join(", ");
  if (updates.password) await bumpTokenVersion(adminId);
  await logActivity({ adminId: admin.id, adminName: admin.name, action: "update", module: "auth", detail: `Updated their own account (${changed})` });
  return getMe(adminId);
}
