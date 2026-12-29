import { useEffect, useRef, useState } from "react";
import { AlertCircle, Image as ImageIcon, Loader2, Upload, X } from "lucide-react";
import { adminApi } from "../api";
import { cn } from "../../lib/cn";
import { adminInputCls, adminLabelCls } from "./fieldStyles";

type Props = {
  label: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
};

export function ImageUploadField({ label, required, value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [previewFailed, setPreviewFailed] = useState(false);

  useEffect(() => { setPreviewFailed(false); }, [value]);

  async function handleFile(file: File | undefined) {
    if (!file || busy) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const url = await adminApi.upload(file);
      onChange(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed. Please try again.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  const showPreview = Boolean(value) && !previewFailed;

  return (
    <div>
      <span className={adminLabelCls}>
        {label}
        {required && <span className="text-brand" aria-hidden="true"> *</span>}
      </span>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); void handleFile(e.dataTransfer.files?.[0]); }}
        className={cn(
          "relative flex h-36 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed bg-paper transition",
          dragOver ? "border-brand bg-brand-light" : "border-line"
        )}
      >
        {showPreview ? (
          <>
            <img src={value} alt="" onError={() => setPreviewFailed(true)} className="h-full w-full object-contain" />
            <button
              type="button"
              title="Remove image"
              aria-label="Remove image"
              onClick={() => onChange("")}
              className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-lg bg-ink/70 text-white transition hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X className="h-4 w-4" />
            </button>
          </>
        ) : (
          <button
            type="button"
            disabled={busy}
            onClick={() => inputRef.current?.click()}
            className="flex h-full w-full flex-col items-center justify-center px-4 text-center transition hover:bg-brand-light/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/40 disabled:opacity-60"
          >
            <ImageIcon className="h-8 w-8 text-muted" />
            <span className="mt-2 text-xs font-medium leading-relaxed text-muted">
              {previewFailed
                ? "This image could not be loaded. Upload a new one or paste a different URL below."
                : "Drag and drop an image here, or click to choose one."}
            </span>
          </button>
        )}
        {busy && (
          <div role="status" className="absolute inset-0 flex items-center justify-center gap-2 bg-white/85 text-sm font-semibold text-charcoal/80">
            <Loader2 className="h-4 w-4 animate-spin text-brand" /> Uploading image
          </div>
        )}
      </div>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => void handleFile(e.target.files?.[0])} />
        <button
          type="button"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
          className="btn-primary flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Upload className="h-4 w-4" /> {value ? "Change image" : "Upload image"}
        </button>
        <input
          type="url"
          aria-label={`${label} URL`}
          className={cn(adminInputCls, "min-w-0 flex-1")}
          value={value}
          placeholder="Or paste an image URL"
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
      {error && (
        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {error}
        </p>
      )}
    </div>
  );
}
