import { useState } from "react";
import { ArrowLeft, Eye, EyeOff, Lock } from "lucide-react";
import { Logo } from "../components/layout/Logo";
import { authApi } from "./api";

// Shown when the admin opens the reset link from the email
// (/#/admin?reset=TOKEN). On success the login screen takes over.
export function ResetPassword({ token, onDone, onBack }: { token: string; onDone: () => void; onBack: () => void }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setError("");
    if (password.length < 8) return setError("New password must be at least 8 characters long.");
    if (password !== confirm) return setError("New password and confirm password do not match.");
    setBusy(true);
    try {
      await authApi.reset(token, password);
      onDone();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not reset the password.");
    } finally {
      setBusy(false);
    }
  }

  const eyeBtn = (
    <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide passwords" : "Show passwords"} className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted transition hover:bg-brand-light hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
      {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
    </button>
  );
  const inputCls = "min-h-11 w-full rounded-xl border border-line bg-white py-2.5 pl-9 pr-11 text-base text-charcoal outline-none transition placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/20 sm:text-sm";

  return (
    <form onSubmit={handleSubmit} className="p-6 sm:p-10">
      <div className="mb-6 flex justify-center md:hidden"><Logo dark={false} /></div>
      <h1 className="font-display text-2xl font-extrabold text-charcoal">Set new password</h1>
      <p className="mt-1 text-sm text-muted">Choose a new password for your admin account.</p>
      <div className="mt-7 grid gap-4">
        <div>
          <label htmlFor="reset-password" className="mb-1.5 block text-[13px] font-semibold text-charcoal">New Password</label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-2" />
            <input id="reset-password" type={show ? "text" : "password"} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" className={inputCls} />
            {eyeBtn}
          </div>
        </div>
        <div>
          <label htmlFor="reset-confirm" className="mb-1.5 block text-[13px] font-semibold text-charcoal">Confirm New Password</label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-2" />
            <input id="reset-confirm" type={show ? "text" : "password"} autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Repeat the new password" className={inputCls} />
            {eyeBtn}
          </div>
        </div>
        {error && <p role="alert" className="rounded-xl border border-red-100 bg-red-50 px-4 py-2.5 text-[13px] font-medium leading-relaxed text-red-600">{error}</p>}
        <button type="submit" disabled={busy} className="btn-primary min-h-11 rounded-xl py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60">
          {busy ? "Saving…" : "Set New Password"}
        </button>
        <button type="button" onClick={onBack} className="flex min-h-11 items-center justify-center gap-1.5 text-center text-[13px] font-semibold text-brand hover:underline"><ArrowLeft className="h-4 w-4" /> Back to login</button>
      </div>
    </form>
  );
}
