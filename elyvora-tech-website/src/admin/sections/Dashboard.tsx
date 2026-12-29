import { useCallback, useEffect, useState } from "react";
import { Briefcase, ChevronRight, FileText, FolderKanban, Inbox, Layers, Mail, Plus, Quote, TrendingUp, Users } from "lucide-react";
import { dashboardApi, type DashboardSummary } from "../api";
import type { AdminRow } from "../types";
import type { AdminTab } from "../Sidebar";
import { displayValue, formatShortDate } from "../utils";
import { StatusPill } from "../components/StatusPill";
import { ErrorState, LoadingState } from "../components/SectionState";
import { DashboardSide } from "./DashboardSide";

type ChartData = { labels: string[]; messages: number[]; quotes: number[]; applications: number[] };
type RecentData = { projects: AdminRow[]; messages: AdminRow[]; applications: AdminRow[] };

const EMPTY_SUMMARY: DashboardSummary = {
  totalProjects: 0, totalServices: 0, teamMembers: 0, testimonials: 0,
  blogPosts: 0, jobs: 0, applications: 0, newMessages: 0, quoteRequests: 0, totalTechnologies: 0,
};

export function Dashboard({ onNavigate, allowedTabs, adminName }: { onNavigate: (tab: AdminTab) => void; allowedTabs?: AdminTab[]; adminName?: string }) {
  const can = (t: AdminTab) => !allowedTabs || allowedTabs.includes(t);
  const [summary, setSummary] = useState<DashboardSummary>(EMPTY_SUMMARY);
  const [recent, setRecent] = useState<RecentData>({ projects: [], messages: [], applications: [] });
  const [chart, setChart] = useState<ChartData | null>(null);
  const [days, setDays] = useState(30);
  const [activity, setActivity] = useState<AdminRow[]>([]);
  const [notifications, setNotifications] = useState<AdminRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [s, r, a, n] = await Promise.all([
        dashboardApi.summary(),
        dashboardApi.recent(),
        dashboardApi.activity(),
        dashboardApi.notifications(),
      ]);
      setSummary({ ...EMPTY_SUMMARY, ...s });
      setRecent(r);
      setActivity(a);
      setNotifications(n);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Dashboard data could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    let live = true;
    dashboardApi.chart(days).then((c) => { if (live) setChart(c); }).catch(() => { /* keep old chart */ });
    return () => { live = false; };
  }, [days]);

  if (loading) return <LoadingState label="Loading dashboard…" />;
  if (error) return <div className="rounded-2xl border border-line bg-white shadow-sm"><ErrorState message={error} onRetry={load} /></div>;

  const allStats = [
    { label: "Total Projects", value: summary.totalProjects, icon: FolderKanban, tab: "projects" as AdminTab },
    { label: "New Messages", value: summary.newMessages, icon: Mail, tab: "messages" as AdminTab, badge: summary.newMessages > 0 },
    { label: "Quote Requests", value: summary.quoteRequests, icon: Quote, tab: "quotes" as AdminTab },
    { label: "Job Applications", value: summary.applications, icon: Inbox, tab: "applications" as AdminTab },
    { label: "Total Services", value: summary.totalServices, icon: Layers, tab: "services" as AdminTab },
    { label: "Team Members", value: summary.teamMembers, icon: Users, tab: "team" as AdminTab },
    { label: "Blog Posts", value: summary.blogPosts, icon: FileText, tab: "blog" as AdminTab },
    { label: "Open Jobs", value: summary.jobs, icon: Briefcase, tab: "jobs" as AdminTab },
  ];

  const maxTotal = chart ? Math.max(1, ...chart.labels.map((_, i) => (chart.messages[i] || 0) + (chart.quotes[i] || 0) + (chart.applications[i] || 0))) : 1;
  const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const seg = (v: number) => ({ height: `${(v / maxTotal) * 100}%`, minHeight: v > 0 ? 2 : 0 });

  const stats = allStats.filter((s) => can(s.tab));
  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="relative flex flex-wrap items-center gap-4 overflow-hidden rounded-3xl p-5 text-white shadow-[0_24px_50px_-20px_rgba(11,16,32,0.55)] sm:p-6" style={{ background: "linear-gradient(120deg, #0B1020 0%, #0B1020 55%, rgba(37,99,235,0.75) 130%)" }}>
        <img src="/elyvora-tech-app-icon-dark.png" alt="" className="hidden h-14 w-14 shrink-0 rounded-2xl bg-transparent object-contain sm:block" />
        <div className="mr-auto min-w-0">
          <h2 className="break-words font-display text-xl font-extrabold sm:text-2xl">Welcome back{adminName ? `, ${adminName.split(" ")[0]}` : ""}</h2>
          <p className="mt-1 text-sm leading-relaxed text-grey">{today}. Here is what is happening at ElyvoraTech.</p>
        </div>
        <div className="flex w-full flex-wrap gap-2.5 sm:w-auto">
          {can("projects") && (<button type="button" onClick={() => onNavigate("projects")} className="btn-primary flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold sm:flex-none">
            <Plus className="h-4 w-4" /> Add Project
          </button>)}{can("blog") && (<button type="button" onClick={() => onNavigate("blog")} className="flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/25 px-4 py-2 text-sm font-semibold text-white transition hover:border-accent/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:flex-none">
            <Plus className="h-4 w-4" /> Add Blog Post
          </button>)}{can("messages") && (<button type="button" onClick={() => onNavigate("messages")} className="flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/25 px-4 py-2 text-sm font-semibold text-white transition hover:border-accent/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:flex-none">
            View Messages
          </button>)}
        </div>
      </div>

      {/* Stat cards. Every card opens its section */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <button type="button" key={s.label} onClick={() => onNavigate(s.tab)} className="admin-card group relative h-full w-full rounded-2xl border border-line bg-white p-4 text-left shadow-sm transition hover:border-brand/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 sm:p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand"><s.icon className="h-5 w-5" /></span>
            {s.badge && <span className="absolute right-3 top-3 rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold leading-none text-white sm:right-4 sm:top-4">New</span>}
            <p className="font-display mt-3 text-2xl font-extrabold text-charcoal">{s.value}</p>
            <p className="flex items-center gap-0.5 text-xs font-medium leading-snug text-muted">
              {s.label} <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-2 transition group-hover:translate-x-0.5 group-hover:text-brand" />
            </p>
          </button>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          {/* Enquiries chart. Stacked bars, one colour per type */}
          <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="mr-auto flex items-center gap-2 font-display text-[15px] font-bold text-charcoal">
                <TrendingUp className="h-4 w-4 text-brand" /> Enquiries
              </h3>
              <div className="flex rounded-full border border-line p-0.5 text-xs font-semibold">
                {[7, 30].map((d) => (
                  <button type="button" key={d} aria-pressed={days === d} onClick={() => setDays(d)} className={days === d ? "min-h-9 rounded-full bg-brand px-3.5 py-1 text-white" : "min-h-9 rounded-full px-3.5 py-1 text-muted transition hover:text-charcoal"}>
                    {d} days
                  </button>
                ))}
              </div>
            </div>
            {chart && chart.labels.length > 0 && (
              <p className="mt-3 text-xs font-medium text-muted">
                Last {days} days: <span className="font-bold text-charcoal">{chart.messages.reduce((a, b) => a + (b || 0), 0)}</span> messages · <span className="font-bold text-charcoal">{chart.quotes.reduce((a, b) => a + (b || 0), 0)}</span> quote requests · <span className="font-bold text-charcoal">{chart.applications.reduce((a, b) => a + (b || 0), 0)}</span> applications
              </p>
            )}
            {chart && chart.labels.length > 0 ? (
              <div role="img" aria-label={`Enquiries chart for the last ${days} days`} className="mt-5 flex h-36 items-end gap-1 border-b border-line">
                {chart.labels.map((label, i) => (
                  <div key={i} className="flex h-full flex-1 flex-col justify-end" title={`${label}. Messages: ${chart.messages[i] || 0}, Quotes: ${chart.quotes[i] || 0}, Applications: ${chart.applications[i] || 0}`}>
                    <div className="rounded-t bg-brand-2" style={seg(chart.applications[i] || 0)} />
                    <div className="bg-accent" style={seg(chart.quotes[i] || 0)} />
                    <div className="bg-brand" style={seg(chart.messages[i] || 0)} />
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-10 text-center text-sm text-muted-2">No enquiry data for this period yet.</p>
            )}
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-medium text-muted">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-brand" /> Messages</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent" /> Quotes</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-brand-2" /> Applications</span>
            </div>
          </div>

          {can("projects") && <RecentTable title="Recent Projects" rows={recent.projects} cols={[["name", "Project"], ["category", "Category"]]} onViewAll={() => onNavigate("projects")} />}
          {can("messages") && <RecentTable title="Recent Messages" rows={recent.messages} cols={[["name", "From"], ["subject", "Subject"]]} onViewAll={() => onNavigate("messages")} />}
          {can("applications") && <RecentTable title="Recent Applications" rows={recent.applications} cols={[["name", "Applicant"], ["job_title", "Job"]]} onViewAll={() => onNavigate("applications")} />}
        </div>

        <DashboardSide notifications={notifications} activity={activity} onChanged={load} />
      </div>
    </div>
  );
}

function RecentTable({ title, rows, cols, onViewAll }: { title: string; rows: AdminRow[]; cols: [string, string][]; onViewAll?: () => void }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
        <h3 className="font-display text-[15px] font-bold text-charcoal">{title}</h3>
        {onViewAll && rows.length > 0 && (
          <button type="button" onClick={onViewAll} className="-my-2 flex min-h-11 shrink-0 items-center gap-0.5 px-1 text-xs font-semibold text-brand transition hover:underline">
            View all <ChevronRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      {rows.length === 0 ? (
        <p className="px-5 py-8 text-center text-sm text-muted">Nothing here yet.</p>
      ) : (
        <div className="overflow-x-auto overscroll-x-contain">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-paper/70 text-[11px] uppercase tracking-wider text-muted">
                {cols.map(([, label]) => (
                  <th key={label} scope="col" className="whitespace-nowrap px-5 py-2.5 font-bold">{label}</th>
                ))}
                <th scope="col" className="whitespace-nowrap px-5 py-2.5 font-bold">Date</th>
                <th scope="col" className="whitespace-nowrap px-5 py-2.5 text-right font-bold">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, 5).map((row) => (
                <tr key={String(row.id)} className="border-b border-line/60 transition last:border-0 hover:bg-brand-light/40">
                  {cols.map(([key], i) => (
                    <td key={key} className={`max-w-[220px] truncate px-5 py-3 ${i === 0 ? "font-semibold text-charcoal" : "font-medium text-muted"}`} title={displayValue(row[key])}>
                      {displayValue(row[key]) || "Not set"}
                    </td>
                  ))}
                  <td className="whitespace-nowrap px-5 py-3 text-muted">{formatShortDate(row.created_at) || "Not set"}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-right">{row.status ? <StatusPill status={displayValue(row.status)} /> : <span className="text-muted-2">Not set</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
