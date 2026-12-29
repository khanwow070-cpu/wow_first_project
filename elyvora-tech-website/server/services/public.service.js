import pool from "../config/db.js";
import { cleanField, parseRowJson } from "../utils/normalize.js";
import { moduleConfigs } from "../repositories/configs/index.js";
import { notifyAdmin } from "../utils/mailer.js";
import { safeFileName } from "../utils/fileType.js";

// Public read endpoints: only items meant for visitors are returned.
// Status vocabularies from both admin generations are accepted
// (Published/Active/Live/Open) so older rows stay visible.
const publicQueries = {
  projects: {
    config: "projects",
    sql: `SELECT * FROM projects
          WHERE published = 1 AND LOWER(COALESCE(visibility, 'Published')) = 'published'
            AND LOWER(COALESCE(status, 'Draft')) IN ('published', 'live')
          ORDER BY featured DESC, display_order ASC, id DESC`,
  },
  services: {
    config: "services",
    sql: `SELECT * FROM services
          WHERE LOWER(COALESCE(visibility, 'Published')) = 'published'
            AND LOWER(COALESCE(status, 'Published')) IN ('published', 'active', 'live')
            AND COALESCE(active, 1) = 1
          ORDER BY featured DESC, display_order ASC, id ASC`,
  },
  team: {
    config: "team",
    sql: `SELECT * FROM team_members
          WHERE LOWER(COALESCE(status, 'Active')) = 'active'
          ORDER BY display_order ASC, id ASC`,
  },
  testimonials: {
    config: "testimonials",
    sql: `SELECT * FROM testimonials
          WHERE LOWER(COALESCE(status, 'Active')) IN ('active', 'published')
          ORDER BY featured DESC, display_order ASC, id ASC`,
  },
  blog: {
    config: "blog",
    sql: `SELECT * FROM blog_posts
          WHERE LOWER(COALESCE(status, '')) = 'published'
          ORDER BY COALESCE(published_at, created_at) DESC, id DESC`,
  },
  technologies: {
    config: "technologies",
    sql: `SELECT * FROM technologies
          WHERE LOWER(COALESCE(status, 'Active')) IN ('active', 'published')
          ORDER BY display_order ASC, id ASC`,
  },
  jobs: {
    config: "careers",
    sql: `SELECT * FROM jobs
          WHERE LOWER(COALESCE(status, 'Published')) IN ('published', 'open')
          ORDER BY featured DESC, display_order ASC, id ASC`,
  },
};

// Internal-only columns never leave the public API (team phone,
 // job salary, service pricing, store links managed elsewhere).
const privateFields = {
  team: ["phone"],
  jobs: ["salary_range"],
  services: ["pricing_type", "price", "currency", "cta_text", "cta_link", "active", "visibility"],
  projects: ["app_store_url", "play_store_url", "published", "visibility"],
};

export async function publicList(kind) {
  const entry = publicQueries[kind];
  const [rows] = await pool.query(`${entry.sql} LIMIT 1000`);
  const config = moduleConfigs[entry.config];
  return rows.map((row) => {
    for (const field of privateFields[kind] || []) delete row[field];
    const normalized = parseRowJson({ ...row }, config.jsonFields);
    if (kind === "team" && !normalized.location) {
      // The Location column is the source now; social_links only
      // fills in for rows saved before that column existed.
      const social = normalized.social_links;
      if (social && typeof social === "object" && social.location) {
        normalized.location = social.location;
      }
    }
    return normalized;
  });
}

// Budget is a custom amount the client enters himself, in PKR.
// Stored in one clear format, for example "PKR 150,000", so the admin
// inbox always shows exactly what the client typed.
export function formatCustomBudget(value) {
  const cleaned = cleanField(value).replace(/pkr/gi, "").replace(/[,\s]/g, "");
  if (!cleaned) return "";
  if (!/^\d+$/.test(cleaned)) return null;
  const amount = Number(cleaned);
  if (!Number.isFinite(amount) || amount <= 0 || amount > 1000000000000) return null;
  return `PKR ${amount.toLocaleString("en-US")}`;
}

// Double-clicks and bot retries with the identical email + message
// inside five minutes return the first record instead of piling up
// duplicate inbox rows (and duplicate notification emails).
async function recentDuplicateId(table, email, message) {
  const [rows] = await pool.query(
    `SELECT id FROM ${table} WHERE LOWER(email) = ? AND message = ? AND created_at > DATE_SUB(NOW(), INTERVAL 5 MINUTE) ORDER BY id DESC LIMIT 1`,
    [email.toLowerCase(), message]
  );
  return rows[0]?.id || null;
}

export async function submitContact(body) {
  const name = cleanField(body.name);
  const email = cleanField(body.email);
  const service = cleanField(body.service);
  const subject = cleanField(body.subject) || service || "Website contact message";
  const notesParts = [];
  if (body.company) notesParts.push(`Company: ${cleanField(body.company)}`);
  if (service) notesParts.push(`Service: ${service}`);
  const budget = formatCustomBudget(body.budget) || "";
  if (budget) notesParts.push(`Your Budget (PKR): ${budget}`);
  const duplicateId = await recentDuplicateId("contact_messages", email, cleanField(body.message));
  if (duplicateId) return duplicateId;
  const [result] = await pool.execute(
    `INSERT INTO contact_messages (name, email, phone, company, service, budget, subject, message, status, notes)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'New', ?)`,
    [
      name, email, cleanField(body.phone) || null, cleanField(body.company) || null,
      service || null, budget || null, subject,
      cleanField(body.message), notesParts.join("; ") || null,
    ]
  );
  notifyAdmin("message", [
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    `Message: ${cleanField(body.message)}`,
  ]);
  return result.insertId;
}

