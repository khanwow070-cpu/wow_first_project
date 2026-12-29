import mysql from "mysql2/promise";
import pool from "../config/db.js";
import env from "../config/env.js";
import { tableSchemas } from "./schema/index.js";
import { runSeeds } from "./seed/index.js";

let ready = false;
export function isDbReady() {
  return ready;
}

async function ensureDatabase() {
  // Connect without a database selected so a missing `codecraft` database
  // is created instead of failing the whole startup.
  const bootstrap = await mysql.createConnection({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
    charset: "utf8mb4",
  });
  try {
    await bootstrap.query(
      `CREATE DATABASE IF NOT EXISTS \`${env.db.name}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
  } finally {
    await bootstrap.end();
  }
}

// CREATE TABLE IF NOT EXISTS never alters an existing table, so the
// admins.permissions column (added for module-wise access control) is
// added here when an older database does not have it yet.
async function ensurePermissionsColumn() {
  const [rows] = await pool.query(
    "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'admins' AND COLUMN_NAME = 'permissions'"
  );
  if (Number(rows[0]?.c || 0) === 0) {
    await pool.query("ALTER TABLE admins ADD COLUMN permissions JSON NULL AFTER role");
    console.log("Added admins.permissions column.");
  }
}

// Same migration pattern for the admins.avatar column (profile photo).
async function ensureAvatarColumn() {
  const [rows] = await pool.query(
    "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'admins' AND COLUMN_NAME = 'avatar'"
  );
  if (Number(rows[0]?.c || 0) === 0) {
    await pool.query("ALTER TABLE admins ADD COLUMN avatar VARCHAR(500) NULL AFTER permissions");
    console.log("Added admins.avatar column.");
  }
}

// Notification read state for quotes/applications used to live in
// server memory (and reset on restart); it is a real column now.
async function ensureReadStateColumns() {
  for (const table of ["quote_requests", "job_applications"]) {
    const [rows] = await pool.query(
      "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = 'is_read'",
      [table]
    );
    if (Number(rows[0]?.c || 0) === 0) {
      await pool.query(`ALTER TABLE \`${table}\` ADD COLUMN is_read TINYINT(1) NOT NULL DEFAULT 0 AFTER status`);
      console.log(`Added ${table}.is_read column.`);
    }
  }
}

// Admins created by the Super Admin must set their own password on
// first login; this flag drives that until they do.
async function ensureMustChangeColumn() {
  const [rows] = await pool.query(
    "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'admins' AND COLUMN_NAME = 'must_change_password'"
  );
  if (Number(rows[0]?.c || 0) === 0) {
    await pool.query("ALTER TABLE admins ADD COLUMN must_change_password TINYINT(1) NOT NULL DEFAULT 0 AFTER avatar");
    console.log("Added admins.must_change_password column.");
  }
}

// Team portfolio link, added later; older databases
// get the column here so admin add and edit keep working.
async function ensurePortfolioColumn() {
  const [rows] = await pool.query(
    "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'team_members' AND COLUMN_NAME = 'portfolio_url'"
  );
  if (Number(rows[0]?.c || 0) === 0) {
    await pool.query("ALTER TABLE team_members ADD COLUMN portfolio_url VARCHAR(500) NULL AFTER phone");
    console.log("Added team_members.portfolio_url column.");
  }
}

