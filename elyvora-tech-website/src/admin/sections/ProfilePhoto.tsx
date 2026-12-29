import { useRef, useState } from "react";
import { Camera, Check, Loader2, Trash2 } from "lucide-react";
import { adminErrorCls } from "../components/fieldStyles";
import { adminApi, authApi, getStoredAdmin } from "../api";
import { Avatar } from "../components/Avatar";

// The signed-in admin's own profile photo: upload a picture and it
// replaces the letter circle in the top bar and the admins list.
// Form-less on purpose. Settings renders this inside its page form,
// and nested forms do not work in HTML.
export function ProfilePhoto({ onChanged }: { onChanged?: () => void }) {
  const me = getStoredAdmin();
  const [photo, setPhoto] = useState(me?.avatar || "");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function pick(file: File | undefined) {
    if (!file || busy) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    setBusy(true);
    setError("");
    setSaved(false);
    try {
      const url = await adminApi.upload(file);
      await authApi.updateAvatar(url);
      setPhoto(url);
      setSaved(true);
      onChanged?.();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The photo could not be uploaded.");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    setBusy(true);
    setError("");
    try {
      await authApi.updateAvatar("");
      setPhoto("");
      setSaved(true);
      onChanged?.();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The photo could not be removed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
      <h2 className="font-display text-sm font-bold text-charcoal">My Photo</h2>
      <p className="mt-0.5 text-xs text-muted">This photo appears next to your name in the top bar and in Manage Admins.</p>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <Avatar name={me?.name} email={me?.email} src={photo} className="h-16 w-16 text-xl ring-4 ring-brand-light" />
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          <button type="button" onClick={() => inputRef.current?.click()} disabled={busy} className="btn-primary flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />} {busy ? "Uploading" : photo ? "Change Photo" : "Add Photo"}
          </button>
          {photo && (
            <button type="button" onClick={remove} disabled={busy} className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none">
              <Trash2 className="h-4 w-4" /> Remove
            </button>
          )}
          {saved && <span role="status" className="flex items-center gap-1 text-xs font-semibold text-emerald-700"><Check className="h-3.5 w-3.5" /> Photo saved</span>}
        </div>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
      </div>
      {error && <p role="alert" className={`mt-3 ${adminErrorCls}`}>{error}</p>}
    </div>
  );
}
