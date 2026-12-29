import { useEffect, useState } from "react";
import { API_BASE } from "../lib/api";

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
}

// Shown until the API answers (and if it is unreachable), so the footer
// and contact page always display sensible contact details.
const FALLBACK: SiteSettings = {
  siteName: "ElyvoraTech",
  contactEmail: "mahazsattar786@gmail.com",
  phone: "+92 348 0955654",
  address: "Hazara University",
  linkedinUrl: "",
  githubUrl: "",
  facebookUrl: "",
  instagramUrl: "",
  xUrl: "",
};

let cache: SiteSettings | null = null;
let pending: Promise<SiteSettings> | null = null;

function load(): Promise<SiteSettings> {
  // Share one in-flight request, but refetch on later mounts so a
  // settings change saved in the admin panel shows on the public
  // site without a full page reload.
  if (!pending) {
    pending = fetch(`${API_BASE}/api/settings`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("settings unavailable"))))
      .then((data) => {
        const merged = { ...FALLBACK, ...(data as Partial<SiteSettings>) };
        if (!merged.siteName?.trim()) merged.siteName = FALLBACK.siteName;
        cache = merged;
        return cache;
      })
      .catch(() => cache ?? FALLBACK)
      .finally(() => { pending = null; });
  }
  return pending;
}

export function useSiteSettings(): SiteSettings {
  const [settings, setSettings] = useState<SiteSettings>(cache ?? FALLBACK);
  useEffect(() => {
    let live = true;
    load().then((s) => { if (live) setSettings(s); });
    return () => { live = false; };
  }, []);
  return settings;
}
