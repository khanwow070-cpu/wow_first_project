import { Bell, Briefcase, FileText, FolderKanban, Mail, Quote, UserPlus, type LucideIcon } from "lucide-react";
import type { AdminRow } from "../types";
import { displayValue, formatShortDate } from "../utils";
import { dashboardApi } from "../api";

const ACTIVITY_ICONS: Record<string, LucideIcon> = {
  project: FolderKanban,
  message: Mail,
  quote: Quote,
  application: Briefcase,
  blog: FileText,
  user: UserPlus,
};

type Props = {
  notifications: AdminRow[];
  activity: AdminRow[];
  onChanged: () => void;
};

export function DashboardSide({ notifications, activity, onChanged }: Props) {
  const unread = notifications.filter((n) => !n.is_read && !n.read).length;

  async function markAll() {
    try {
      await dashboardApi.markAllNotificationsRead();
      onChanged();
    } catch {
      // panel keeps its current state if the API is unreachable
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-display text-[15px] font-bold text-charcoal">
            <Bell className="h-4 w-4 text-brand" /> Notifications
            {unread > 0 && <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold leading-none text-white">{unread} new</span>}
          </h3>
          {unread > 0 && (
            <button type="button" onClick={markAll} className="-my-2 flex min-h-11 shrink-0 items-center px-1 text-xs font-semibold text-brand hover:underline">Mark all read</button>
          )}
        </div>
        <div className="mt-4 space-y-2">
          {notifications.length === 0 && <p className="py-4 text-center text-sm text-muted">No notifications</p>}
          {notifications.slice(0, 6).map((n) => (
            <button
              type="button"
              key={String(n.id)}
              onClick={async () => {
                if (n.id === undefined) return;
                try { await dashboardApi.markNotificationRead(n.id); onChanged(); } catch { /* keep state */ }
              }}
              className={`w-full rounded-xl px-3.5 py-3 text-left transition hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${!n.is_read && !n.read ? "bg-brand-light" : ""}`}
            >
              <p className="line-clamp-2 break-words text-[13px] font-semibold leading-snug text-charcoal">{displayValue(n.title || n.message)}</p>
              {n.message && n.title ? <p className="mt-0.5 line-clamp-1 text-xs text-muted">{displayValue(n.message)}</p> : null}
              <p className="mt-1 text-[11px] text-muted-2">{formatShortDate(n.created_at)}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
        <h3 className="font-display text-[15px] font-bold text-charcoal">Recent Activity</h3>
        <div className="mt-4 space-y-1">
          {activity.length === 0 && <p className="py-4 text-center text-sm text-muted">No recent activity</p>}
          {activity.slice(0, 8).map((a) => {
            const Icon = ACTIVITY_ICONS[String(a.entity_type || a.type || "")] || FileText;
            return (
              <div key={String(a.id)} className="flex items-start gap-3 rounded-xl px-2 py-2.5 transition hover:bg-paper">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium text-charcoal/80" title={displayValue(a.description || a.action)}>{displayValue(a.description || a.action)}</p>
                  <p className="text-[11px] text-muted-2">{formatShortDate(a.created_at)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
