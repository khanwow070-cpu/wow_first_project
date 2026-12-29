// Small helpers shared by repositories and services for turning admin /
// form payloads into safe database values and back.

export function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 170);
}

export function cleanField(value) {
  if (value === undefined || value === null) return "";
  // Strip NUL and other control characters (keeping tab/newline for
  // message bodies) so stored text cannot smuggle terminal escapes or
  // header-injection bytes into logs, emails or the admin panel.
  return String(value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

// Mirrors the frontend email rule (src/admin/validation.ts): a real
// TLD of at least two characters, and the RFC length ceiling.
export function isPlausibleEmail(value) {
  const email = String(value || "");
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

// A stored link may only be http(s), a site-relative path, or (for
// image fields) a raster data URL. javascript:, data:text/html and
// protocol-relative //evil.example links are rejected so saved
// content cannot become a stored-XSS or open-redirect vector when the
// website renders it as href/src.
export function isSafeLink(value, { allowRelative = true, allowDataImage = false } = {}) {
  const link = String(value || "").trim();
  if (!link) return true;
  if (allowDataImage && /^data:image\/(png|jpeg|webp|gif);base64,[a-z0-9+/=\s]+$/i.test(link)) {
    return link.length <= 4_500_000;
  }
  if (allowRelative && (link.startsWith("/") && !link.startsWith("//"))) return true;
  if (allowRelative && link.startsWith("#")) return true;
  try {
    const url = new URL(link);
    return (url.protocol === "http:" || url.protocol === "https:") && !url.username && !url.password;
  } catch {
    return false;
  }
}

// List-type columns are stored as JSON. The admin form sends arrays, but
// accept comma-separated strings too so older clients keep working.
export function toJsonValue(value) {
  if (value === undefined) return undefined;
  if (value === null || value === "") return JSON.stringify([]);
  if (Array.isArray(value)) return JSON.stringify(value);
  if (typeof value === "object") return JSON.stringify(value);
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed) || (parsed && typeof parsed === "object")) {
        return JSON.stringify(parsed);
      }
    } catch {
      // not JSON; fall through to comma-splitting
    }
    return JSON.stringify(
      value.split(",").map((s) => s.trim()).filter(Boolean)
    );
  }
  return JSON.stringify([String(value)]);
}

export function toBoolInt(value) {
  if (value === undefined) return undefined;
  return value === true || value === 1 || value === "1" || value === "true" ? 1 : 0;
}

export function toNumberOrNull(value) {
  if (value === undefined) return undefined;
  if (value === null || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

// mysql2 already parses JSON columns, but rows that came back as strings
// (older drivers, views) are normalised here so the API always returns
// real arrays/objects for JSON fields.
export function parseRowJson(row, jsonFields) {
  if (!row) return row;
  for (const field of jsonFields) {
    const value = row[field];
    if (typeof value === "string") {
      try {
        row[field] = JSON.parse(value);
      } catch {
        row[field] = value
          ? value.split(",").map((s) => s.trim()).filter(Boolean)
          : [];
      }
    } else if (value === null || value === undefined) {
      row[field] = field === "social_links" ? null : [];
    }
  }
  return row;
}
