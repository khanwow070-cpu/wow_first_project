import "./bootstrap.css";
import { useCallback, useEffect, useState } from "react";
import { m as motion, useReducedMotion } from "framer-motion";
import { ADMIN_INFO_KEY, activityApi, authApi, clearSession, dashboardApi, getStoredAdmin, type ActivityRow, type AdminInfo } from "./api";
import type { AdminRow } from "./types";
import { Login } from "./Login";
import { ForcePasswordChange } from "./ForcePasswordChange";
import { Sidebar, type AdminTab } from "./Sidebar";
import { Topbar } from "./Topbar";
import { Dashboard } from "./sections/Dashboard";
import { Projects } from "./sections/Projects";
import { Services } from "./sections/Services";
import { Technologies } from "./sections/Technologies";
import { Team } from "./sections/Team";
import { Testimonials } from "./sections/Testimonials";
import { Blog } from "./sections/Blog";
import { Jobs } from "./sections/Jobs";
import { Applications } from "./sections/Applications";
import { Messages } from "./sections/Messages";
import { Quotes } from "./sections/Quotes";
import { Settings } from "./sections/Settings";
import { Admins } from "./sections/Admins";
import { ActivityLog } from "./sections/ActivityLog";

const TAB_ORDER: AdminTab[] = [
  "dashboard", "projects", "services", "technologies", "team", "testimonials", "blog",
  "jobs", "applications", "messages", "quotes", "settings", "admins", "activity",
];

