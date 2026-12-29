export function formatDate(value: unknown): string {
  if (!value) return "";
  const date = new Date(String(value));
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function formatShortDate(value: unknown): string {
  if (!value) return "";
  const date = new Date(String(value));
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function getInitials(name: unknown): string {
  return String(name || "?")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

const STATUS_STYLES: Record<string, string> = {
  New: "bg-brand-light text-brand ring-brand/25",
  Active: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Open: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Pending: "bg-amber-50 text-amber-700 ring-amber-200",
  Reviewing: "bg-brand-light text-brand ring-brand/25",
  Replied: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Quoted: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Accepted: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Selected: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Rejected: "bg-red-50 text-red-700 ring-red-200",
  Disabled: "bg-red-50 text-red-700 ring-red-200",
  "In Progress": "bg-amber-50 text-amber-700 ring-amber-200",
  Interview: "bg-brand-light text-brand ring-brand/25",
  Shortlisted: "bg-cyan-50 text-cyan-700 ring-cyan-200",
  Live: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Published: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Draft: "bg-paper text-muted ring-line",
  Hidden: "bg-paper text-muted ring-line",
  Archived: "bg-paper text-muted ring-line",
  Closed: "bg-paper text-muted ring-line",
  Read: "bg-paper text-muted ring-line",
  "Not set": "bg-paper text-muted-2 ring-line",
};

export function statusStyle(status: string): string {
  return STATUS_STYLES[status] || "bg-paper text-muted ring-line";
}

export function displayValue(value: unknown): string {
  if (value === null || value === undefined || value === "") return "";
  if (Array.isArray(value)) return value.map((v) => {
    if (v && typeof v === "object") {
      const o = v as Record<string, unknown>;
      const val = o.value ?? o.metric;
      const lab = o.label ?? o.name;
      // Project Results read as "value: label", not raw JSON.
      return val !== undefined && lab !== undefined ? `${String(val)}: ${String(lab)}` : JSON.stringify(v);
    }
    return String(v);
  }).join(", ");
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}