export async function submitQuote(body) {
  const budget = formatCustomBudget(body.budget) || "";
  const duplicateId = await recentDuplicateId(
    "quote_requests",
    cleanField(body.email),
    cleanField(body.message || body.details || body.project_details)
  );
  if (duplicateId) return duplicateId;
  const [result] = await pool.execute(
    `INSERT INTO quote_requests (name, email, phone, company, service, project_type, budget, deadline, attachment, message, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New')`,
    [
      cleanField(body.name), cleanField(body.email), cleanField(body.phone) || null,
      cleanField(body.company) || null, cleanField(body.service) || null,
      cleanField(body.project_type || body.projectType) || null,
      budget || null,
      cleanField(body.deadline || body.timeline) || null,
      body.attachment || body.file_name ? safeFileName(body.attachment || body.file_name, "") || null : null,
      cleanField(body.message || body.details || body.project_details),
    ]
  );
  notifyAdmin("quote", [
    `Name: ${cleanField(body.name)}`,
    `Email: ${cleanField(body.email)}`,
    `Service: ${cleanField(body.service) || "-"}`,
    `Your Budget (PKR): ${budget || "-"}`,
    `Message: ${cleanField(body.message || body.details || body.project_details)}`,
  ]);
  return result.insertId;
}

const DUPLICATE_APPLICATION_MESSAGE =
  "You have already applied for this position with this email. You can check your application status below.";

function duplicateApplicationError() {
  const error = new Error(DUPLICATE_APPLICATION_MESSAGE);
  error.statusCode = 409;
  return error;
}

export async function submitApplication(body, resumeFile) {
  const requestedTitle = cleanField(body.job_title || body.jobTitle || body.job);
  const rawJobId = body.job_id ?? body.jobId;
  let job = null;
  if (rawJobId !== undefined && rawJobId !== null && /^\d+$/.test(String(rawJobId).trim())) {
    const [rows] = await pool.query(
      "SELECT id, title FROM jobs WHERE id = ? AND LOWER(COALESCE(status, 'Published')) IN ('published', 'open') LIMIT 1",
      [String(rawJobId).trim()]
    );
    job = rows[0] || null;
  } else if (requestedTitle) {
    const [rows] = await pool.query(
      "SELECT id, title FROM jobs WHERE title = ? AND LOWER(COALESCE(status, 'Published')) IN ('published', 'open') LIMIT 1",
      [requestedTitle]
    );
    job = rows[0] || null;
  }
  if (!job) {
    const error = new Error("This position is no longer available. Please choose a current opening.");
    error.statusCode = 400;
    throw error;
  }
  // One application per email per position. Emails are stored trimmed
  // and lowercased, and the lookup lowercases too, so a second apply
  // with different casing or surrounding spaces is still blocked.
  const email = cleanField(body.email).toLowerCase();
  const [existing] = await pool.query(
    "SELECT id FROM job_applications WHERE job_id = ? AND LOWER(TRIM(email)) = ? LIMIT 1",
    [String(job.id), email]
  );
  if (existing.length) throw duplicateApplicationError();
  let result;
  try {
    [result] = await pool.execute(
      `INSERT INTO job_applications
        (job_id, job_title, name, email, phone, resume_url, resume_file, resume_mime, resume_data, cover_letter, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New')`,
      [
        String(job.id), job.title, cleanField(body.name), email,
        cleanField(body.phone) || null,
        cleanField(body.portfolio || body.resume_url || body.linkedin) || null,
        resumeFile ? safeFileName(resumeFile.originalname, "resume") : cleanField(body.resume_file || body.resumeFile) ? safeFileName(body.resume_file || body.resumeFile, "") || null : null,
        resumeFile?.mimetype || null,
        resumeFile?.buffer || null,
        cleanField(body.cover_letter || body.message || body.fit),
      ]
    );
  } catch (error) {
    // The unique key on (job_id, email) catches a duplicate that raced
    // past the check above; report it the same friendly way.
    if (error.code === "ER_DUP_ENTRY") throw duplicateApplicationError();
    throw error;
  }
  notifyAdmin("application", [
    `Name: ${cleanField(body.name)}`,
    `Email: ${email}`,
    `Job: ${job.title}`,
  ]);
  return result.insertId;
}

// Status lookup for applicants: only an exact email and position match
// returns anything, and only the fields the applicant may see.
export async function getApplicationStatus(body) {
  const jobId = cleanField(body?.job_id ?? body?.jobId);
  const email = cleanField(body?.email).toLowerCase();
  const [rows] = await pool.query(
    `SELECT status, job_title, created_at AS applied_at, updated_at
     FROM job_applications
     WHERE job_id = ? AND LOWER(TRIM(email)) = ?
     ORDER BY id DESC
     LIMIT 1`,
    [jobId, email]
  );
  const row = rows[0];
  if (!row) return { found: false };
  const toIso = (value) => (value instanceof Date ? value.toISOString() : value || null);
  return {
    found: true,
    status: row.status || "New",
    job_title: row.job_title || null,
    applied_at: toIso(row.applied_at),
    updated_at: toIso(row.updated_at),
  };
}
