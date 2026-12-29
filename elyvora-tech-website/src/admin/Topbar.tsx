import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Bell, ChevronDown, ExternalLink, LogOut, Menu, Settings } from "lucide-react";
import { TAB_TITLES, type AdminTab } from "./Sidebar";
import { activityApi, dashboardApi, type ActivityRow, type AdminInfo } from "./api";
import { Avatar } from "./components/Avatar";
import type { AdminRow } from "./types";
import { displayValue, formatShortDate } from "./utils";
import { cn } from "../lib/cn";

type TopbarProps = {
  active: AdminTab;
  unread: number;
  notifications: AdminRow[];
  onNavigate: (tab: AdminTab) => void;
  onLogout: () => void;
  onNotificationsChanged: () => void;
  onMenuClick: () => void;
  alerts?: ActivityRow[];
  alertsUnread?: number;
  onAlertsChanged?: () => void;
  admin?: AdminInfo | null;
};

const ACTION_TEXT: Record<string, string> = {
  create: "added", update: "edited", delete: "deleted", login: "logged in",
  access_denied: "tried to open a module without access",
  failed_login_alert: "tried the wrong password 3+ times",
};

export function Topbar({ active, unread, notifications, onNavigate, onLogout, onNotificationsChanged, onMenuClick, alerts = [], alertsUnread = 0, onAlertsChanged, admin }: TopbarProps) {
  const meta = TAB_TITLES[active];
  const [open, setOpen] = useState<"bell" | "admin" | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close the panels on outside click, Escape key, or tab change.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(null);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(null);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  useEffect(() => { setOpen(null); }, [active]);

  // Opening the bell marks the regular notifications as read right
  // away. Security alerts are NOT cleared here. They clear when the
  // Super Admin opens the Activity Log, so none of them is missed.
  async function markNotificationsRead() {
    try {
      await dashboardApi.markAllNotificationsRead();
      onNotificationsChanged();
    } catch { /* panel keeps its current state if the API is unreachable */ }
  }

  async function openAlert(a: ActivityRow) {
    try {
      if (!a.isRead) await activityApi.readAlert(a.id);
    } catch { /* keep state */ }
    onAlertsChanged?.();
    setOpen(null);
    onNavigate("activity");
  }

  async function markOneRead(n: AdminRow) {
    if (n.id === undefined || n.is_read || n.read) return;
    try {
      await dashboardApi.markNotificationRead(n.id);
      onNotificationsChanged();
    } catch { /* keep state */ }
  }

  return (
    <header className="sticky top-0 z-30 flex items-center gap-2 border-b border-line bg-white/90 px-4 py-3 backdrop-blur sm:gap-4 sm:px-6 sm:py-4 lg:px-8">
      <button type="button" onClick={onMenuClick} aria-label="Open menu" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line text-muted transition hover:border-brand/40 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 lg:hidden">
        <Menu className="h-5 w-5" />
      </button>
      <div className="mr-auto min-w-0">
        <h1 className="truncate font-display text-lg font-extrabold text-charcoal sm:text-xl">{meta.title}</h1>
        <p className="hidden truncate text-[13px] text-muted min-[420px]:block">{meta.sub}</p>
      </div>
      <Link to="/" target="_blank" rel="noopener noreferrer" className="hidden min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-brand px-4 py-2 text-sm font-semibold text-brand transition hover:bg-brand-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 md:flex">
        <ExternalLink className="h-4 w-4" /> View Website
      </Link>

      <div ref={menuRef} className="relative flex shrink-0 items-center gap-2 sm:gap-3">
        {/* Notifications bell */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              const opening = open !== "bell";
              setOpen(opening ? "bell" : null);
              if (opening && notifications.some((n) => !n.is_read && !n.read)) void markNotificationsRead();
            }}
            aria-label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"}
            aria-haspopup="true"
            aria-expanded={open === "bell"}
            className={cn(
              "relative flex h-11 w-11 items-center justify-center rounded-xl border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
              open === "bell" ? "border-brand bg-brand-light text-brand" : "border-line text-muted hover:text-charcoal"
            )}
          >
            <Bell className="h-5 w-5" />
            {unread > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold leading-none text-white ring-2 ring-white">{unread > 99 ? "99+" : unread}</span>
            )}
          </button>
          {open === "bell" && (
            <div className="fixed inset-x-4 top-[76px] z-50 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_50px_-16px_rgba(11,16,32,0.35)] sm:absolute sm:inset-x-auto sm:right-0 sm:top-[calc(100%+10px)] sm:w-[min(350px,calc(100vw-2rem))]">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <p className="font-display text-sm font-bold text-charcoal">Notifications</p>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {alerts.length > 0 && (
                  <div className="border-b border-line">
                    <p className="flex items-center gap-2 px-4 pb-1 pt-3 text-[11px] font-bold uppercase tracking-wider text-muted-2">
                      Admin Activity
                      {alertsUnread > 0 && <span className="rounded-full bg-red-600 px-1.5 py-px text-[10px] font-bold text-white">{alertsUnread} new</span>}
                    </p>
                    {alerts.slice(0, 4).map((a) => (
                      <button
                        type="button"
                        key={`alert-${a.id}`}
                        onClick={() => openAlert(a)}
                        className={cn("block w-full px-4 py-2.5 text-left transition hover:bg-paper", a.isAlert ? "bg-red-50" : !a.isRead && "bg-brand-light")}
                      >
                        <p className="flex items-start gap-1.5 break-words text-[13px] font-semibold leading-snug text-charcoal">
                          {a.isAlert && <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600" />}
                          <span>{a.adminName} {ACTION_TEXT[a.action] || a.action}{a.module && a.module !== "auth" ? ` in ${a.module}` : ""}</span>
                        </p>
                        {a.detail ? <p className="mt-0.5 line-clamp-1 text-xs text-muted">{a.detail}</p> : null}
                        <p className="mt-1 text-[11px] text-muted-2">{formatShortDate(a.createdAt)}</p>
                      </button>
                    ))}
                  </div>
                )}
                {notifications.length === 0 && alerts.length === 0 && <p className="px-4 py-8 text-center text-sm text-muted-2">No notifications</p>}
                {notifications.slice(0, 6).map((n) => (
                  <button
                    key={String(n.id)}
                    onClick={() => markOneRead(n)}
                    className={cn("block w-full border-b border-line/60 px-4 py-3 text-left transition last:border-0 hover:bg-paper", !n.is_read && !n.read && "bg-brand-light")}
                  >
                    <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-charcoal">{displayValue(n.title || n.message)}</p>
                    {n.message && n.title ? <p className="mt-0.5 line-clamp-1 text-xs text-muted">{displayValue(n.message)}</p> : null}
                    <p className="mt-1 text-[11px] text-muted-2">{formatShortDate(n.created_at)}</p>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => { setOpen(null); onNavigate("dashboard"); }}
                className="block min-h-11 w-full border-t border-line px-4 py-3 text-center text-[13px] font-semibold text-brand transition hover:bg-paper"
              >
                View all on Dashboard
              </button>
            </div>
          )}
        </div>

        {/* Admin menu */}
        <div className="relative">
          <button type="button" onClick={() => setOpen(open === "admin" ? null : "admin")} className="flex items-center gap-2.5 rounded-xl py-1 pl-1 pr-1.5 transition hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 sm:pr-2" aria-label="Admin menu" aria-haspopup="true" aria-expanded={open === "admin"}>
            <Avatar name={admin?.name} email={admin?.email} src={admin?.avatar} className="h-10 w-10 text-sm" />
            <span className="hidden max-w-[160px] leading-tight md:block text-left">
              <span className="block truncate text-sm font-bold text-charcoal">{admin?.name || "Admin"}</span>
              <span className="block truncate text-xs text-muted">{admin?.role || "Administrator"}</span>
            </span>
            <ChevronDown className={cn("hidden h-4 w-4 shrink-0 text-muted-2 transition sm:block", open === "admin" && "rotate-180")} />
          </button>
          {open === "admin" && (
            <div className="absolute right-0 top-[calc(100%+10px)] z-50 w-[min(240px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_50px_-16px_rgba(11,16,32,0.35)]">
              <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
                <Avatar name={admin?.name} email={admin?.email} src={admin?.avatar} className="h-9 w-9 text-[13px]" />
                <span className="min-w-0 leading-tight">
                  <span className="block truncate text-sm font-bold text-charcoal">{admin?.name || "Admin"}</span>
                  <span className="block truncate text-xs text-muted" title={admin?.email}>{admin?.email || "Administrator"}</span>
                </span>
              </div>
              <div className="p-1.5 text-sm">
                <button type="button" onClick={() => { setOpen(null); onNavigate("settings"); }} className="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3 py-2 font-medium text-charcoal/80 transition hover:bg-paper">
                  <Settings className="h-4 w-4 text-muted" /> Settings
                </button>
                <Link to="/" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(null)} className="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3 py-2 font-medium text-charcoal/80 transition hover:bg-paper">
                  <ExternalLink className="h-4 w-4 text-muted" /> View Website
                </Link>
                <button type="button" onClick={onLogout} className="mt-1 flex min-h-11 w-full items-center gap-2.5 rounded-lg border-t border-line px-3 py-2 font-medium text-red-600 transition hover:bg-red-50">
                  <LogOut className="h-4 w-4" /> Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