// Social profile links in settings and team members, added so public
// social icons only appear when a real URL is saved in the admin panel.
async function ensureSocialColumns() {
  const columns = [
    ["settings", "linkedin_url"], ["settings", "github_url"],
    ["settings", "facebook_url"], ["settings", "instagram_url"],
    ["settings", "x_url"], ["team_members", "linkedin_url"],
    ["team_members", "github_url"],
  ];
  for (const [table, column] of columns) {
    const [rows] = await pool.query(
      "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ?",
      [table, column]
    );
    if (Number(rows[0]?.c || 0) === 0) {
      const def = table === "settings" ? "VARCHAR(500) NOT NULL DEFAULT ''" : "VARCHAR(500) NULL";
      await pool.query(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${def}`);
      console.log(`Added ${table}.${column} column.`);
    }
  }
}

// Blog structured content blocks, added for the industry level blog
// editor. Older databases get the column here, existing plain content
// keeps working through the frontend fallback parser.
async function ensureBlogBlocksColumn() {
  const [rows] = await pool.query(
    "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'blog_posts' AND COLUMN_NAME = 'content_blocks'"
  );
  if (Number(rows[0]?.c || 0) === 0) {
    await pool.query("ALTER TABLE blog_posts ADD COLUMN content_blocks JSON NULL AFTER content");
    console.log("Added blog_posts.content_blocks column.");
  }
}

// Display fields added later: service Benefits and
// You receive lists, the team Location badge and job Required Skills.
// Older databases get the columns here, before seeds run, so admin add
// and edit and the seeded services keep working without a manual step.
async function ensureDisplayColumns() {
  const columns = [
    ["services", "benefits", "JSON NULL AFTER features"],
    ["services", "deliverables", "JSON NULL AFTER technologies"],
    ["team_members", "location", "VARCHAR(255) NOT NULL DEFAULT 'Hazara University' AFTER department"],
    ["jobs", "required_skills", "JSON NULL AFTER requirements"],
  ];
  for (const [table, column, definition] of columns) {
    const [rows] = await pool.query(
      "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ?",
      [table, column]
    );
    if (Number(rows[0]?.c || 0) === 0) {
      await pool.query(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${definition}`);
      console.log(`Added ${table}.${column} column.`);
    }
  }
}

// Resume files submitted through Careers are stored with the
// application so admin can download the exact file later.
async function ensureResumeColumns() {
  const columns = [
    ["resume_mime", "VARCHAR(150) NULL AFTER resume_file"],
    ["resume_data", "LONGBLOB NULL AFTER resume_mime"],
  ];
  for (const [column, definition] of columns) {
    const [rows] = await pool.query(
      "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'job_applications' AND COLUMN_NAME = ?",
      [column]
    );
    if (Number(rows[0]?.c || 0) === 0) {
      await pool.query(`ALTER TABLE job_applications ADD COLUMN ${column} ${definition}`);
      console.log(`Added job_applications.${column} column.`);
    }
  }
}

// One application per email per position, enforced by the database as
// well as the duplicate check in submitApplication. Older databases
// get the unique key here; if duplicate rows already exist the ALTER
// fails, so it only logs a warning and never blocks startup.
async function ensureApplicationUniqueIndex() {
  try {
    const [rows] = await pool.query(
      "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.STATISTICS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'job_applications' AND INDEX_NAME = 'uniq_job_applications_job_email'"
    );
    if (Number(rows[0]?.c || 0) === 0) {
      await pool.query(
        "ALTER TABLE job_applications ADD UNIQUE KEY uniq_job_applications_job_email (job_id, email)"
      );
      console.log("Added job_applications unique key on (job_id, email).");
    }
  } catch (error) {
    console.warn(
      `Could not add the job_applications unique key on (job_id, email). Existing duplicate applications may need to be removed first. (${error.code || error.message})`
    );
  }
}


// Technology detail fields, added so each technology page can explain
// what it is, how ElyvoraTech uses it and how delivery works with it.
// Older databases get the columns and the slug unique key here; the
// catalogue seed then inserts by slug without overwriting admin edits.
async function ensureTechnologyColumns() {
  const columns = [
    ["slug", "VARCHAR(255) NULL AFTER name"],
    ["overview", "TEXT NULL AFTER description"],
    ["how_we_use", "TEXT NULL AFTER overview"],
    ["how_we_deliver", "JSON NULL AFTER how_we_use"],
    ["use_cases", "JSON NULL AFTER how_we_deliver"],
    ["related_services", "JSON NULL AFTER use_cases"],
    ["features", "JSON NULL AFTER related_services"],
  ];
  for (const [column, definition] of columns) {
    const [rows] = await pool.query(
      "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'technologies' AND COLUMN_NAME = ?",
      [column]
    );
    if (Number(rows[0]?.c || 0) === 0) {
      await pool.query(`ALTER TABLE technologies ADD COLUMN ${column} ${definition}`);
      console.log(`Added technologies.${column} column.`);
    }
  }
  try {
    const [rows] = await pool.query(
      "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.STATISTICS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'technologies' AND INDEX_NAME = 'uniq_technologies_slug'"
    );
    if (Number(rows[0]?.c || 0) === 0) {
      await pool.query("ALTER TABLE technologies ADD UNIQUE KEY uniq_technologies_slug (slug)");
      console.log("Added technologies unique key on slug.");
    }
  } catch (error) {
    console.warn(
      `Could not add the technologies unique key on slug. Duplicate slugs may need to be removed first. (${error.code || error.message})`
    );
  }
}


