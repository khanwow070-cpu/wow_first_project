import { useCallback, useEffect, useMemo, useState } from "react";
import type { AdminRow, ModuleConfig } from "../types";
import { adminApi } from "../api";
import { displayValue } from "../utils";
import { TableCard } from "../components/TableCard";
import { DataTable } from "../components/DataTable";
import { EmptyState, ErrorState, LoadingState } from "../components/SectionState";
import { SectionDeleteModal, SectionFormModal, SectionViewModal } from "./SectionModals";
import { AlertCircle, X } from "lucide-react";
import { validateFields } from "../validation";

function rowToForm(config: ModuleConfig, row: AdminRow | null): Record<string, string> {
  const values: Record<string, string> = {};
  for (const field of config.fields) {
    let raw = row?.[field.name];
    if (field.type === "blocks" && row) {
      // Prefer structured blocks. Legacy posts with plain content are
      // converted to paragraph and heading blocks for editing.
      if (Array.isArray(raw) && raw.length) { values[field.name] = JSON.stringify(raw); continue; }
      if (typeof raw === "string" && raw.trim().startsWith("[")) { values[field.name] = raw; continue; }
      const content = typeof row.content === "string" ? row.content.trim() : "";
      if (content) {
        const blocks = content.split(/\n\s*\n/).map((chunk, i) => {
          const text = chunk.trim();
          return text.startsWith("## ")
            ? { id: `legacy-${i}`, type: "heading", text: text.slice(3).trim(), level: 2, items: [], src: "", caption: "" }
            : { id: `legacy-${i}`, type: "paragraph", text, level: 2, items: [], src: "", caption: "" };
        }).filter((b) => b.text);
        values[field.name] = JSON.stringify(blocks);
        continue;
      }
      raw = "";
    }
    // List fields edit one item per line, so an item containing a
    // comma (a responsibility, a benefit) survives an edit intact.
    // Value and label objects (project Results) edit as "value: label"
    // so saving an existing project does not wipe them.
    if (Array.isArray(raw)) values[field.name] = raw.map((v) => {
      if (v && typeof v === "object") {
        const o = v as Record<string, unknown>;
        const val = o.value ?? o.metric;
        const lab = o.label ?? o.name;
        return val !== undefined && lab !== undefined ? `${String(val)}: ${String(lab)}` : "";
      }
      return String(v);
    }).filter(Boolean).join("\n");
    else if (raw === null || raw === undefined || typeof raw === "object") values[field.name] = field.defaultValue ?? "";
    else values[field.name] = field.type === "date" ? String(raw).slice(0, 10) : String(raw);
    if (!values[field.name] && field.defaultValue) values[field.name] = field.defaultValue;
  }
  return values;
}

function formToPayload(config: ModuleConfig, values: Record<string, string>): Record<string, unknown> {
  const payload: Record<string, unknown> = {};
  for (const field of config.fields) {
    const raw = (values[field.name] ?? "").trim();
    if (field.type === "blocks") {
      let blocks: unknown[] = [];
      try { blocks = raw ? JSON.parse(raw) : []; } catch { blocks = []; }
      const cleaned: Record<string, unknown>[] = (Array.isArray(blocks) ? blocks : []).map((b) => {
        const block = b as Record<string, unknown>;
        const out: Record<string, unknown> = { ...block, items: Array.isArray(block.items) ? block.items.map((i) => String(i).trim()).filter(Boolean) : [] };
        return out;
      }).filter((b) => b.type === "image" ? Boolean(b.src) : b.type === "list" ? (b.items as string[]).length > 0 : Boolean(String(b.text || "").trim()));
      payload[field.name] = cleaned;
      // Keep a plain text mirror in content for search and older readers.
      payload.content = cleaned.map((b) => b.type === "heading" ? `## ${b.text}` : b.type === "list" ? (b.items as string[]).join("\n") : String(b.text || "")).filter(Boolean).join("\n\n");
    }
    else if (field.type === "list") payload[field.name] = raw ? (raw.includes("\n") ? raw.split("\n") : raw.split(",")).map((s) => s.trim()).filter(Boolean) : [];
    else if (field.type === "number") payload[field.name] = raw === "" ? null : Number(raw);
    else payload[field.name] = raw;
  }
  return payload;
}

