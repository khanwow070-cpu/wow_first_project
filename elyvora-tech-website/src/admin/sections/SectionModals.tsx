import { useState } from "react";
import { AlertTriangle, Download, ExternalLink, Loader2, Trash2 } from "lucide-react";
import type { AdminRow, ModuleConfig } from "../types";
import { displayValue, formatDate } from "../utils";
import { Modal } from "../components/Modal";
import { FormFields } from "../components/FormFields";
import { StatusPill } from "../components/StatusPill";
import { adminErrorCls } from "../components/fieldStyles";
import { adminApi } from "../api";

type FormProps = {
  config: ModuleConfig;
  row: AdminRow | "new" | null;
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
  onSave: () => void;
  onClose: () => void;
  saving: boolean;
  error: string;
  fieldErrors?: Record<string, string>;
};

const cancelCls =
  "min-h-11 rounded-xl border border-line px-5 py-2.5 text-sm font-semibold text-muted transition hover:bg-paper hover:text-charcoal disabled:cursor-not-allowed disabled:opacity-60";

export function SectionFormModal({ config, row, values, onChange, onSave, onClose, saving, error, fieldErrors }: FormProps) {
  const isNew = row === "new";
  return (
    <Modal open={row !== null} onClose={onClose} wide title={`${isNew ? "Add" : "Edit"} ${config.singular}`} sub={isNew ? `Create a new ${config.singular.toLowerCase()}` : `Update this ${config.singular.toLowerCase()}`}>
      <form
        noValidate
        className="px-5 py-5 sm:px-6"
        onSubmit={(e) => { e.preventDefault(); onSave(); }}
      >
        {/* Keyed by record so editor state (blog blocks, touched
            fields) never carries over from the previous record. */}
        <FormFields key={isNew ? "new" : String((row as AdminRow)?.id ?? "edit")} fields={config.fields} values={values} onChange={onChange} errors={fieldErrors} />
        {error && <p role="alert" className={`mt-4 ${adminErrorCls}`}>{error}</p>}
        <div className="sticky bottom-0 -mx-5 mt-6 flex flex-col-reverse gap-2.5 border-t border-line bg-white/95 px-5 py-4 backdrop-blur sm:-mx-6 sm:flex-row sm:justify-end sm:px-6">
          <button type="button" onClick={onClose} disabled={saving} className={cancelCls}>Cancel</button>
          <button type="submit" disabled={saving} className="btn-primary flex min-h-11 items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60">
            {saving && <Loader2 className="h-4 w-4 animate-spin" />} {saving ? "Saving" : isNew ? `Add ${config.singular}` : "Save Changes"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

const WIDE_KEYS = new Set([
  "content", "description", "long_description", "short_description", "message",
  "cover_letter", "bio", "excerpt", "requirements", "image", "photo",
]);

function ViewValue({ fieldKey, value, row }: { fieldKey: string; value: unknown; row?: AdminRow }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [downloadError, setDownloadError] = useState("");
  const text = displayValue(value);
  if (fieldKey === "resume_file") {
    if (!text) return <span className="text-muted-2">Not provided</span>;
    if (!row?.has_resume || row.id === undefined) return <>{text}</>;
    return (
      <span className="inline-flex flex-wrap items-center gap-3">
        <span className="break-all">{text}</span>
        <button type="button" onClick={() => { setDownloadError(""); adminApi.downloadApplicationResume(row.id as number | string, text).catch((cause) => setDownloadError(cause instanceof Error ? cause.message : "Resume download failed.")); }} className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-[12.5px] font-bold text-white transition hover:bg-ink">
          <Download className="h-3.5 w-3.5" /> Download Resume
        </button>
        {downloadError && <span role="alert" className="break-words text-[12.5px] font-semibold text-red-600">{downloadError}</span>}
      </span>
    );
  }
  if (!text) return <span className="text-muted-2">Not provided</span>;
  if (fieldKey === "status") return <StatusPill status={text} />;
  if ((fieldKey === "image" || fieldKey === "photo") && !imgFailed) {
    return (
      <img
        src={text}
        alt=""
        onError={() => setImgFailed(true)}
        className="max-h-72 w-full rounded-xl bg-paper object-contain ring-1 ring-line"
      />
    );
  }
  if (/^https?:\/\//i.test(text)) {
    return (
      <a href={text} target="_blank" rel="noopener noreferrer" className="inline-flex max-w-full items-center gap-1.5 break-all font-semibold text-brand hover:underline">
        <span className="min-w-0">{text}</span>
        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
      </a>
    );
  }
  if (fieldKey.includes("email")) {
    return <a href={`mailto:${text}`} className="break-all font-semibold text-brand hover:underline">{text}</a>;
  }
  return <>{text}</>;
}

export function SectionViewModal({ config, row, onClose }: { config: ModuleConfig; row: AdminRow | null; onClose: () => void }) {
  // Show the picture first when the record has one, even if the module
  // config does not list it among the view fields.
  const imageValue = row ? displayValue(row.image ?? row.photo) : "";
  const hasImageField = config.viewFields.some((f) => f.key === "image" || f.key === "photo");
  return (
    <Modal open={row !== null} onClose={onClose} wide title={`${config.singular} Details`}>
      {row && (
        <>
          <dl className="grid gap-x-8 gap-y-5 px-5 py-5 sm:grid-cols-2 sm:px-6">
            {imageValue && !hasImageField && (
              <div className="sm:col-span-2">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-muted">Image</dt>
                <dd className="mt-1.5"><ViewValue fieldKey="image" value={imageValue} row={row} /></dd>
              </div>
            )}
            {config.viewFields.map((f) => (
              <div key={f.key} className={WIDE_KEYS.has(f.key) ? "sm:col-span-2" : "min-w-0"}>
                <dt className="text-[11px] font-bold uppercase tracking-wider text-muted">{f.label}</dt>
                <dd className="mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed text-charcoal/85">
                  {f.key.includes("_at") ? (formatDate(row[f.key]) || "Not provided") : <ViewValue fieldKey={f.key} value={row[f.key]} row={row} />}
                </dd>
              </div>
            ))}
          </dl>
          <div className="flex justify-end border-t border-line px-5 py-4 sm:px-6">
            <button type="button" onClick={onClose} className={`${cancelCls} w-full sm:w-auto`}>Close</button>
          </div>
        </>
      )}
    </Modal>
  );
}

type DeleteProps = {
  config: ModuleConfig;
  row: AdminRow | null;
  onConfirm: () => void;
  onClose: () => void;
  deleting: boolean;
};

export function SectionDeleteModal({ config, row, onConfirm, onClose, deleting }: DeleteProps) {
  const name = row ? displayValue(row.name ?? row.title ?? row.subject ?? `#${row.id}`) : "";
  return (
    <Modal open={row !== null} onClose={onClose} title={`Delete ${config.singular}?`}>
      <div className="px-5 py-5 sm:px-6">
        <div className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
          <p className="min-w-0 break-words text-sm leading-relaxed text-red-700">
            This will permanently delete <span className="font-bold">{name}</span>. This action cannot be undone.
          </p>
        </div>
        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} disabled={deleting} className={cancelCls}>Cancel</button>
          <button type="button" onClick={onConfirm} disabled={deleting} className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60">
            {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />} {deleting ? "Deleting" : "Delete"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