// Every column the admin/public data flow reads or writes, for
// databases created by an older version of the site. CREATE TABLE
// IF NOT EXISTS never alters an existing table, so a missing column
// would otherwise break admin saves and public lists after upgrade.
// Only ADD COLUMN for columns that do not exist yet; existing data
// is never touched. (Admin/auth columns are handled above.)
const CONTENT_COLUMNS = [
  ["projects", "slug", "VARCHAR(180) NULL"], ["projects", "category", "VARCHAR(120) NULL"],
  ["projects", "industry", "VARCHAR(150) NULL"], ["projects", "project_type", "VARCHAR(150) NULL"],
  ["projects", "client", "VARCHAR(180) NULL"], ["projects", "year", "VARCHAR(10) NULL"],
  ["projects", "duration", "VARCHAR(80) NULL"], ["projects", "status", "VARCHAR(50) NOT NULL DEFAULT 'Draft'"],
  ["projects", "description", "TEXT NULL"], ["projects", "long_description", "LONGTEXT NULL"],
  ["projects", "challenge", "TEXT NULL"], ["projects", "solution", "TEXT NULL"],
  ["projects", "features", "JSON NULL"], ["projects", "image", "MEDIUMTEXT NULL"],
  ["projects", "technologies", "JSON NULL"], ["projects", "results", "JSON NULL"],
  ["projects", "live_url", "VARCHAR(1000) NULL"], ["projects", "github_url", "VARCHAR(1000) NULL"],
  ["projects", "demo_url", "VARCHAR(1000) NULL"], ["projects", "app_store_url", "VARCHAR(1000) NULL"],
  ["projects", "play_store_url", "VARCHAR(1000) NULL"],
  ["projects", "published", "BOOLEAN NOT NULL DEFAULT TRUE"],
  ["projects", "visibility", "VARCHAR(50) NOT NULL DEFAULT 'Published'"],
  ["projects", "featured", "BOOLEAN NOT NULL DEFAULT FALSE"],
  ["projects", "display_order", "INT NOT NULL DEFAULT 0"],
  ["services", "slug", "VARCHAR(180) NULL"], ["services", "category", "VARCHAR(120) NULL"],
  ["services", "short_description", "TEXT NULL"], ["services", "description", "LONGTEXT NULL"],
  ["services", "long_description", "LONGTEXT NULL"], ["services", "icon", "VARCHAR(100) NULL"],
  ["services", "image", "MEDIUMTEXT NULL"], ["services", "features", "JSON NULL"],
  ["services", "technologies", "JSON NULL"], ["services", "delivery_time", "VARCHAR(120) NULL"],
  ["services", "status", "VARCHAR(50) NOT NULL DEFAULT 'Published'"],
  ["services", "visibility", "VARCHAR(50) NOT NULL DEFAULT 'Published'"],
  ["services", "active", "BOOLEAN NOT NULL DEFAULT TRUE"],
  ["services", "featured", "BOOLEAN NOT NULL DEFAULT FALSE"],
  ["services", "display_order", "INT NOT NULL DEFAULT 0"],
  ["team_members", "department", "VARCHAR(180) NULL"], ["team_members", "email", "VARCHAR(255) NULL"],
  ["team_members", "phone", "VARCHAR(100) NULL"], ["team_members", "bio", "TEXT NULL"],
  ["team_members", "image", "MEDIUMTEXT NULL"], ["team_members", "skills", "JSON NULL"],
  ["team_members", "social_links", "JSON NULL"],
  ["team_members", "status", "VARCHAR(50) NOT NULL DEFAULT 'Active'"],
  ["team_members", "display_order", "INT NOT NULL DEFAULT 0"],
  ["testimonials", "role", "VARCHAR(150) NULL"], ["testimonials", "company", "VARCHAR(255) NULL"],
  ["testimonials", "image", "MEDIUMTEXT NULL"], ["testimonials", "rating", "DECIMAL(3,1) DEFAULT 5"],
  ["testimonials", "status", "VARCHAR(50) NOT NULL DEFAULT 'Active'"],
  ["testimonials", "featured", "BOOLEAN NOT NULL DEFAULT FALSE"],
  ["testimonials", "display_order", "INT NOT NULL DEFAULT 0"],
  ["blog_posts", "slug", "VARCHAR(180) NULL"], ["blog_posts", "category", "VARCHAR(120) NULL"],
  ["blog_posts", "author", "VARCHAR(180) NULL"], ["blog_posts", "author_role", "VARCHAR(180) NULL"],
  ["blog_posts", "excerpt", "TEXT NULL"], ["blog_posts", "content", "LONGTEXT NULL"],
  ["blog_posts", "image", "MEDIUMTEXT NULL"], ["blog_posts", "tags", "JSON NULL"],
  ["blog_posts", "status", "VARCHAR(50) NOT NULL DEFAULT 'Draft'"],
  ["blog_posts", "published_at", "DATETIME NULL"],
  ["blog_posts", "featured", "BOOLEAN NOT NULL DEFAULT FALSE"],
  ["jobs", "department", "VARCHAR(150) NULL"], ["jobs", "location", "VARCHAR(150) NULL"],
  ["jobs", "employment_type", "VARCHAR(100) NULL"], ["jobs", "experience", "VARCHAR(100) NULL"],
  ["jobs", "salary_range", "VARCHAR(150) NULL"], ["jobs", "description", "TEXT NULL"],
  ["jobs", "requirements", "JSON NULL"], ["jobs", "benefits", "JSON NULL"],
  ["jobs", "status", "VARCHAR(50) NOT NULL DEFAULT 'Published'"],
  ["jobs", "featured", "BOOLEAN NOT NULL DEFAULT FALSE"],
  ["jobs", "display_order", "INT NOT NULL DEFAULT 0"],
  ["job_applications", "job_id", "VARCHAR(100) NULL"], ["job_applications", "job_title", "VARCHAR(255) NULL"],
  ["job_applications", "phone", "VARCHAR(50) NULL"], ["job_applications", "resume_url", "VARCHAR(1000) NULL"],
  ["job_applications", "resume_file", "VARCHAR(1000) NULL"], ["job_applications", "cover_letter", "TEXT NULL"],
  ["job_applications", "status", "VARCHAR(50) NOT NULL DEFAULT 'New'"],
  ["job_applications", "notes", "TEXT NULL"],
  ["contact_messages", "phone", "VARCHAR(50) NULL"], ["contact_messages", "company", "VARCHAR(255) NULL"],
  ["contact_messages", "service", "VARCHAR(255) NULL"], ["contact_messages", "budget", "VARCHAR(100) NULL"],
  ["contact_messages", "subject", "VARCHAR(255) NULL"],
  ["contact_messages", "status", "VARCHAR(50) NOT NULL DEFAULT 'New'"],
  ["contact_messages", "notes", "TEXT NULL"],
  ["quote_requests", "phone", "VARCHAR(50) NULL"], ["quote_requests", "company", "VARCHAR(255) NULL"],
  ["quote_requests", "service", "VARCHAR(255) NULL"], ["quote_requests", "project_type", "VARCHAR(100) NULL"],
  ["quote_requests", "budget", "VARCHAR(100) NULL"], ["quote_requests", "deadline", "VARCHAR(100) NULL"],
  ["quote_requests", "attachment", "VARCHAR(1000) NULL"], ["quote_requests", "message", "TEXT NULL"],
  ["quote_requests", "status", "VARCHAR(50) NOT NULL DEFAULT 'New'"],
  ["quote_requests", "notes", "TEXT NULL"],
  ["settings", "site_name", "VARCHAR(120) NOT NULL DEFAULT 'ElyvoraTech'"],
  ["settings", "contact_email", "VARCHAR(160) NOT NULL DEFAULT ''"],
  ["settings", "phone", "VARCHAR(60) NOT NULL DEFAULT ''"],
  ["settings", "address", "VARCHAR(255) NOT NULL DEFAULT ''"],
  ["settings", "timezone", "VARCHAR(60) NOT NULL DEFAULT 'Asia/Karachi'"],
  ["settings", "currency", "VARCHAR(10) NOT NULL DEFAULT 'PKR'"],
  ["settings", "notify_messages", "TINYINT(1) NOT NULL DEFAULT 1"],
  ["settings", "notify_quotes", "TINYINT(1) NOT NULL DEFAULT 1"],
  ["settings", "notify_applications", "TINYINT(1) NOT NULL DEFAULT 0"],
  ["technologies", "category", "VARCHAR(100) NULL"], ["technologies", "description", "TEXT NULL"],
  ["technologies", "level", "INT NOT NULL DEFAULT 0"],
  ["technologies", "status", "VARCHAR(50) NOT NULL DEFAULT 'Active'"],
  ["technologies", "display_order", "INT NOT NULL DEFAULT 0"],
];