export function GenericSection({ config }: { config: ModuleConfig }) {
  const [rows, setRows] = useState<AdminRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [query, setQuery] = useState("");
  const [formRow, setFormRow] = useState<AdminRow | "new" | null>(null);
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [viewRow, setViewRow] = useState<AdminRow | null>(null);
  const [deleteRow, setDeleteRow] = useState<AdminRow | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      setRows(await adminApi.list(config.endpoint));
    } catch (cause) {
      setLoadError(cause instanceof Error ? cause.message : "Failed to load data.");
    } finally {
      setLoading(false);
    }
  }, [config.endpoint]);

  useEffect(() => { load(); }, [load]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) => Object.values(row).some((v) => displayValue(v).toLowerCase().includes(q)));
  }, [rows, query]);

  function openAdd() {
    setActionError("");
    setFormValues(rowToForm(config, null));
    setFormError("");
    setFieldErrors({});
    setFormRow("new");
  }
  function openEdit(row: AdminRow) {
    setActionError("");
    setFormValues(rowToForm(config, row));
    setFormError("");
    setFieldErrors({});
    setFormRow(row);
  }

  async function save() {
    if (formRow === null || saving) return;
    const errors = validateFields(config.fields, formValues);
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      setFormError("Please fix the highlighted fields before saving.");
      return;
    }
    setSaving(true);
    setFormError("");
    try {
      const payload = formToPayload(config, formValues);
      if (formRow === "new") await adminApi.create(config.endpoint, payload);
      else if (formRow.id !== undefined) await adminApi.update(config.endpoint, formRow.id, payload);
      setFormRow(null);
      await load();
    } catch (cause) {
      setFormError(cause instanceof Error ? cause.message : "Could not save. Is the backend running?");
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteRow || deleteRow.id === undefined || deleting) return;
    setDeleting(true);
    try {
      await adminApi.remove(config.endpoint, deleteRow.id);
      setDeleteRow(null);
      await load();
    } catch (cause) {
      setActionError(cause instanceof Error ? cause.message : "Delete failed. The backend could not complete the request.");
    } finally {
      setDeleting(false);
    }
  }

  async function changeStatus(row: AdminRow, status: string) {
    if (row.id === undefined) return;
    setRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, status } : r)));
    try {
      await adminApi.update(config.endpoint, row.id, { status });
    } catch {
      setActionError("Status update failed. Change reverted.");
      await load();
    }
  }

  function exportCsv() {
    const headers = config.columns.map((c) => c.label);
    const lines = filtered.map((row) =>
      config.columns.map((c) => `"${displayValue(row[c.key]).replace(/"/g, '""')}"`).join(",")
    );
    const headerLine = headers.map((h) => `"${h.replace(/"/g, '""')}"`).join(",");
    const blob = new Blob(["\uFEFF" + [headerLine, ...lines].join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${config.module}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      {actionError && (
        <div role="alert" className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p className="min-w-0 flex-1 leading-relaxed">{actionError}</p>
          <button type="button" onClick={() => setActionError("")} aria-label="Dismiss message" className="-m-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition hover:bg-red-100">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
      <TableCard
        title={config.title}
        sub={`${rows.length} total`}
        search={query}
        onSearch={setQuery}
        searchPlaceholder={config.searchPlaceholder}
        actionLabel={config.readonly ? undefined : `Add ${config.singular}`}
        onAction={openAdd}
        onExport={config.exportCsv ? exportCsv : undefined}
        footerText={`Showing ${filtered.length} of ${rows.length} items`}
      >
        {loading ? (
          <LoadingState label={`Loading ${config.title.toLowerCase()}…`} />
        ) : loadError ? (
          <ErrorState message={loadError} onRetry={load} />
        ) : filtered.length === 0 ? (
          <EmptyState text={query ? "No results match your search." : config.emptyText} />
        ) : (
          <DataTable
            columns={config.columns}
            rows={filtered}
            statuses={config.statuses}
            onView={setViewRow}
            onEdit={config.readonly ? undefined : openEdit}
            onDelete={setDeleteRow}
            onStatusChange={config.statuses ? changeStatus : undefined}
          />
        )}
      </TableCard>

      <SectionFormModal
        config={config}
        row={formRow}
        values={formValues}
        onChange={(name, value) => {
          setFormValues((prev) => ({ ...prev, [name]: value }));
          setFieldErrors((prev) => {
            if (!prev[name]) return prev;
            const next = { ...prev };
            delete next[name];
            return next;
          });
        }}
        fieldErrors={fieldErrors}
        onSave={save}
        onClose={() => setFormRow(null)}
        saving={saving}
        error={formError}
      />
      <SectionViewModal config={config} row={viewRow} onClose={() => setViewRow(null)} />
      <SectionDeleteModal config={config} row={deleteRow} onConfirm={confirmDelete} onClose={() => setDeleteRow(null)} deleting={deleting} />
    </div>
  );
}
