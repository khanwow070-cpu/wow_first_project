import { useCallback, useEffect, useState } from "react";
import { AlertCircle, AlertTriangle, Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { adminsApi, getStoredAdmin, type AdminInfo } from "../api";
import { Avatar } from "../components/Avatar";
import { formatDate } from "../utils";
import { Modal } from "../components/Modal";
import { StatusPill } from "../components/StatusPill";
import { EmptyState, ErrorState, LoadingState } from "../components/SectionState";
import { AdminFormModal, MODULE_OPTIONS, type AdminFormValues } from "./AdminFormModal";
import { cn } from "../../lib/cn";

const LABELS: Record<string, string> = Object.fromEntries(MODULE_OPTIONS.map((m) => [m.key, m.label]));

export function Admins() {
  const me = getStoredAdmin();
  const [rows, setRows] = useState<AdminInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [formAdmin, setFormAdmin] = useState<AdminInfo | "new" | null>(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [deleteRow, setDeleteRow] = useState<AdminInfo | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      setRows(await adminsApi.list());
    } catch (cause) {
      setLoadError(cause instanceof Error ? cause.message : "Admins could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function save(values: AdminFormValues) {
    if (saving) return;
    setSaving(true);
    setFormError("");
    try {
      if (formAdmin === "new") {
        await adminsApi.create({ name: values.name, email: values.email, password: values.password, role: values.role, permissions: values.permissions });
      } else if (formAdmin) {
        await adminsApi.update(formAdmin.id, {
          name: values.name,
          status: values.status,
          role: values.role,
          permissions: values.permissions,
          ...(values.password ? { password: values.password } : {}),
        });
      }
      setFormAdmin(null);
      await load();
    } catch (cause) {
      setFormError(cause instanceof Error ? cause.message : "Could not save this admin.");
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteRow || deleting) return;
    setDeleting(true);
    try {
      await adminsApi.remove(deleteRow.id);
      setDeleteRow(null);
      await load();
    } catch (cause) {
      // Keep the dialog open; the banner behind it shows the reason.
      setActionError(cause instanceof Error ? cause.message : "Delete failed.");
      setDeleteRow(null);
    } finally {
      setDeleting(false);
    }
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
      <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-4 sm:px-5">
          <div className="mr-auto min-w-0">
            <h2 className="font-display text-[15px] font-bold text-charcoal">Manage Admins</h2>
            <p className="text-xs text-muted">{rows.length} admin{rows.length === 1 ? "" : "s"}</p>
          </div>
          <button type="button" onClick={() => { setActionError(""); setFormError(""); setFormAdmin("new"); }} className="btn-primary flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold sm:w-auto">
            <Plus className="h-4 w-4" /> Add Admin
          </button>
        </div>
        {loading ? (
          <LoadingState label="Loading admins…" />
        ) : loadError ? (
          <ErrorState message={loadError} onRetry={load} />
        ) : rows.length === 0 ? (
          <EmptyState text="No admin accounts found." />
        ) : (
          <div className="overflow-x-auto overscroll-x-contain" tabIndex={0} aria-label="Admins table, scroll sideways to see more columns">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-paper/70 text-[11px] uppercase tracking-wider text-muted">
                  <th scope="col" className="whitespace-nowrap px-5 py-3 font-bold">Admin</th>
                  <th scope="col" className="whitespace-nowrap px-5 py-3 font-bold">Role</th>
                  <th scope="col" className="whitespace-nowrap px-5 py-3 font-bold">Access</th>
                  <th scope="col" className="whitespace-nowrap px-5 py-3 font-bold">Status</th>
                  <th scope="col" className="whitespace-nowrap px-5 py-3 font-bold">Last Login</th>
                  <th scope="col" className="sticky right-0 whitespace-nowrap bg-paper px-5 py-3 text-right font-bold shadow-[-8px_0_12px_-8px_rgba(11,16,32,0.25)]">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const isMe = me?.id === row.id;
                  const isSuper = row.role === "Super Admin";
                  return (
                    <tr key={row.id} className="group border-b border-line/60 transition last:border-0 hover:bg-brand-light/40">
                      <td className="px-5 py-3.5">
                        <span className="flex items-center gap-2.5">
                          <Avatar name={row.name} email={row.email} src={row.avatar} className="h-8 w-8 text-[11px]" />
                          <span>
                            <span className="flex max-w-[220px] items-center gap-2 font-semibold text-charcoal"><span className="truncate" title={row.name}>{row.name}</span>{isMe && <span className="shrink-0 rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold leading-none text-white">YOU</span>}</span>
                            <span className="block max-w-[220px] truncate text-xs text-muted" title={row.email}>{row.email}</span>
                          </span>
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={cn("inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold leading-none", isSuper ? "bg-ink text-white" : "bg-brand-light text-brand")}>{row.role}</span>
                      </td>
                      <td className="max-w-[300px] px-5 py-3.5">
                        {isSuper ? (
                          <span className="font-medium text-muted">Full access to every module</span>
                        ) : row.permissions && row.permissions.length > 0 ? (
                          <span className="flex flex-wrap gap-1.5">
                            {row.permissions.map((k) => (
                              <span key={k} className="rounded-full bg-paper px-2 py-0.5 text-[11px] font-semibold leading-normal text-muted ring-1 ring-line">{LABELS[k] || k}</span>
                            ))}
                          </span>
                        ) : (
                          <span className="font-medium text-muted-2">No modules</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5"><StatusPill status={row.status || "Active"} /></td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-muted">{row.lastLogin ? formatDate(row.lastLogin) : "Never"}</td>
                      <td className="sticky right-0 bg-white px-5 py-3.5 shadow-[-8px_0_12px_-8px_rgba(11,16,32,0.25)] group-hover:bg-[#f5f8ff]">
                        <div className="flex items-center justify-end gap-1">
                          <button type="button" onClick={() => { setActionError(""); setFormError(""); setFormAdmin(row); }} title="Edit" aria-label={`Edit ${row.name}`} className="flex h-10 w-10 items-center justify-center rounded-lg text-muted transition hover:bg-brand-light hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
                            <Pencil className="h-4 w-4" />
                          </button>
                          {!isMe && (
                            <button type="button" onClick={() => setDeleteRow(row)} title="Delete" aria-label={`Delete ${row.name}`} className="flex h-10 w-10 items-center justify-center rounded-lg text-muted transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <div className="border-t border-line bg-paper/50 px-4 py-3 text-xs font-medium text-muted sm:px-5">Only the Super Admin can see this page.</div>
      </div>

      <AdminFormModal admin={formAdmin} saving={saving} error={formError} onSave={save} onClose={() => setFormAdmin(null)} />

      <Modal open={deleteRow !== null} onClose={() => setDeleteRow(null)} title="Delete Admin?">
        <div className="px-5 py-5 sm:px-6">
          <div className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
            <p className="min-w-0 break-words text-sm leading-relaxed text-red-700">
              This will permanently delete the admin account <span className="font-bold">{deleteRow?.name}</span> ({deleteRow?.email}). They will no longer be able to sign in.
            </p>
          </div>
          <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => setDeleteRow(null)} disabled={deleting} className="min-h-11 rounded-xl border border-line px-5 py-2.5 text-sm font-semibold text-muted transition hover:bg-paper hover:text-charcoal disabled:cursor-not-allowed disabled:opacity-60">Cancel</button>
            <button type="button" onClick={confirmDelete} disabled={deleting} className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60">
              {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />} Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
