import { useState } from "react";
import { Check, ChevronDown, Eye, EyeOff, Loader2 } from "lucide-react";
import { adminErrorCls, adminInputCls, adminLabelCls } from "../components/fieldStyles";
import { authApi, getStoredAdmin } from "../api";
import { cn } from "../../lib/cn";

const inputCls = adminInputCls;
const labelCls = adminLabelCls;

function PasswordField({ label, value, onChange, placeholder, autoComplete }: { label: string; value: string; onChange: (v: string) => void; placeholder: string; autoComplete: string }) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label htmlFor={`account-${label.replace(/[^a-z]+/gi, "-").toLowerCase()}`} className={labelCls}>{label}</label>
      <div className="relative">
        <input
          id={`account-${label.replace(/[^a-z]+/gi, "-").toLowerCase()}`}
          type={show ? "text" : "password"}
          style={{ paddingRight: "2.75rem" }}
          className={cn(inputCls, "pr-11")}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
        />
        <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted transition hover:bg-brand-light hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}

// "My Account": the signed-in admin updates their own name, email and
// password. The current password is always required as proof; a new
// password is optional (leave blank to keep the existing one).
// NOTE: this card must not render its own <form>. It sits inside the
// Settings page form, and nested forms break the submit button.
export function ChangePassword({ onChanged }: { onChanged?: () => void }) {
  const me = getStoredAdmin();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(me?.name || "");
  const [email, setEmail] = useState(me?.email || "");
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function handleSave() {
    if (saving) return;
    setError("");
    setDone(false);
    if (!name.trim()) return setError("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Please enter a valid email address.");
    if (!current) return setError("Please enter your current password.");
    if (next) {
      if (next.length < 8) return setError("New password must be at least 8 characters long.");
      if (next !== confirm) return setError("New password and confirm password do not match.");
      if (next === current) return setError("New password must be different from the current password.");
    }
    setSaving(true);
    try {
      await authApi.updateProfile({ name: name.trim(), email: email.trim(), currentPassword: current, newPassword: next || undefined });
      setCurrent("");
      setNext("");
      setConfirm("");
      setDone(true);
      onChanged?.();
      // Show the success note briefly, then close the section.
      setTimeout(() => setOpen(false), 1600);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save the changes.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="rounded-2xl border border-line bg-white shadow-sm"
      onKeyDown={(e) => {
        // Enter inside this card must not submit the Settings form around it.
        if (e.key === "Enter" && (e.target as HTMLElement).tagName === "INPUT") {
          e.preventDefault();
          void handleSave();
        }
      }}
    >
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="flex w-full items-center justify-between gap-3 rounded-2xl px-5 py-4 text-left transition hover:bg-paper/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/40">
        <span>
          <span className="font-display block text-sm font-bold text-charcoal">My Account</span>
          <span className="mt-0.5 block text-xs text-muted">Your name, login email and password. Only you can change these.</span>
        </span>
        <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted transition", open && "rotate-180")} />
      </button>
      {open && (
        <div className="space-y-4 border-t border-line px-5 py-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="account-name" className={labelCls}>Your Name *</label>
              <input id="account-name" className={inputCls} value={name} placeholder="Enter your name" onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </div>
            <div>
              <label htmlFor="account-email" className={labelCls}>Login Email *</label>
              <input id="account-email" type="email" className={inputCls} value={email} placeholder="Enter your email" onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </div>
          </div>
          <PasswordField label="Current Password *" value={current} onChange={setCurrent} placeholder="Enter current password" autoComplete="current-password" />
          <div className="grid gap-4 sm:grid-cols-2">
            <PasswordField label="New Password (optional)" value={next} onChange={setNext} placeholder="Leave blank to keep current" autoComplete="new-password" />
            <PasswordField label="Confirm New Password" value={confirm} onChange={setConfirm} placeholder="Repeat the new password" autoComplete="new-password" />
          </div>
          {error && <p role="alert" className={adminErrorCls}>{error}</p>}
          {done && <p role="status" className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-3.5 py-2.5 text-[13px] font-semibold text-emerald-700"><Check className="h-4 w-4 shrink-0" /> Saved. Your account details are updated.</p>}
          <button type="button" onClick={handleSave} disabled={saving} className="btn-primary flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {saving ? "Saving" : "Save Changes"}
          </button>
          <p className="text-xs text-muted">If you change your email, use the new email the next time you sign in.</p>
        </div>
      )}
    </div>
  );
}
