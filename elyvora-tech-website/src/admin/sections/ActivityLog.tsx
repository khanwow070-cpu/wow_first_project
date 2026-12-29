import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, ChevronDown } from "lucide-react";
import { activityApi, type ActivityRow } from "../api";
import { EmptyState, ErrorState, LoadingState } from "../components/SectionState";
import { TableCard } from "../components/TableCard";
import { cn } from "../../lib/cn";

const ACTION_LABEL: Record<string, string> = {
  create: "Add",
  update: "Edit",
  delete: "Delete",
  login: "Login",
  failed_login: "Failed login",
  failed_login_alert: "Password alert",
  access_denied: "Access blocked",
  backup: "Backup",
  restore: "Restore",
};

const ACTION_STYLE: Record<string, string> = {
  create: "bg-emerald-50 text-emerald-700",
  update: "bg-brand-light text-brand",
  delete: "bg-red-50 text-red-600",
  login: "bg-paper text-muted",
  failed_login: "bg-amber-50 text-amber-700",
  failed_login_alert: "bg-red-600 text-white",
  access_denied: "bg-red-600 text-white",
  backup: "bg-ink text-white",
  restore: "bg-ink text-white",
};

const MODULE_LABEL: Record<string, string> = {
  projects: "Projects", services: "Services", team: "Team", testimonials: "Testimonials",
  blog: "Blog", jobs: "Jobs", applications: "Applications", messages: "Messages", technologies: "Technologies",
  quotes: "Quotes", settings: "Settings", admins: "Admins", auth: "Login", system: "System",
};

function formatWhen(value: string): string {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
}

// Super Admin only: every admin's adds, edits, deletes and logins, the
// security alerts (blocked module attempts, repeated wrong passwords),
// and the one-click full backup download.
export function ActivityLog() {
  const [rows, setRows] = useState<ActivityRow[]>([]);
  const [admins, setAdmins] = useState<string[]>([]);
  const [modules, setModules] = useState<string[]>([]);
  const [adminFilter, setAdminFilter] = useState("");
  const [moduleFilter, setModuleFilter] = useState("");
  const [alertsOnly, setAlertsOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await activityApi.list(adminFilter, moduleFilter);
      setRows(data.rows);
      setAdmins(data.admins);
      setModules(data.modules);
    } catch (err) {
      setError(err instanceof Error ? err.message : "The activity log could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, [adminFilter, moduleFilter]);

  useEffect(() => { load(); }, [load]);

  const visible = useMemo(() => {
    let list = alertsOnly ? rows.filter((r) => r.isAlert) : rows;
    const q = search.trim().toLowerCase();
    if (q) list = list.filter((r) => `${r.adminName} ${r.action} ${r.module} ${r.detail}`.toLowerCase().includes(q));
    return list;
  }, [rows, alertsOnly, search]);

  const selectClass = "min-h-11 w-full appearance-none rounded-xl border border-line bg-white py-2 pl-3 pr-9 text-base font-medium text-charcoal outline-none transition focus:border-brand sm:w-auto sm:text-sm";

  return (
    <div className="space-y-5">
      <TableCard
        title="Activity Log"
        search={search}
        onSearch={setSearch}
        searchPlaceholder="Search activity…"
        sub="A complete record of which admin did what, and when. The red rows are security alerts."
        footerText={`Showing ${visible.length} of ${rows.length} records`}
      >
        <div className="flex flex-col gap-3 border-b border-line px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:px-5">
          <span className="relative block sm:inline-block">
            <select aria-label="Filter by admin" value={adminFilter} onChange={(e) => setAdminFilter(e.target.value)} className={selectClass}>
              <option value="">All admins</option>
              {admins.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-2" />
          </span>
          <span className="relative block sm:inline-block">
            <select aria-label="Filter by module" value={moduleFilter} onChange={(e) => setModuleFilter(e.target.value)} className={selectClass}>
              <option value="">All modules</option>
              {modules.map((m) => <option key={m} value={m}>{MODULE_LABEL[m] || m}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-2" />
          </span>
          <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium text-charcoal">
            <input type="checkbox" checked={alertsOnly} onChange={(e) => setAlertsOnly(e.target.checked)} className="h-5 w-5 shrink-0 accent-red-600" />
            Alerts only
          </label>
          {(adminFilter || moduleFilter || alertsOnly || search) && (
            <button
              type="button"
              onClick={() => { setAdminFilter(""); setModuleFilter(""); setAlertsOnly(false); setSearch(""); }}
              className="flex min-h-11 items-center text-left text-sm font-semibold text-brand hover:underline sm:ml-auto"
            >
              Clear filters
            </button>
          )}
        </div>
        {loading ? (
          <LoadingState label="Loading activity…" />
        ) : error ? (
          <ErrorState message={error} onRetry={load} />
        ) : visible.length === 0 ? (
          <EmptyState text={search || alertsOnly || adminFilter || moduleFilter ? "No activity matches these filters." : "No activity has been recorded yet."} />
        ) : (
          <div className="overflow-x-auto overscroll-x-contain" tabIndex={0} aria-label="Activity table, scroll sideways to see more columns">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-paper/70 text-[11px] uppercase tracking-wider text-muted">
                  <th scope="col" className="whitespace-nowrap px-5 py-3 font-bold">Admin</th>
                  <th scope="col" className="whitespace-nowrap px-3 py-3 font-bold">Action</th>
                  <th scope="col" className="whitespace-nowrap px-3 py-3 font-bold">Module</th>
                  <th scope="col" className="whitespace-nowrap px-3 py-3 font-bold">Detail</th>
                  <th scope="col" className="whitespace-nowrap px-5 py-3 font-bold">Time</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((row) => (
                  <tr key={row.id} className={cn("border-b border-line/60 transition last:border-0 hover:bg-brand-light/40", row.isAlert && "bg-red-50/70 hover:bg-red-50")}>
                    <td className="whitespace-nowrap px-5 py-3 font-semibold text-charcoal">
                      <span className="flex items-center gap-1.5">
                        {row.isAlert && <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" />}
                        {row.adminName || "Unknown admin"}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span className={cn("inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold leading-none", ACTION_STYLE[row.action] || "bg-paper text-muted")}>
                        {ACTION_LABEL[row.action] || row.action}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-muted">{MODULE_LABEL[row.module] || row.module || "Not set"}</td>
                    <td className="max-w-[320px] truncate px-3 py-3 text-muted" title={row.detail}>{row.detail || "No detail"}</td>
                    <td className="whitespace-nowrap px-5 py-3 text-muted">{formatWhen(row.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </TableCard>
    </div>
  );
}
