import { findSettings, saveSettings } from "../repositories/settings.js";
import { settingsRow } from "../db/seed/settings.js";
import { isSafeLink, cleanField } from "../utils/normalize.js";

function toApi(row, { includeNotify = true } = {}) {
  const r = row || settingsRow;
  return {
    siteName: r.site_name,
    contactEmail: r.contact_email,
    phone: r.phone,
    address: r.address,
    linkedinUrl: r.linkedin_url || "",
    githubUrl: r.github_url || "",
    facebookUrl: r.facebook_url || "",
    instagramUrl: r.instagram_url || "",
    xUrl: r.x_url || "",
    timezone: r.timezone,
    currency: r.currency,
    // Notification toggles are admin-only state; the public settings
    // response omits them (the website never reads them).
    ...(includeNotify
      ? {
          notifyMessages: Boolean(r.notify_messages),
          notifyQuotes: Boolean(r.notify_quotes),
          notifyApplications: Boolean(r.notify_applications),
        }
      : {}),
  };
}

export async function getSettings({ admin = false } = {}) {
  return toApi(await findSettings(), { includeNotify: admin });
}

export async function updateSettings(body) {
  const text = (v, max) => cleanField(v).slice(0, max);
  const data = {
    site_name: text(body.siteName, 120),
    contact_email: text(body.contactEmail, 160),
    phone: text(body.phone, 60),
    address: text(body.address, 255),
    linkedin_url: text(body.linkedinUrl, 500),
    github_url: text(body.githubUrl, 500),
    facebook_url: text(body.facebookUrl, 500),
    instagram_url: text(body.instagramUrl, 500),
    x_url: text(body.xUrl, 500),
    timezone: text(body.timezone, 60) || "Asia/Karachi",
    currency: text(body.currency, 10) || "PKR",
    notify_messages: body.notifyMessages ? 1 : 0,
    notify_quotes: body.notifyQuotes ? 1 : 0,
    notify_applications: body.notifyApplications ? 1 : 0,
  };
  for (const [field, label] of [["linkedin_url","LinkedIn"],["github_url","GitHub"],["facebook_url","Facebook"],["instagram_url","Instagram"],["x_url","X"]]) {
    if (data[field] && !isSafeLink(data[field], { allowRelative: false })) {
      throw Object.assign(new Error(`${label} link must be a valid https:// or http:// URL, or left empty.`), { status: 400 });
    }
  }
  const badRequest = (message) => Object.assign(new Error(message), { status: 400 });
  if (!data.site_name) throw badRequest("Site name is required.");
  // Contact email and phone may be left empty to hide them on the
  // website; when filled in they must be valid.
  if (data.contact_email && !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(data.contact_email)) {
    throw badRequest("The Email us address must be a valid email address, or left empty to hide it.");
  }
  if (data.phone) {
    const digits = data.phone.replace(/\D/g, "");
    if (!/^[+()\-\s0-9]+$/.test(data.phone) || digits.length < 7 || digits.length > 15) {
      throw badRequest("The Call us number must be a valid phone number with 7 to 15 digits, or left empty to hide it.");
    }
  }
  if (!/^[A-Za-z]{3}$/.test(data.currency)) {
    throw badRequest("Currency must be a 3-letter code such as PKR.");
  }
  data.currency = data.currency.toUpperCase();
  if (!/^[A-Za-z_]+(?:\/[A-Za-z_+-]+)+$/.test(data.timezone) && data.timezone !== "UTC") {
    throw badRequest("Timezone must be a valid zone such as Asia/Karachi.");
  }
  return toApi(await saveSettings(data));
}
