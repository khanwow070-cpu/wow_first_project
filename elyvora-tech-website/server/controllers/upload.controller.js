import multer from "multer";
import pool from "../config/db.js";
import env from "../config/env.js";
import {
  sniffImageType,
  sanitizeSvg,
  IMAGE_EXTENSIONS,
  hasAllowedExtension,
  safeFileName,
} from "../utils/fileType.js";

// Pictures are stored inside the database itself (uploads table), so a
// backup of the database carries every image with it. No separate
// uploads folder to lose. There is no filesystem path involved, so
// path traversal does not apply; the stored name is still reduced to
// a bare file name.

const ALLOWED_TYPES = new Set(Object.keys(IMAGE_EXTENSIONS));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1, fields: 5, fieldSize: 16 * 1024, parts: 10 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_TYPES.has(file.mimetype) && hasAllowedExtension(file.originalname, IMAGE_EXTENSIONS[file.mimetype])) {
      return cb(null, true);
    }
    return cb(new Error("Only image files are allowed (JPG, PNG, WebP, GIF, SVG)"));
  },
});

// The returned URL is stored in content and shown to every visitor,
// so it must not be built from an arbitrary Host header. Prefer the
// configured API_PUBLIC_URL; otherwise accept loopback/LAN hosts and
// hosts from ALLOWED_ORIGINS, and fall back to a relative path.
function fileUrl(req, id) {
  if (env.apiPublicUrl) return `${env.apiPublicUrl}/api/files/${id}`;
  const host = String(req.get("host") || "");
  const hostname = host.replace(/:\d+$/, "").replace(/^\[|\]$/g, "").toLowerCase();
  const allowedHosts = new Set(
    env.allowedOrigins.map((origin) => {
      try { return new URL(origin).hostname.toLowerCase(); } catch { return ""; }
    })
  );
  const isLocalOrLan =
    hostname === "localhost" || hostname === "::1" ||
    /^127\.\d+\.\d+\.\d+$/.test(hostname) ||
    /^192\.168\.\d+\.\d+$/.test(hostname) ||
    /^10\.\d+\.\d+\.\d+$/.test(hostname) ||
    /^172\.(1[6-9]|2\d|3[01])\.\d+\.\d+$/.test(hostname);
  if (host && (isLocalOrLan || allowedHosts.has(hostname))) {
    return `${req.protocol}://${host}/api/files/${id}`;
  }
  return `/api/files/${id}`;
}

export function uploadImage(req, res) {
  upload.single("image")(req, res, async (err) => {
    if (err) {
      const message =
        err.code === "LIMIT_FILE_SIZE"
          ? "Image is too large. Maximum size is 5 MB."
          : "Only image files are allowed (JPG, PNG, WebP, GIF, SVG)";
      return res.status(400).json({ success: false, error: message });
    }
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, error: "No image file received" });
    }
    // Declared type and extension can be faked; the bytes must agree.
    const sniffed = sniffImageType(req.file.buffer);
    if (!sniffed || sniffed !== req.file.mimetype) {
      return res.status(400).json({
        success: false,
        error: "That file is not a real JPG, PNG, WebP, GIF or SVG image.",
      });
    }
    // SVG can carry script; strip it before storage. The file route
    // also serves SVGs under a sandboxed CSP.
    const data = sniffed === "image/svg+xml" ? sanitizeSvg(req.file.buffer) : req.file.buffer;
    try {
      const [result] = await pool.query(
        "INSERT INTO uploads (name, mime, size, data) VALUES (?, ?, ?, ?)",
        [safeFileName(req.file.originalname, "image"), sniffed, data.length, data]
      );
      return res.status(201).json({ success: true, url: fileUrl(req, result.insertId), id: result.insertId });
    } catch {
      return res
        .status(500)
        .json({ success: false, error: "Could not save the image" });
    }
  });
}