export default function AdminApp() {
  const [authed, setAuthed] = useState(() => localStorage.getItem("cc_admin_auth") === "1");
  const [adminInfo, setAdminInfo] = useState<AdminInfo | null>(() => getStoredAdmin());
  const [tab, setTab] = useState<AdminTab>("dashboard");
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [mobileNav, setMobileNav] = useState(false);
  const [unread, setUnread] = useState(0);
  const [notifications, setNotifications] = useState<AdminRow[]>([]);
  const [alerts, setAlerts] = useState<ActivityRow[]>([]);
  const [alertsUnread, setAlertsUnread] = useState(0);
  const [unreadAlerts, setUnreadAlerts] = useState(0);
  const reduce = useReducedMotion();

  const isSuperAdmin = adminInfo?.role === "Super Admin";
  const permissions: string[] | null = isSuperAdmin ? null : adminInfo?.permissions ?? [];

  // Settings is always reachable (the change-password form lives there);
  // Manage Admins is Super Admin only; everything else follows the
  // permission list the Super Admin granted.
  const allowed = useCallback(
    (t: AdminTab): boolean => {
      if (t === "admins" || t === "activity") return isSuperAdmin;
      if (t === "settings") return true;
      return permissions === null || permissions.includes(t);
    },
    [isSuperAdmin, permissions]
  );
  const allowedTabs = TAB_ORDER.filter(allowed);

  const loadCounts = useCallback(async () => {
    const [summaryResult, notificationsResult] = await Promise.allSettled([
      dashboardApi.summary(),
      dashboardApi.notifications(),
    ]);
    if (summaryResult.status === "fulfilled") {
      const summary = summaryResult.value;
      setCounts({
        projects: summary.totalProjects,
        services: summary.totalServices,
        team: summary.teamMembers,
        testimonials: summary.testimonials,
        blog: summary.blogPosts,
        jobs: summary.jobs,
        applications: summary.applications,
        messages: summary.newMessages,
        quotes: summary.quoteRequests,
        technologies: summary.totalTechnologies,
      });
    }
    if (notificationsResult.status === "fulfilled") {
      const rows = notificationsResult.value as AdminRow[];
      setNotifications(rows);
      setUnread(rows.filter((n) => !n.is_read && !n.read).length);
    }
  }, []);

  const loadAlerts = useCallback(async () => {
    if (!isSuperAdmin) return;
    try {
      const feed = await activityApi.alerts();
      setAlerts(feed.rows);
      setAlertsUnread(feed.unread);
      setUnreadAlerts(feed.unreadAlerts);
    } catch {
      // Alerts are a Super Admin extra; the panel works without them.
    }
  }, [isSuperAdmin]);

  useEffect(() => {
    if (authed) loadCounts();
  }, [authed, tab, loadCounts]);

  useEffect(() => {
    if (authed) loadAlerts();
  }, [authed, tab, loadAlerts]);

  // Opening the Activity Log marks the security alerts as read, so an
  // alert is only ever cleared by actually looking at the log.
  useEffect(() => {
    if (authed && tab === "activity" && adminInfo?.role === "Super Admin") {
      activityApi.readAllAlerts().then(loadAlerts).catch(() => { /* keep state */ });
    }
  }, [authed, tab, adminInfo?.role, loadAlerts]);

  const refreshAdmin = useCallback(async () => {
    try {
      const me = await authApi.me();
      setAdminInfo(me);
      localStorage.setItem(ADMIN_INFO_KEY, JSON.stringify(me));
    } catch {
      // Profile refresh is cosmetic; the panel keeps the stored info.
    }
  }, []);

  // Sessions started before roles existed have no stored admin info 
  // fetch it once so the sidebar and guards know who is signed in.
  useEffect(() => {
    if (!authed || adminInfo) return;
    authApi.me()
      .then((info) => {
        localStorage.setItem(ADMIN_INFO_KEY, JSON.stringify(info));
        setAdminInfo(info);
      })
      .catch(() => {});
  }, [authed, adminInfo]);

  useEffect(() => {
    document.title = "Admin Panel | ElyvoraTech";
  }, []);

  // A restricted admin never stays on a tab they cannot access. Send
  // them to the first module they were granted.
  useEffect(() => {
    if (authed && !allowed(tab)) {
      setTab(allowedTabs[0] || "settings");
    }
  }, [authed, tab, allowed, allowedTabs]);

  useEffect(() => {
    if (!mobileNav) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileNav(false);
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [mobileNav]);

  function navigate(next: AdminTab) {
    setTab(next);
    setMobileNav(false);
  }

  function handleLogout() {
    clearSession();
    setAdminInfo(null);
    setAuthed(false);
  }

  function handleLogin() {
    setAdminInfo(getStoredAdmin());
    setAuthed(true);
  }

  if (!authed) return <Login onLogin={handleLogin} />;

  // Accounts created by the Super Admin sign in with a temporary
  // password and must replace it before the panel opens.
  if (adminInfo?.mustChangePassword) {
    return (
      <ForcePasswordChange
        admin={adminInfo}
        onDone={() => {
          setAdminInfo((prev) => (prev ? { ...prev, mustChangePassword: false } : prev));
          void refreshAdmin();
        }}
        onLogout={handleLogout}
      />
    );
  }


  return (
    <div className="min-h-dvh bg-paper font-sans text-charcoal antialiased">
      <Sidebar
        active={tab}
        onNavigate={navigate}
        counts={{ ...counts, activity: unreadAlerts }}
        onLogout={handleLogout}
        mobileOpen={mobileNav}
        onClose={() => setMobileNav(false)}
        isSuperAdmin={isSuperAdmin}
        permissions={permissions}
      />
      {mobileNav && (
        <button type="button" aria-label="Close menu" onClick={() => setMobileNav(false)} className="fixed inset-0 z-30 bg-ink/60 backdrop-blur-[2px] lg:hidden" />
      )}
      <div className="lg:pl-64">
        <Topbar active={tab} unread={unread + alertsUnread} notifications={notifications} onNavigate={navigate} onLogout={handleLogout} onNotificationsChanged={loadCounts} onMenuClick={() => setMobileNav(true)} alerts={alerts} alertsUnread={alertsUnread} onAlertsChanged={loadAlerts} admin={adminInfo} />
        <motion.main
          key={tab}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full min-w-0 max-w-[1440px] p-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:p-6 lg:p-8"
        >
          {tab === "dashboard" && <Dashboard onNavigate={navigate} allowedTabs={allowedTabs} adminName={adminInfo?.name} />}
          {tab === "projects" && <Projects />}
          {tab === "services" && <Services />}
          {tab === "technologies" && <Technologies />}
          {tab === "team" && <Team />}
          {tab === "testimonials" && <Testimonials />}
          {tab === "blog" && <Blog />}
          {tab === "jobs" && <Jobs />}
          {tab === "applications" && <Applications />}
          {tab === "messages" && <Messages />}
          {tab === "quotes" && <Quotes />}
          {tab === "settings" && <Settings canManage={permissions === null || permissions.includes("settings")} onProfileChanged={refreshAdmin} />}
          {tab === "admins" && isSuperAdmin && <Admins />}
          {tab === "activity" && isSuperAdmin && <ActivityLog />}
        </motion.main>
      </div>
    </div>
  );
}