async function ensureContentColumns() {
  const [existing] = await pool.query(
    "SELECT TABLE_NAME, COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE()"
  );
  const have = new Set(existing.map((r) => `${r.TABLE_NAME}.${r.COLUMN_NAME}`));
  for (const [table, column, definition] of CONTENT_COLUMNS) {
    if (have.has(`${table}.${column}`)) continue;
    await pool.query(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${definition}`);
    console.log(`Added ${table}.${column} column.`);
  }
  // Slug uniqueness for detail-page links. Warn-only when duplicate
  // legacy rows would block the index, like the technologies key.
  for (const table of ["projects", "services", "blog_posts"]) {
    try {
      const [rows] = await pool.query(
        "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.STATISTICS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = 'slug' AND NON_UNIQUE = 0",
        [table]
      );
      if (Number(rows[0]?.c || 0) === 0) {
        await pool.query(`ALTER TABLE \`${table}\` ADD UNIQUE KEY uniq_${table}_slug (slug)`);
        console.log(`Added ${table} unique key on slug.`);
      }
    } catch (error) {
      console.warn(
        `Could not add the ${table} unique key on slug. Duplicate slugs may need to be removed first. (${error.code || error.message})`
      );
    }
  }
}

// Session revocation counter: bumped whenever a password is changed
// or reset, or an account is disabled, so older JWTs stop working at
// once instead of at expiry (see middleware/auth.js).
async function ensureTokenVersionColumn() {
  const [rows] = await pool.query(
    "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'admins' AND COLUMN_NAME = 'token_version'"
  );
  if (Number(rows[0]?.c || 0) === 0) {
    await pool.query("ALTER TABLE admins ADD COLUMN token_version INT NOT NULL DEFAULT 0 AFTER must_change_password");
    console.log("Added admins.token_version column.");
  }
}

