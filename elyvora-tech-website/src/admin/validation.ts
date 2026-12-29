import type { FieldConfig } from "./types";

export type ValidateKind = "name" | "phone" | "email" | "url" | "date" | "year" | "slug" | "rating" | "percent" | "integer" | "number";

export function kindOf(field: FieldConfig): ValidateKind | undefined {
  if (field.validate) return field.validate;
  if (field.type === "email") return "email";
  if (field.type === "url") return "url";
  if (field.type === "date") return "date";
  if (field.type === "tel" || field.name === "phone") return "phone";
  if (field.name === "year") return "year";
  if (field.name === "slug") return "slug";
  if (field.name === "rating") return "rating";
  if (field.name === "level") return "percent";
  if (field.type === "number") return "number";
  return undefined;
}

// Block characters that can never belong in the field while typing, so
// 123 cannot be entered in a name box and letters cannot be entered in
// a phone, year or slug box. Pasted invalid text is cleaned the same way.
export function sanitizeField(field: FieldConfig, value: string): string {
  switch (kindOf(field)) {
    case "name":
      return value.replace(/[^\p{L}\s.'-]/gu, "");
    case "phone":
      return value.replace(/[^0-9+()\- ]/g, "").slice(0, 20);
    case "year":
      return value.replace(/\D/g, "").slice(0, 4);
    case "slug":
      return value.toLowerCase().replace(/[^a-z0-9-]/g, "");
    case "rating":
    case "percent":
    case "integer":
      return value.replace(/[^\d-]/g, "");
    default:
      return value;
  }
}

export function validateField(field: FieldConfig, raw: string): string {
  const value = (raw ?? "").trim();
  const label = field.label;
  if (field.type === "blocks") {
    let blocks: unknown[] = [];
    try { blocks = value ? JSON.parse(value) : []; } catch { return "Article content is not valid. Please rebuild the blocks."; }
    const meaningful = (Array.isArray(blocks) ? blocks : []).filter((b) => {
      const block = b as Record<string, unknown>;
      return block.type === "image" ? Boolean(block.src) : block.type === "list" ? Array.isArray(block.items) && block.items.some((i) => String(i).trim()) : Boolean(String(block.text || "").trim());
    });
    return meaningful.length ? "" : "Add at least one heading or paragraph with text before saving.";
  }
  if (!value) return field.required ? `${label} is required.` : "";
  if (field.type === "image") {
    if (value.startsWith("/") || value.startsWith("data:image/")) return "";
    try {
      const url = new URL(value);
      return url.protocol === "http:" || url.protocol === "https:" ? "" : `${label} link must start with https://.`;
    } catch {
      return `${label} must be an uploaded image or a valid https:// image link.`;
    }
  }
  switch (kindOf(field)) {
    case "name":
      return /^[\p{L}][\p{L}\s.'-]*$/u.test(value) ? "" : `${label} can contain letters and spaces only. Numbers are not allowed.`;
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? "" : `Enter a valid email address in ${label}.`;
    case "url": {
      try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:" ? "" : `${label} must start with https:// or http://.`;
      } catch {
        return `Enter a valid link in ${label}, starting with https://.`;
      }
    }
    case "phone": {
      const digits = value.replace(/\D/g, "");
      return /^[+()\- 0-9]+$/.test(value) && digits.length >= 7 && digits.length <= 15
        ? ""
        : `${label} must be a valid phone number with 7 to 15 digits.`;
    }
    case "date": {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return `${label} must be a valid date. Pick it from the calendar.`;
      const [y, m, d] = value.split("-").map(Number);
      const date = new Date(y, m - 1, d);
      return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d
        ? "" : `${label} must be a real calendar date.`;
    }
    case "year": {
      const year = Number(value);
      return /^\d{4}$/.test(value) && year >= 1900 && year <= 2100 ? "" : `${label} must be a 4 digit year, for example 2026.`;
    }
    case "slug":
      return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) ? "" : `${label} can contain small letters, numbers and hyphens only.`;
    case "rating": {
      const n = Number(value);
      return Number.isInteger(n) && n >= 1 && n <= 5 ? "" : `${label} must be a whole number from 1 to 5.`;
    }
    case "percent": {
      const n = Number(value);
      return Number.isFinite(n) && n >= 0 && n <= 100 ? "" : `${label} must be a number from 0 to 100.`;
    }
    case "integer":
    case "number": {
      const n = Number(value);
      if (!Number.isFinite(n)) return `${label} must be a number. Letters are not allowed.`;
      if (kindOf(field) === "integer" && !Number.isInteger(n)) return `${label} must be a whole number.`;
      if (field.min !== undefined && n < field.min) return `${label} must be at least ${field.min}.`;
      if (field.max !== undefined && n > field.max) return `${label} must be at most ${field.max}.`;
      return "";
    }
    default:
      return "";
  }
}

export function validateFields(fields: FieldConfig[], values: Record<string, string>): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const field of fields) {
    const error = validateField(field, values[field.name] ?? "");
    if (error) errors[field.name] = error;
  }
  return errors;
}

export const isValidName = (value: string) => /^[\p{L}][\p{L}\s.'-]*$/u.test(value.trim());
export const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
export const isValidPhone = (value: string) => {
  const digits = value.replace(/\D/g, "");
  return /^[+()\- 0-9]+$/.test(value.trim()) && digits.length >= 7 && digits.length <= 15;
};
export const isValidUrl = (value: string) => {
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch { return false; }
};
export const sanitizeName = (value: string) => value.replace(/[^\p{L}\s.'-]/gu, "");
export const sanitizePhone = (value: string) => value.replace(/[^0-9+()\- ]/g, "").slice(0, 20);
