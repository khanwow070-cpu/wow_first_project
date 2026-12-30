import { useEffect, useState } from "react";
import { m as motion, useReducedMotion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowLeft, Check, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { API_BASE } from "../lib/api";
import { Logo } from "../components/layout/Logo";
import { ADMIN_INFO_KEY, AUTH_KEY, TOKEN_KEY, authApi, type AdminInfo } from "./api";
import { ResetPassword } from "./ResetPassword";
import { Avatar } from "./components/Avatar";

interface LoginResponse {
  token?: string;
  admin?: AdminInfo;
  error?: string;
}

const PANEL_POINTS = [
  "Manage projects and portfolio",
  "Read client messages and quote requests",
  "Update services, team and blog",
];

type Mode = "login" | "forgot" | "reset";

// Signs in against POST /api/auth/login and stores the returned JWT plus
// the admin's role/permissions; admin/api.ts attaches the JWT to every
// admin request from then on. Also hosts the forgot/reset screens.
export function Login({ onLogin }: { onLogin: () => void }) {
  const location = useLocation();
  const navigate = useNavigate();
  const resetToken = new URLSearchParams(location.search).get("reset") || "";
  const [mode, setMode] = useState<Mode>(resetToken ? "reset" : "login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const [justReset, setJustReset] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const [forgotBusy, setForgotBusy] = useState(false);
  const [gravatar, setGravatar] = useState("");
  const [gravatarFailed, setGravatarFailed] = useState(false);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  const emailInvalid = email.trim() !== "" && !emailValid;

  // While a valid-looking email is typed, look up its Gravatar photo
  // (SHA-256 of the email, per Gravatar's API). No photo there simply
  // means the initials circle stays. The browser's built-in crypto
  // does the hashing, no library needed.
  useEffect(() => {
    setGravatarFailed(false);
    if (!emailValid) {
      setGravatar("");
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(email.trim().toLowerCase()));
        const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
        if (!cancelled) setGravatar(`https://www.gravatar.com/avatar/${hex}?s=160&d=404`);
      } catch {
        if (!cancelled) setGravatar("");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [email, emailValid]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (signingIn) return;
    if (emailInvalid) {
      setError("This email doesn't look right. Check it and try again.");
      return;
    }
    if (!email.trim() || !password) {
      setError("Enter your email and password to continue.");
      return;
    }
    setSigningIn(true);
    setError("");
    try {
      const response = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = (await response.json().catch(() => null)) as LoginResponse | null;
      if (!response.ok || !data?.token) {
        throw new Error(data?.error || "Sign in failed. Please try again.");
      }
      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(AUTH_KEY, "1");
      if (data.admin) localStorage.setItem(ADMIN_INFO_KEY, JSON.stringify(data.admin));
      onLogin();
    } catch (cause) {
      setError(
        cause instanceof Error && cause.message
          ? cause.message
          : "Could not reach the server. Is the backend running?"
      );
    } finally {
      setSigningIn(false);
    }
  }

  async function handleForgot(e: React.FormEvent) {
    e.preventDefault();
    if (forgotBusy) return;
    if (!email.trim()) {
      setError("Enter your admin email first.");
      return;
    }
    if (emailInvalid) {
      setError("This email doesn't look right. Check it and try again.");
      return;
    }
    setForgotBusy(true);
    setError("");
    try {
      await authApi.forgot(email.trim());
      setForgotSent(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not send the reset email.");
    } finally {
      setForgotBusy(false);
    }
  }

  const reduce = useReducedMotion();
  const inputCls = "min-h-11 w-full rounded-xl border border-line bg-white py-2.5 pl-9 pr-3 text-base text-charcoal outline-none transition placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/20 sm:text-sm";

  return (
    <div className="flex min-h-dvh items-center justify-center bg-paper px-4 py-8 font-sans text-charcoal antialiased sm:py-10" style={{ backgroundImage: "radial-gradient(640px 340px at 15% 0%, rgba(37,99,235,0.14), transparent 65%), radial-gradient(560px 320px at 90% 100%, rgba(34,211,238,0.12), transparent 65%)" }}>
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: reduce ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="grid w-full max-w-4xl overflow-hidden rounded-3xl border border-line bg-white shadow-[0_30px_70px_-24px_rgba(11,16,32,0.35)] md:grid-cols-[44%_56%]"
      >
        {/* Brand panel. Desktop only, hidden on small screens */}
        <aside
          className="relative hidden flex-col overflow-hidden p-9 text-white md:flex"
          style={{ background: "linear-gradient(165deg, #0B1020 0%, #0B1020 58%, rgba(37,99,235,0.55) 135%)" }}
        >
          <Logo dark />
          <h2 className="font-display mt-12 text-[26px] font-extrabold leading-snug">
            Welcome back to your Admin Panel
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-grey">
            Manage your whole website from one place. Content, projects and clients.
          </p>
          <ul className="mt-7 space-y-3 text-sm text-white/90">
            {PANEL_POINTS.map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15"><Check className="h-3 w-3 text-accent" strokeWidth={3} /></span>
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-10 text-xs text-grey/85">
            © {new Date().getFullYear()} ElyvoraTech
          </p>
        </aside>

        {mode === "reset" ? (
          <ResetPassword
            token={resetToken}
            onDone={() => { setJustReset(true); setMode("login"); navigate("/admin", { replace: true }); }}
            onBack={() => { setMode("login"); navigate("/admin", { replace: true }); }}
          />
        ) : mode === "forgot" ? (
          <form onSubmit={handleForgot} className="p-6 sm:p-10">
            <div className="mb-6 flex justify-center md:hidden"><Logo dark={false} /></div>
            <h1 className="font-display text-2xl font-extrabold text-charcoal">Reset your password</h1>
            <p className="mt-1 text-sm text-muted">Enter your admin email. A reset link will be sent to it.</p>
            <div className="mt-7 grid gap-4">
              <div>
                <label htmlFor="admin-email" className="mb-1.5 block text-[13px] font-semibold text-charcoal">Email</label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-2" />
                  <input id="admin-email" type="email" autoComplete="email" aria-invalid={emailInvalid || undefined} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your admin email" className={emailInvalid ? `${inputCls} border-red-400 focus:border-red-400 focus:ring-red-100` : inputCls} />
                </div>
                {emailInvalid && <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"><AlertCircle className="h-3.5 w-3.5 shrink-0" /> Please enter a valid email address.</p>}
              </div>
              {error && <p role="alert" className="rounded-xl border border-red-100 bg-red-50 px-4 py-2.5 text-[13px] font-medium leading-relaxed text-red-600">{error}</p>}
              {forgotSent && (
                <p role="status" className="rounded-xl border border-brand/15 bg-brand-light px-4 py-2.5 text-[13px] font-medium leading-relaxed text-brand-dark">
                  If this email matches an admin account, a reset link has been sent. The link works for 30 minutes.
                </p>
              )}
              <button type="submit" disabled={forgotBusy} className="btn-primary min-h-11 rounded-xl py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60">
                {forgotBusy ? "Sending…" : "Send Reset Link"}
              </button>
              <button type="button" onClick={() => { setMode("login"); setError(""); setForgotSent(false); }} className="flex min-h-11 items-center justify-center gap-1.5 text-center text-[13px] font-semibold text-brand hover:underline"><ArrowLeft className="h-4 w-4" /> Back to login</button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-10">
            <div className="mb-6 flex justify-center md:hidden"><Logo dark={false} /></div>
            <div className="mb-5 flex justify-center">
              {gravatar && !gravatarFailed ? (
                <img src={gravatar} alt="" onError={() => setGravatarFailed(true)} className="h-16 w-16 rounded-full object-cover ring-4 ring-brand-light" />
              ) : (
                <Avatar email={email} className="h-16 w-16 text-xl ring-4 ring-brand-light" />
              )}
            </div>
            <h1 className="text-center font-display text-2xl font-extrabold text-charcoal">Admin Login</h1>
            <p className="mt-1 text-center text-sm text-muted">Sign in to manage ElyvoraTech.</p>
            <div className="mt-7 grid gap-4">
              {justReset && (
                <p role="status" className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-2.5 text-[13px] font-medium leading-relaxed text-emerald-700">
                  Password has been reset. Sign in with your new password.
                </p>
              )}
              <div>
                <label htmlFor="admin-email" className="mb-1.5 block text-[13px] font-semibold text-charcoal">Email</label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-2" />
                  <input id="admin-email" type="email" autoComplete="email" aria-invalid={emailInvalid || undefined} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your admin email" className={emailInvalid ? `${inputCls} border-red-400 focus:border-red-400 focus:ring-red-100` : inputCls} />
                </div>
                {emailInvalid && <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"><AlertCircle className="h-3.5 w-3.5 shrink-0" /> Please enter a valid email address.</p>}
              </div>
              <div>
                <label htmlFor="admin-password" className="mb-1.5 block text-[13px] font-semibold text-charcoal">Password</label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-2" />
                  <input id="admin-password" type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" className="min-h-11 w-full rounded-xl border border-line bg-white py-2.5 pl-9 pr-11 text-base text-charcoal outline-none transition placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/20 sm:text-sm" />
                  <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted transition hover:bg-brand-light hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <div className="mt-2 text-right">
                  <button type="button" onClick={() => { setMode("forgot"); setError(""); }} className="inline-flex min-h-11 items-center text-[13px] font-semibold text-brand hover:underline">Forgot password?</button>
                </div>
              </div>
              {error && <p role="alert" className="rounded-xl border border-red-100 bg-red-50 px-4 py-2.5 text-[13px] font-medium leading-relaxed text-red-600">{error}</p>}
              <button type="submit" disabled={signingIn} className="btn-primary min-h-11 rounded-xl py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60">
                {signingIn ? "Signing In…" : "Sign In"}
              </button>
              <p className="text-center text-xs text-muted">Admin access only. Authorised users only.</p>
              <Link to="/" className="flex min-h-11 items-center justify-center gap-1.5 text-center text-[13px] font-semibold text-brand hover:underline"><ArrowLeft className="h-4 w-4" /> Back to website</Link>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
