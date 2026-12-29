import pool from "../config/db.js";
import { IMAGE_EXTENSIONS } from "../utils/fileType.js";

// Serves pictures stored in the uploads table. Public on purpose: the
// website itself needs these URLs in <img> tags without any login.
// Only whitelisted image types are ever served inline; anything else
// that somehow reached the table is sent as a download instead. The
// sandboxed CSP and nosniff headers come from securityHeaders.
export async function getFile(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ success: false, error: "Invalid file id" });
  }
  try {
    const [rows] = await pool.query(
      "SELECT mime, data FROM uploads WHERE id = ? LIMIT 1",
      [id]
    );
    if (!rows.length) {
      return res.status(404).json({ success: false, error: "File not found" });
    }
    const file = rows[0];
    if (Object.hasOwn(IMAGE_EXTENSIONS, file.mime)) {
      res.setHeader("Content-Type", file.mime);
      res.setHeader("Content-Disposition", "inline");
    } else {
      res.setHeader("Content-Type", "application/octet-stream");
      res.setHeader("Content-Disposition", "attachment");
    }
    res.setHeader("Content-Length", file.data.length);
    res.setHeader("Cache-Control", "public, max-age=86400");
    return res.send(file.data);
  } catch {
    return res
      .status(500)
      .json({ success: false, error: "Could not load the file" });
  }
}
