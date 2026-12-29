// Content sniffing for uploads. The browser-supplied mimetype and the
// file name are both attacker-controlled, so the real type is decided
// from the file bytes (magic numbers) and must agree with both.

function startsWith(buffer, bytes, offset = 0) {
  if (!buffer || buffer.length < offset + bytes.length) return false;
  return bytes.every((byte, i) => buffer[offset + i] === byte);
}

function ascii(buffer, start, length) {
  if (!buffer || buffer.length < start + length) return "";
  return buffer.toString("ascii", start, start + length);
}

// Returns the sniffed image mime type, or "" when the bytes are not a
// supported image. SVG is text, so it is recognised by its root tag.
export function sniffImageType(buffer) {
  if (startsWith(buffer, [0xff, 0xd8, 0xff])) return "image/jpeg";
  if (startsWith(buffer, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "image/png";
  const gif = ascii(buffer, 0, 6);
  if (gif === "GIF87a" || gif === "GIF89a") return "image/gif";
  if (ascii(buffer, 0, 4) === "RIFF" && ascii(buffer, 8, 4) === "WEBP") return "image/webp";
  const text = buffer.toString("utf8", 0, Math.min(buffer.length, 4096)).trimStart();
  if (/^(<\?xml[^>]*\?>\s*)?(<!--[\s\S]*?-->\s*)*<svg[\s>]/i.test(text)) return "image/svg+xml";
  return "";
}

export const IMAGE_EXTENSIONS = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/webp": [".webp"],
  "image/gif": [".gif"],
  "image/svg+xml": [".svg"],
};

// Strips anything that could run script from an SVG before it is
// stored: script/foreignObject elements, event-handler attributes and
// javascript:/data: links. This is defence in depth; the file route
// also serves SVGs under a sandboxed CSP (middleware/securityHeaders).
export function sanitizeSvg(buffer) {
  let svg = buffer.toString("utf8");
  svg = svg.replace(/<\s*(script|foreignObject|iframe|object|embed|link|meta|base|form)\b[\s\S]*?(?:<\/\s*\1\s*>|\/>)/gi, "");
  svg = svg.replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");
  svg = svg.replace(/\s(?:href|xlink:href|src)\s*=\s*("\s*(?:javascript|data|vbscript):[^"]*"|'\s*(?:javascript|data|vbscript):[^']*')/gi, "");
  svg = svg.replace(/url\(\s*['"]?\s*(?:javascript|data):[^)]*\)/gi, "none");
  svg = svg.replace(/<!DOCTYPE[^>]*(\[[^\]]*\])?>/gi, "");
  return Buffer.from(svg, "utf8");
}

// Returns the sniffed resume mime type, or "" when unsupported.
export function sniffResumeType(buffer) {
  if (ascii(buffer, 0, 5) === "%PDF-") return "application/pdf";
  // Legacy .doc is an OLE compound file.
  if (startsWith(buffer, [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1])) {
    return "application/msword";
  }
  // .docx is a ZIP archive; the extension/mimetype agreement check in
  // the route narrows this to Word documents.
  if (startsWith(buffer, [0x50, 0x4b, 0x03, 0x04])) {
    return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  }
  return "";
}

export const RESUME_EXTENSIONS = {
  "application/pdf": [".pdf"],
  "application/msword": [".doc"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
};

// A stored file name must never carry a path. Keep the base name only,
// with a conservative character set, capped in length.
export function safeFileName(name, fallback = "file") {
  const base = String(name || "").split(/[\\/]/).pop() || "";
  const cleaned = base.replace(/[^a-zA-Z0-9._-]/g, "_").replace(/^\.+/, "").slice(0, 200);
  return cleaned || fallback;
}

export function hasAllowedExtension(fileName, extensions) {
  const lower = String(fileName || "").toLowerCase();
  return extensions.some((ext) => lower.endsWith(ext));
}
