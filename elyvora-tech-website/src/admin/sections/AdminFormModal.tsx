import { useEffect, useState } from "react";
import { Check, ChevronDown, Loader2 } from "lucide-react";
import { adminErrorCls, adminInputCls, adminLabelCls } from "../components/fieldStyles";
import type { AdminInfo } from "../api";
import { Modal } from "../components/Modal";
import { cn } from "../../lib/cn";
import { isValidEmail, isValidName, sanitizeName } from "../validation";

export const MODULE_OPTIONS: { key: string; label: string }[] = [
  { key: "dashboard", label: "Dashboard" },
  { key: "projects", label: "Projects" },
  { key: "services", label: "Services" },
  { key: "technologies", label: "Technologies" },
  { key: "team", label: "Team" },
  { key: "testimonials", label: "Testimonials" },
  { key: "blog", label: "Blog" },
  { key: "jobs", label: "Jobs" },
  { key: "applications", label: "Applications" },
  { key: "messages", label: "Messages" },
  { key: "quotes", label: "Quote Requests" },
  { key: "settings", label: "Settings" },
];

const inputCls = adminInputCls;
const labelCls = adminLabelCls;

export type AdminFormValues = { name: string; email: string; password: string; status: string; role: string; permissions: string[] };

type Props = {
  admin: AdminInfo | "new" | null;
  saving: boolean;
  error: string;
  onSave: (values: AdminFormValues) => void;
  onClose: () => void;
};

export function AdminFormModal({ admin, saving, error, onSave, onClose }: Props) {
  const isNew = admin === "new";
  const target = isNew || admin === null ? null : admin;
  const [values, setValues] = useState<AdminFormValues>({ name: "", email: "", password: "", status: "Active", role: "Admin", permissions: [] });
  const [localError, setLocalError] = useState("");

  useEffect(() => {
    if (admin === null) return;
    setLocalError("");
    setValues({
      name: target?.name || "",
      email: target?.email || "",
      password: "",
      status: target?.status || "Active",
      role: target?.role || "Admin",
      permissions: target?.permissions || [],
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [admin]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (saving) return;
    if (!values.name.trim()) return setLocalError("Please enter the admin's full name.");
    if (!isValidName(values.name)) return setLocalError("Full Name can contain letters and spaces only. Numbers are not allowed.");
    if (!isValidEmail(values.email)) return setLocalError("Please enter a valid email address.");
    if (isNew && values.password.length < 8) return setLocalError("Password must be at least 8 characters long.");
    if (!isNew && values.password && values.password.length < 8) return setLocalError("New password must be at least 8 characters long.");
    setLocalError("");
    onSave({ ...values, name: values.name.trim(), email: values.email.trim() });
  }

  function togglePermission(key: string) {
    setValues((prev) => ({
      ...prev,
      permissions: prev.permissions.includes(key)
        ? prev.permissions.filter((k) => k !== key)
        : [...prev.permissions, key],
    }));
  }

  return (
    <Modal open={admin !== null} onClose={onClose} wide title={isNew ? "Add Admin" : "Edit Admin"} sub={isNew ? "Create a new admin account" : "Update this admin account"}>
      <form noValidate onSubmit={handleSubmit} className="px-5 py-5 sm:px-6">
        <div className="grid gap-4 [&>*]:min-w-0 sm:grid-cols-2">
          <div>
            <label htmlFor="admin-form-name" className={labelCls}>Full Name *</label>
            <input id="admin-form-name" autoComplete="off" className={inputCls} value={values.name} onChange={(e) => setValues({ ...values, name: sanitizeName(e.target.value) })} placeholder="e.g. Ali Raza" />
          </div>
          <div>
            <label htmlFor="admin-form-email" className={labelCls}>Email *</label>
            <input id="admin-form-email" type="email" autoComplete="off" className={isNew ? inputCls : `${inputCls} cursor-not-allowed bg-paper text-muted`} value={values.email} disabled={!isNew} onChange={(e) => setValues({ ...values, email: e.target.value })} placeholder="name@elyvora.local" />
            {!isNew && <p className="mt-1.5 text-xs text-muted-2">The login email cannot be changed here. The admin can change it from Settings.</p>}
          </div>
          <div>
            <label htmlFor="admin-form-password" className={labelCls}>{isNew ? "Password *" : "New Password (optional)"}</label>
            <input id="admin-form-password" type="password" className={inputCls} value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} placeholder={isNew ? "At least 8 characters" : "Leave blank to keep current"} autoComplete="new-password" />
          </div>
          <div>
            <label htmlFor="admin-form-status" className={labelCls}>Status</label>
            <div className="relative">
              <select id="admin-form-status" style={{ paddingRight: "2.5rem" }} className={`${inputCls} appearance-none pr-10`} value={values.status} onChange={(e) => setValues({ ...values, status: e.target.value })}>
                <option>Active</option>
                <option>Disabled</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-2" />
            </div>
          </div>
          <div>
            <label htmlFor="admin-form-role" className={labelCls}>Role</label>
            <div className="relative">
              <select id="admin-form-role" style={{ paddingRight: "2.5rem" }} className={`${inputCls} appearance-none pr-10`} value={values.role} onChange={(e) => setValues({ ...values, role: e.target.value })}>
                <option>Admin</option>
                <option>Super Admin</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-2" />
            </div>
          </div>
        </div>

        <p className={cn(labelCls, "mt-6")}>Module Access</p>
        {values.role === "Super Admin" ? (
          <p className="rounded-xl border border-brand/15 bg-brand-light px-4 py-3 text-[13px] font-medium leading-relaxed text-brand-dark">
            Super Admin accounts always have full access to every module.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {MODULE_OPTIONS.map((m) => {
                const on = values.permissions.includes(m.key);
                return (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => togglePermission(m.key)}
                    aria-pressed={on}
                    className={cn(
                      "flex min-h-11 min-w-0 items-center gap-2 break-words rounded-xl border px-3 py-2.5 text-left text-[13px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                      on ? "border-brand bg-brand-light text-brand-dark" : "border-line text-muted hover:border-brand/40 hover:text-charcoal"
                    )}
                  >
                    <span className={cn("flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded border", on ? "border-brand bg-brand text-white" : "border-line bg-white text-transparent")}><Check className="h-3 w-3" strokeWidth={3.5} /></span>
                    {m.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-muted">The admin will only see and be able to open the ticked modules.</p>
          </>
        )}

        {(localError || error) && <p role="alert" className={`mt-4 ${adminErrorCls}`}>{localError || error}</p>}
        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} disabled={saving} className="min-h-11 rounded-xl border border-line px-5 py-2.5 text-sm font-semibold text-muted transition hover:bg-paper hover:text-charcoal disabled:cursor-not-allowed disabled:opacity-60">Cancel</button>
          <button type="submit" disabled={saving} className="btn-primary flex min-h-11 items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60">
            {saving && <Loader2 className="h-4 w-4 animate-spin" />} {isNew ? "Add Admin" : "Save Changes"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