export async function initDatabase() {
  await ensureDatabase();
  await pool.query("SELECT 1");
  for (const [name, sql] of tableSchemas) {
    await pool.query(sql);
    console.log(`Table ready: ${name}`);
  }
  await ensurePermissionsColumn();
  await ensureAvatarColumn();
  await ensureReadStateColumns();
  await ensureMustChangeColumn();
  await ensureTokenVersionColumn();
  await ensurePortfolioColumn();
  await ensureSocialColumns();
  await ensureBlogBlocksColumn();
  await ensureDisplayColumns();
  await ensureResumeColumns();
  await ensureApplicationUniqueIndex();
  await ensureTechnologyColumns();
  await ensureContentColumns();
  await runSeeds(pool);
  ready = true;
  console.log("All ElyvoraTech tables are ready.");
}

// If MySQL (e.g. XAMPP) is not running yet when the API starts, the HTTP
// server still comes up and the setup is retried in the background 
// the API must never sit dead until a manual restart.
export function initDatabaseWithRetry() {
  const RETRY_MS = 15000;
  initDatabase().catch((error) => {
    console.error(`MySQL not reachable at ${env.db.host}:${env.db.port}. Start MySQL in XAMPP (or the MySQL service), then this API will connect automatically. Retrying every ${RETRY_MS / 1000}s. (${error.code || error.message})`);
    const timer = setInterval(async () => {
      if (ready) {
        clearInterval(timer);
        return;
      }
      try {
        await initDatabase();
        clearInterval(timer);
        console.log("Database connection recovered. API is fully ready.");
      } catch (retryError) {
        console.error(`Still waiting for MySQL at ${env.db.host}:${env.db.port} (${retryError.code || retryError.message}). Start MySQL in XAMPP.`);
      }
    }, RETRY_MS);
    timer.unref?.();
  });
}
