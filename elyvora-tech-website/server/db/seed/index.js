import bcrypt from "bcryptjs";
import env from "../../config/env.js";
import { servicesA } from "./servicesA.js";
import { servicesB } from "./servicesB.js";
import { team, founder } from "./team.js";
import { testimonials } from "./testimonials.js";
import { blog } from "./blog.js";
import { jobs } from "./jobs.js";
import { projectsA } from "./projectsA.js";
import { projectsB } from "./projectsB.js";
import { settingsRow } from "./settings.js";
import { technologies } from "./technologies.js";

// Seeds are idempotent: a table is only filled while it is completely
// empty, so admin edits are never duplicated or overwritten on restart.
async function seedTableIfEmpty(pool, table, rows) {
  const [[count]] = await pool.query(`SELECT COUNT(*) AS c FROM \`${table}\``);
  if (Number(count.c) > 0) {
    console.log(`Seed skipped for ${table} (already has data).`);
    return;
  }
  for (const row of rows) {
    const columns = Object.keys(row);
    const values = columns.map((key) => {
      const value = row[key];
      return value !== null && typeof value === "object" ? JSON.stringify(value) : value;
    });
    await pool.execute(
      `INSERT INTO \`${table}\` (${columns.map((k) => `\`${k}\``).join(", ")}) VALUES (${columns.map(() => "?").join(", ")})`,
      values
    );
  }
  console.log(`Seeded ${rows.length} rows into ${table}.`);
}

// The first admin account is created from ADMIN_EMAIL / ADMIN_PASSWORD
// in .env, but ONLY while the admins table is completely empty. An
// existing account is never touched here: re-syncing its password from
// .env on every restart would silently undo password changes made in
// the panel, and re-activating a disabled owner would undo a deliberate
// disable. The seeded password is temporary and must be replaced on
// first sign-in (must_change_password).
async function ensureDefaultAdmin(pool) {
  const [[count]] = await pool.query("SELECT COUNT(*) AS c FROM admins");
  if (Number(count.c) > 0) return;
  if (env.isProduction && (env.admin.passwordIsDefault || env.admin.password.length < 8)) {
    console.error(
      "[security] No admin account exists and ADMIN_PASSWORD is missing, default or too short. Set a strong ADMIN_PASSWORD in .env and restart to create the first admin."
    );
    return;
  }
  const initialPassword = env.admin.password || "admin12345";
  const hash = await bcrypt.hash(initialPassword, 12);
  await pool.execute(
    "INSERT INTO admins (name, email, password, role, status, must_change_password) VALUES (?, ?, ?, 'Admin', 'Active', 1)",
    [env.admin.name, env.admin.email, hash]
  );
  console.log(`Default admin created: ${env.admin.email} (password must be changed on first sign-in)`);
}

// The first admin account owns the panel: if no Super Admin exists yet,
// the oldest account is promoted so existing installs keep full access.
async function ensureSuperAdmin(pool) {
  const [[count]] = await pool.query("SELECT COUNT(*) AS c FROM admins WHERE role = 'Super Admin'");
  if (Number(count.c) > 0) return;
  await pool.query(
    "UPDATE admins SET role = 'Super Admin' WHERE id = (SELECT id FROM (SELECT MIN(id) AS id FROM admins) AS first_admin)"
  );
  console.log("Promoted the first admin account to Super Admin.");
}

// All catalogue services (creative and software house) are real offered
// services, so they are ensured by slug even when the services table
// already has other rows. INSERT IGNORE means admin edits to them are
// never overwritten.
async function ensureServices(pool) {
  const allServices = [...servicesA, ...servicesB];
  for (const row of allServices) {
    const columns = Object.keys(row);
    const values = columns.map((k) => (row[k] !== null && typeof row[k] === "object" ? JSON.stringify(row[k]) : row[k]));
    await pool.execute(
      `INSERT IGNORE INTO \`services\` (${columns.map((k) => "\`" + k + "\`").join(", ")}) VALUES (${columns.map(() => "?").join(", ")})`,
      values
    );
    // Rows created before the Benefits and You receive columns existed
    // have them NULL. Fill only those legacy NULLs; a list the admin
    // deliberately cleared (saved as []) stays cleared.
    for (const field of ["benefits", "deliverables"]) {
      await pool.execute(
        `UPDATE \`services\` SET \`${field}\` = ? WHERE slug = ? AND \`${field}\` IS NULL`,
        [JSON.stringify(row[field]), row.slug]
      );
    }
  }
  console.log(`Services ensured (${allServices.length}): ${allServices.map((s) => s.name).join(", ")}.`);
}


