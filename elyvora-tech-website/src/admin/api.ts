import { API_BASE } from "../lib/api";
import type { AdminRow } from "./types";

export const TOKEN_KEY = "cc_admin_token";
export const AUTH_KEY = "cc_admin_auth";
export const ADMIN_INFO_KEY = "cc_admin_info";

export interface AdminInfo {
  id: number;
  name: string;
  email: string;
  role: string;
  permissions: string[] | null;
  avatar?: string;
  status?: string;
  lastLogin?: string | null;
  createdAt?: string;
  mustChangePassword?: boolean;
}

export function getStoredAdmin(): AdminInfo | null {
  try {
    const raw = localStorage.getItem(ADMIN_INFO_KEY);
    return raw ? (JSON.parse(raw) as AdminInfo) : null;
  } catch {
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(AUTH_KEY);
  localStorage.removeItem(ADMIN_INFO_KEY);
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token = localStorage.getItem(TOKEN_KEY);
  const response = await fetch(`${API_BASE}${path}`, {
    cache: "no-store",
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers || {}),
    },
  });
  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401 && token) {
      // Session expired or was revoked: drop back to the login screen.
      clearSession();
      window.location.reload();
    }
    const message = (data as { error?: string } | null)?.error || `Request failed (${response.status})`;
    throw new Error(message);
  }
  return data as T;
}

export const adminApi = {
  async upload(file: File): Promise<string> {
    const token = localStorage.getItem(TOKEN_KEY);
    const body = new FormData();
    body.append("image", file);
    const response = await fetch(`${API_BASE}/api/admin/upload`, {
      method: "POST",
      body,
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    const data: unknown = await response.json().catch(() => null);
    if (!response.ok) {
      const message = (data as { error?: string } | null)?.error || `Upload failed (${response.status})`;
      throw new Error(message);
    }
    return (data as { url: string }).url;
  },
  async list(endpoint: string): Promise<AdminRow[]> {
    const data = await request<unknown>(endpoint);
    return Array.isArray(data) ? (data as AdminRow[]) : [];
  },
  create(endpoint: string, payload: Record<string, unknown>) {
    return request<AdminRow>(endpoint, { method: "POST", body: JSON.stringify(payload) });
  },
  update(endpoint: string, id: number | string, payload: Record<string, unknown>) {
    return request<AdminRow>(`${endpoint}/${id}`, { method: "PUT", body: JSON.stringify(payload) });
  },
  remove(endpoint: string, id: number | string) {
    return request<unknown>(`${endpoint}/${id}`, { method: "DELETE" });
  },
  async downloadApplicationResume(id: number | string, filename: string) {
    const token = localStorage.getItem(TOKEN_KEY);
    const response = await fetch(`${API_BASE}/api/admin/applications/${id}/resume`, {
      cache: "no-store",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!response.ok) {
      const data: unknown = await response.json().catch(() => null);
      throw new Error((data as { error?: string } | null)?.error || "Resume download failed.");
    }
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename || "resume.pdf";
    a.click();
    URL.revokeObjectURL(url);
  },
};

export interface DashboardSummary {
  totalProjects: number;
  totalServices: number;
  teamMembers: number;
  testimonials: number;
  blogPosts: number;
  jobs: number;
  applications: number;
  newMessages: number;
  quoteRequests: number;
  totalTechnologies: number;
}

export const dashboardApi = {
  summary: () => request<DashboardSummary>("/api/dashboard/summary"),
  recent: () => request<{ projects: AdminRow[]; messages: AdminRow[]; applications: AdminRow[] }>("/api/dashboard/recent"),
  chart: (days = 30) => request<{ labels: string[]; messages: number[]; quotes: number[]; applications: number[] }>(`/api/dashboard/chart?days=${days}`),
  activity: () => request<AdminRow[]>("/api/activity-logs"),
  notifications: () => request<AdminRow[]>("/api/notifications"),
  markNotificationRead: (id: number | string) => request<unknown>(`/api/notifications/${id}/read`, { method: "PUT" }),
  markAllNotificationsRead: () => request<unknown>("/api/notifications/read-all", { method: "PUT" }),
};

export interface SiteSettings {
  siteName: string;
  contactEmail: string;
  phone: string;
  address: string;
  linkedinUrl: string;
  githubUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  xUrl: string;
  timezone: string;
  currency: string;
  notifyMessages: boolean;
  notifyQuotes: boolean;
  notifyApplications: boolean;
}

export const settingsApi = {
  get: () => request<SiteSettings>("/api/settings"),
  update: (payload: SiteSettings) => request<SiteSettings>("/api/admin/settings", { method: "PUT", body: JSON.stringify(payload) }),
};

export const authApi = {
  updateProfile: (data: { name?: string; email?: string; currentPassword: string; newPassword?: string }) =>
    request<AdminInfo>("/api/auth/profile", { method: "PUT", body: JSON.stringify(data) }),
  changePassword: (email: string, currentPassword: string, newPassword: string) =>
    request<{ success: boolean }>("/api/auth/password", { method: "PUT", body: JSON.stringify({ email, currentPassword, newPassword }) }),
  me: () => request<AdminInfo>("/api/auth/me"),
  updateAvatar: (avatar: string) =>
    request<{ avatar: string }>("/api/auth/avatar", { method: "PUT", body: JSON.stringify({ avatar }) }),
  forgot: (email: string) =>
    request<{ success: boolean }>("/api/auth/forgot", { method: "POST", body: JSON.stringify({ email }) }),
  reset: (token: string, newPassword: string) =>
    request<{ success: boolean }>("/api/auth/reset", { method: "POST", body: JSON.stringify({ token, newPassword }) }),
};

export interface ActivityRow {
  id: number;
  adminId: number | null;
  adminName: string;
  action: string;
  module: string;
  detail: string;
  isAlert: boolean;
  isRead: boolean;
  createdAt: string;
}

export const activityApi = {
  list: (admin = "", module = "") =>
    request<{ rows: ActivityRow[]; admins: string[]; modules: string[] }>(`/api/admin/activity?admin=${encodeURIComponent(admin)}&module=${encodeURIComponent(module)}`),
  alerts: () => request<{ rows: ActivityRow[]; unread: number; unreadAlerts: number }>("/api/admin/activity/alerts"),
  readAlert: (id: number | string) => request<unknown>(`/api/admin/activity/alerts/${id}/read`, { method: "PUT" }),
  readAllAlerts: () => request<unknown>("/api/admin/activity/alerts/read-all", { method: "PUT" }),
};

export const adminsApi = {
  list: () => request<AdminInfo[]>("/api/admin/admins"),
  create: (payload: { name: string; email: string; password: string; role?: string; permissions: string[] }) =>
    request<AdminInfo>("/api/admin/admins", { method: "POST", body: JSON.stringify(payload) }),
  update: (id: number | string, payload: { name: string; status: string; role?: string; permissions: string[]; password?: string }) =>
    request<AdminInfo>(`/api/admin/admins/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  remove: (id: number | string) => request<unknown>(`/api/admin/admins/${id}`, { method: "DELETE" }),
};
