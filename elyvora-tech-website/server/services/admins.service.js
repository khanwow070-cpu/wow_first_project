import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import { MODULE_KEYS } from "../middleware/permissions.js";
import { parsePermissions, passwordProblem, bumpTokenVersion, BCRYPT_COST } from "./auth.service.js";
import { logActivity } from "../utils/activity.js";

function toApi(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    status: row.status,
    permissions: parsePermissions(row.permissions),
    avatar: row.avatar || "",
    lastLogin: row.last_login,
    createdAt: row.created_at,
  };
}

function cleanPermissions(input) {
  if (!Array.isArray(input)) return [];
  return [...new Set(input.map(String))].filter((key) => MODULE_KEYS.includes(key));
}

function badRequest(message) {
  const err = new Error(message);
  err.status = 400;
  return err;
}

export async function listAdmins() {
  const [rows] = await pool.query("SELECT * FROM admins ORDER BY id ASC");
  return rows.map(toApi);
}

export async function createAdmin(body, actor) {
  const name = String(body.name || "").trim().slice(0, 120);
  const email = String(body.email || "").trim().toLowerCase().slice(0, 254);
  const password = String(body.password || "");
  if (!name) throw badRequest("Name is required.");
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) throw badRequest("A valid email is required.");
  const problem = passwordProblem(password);
  if (problem) throw badRequest(problem);
  const [existing] = await pool.query("SELECT id FROM admins WHERE email = ? LIMIT 1", [email]);
  if (existing.length > 0) throw badRequest("An admin with this email already exists.");
  const role = body.role === "Super Admin" ? "Super Admin" : "Admin";
  const hash = await bcrypt.hash(password, BCRYPT_COST);
  // A Super Admin has full access by role; a plain Admin gets exactly
  // the modules the Super Admin ticked. The starting password is
  // temporary: the new admin must replace it on first sign-in.
  const permissions = role === "Super Admin" ? null : JSON.stringify(cleanPermissions(body.permissions));
  const [result] = await pool.query(
    "INSERT INTO admins (name, email, password, role, status, permissions, must_change_password) VALUES (?, ?, ?, ?, 'Active', ?, 1)",
    [name, email, hash, role, permissions]
  );
  const [rows] = await pool.query("SELECT * FROM admins WHERE id = ?", [result.insertId]);
  const created = toApi(rows[0]);
  await logActivity({
    adminId: actor?.id, adminName: actor?.email, action: "create", module: "admins",
    detail: `${created.name} (${created.email}). Role: ${created.role}, access: ${created.role === "Super Admin" ? "full" : created.permissions?.length ? created.permissions.join(", ") : "no modules"}`,
  });
  return created;
}

export async function updateAdmin(id, body, actor) {
  const actorId = actor?.id;
  const [rows] = await pool.query("SELECT * FROM admins WHERE id = ? LIMIT 1", [id]);
  const target = rows[0];
  if (!target) {
    const err = new Error("Admin not found.");
    err.status = 404;
    throw err;
  }
  const isSelf = Number(id) === Number(actorId);
  // Validate the new password first, so a rejected password cannot
  // leave the account half-updated.
  let passwordHash = null;
  if (body.password) {
    const problem = passwordProblem(String(body.password));
    if (problem) throw badRequest(problem);
    passwordHash = await bcrypt.hash(String(body.password), BCRYPT_COST);
  }
  const name = body.name !== undefined ? String(body.name).trim().slice(0, 120) : target.name;
  if (!name) throw badRequest("Name is required.");
  const status = body.status !== undefined ? String(body.status) : target.status;
  if (!["Active", "Disabled"].includes(status)) throw badRequest("Invalid status.");
  const role = body.role !== undefined ? String(body.role) : target.role;
  if (!["Admin", "Super Admin"].includes(role)) throw badRequest("Invalid role.");
  // Safety: the last active Super Admin cannot be demoted either 
  // the panel must always keep at least one Super Admin.
  if (target.role === "Super Admin" && role !== "Super Admin") {
    const [supers] = await pool.query("SELECT COUNT(*) AS c FROM admins WHERE role = 'Super Admin' AND status = 'Active'");
    if (Number(supers[0]?.c || 0) <= 1) throw badRequest("The last active Super Admin cannot be demoted. Make another admin a Super Admin first.");
  }
  // Safety: an admin can never disable or strip the last Super Admin,
  // and nobody can disable their own account by accident.
  if (isSelf && status !== "Active") throw badRequest("You cannot disable your own account.");
  if (target.role === "Super Admin" && status !== "Active") {
    const [supers] = await pool.query("SELECT COUNT(*) AS c FROM admins WHERE role = 'Super Admin' AND status = 'Active'");
    if (Number(supers[0]?.c || 0) <= 1) throw badRequest("The last active Super Admin cannot be disabled.");
  }
  const permissions = role === "Super Admin"
    ? null
    : JSON.stringify(cleanPermissions(body.permissions !== undefined ? body.permissions : parsePermissions(target.permissions) || []));
  await pool.query("UPDATE admins SET name = ?, status = ?, permissions = ?, role = ? WHERE id = ?", [name, status, permissions, role, id]);
  if (passwordHash) {
    // A password set by someone else is temporary and must be replaced
    // at next sign-in; setting your own here needs no such flag.
    await pool.query(
      "UPDATE admins SET password = ?, must_change_password = ? WHERE id = ?",
      [passwordHash, isSelf ? 0 : 1, id]
    );
  }
  // A reset password or a disabled account must end existing sessions
  // immediately, not at token expiry.
  if (passwordHash || status !== "Active") await bumpTokenVersion(id);
  const [updated] = await pool.query("SELECT * FROM admins WHERE id = ?", [id]);
  const saved = toApi(updated[0]);
  await logActivity({
    adminId: actor?.id, adminName: actor?.email, action: "update", module: "admins",
    detail: `${saved.name} (${saved.email}). Status: ${saved.status}, role: ${saved.role}${body.password ? ", password was reset" : ""}, access: ${saved.role === "Super Admin" ? "full" : saved.permissions?.length ? saved.permissions.join(", ") : "none"}`,
  });
  return saved;
}

export async function deleteAdmin(id, actor) {
  const actorId = actor?.id;
  if (Number(id) === Number(actorId)) throw badRequest("You cannot delete your own account.");
  const [rows] = await pool.query("SELECT * FROM admins WHERE id = ? LIMIT 1", [id]);
  const target = rows[0];
  if (!target) {
    const err = new Error("Admin not found.");
    err.status = 404;
    throw err;
  }
  if (target.role === "Super Admin") {
    const [supers] = await pool.query("SELECT COUNT(*) AS c FROM admins WHERE role = 'Super Admin'");
    if (Number(supers[0]?.c || 0) <= 1) throw badRequest("The last Super Admin cannot be deleted.");
  }
  await pool.query("DELETE FROM admins WHERE id = ?", [id]);
  await logActivity({
    adminId: actor?.id, adminName: actor?.email, action: "delete", module: "admins",
    detail: `${target.name} (${target.email}). Account deleted`,
  });
  return { success: true };
}