// The technology catalogue covers every listed service, so rows are
// ensured by slug even when the table already has other rows.
// INSERT IGNORE means admin edits are never overwritten. Detail fields
// that are still NULL on an older row (column added later) are filled
// once; a field the admin deliberately cleared stays cleared.
async function ensureTechnologies(pool) {
  for (const row of technologies) {
    const columns = Object.keys(row);
    const values = columns.map((k) => (row[k] !== null && typeof row[k] === "object" ? JSON.stringify(row[k]) : row[k]));
    await pool.execute(
      `INSERT IGNORE INTO \`technologies\` (${columns.map((k) => "\`" + k + "\`").join(", ")}) VALUES (${columns.map(() => "?").join(", ")})`,
      values
    );
    for (const field of ["overview", "how_we_use"]) {
      await pool.execute(
        `UPDATE \`technologies\` SET \`${field}\` = ? WHERE slug = ? AND \`${field}\` IS NULL`,
        [row[field], row.slug]
      );
    }
    for (const field of ["how_we_deliver", "use_cases", "related_services", "features"]) {
      await pool.execute(
        `UPDATE \`technologies\` SET \`${field}\` = ? WHERE slug = ? AND \`${field}\` IS NULL`,
        [JSON.stringify(row[field]), row.slug]
      );
    }
  }
  console.log(`Technologies ensured (${technologies.length}).`);
}

// The founder is a real team member, so his record is ensured even
// when the team table already has other members. The NOT EXISTS
// guard means an existing record (and any admin edits to it) is
// never duplicated or overwritten.
async function ensureFounder(pool) {
  const columns = Object.keys(founder);
  const values = columns.map((k) => (founder[k] !== null && typeof founder[k] === "object" ? JSON.stringify(founder[k]) : founder[k]));
  await pool.execute(
    `INSERT INTO \`team_members\` (${columns.map((k) => "\`" + k + "\`").join(", ")})
     SELECT ${columns.map(() => "?").join(", ")}
     WHERE NOT EXISTS (SELECT 1 FROM \`team_members\` WHERE LOWER(name) = LOWER(?))`,
    [...values, founder.name]
  );
  // Older seeds pinned the founder with display_order -10, which the
  // admin form (minimum 0) then refused to save. Normalise that one
  // seeded value; any other admin-chosen order is left alone.
  await pool.execute(
    "UPDATE `team_members` SET display_order = 0 WHERE LOWER(name) = LOWER(?) AND display_order = -10",
    [founder.name]
  );
  console.log("Founder ensured: Muhammad Ibrahim, Founder and CEO.");
}

export async function runSeeds(pool) {
  await seedTableIfEmpty(pool, "projects", [...projectsA, ...projectsB]);
  await ensureServices(pool);
  await seedTableIfEmpty(pool, "team_members", team);
  await ensureFounder(pool);
  await seedTableIfEmpty(pool, "testimonials", testimonials);
  await seedTableIfEmpty(pool, "blog_posts", blog);
  await seedTableIfEmpty(pool, "jobs", jobs);
  await seedTableIfEmpty(pool, "settings", [settingsRow]);
  // Existing databases were seeded before the real contact details
  // were known, so their email/phone are still empty. Fill only the
  // empty fields with the defaults; any value saved in the admin
  // panel is left untouched.
  await pool.execute(
    "UPDATE settings SET contact_email = ? WHERE id = 1 AND TRIM(contact_email) = ''",
    [settingsRow.contact_email]
  );
  await pool.execute(
    "UPDATE settings SET phone = ? WHERE id = 1 AND TRIM(phone) = ''",
    [settingsRow.phone]
  );
  await ensureTechnologies(pool);
  await ensureDefaultAdmin(pool);
  await ensureSuperAdmin(pool);
}
