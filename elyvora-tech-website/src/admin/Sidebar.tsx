import {
  Briefcase, FileText, FolderKanban, Inbox, Layers, LayoutDashboard,
  LogOut, Mail, Quote, ScrollText, Settings as SettingsIcon, ShieldCheck, Star, Users, X, type LucideIcon, Cpu,
} from "lucide-react";
import { cn } from "../lib/cn";

export type AdminTab =
  | "dashboard" | "projects" | "services" | "technologies" | "team" | "testimonials"
  | "blog" | "jobs" | "applications" | "messages" | "quotes" | "settings" | "admins" | "activity";

export const TAB_TITLES: Record<AdminTab, { title: string; sub: string }> = {
  dashboard: { title: "Dashboard", sub: "Overview of your website activity" },
  projects: { title: "Projects", sub: "Manage portfolio projects" },
  services: { title: "Services", sub: "Manage services shown on the website" },
  technologies: { title: "Technologies", sub: "Manage the technology stack shown on the website" },
  team: { title: "Team", sub: "Manage team members" },
  testimonials: { title: "Testimonials", sub: "Manage client reviews" },
  blog: { title: "Blog", sub: "Manage blog posts" },
  jobs: { title: "Careers", sub: "Manage job openings" },
  applications: { title: "Applications", sub: "Review job applications" },
  messages: { title: "Messages", sub: "Contact form submissions" },
  quotes: { title: "Quote Requests", sub: "Project quote enquiries" },
  settings: { title: "Settings", sub: "Site configuration" },
  admins: { title: "Manage Admins", sub: "Admin accounts and module access" },
  activity: { title: "Activity Log", sub: "Who did what. Alerts and history" },
};

type NavItem = { id: AdminTab; label: string; icon: LucideIcon; countKey?: string; superOnly?: boolean };

const NAV: { group: string; items: NavItem[] }[] = [
  { group: "Main", items: [{ id: "dashboard", label: "Dashboard", icon: LayoutDashboard }] },
  {
    group: "Content",
    items: [
      { id: "projects", label: "Projects", icon: FolderKanban, countKey: "projects" },
      { id: "services", label: "Services", icon: Layers, countKey: "services" },
      { id: "technologies", label: "Technologies", icon: Cpu, countKey: "technologies" },
      { id: "team", label: "Team", icon: Users, countKey: "team" },
      { id: "testimonials", label: "Testimonials", icon: Star, countKey: "testimonials" },
      { id: "blog", label: "Blog", icon: FileText, countKey: "blog" },
    ],
  },
  {
    group: "Careers",
    items: [
      { id: "jobs", label: "Jobs", icon: Briefcase, countKey: "jobs" },
      { id: "applications", label: "Applications", icon: Inbox, countKey: "applications" },
    ],
  },
  {
    group: "Inbox",
    items: [
      { id: "messages", label: "Messages", icon: Mail, countKey: "messages" },
      { id: "quotes", label: "Quote Requests", icon: Quote, countKey: "quotes" },
    ],
  },
  {
    group: "System",
    items: [
      { id: "settings", label: "Settings", icon: SettingsIcon },
      { id: "admins", label: "Manage Admins", icon: ShieldCheck, superOnly: true },
      { id: "activity", label: "Activity Log", icon: ScrollText, superOnly: true, countKey: "activity" },
    ],
  },
];

type Props = {
  active: AdminTab;
  onNavigate: (tab: AdminTab) => void;
  counts: Record<string, number>;
  onLogout: () => void;
  mobileOpen: boolean;
  onClose?: () => void;
  isSuperAdmin: boolean;
  permissions: string[] | null;
};

export function Sidebar({ active, onNavigate, counts, onLogout, mobileOpen, onClose, isSuperAdmin, permissions }: Props) {
  // Restricted admins only see the modules they were granted. Settings
  // stays visible for everyone because the change-password form lives
  // there; the site-settings form itself is gated on the Settings page.
  const visibleNav = NAV.map((group) => ({
    ...group,
    items: group.items.filter((item) => {
      if (item.superOnly) return isSuperAdmin;
      if (item.id === "settings") return true;
      return permissions === null || permissions.includes(item.id);
    }),
  })).filter((group) => group.items.length > 0);
  return (
    <aside
      aria-label="Admin navigation"
      className={cn(
        // NOTE: never use the plain `invisible`/`visible` classes here.
        // Bootstrap CSS is imported globally and its
        // `.invisible { visibility: hidden !important }` beats Tailwind's
        // `lg:visible`, which hid the sidebar on desktop while the
        // content kept its lg:pl-64 offset (blank left column).
        // `max-lg:invisible` is a different class name, so Bootstrap
        // cannot override it, and the drawer is only hidden below lg.
        "fixed inset-y-0 left-0 z-40 flex w-64 max-w-[86vw] flex-col bg-ink text-grey shadow-2xl transition-[transform,visibility] duration-300 lg:shadow-none lg:translate-x-0",
        mobileOpen ? "translate-x-0" : "max-lg:invisible -translate-x-full lg:translate-x-0"
      )}
      style={{ backgroundImage: "linear-gradient(180deg, #0B1020 0%, #0B1020 55%, rgba(37,99,235,0.16) 130%)" }}
    >
      <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
        <span className="min-w-0 leading-tight">
          <img src="/elyvora-tech-logo-reverse-dark.png" alt="ElyvoraTech" className="h-10 w-auto max-w-[168px] bg-transparent object-contain object-left" />
          <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.16em] text-grey/80">Admin Panel</span>
        </span>
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close menu" className="ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-grey transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
      <nav className="sidebar-scroll flex-1 overflow-y-auto px-3 py-3">
        {visibleNav.map((section) => (
          <div key={section.group} className="mb-4">
            <p className="px-2 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-grey/80">{section.group}</p>
            <div className="space-y-1">
              {section.items.map((item) => {
                const count = item.countKey ? counts[item.countKey] : undefined;
                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    aria-current={active === item.id ? "page" : undefined}
                    className={cn(
                      "relative flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                      active === item.id
                        ? "bg-brand text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.8)]"
                        : "text-grey hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {active === item.id && <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-full bg-accent" aria-hidden="true" />}
                    <item.icon className={cn("h-[18px] w-[18px] shrink-0", active === item.id ? "text-white" : "text-grey/80")} />
                    <span className="truncate">{item.label}</span>
                    {count !== undefined && count > 0 && (
                      <span className={cn(
                        "ml-auto shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold leading-none",
                        active === item.id ? "bg-white/20 text-white" : item.id === "activity" && count > 0 ? "bg-red-600 text-white" : "bg-white/10 text-grey"
                      )}>
                        {count > 99 ? "99+" : count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
      <div className="border-t border-white/10 p-3">
        <button type="button" onClick={onLogout} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-grey transition hover:bg-red-500/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          <LogOut className="h-[18px] w-[18px]" /> Sign Out
        </button>
      </div>
    </aside>
  );
}
