import { createRepository } from "../repositories/crud.js";
import { missingFields, validatePayload } from "../middleware/validate.js";
import { logActivity } from "../utils/activity.js";
import pool from "../config/db.js";
import { RESUME_EXTENSIONS, safeFileName } from "../utils/fileType.js";

// Record ids are numeric; anything else is a plain 404, never a
// database comparison against a crafted string.
function validId(req, res) {
  if (/^\d+$/.test(String(req.params.id))) return true;
  res.status(404).json({ error: "Record not found" });
  return false;
}

function labelOf(row) {
  if (!row) return "";
  return String(row.title || row.name || row.subject || row.position || (row.id ? `#${row.id}` : "")).slice(0, 200);
}

// Builds the five CRUD handlers for one content module from its config.
// Successful adds, edits and deletes are written to the activity log so
// the Super Admin can see who changed what.
export function makeModuleController(config, moduleKey) {
  const repo = createRepository(config);
  const module = moduleKey || config.table;
  const log = (req, action, row) =>
    logActivity({ adminId: req.admin?.id, adminName: req.admin?.email, action, module, detail: labelOf(row) });

  async function list(req, res, next) {
    try {
      res.json(await repo.list(req.query.q));
    } catch (error) {
      next(error);
    }
  }

  async function getOne(req, res, next) {
    if (!validId(req, res)) return undefined;
    try {
      const row = await repo.getById(req.params.id);
      if (!row) return res.status(404).json({ error: "Record not found" });
      return res.json(row);
    } catch (error) {
      return next(error);
    }
  }

  async function create(req, res, next) {
    try {
      const missing = missingFields(req.body || {}, config.required || []);
      if (missing.length) {
        return res.status(400).json({
          error: `Missing required field(s): ${missing.join(", ")}`,
        });
      }
      const invalid = validatePayload(config, req.body || {});
      if (invalid) return res.status(400).json({ error: invalid });
      const row = await repo.create(req.body || {});
      await log(req, "create", row);
      return res.status(201).json(row);
    } catch (error) {
      return next(error);
    }
  }

  async function update(req, res, next) {
    if (!validId(req, res)) return undefined;
    try {
      // A required field sent empty would blank the record; reject it.
      // Fields not sent at all (status-only updates) stay untouched.
      const blankRequired = (config.required || []).filter(
        (field) => req.body?.[field] !== undefined && String(req.body[field] ?? "").trim() === ""
      );
      if (blankRequired.length) {
        return res.status(400).json({ error: `Missing required field(s): ${blankRequired.join(", ")}` });
      }
      const invalid = validatePayload(config, req.body || {});
      if (invalid) return res.status(400).json({ error: invalid });
      const row = await repo.update(req.params.id, req.body || {});
      if (!row) return res.status(404).json({ error: "Record not found" });
      await log(req, "update", row);
      return res.json(row);
    } catch (error) {
      return next(error);
    }
  }

  async function remove(req, res, next) {
    if (!validId(req, res)) return undefined;
    try {
      const existing = await repo.getById(req.params.id);
      const deleted = await repo.remove(req.params.id);
      if (!deleted) return res.status(404).json({ error: "Record not found" });
      await log(req, "delete", existing);
      return res.json({ success: true });
    } catch (error) {
      return next(error);
    }
  }

  return { list, getOne, create, update, remove };
}

export async function downloadApplicationResume(req, res, next) {
  if (!validId(req, res)) return undefined;
  try {
    const [rows] = await pool.query(
      "SELECT resume_file, resume_mime, resume_data FROM job_applications WHERE id = ? LIMIT 1",
      [req.params.id]
    );
    const row = rows[0];
    if (!row?.resume_data?.length) return res.status(404).json({ error: "Resume file not found" });
    const filename = safeFileName(row.resume_file, "resume.pdf");
    // Only the three resume types are served under their own mime;
    // anything else stored in the row downloads as opaque bytes.
    const mime = Object.hasOwn(RESUME_EXTENSIONS, row.resume_mime)
      ? row.resume_mime
      : "application/octet-stream";
    res.setHeader("Content-Type", mime);
    res.setHeader("Content-Security-Policy", "default-src 'none'; sandbox");
    res.setHeader("Content-Length", row.resume_data.length);
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.setHeader("Cache-Control", "private, no-store");
    return res.send(row.resume_data);
  } catch (error) {
    return next(error);
  }
}
