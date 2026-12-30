import { useState } from "react";
import { m as motion } from "framer-motion";
import { Eye, EyeOff, LogOut, ShieldCheck } from "lucide-react";
import { authApi, type AdminInfo } from "./api";
import { Logo } from "../components/layout/Logo";
import { cn } from "../lib/cn";

const inputCls =
  "admin-input w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none transition placeholder:text-muted-2 focus:border-brand focus:ring-2 focus:ring-brand/20";

// Shown instead of the panel when a Super-Admin-created account signs
// in for the first time: the temporary password must be replaced (and
// the email may be corrected) before anything else can be done.
export function ForcePasswordChange({
  admin, onDone, onLogout,
}: { admin: AdminInfo; onDone: () => void; onLogout: () => void }) {
  const [email, setEmail] = useState(admin.email || "");
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (saving) return;
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Please enter a valid email address.");
    if (!current) return setError("Please enter the temporary password you signed in with.");
    if (next.length < 8) return setError("New password must be at least 8 characters long.");
    if (next !== confirm) return setError("New password and confirm password do not match.");
    if (next === current) return setError("New password must be different from the temporary password.");
    setSaving(true);
    try {
      await authApi.updateProfile({ email: email.trim(), currentPassword: current, newPassword: next });
      onDone();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-paper px-4 py-8 font-sans text-charcoal antialiased sm:py-10" style={{ backgroundImage: "radial-gradient(640px 340px at 15% 0%, rgba(37,99,235,0.14), transparent 65%), radial-gradient(560px 320px at 90% 100%, rgba(34,211,238,0.12), transparent 65%)" }}>
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md rounded-3xl border border-line bg-white p-6 shadow-[0_30px_70px_-24px_rgba(11,16,32,0.35)] sm:p-7"
      >
        <Logo dark={false} />
        <span className="mt-6 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand">
          <ShieldCheck className="h-5 w-5" />
        </span>
        <h1 className="font-display mt-4 text-xl font-extrabold text-charcoal">Set your own password</h1>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          Welcome, {admin.name}. Your account was created by the Super Admin with a temporary password.
          Please set your own password now. You can also correct your email here.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="force-email" className="mb-1.5 block text-[13px] font-semibold text-charcoal">Your Email</label>
            <input id="force-email" type="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          </div>
          <div>
            <label htmlFor="force-current" className="mb-1.5 block text-[13px] font-semibold text-charcoal">Temporary Password</label>
            <input id="force-current" type="password" className={inputCls} value={current} onChange={(e) => setCurrent(e.target.value)} placeholder="The password you signed in with" autoComplete="current-password" />
          </div>
          <div>
            <label htmlFor="force-next" className="mb-1.5 block text-[13px] font-semibold text-charcoal">New Password</label>
            <div className="relative">
              <input id="force-next" type={show ? "text" : "password"} style={{ paddingRight: "2.75rem" }} className={cn(inputCls, "pr-11")} value={next} onChange={(e) => setNext(e.target.value)} placeholder="At least 8 characters" autoComplete="new-password" />
              <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted transition hover:bg-brand-light hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <div>
            <label htmlFor="force-confirm" className="mb-1.5 block text-[13px] font-semibold text-charcoal">Confirm New Password</label>
            <input id="force-confirm" type={show ? "text" : "password"} className={inputCls} value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Repeat the new password" autoComplete="new-password" />
          </div>
          {error && <p role="alert" className="rounded-xl border border-red-100 bg-red-50 px-3.5 py-2.5 text-[13px] font-medium leading-relaxed text-red-600">{error}</p>}
          <button type="submit" disabled={saving} className="btn-primary min-h-11 w-full rounded-xl px-5 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60">
            {saving ? "Saving…" : "Save and Continue to Panel"}
          </button>
        </form>
        <button type="button" onClick={onLogout} className="mt-4 flex items-center gap-2 rounded-lg px-1 py-1 text-[13px] font-semibold text-muted transition hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
          <LogOut className="h-4 w-4" /> Sign out instead
        </button>
      </motion.div>
    </div>
  );
}
