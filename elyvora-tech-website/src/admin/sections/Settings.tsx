import { useEffect, useState } from "react";
import { Bell, Check, ChevronDown, Globe, Loader2 } from "lucide-react";
import { adminErrorCls, adminInputCls, adminLabelCls, adminSuccessCls } from "../components/fieldStyles";
import { settingsApi, type SiteSettings } from "../api";
import { ChangePassword } from "./ChangePassword";
import { ProfilePhoto } from "./ProfilePhoto";
import { ErrorState, LoadingState } from "../components/SectionState";
import { isValidEmail, isValidPhone, isValidUrl, sanitizePhone } from "../validation";

const inputCls = adminInputCls;
const labelCls = adminLabelCls;
const helpCls = "mt-1.5 text-xs leading-relaxed text-muted-2";

const EMPTY: SiteSettings = {
  siteName: "", contactEmail: "", phone: "", address: "",
  linkedinUrl: "", githubUrl: "", facebookUrl: "", instagramUrl: "", xUrl: "",
  timezone: "Asia/Karachi", currency: "PKR",
  notifyMessages: true, notifyQuotes: true, notifyApplications: false,
};

function Toggle({ label, text, on, onChange }: { label: string; text: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4 py-1.5">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-charcoal">{label}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-muted">{text}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => onChange(!on)}
        className="relative flex h-11 w-14 shrink-0 items-center justify-center rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2"
        aria-label={label}
      >
        <span aria-hidden="true" className={`relative h-6 w-11 rounded-full transition ${on ? "bg-brand" : "bg-grey"}`}>
          <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
        </span>
      </button>
    </div>
  );
}

export function Settings({ canManage = true, onProfileChanged }: { canManage?: boolean; onProfileChanged?: () => void }) {
  const [values, setValues] = useState<SiteSettings>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");

  async function load() {
    setLoading(true);
    setLoadError("");
    try {
      setValues({ ...EMPTY, ...(await settingsApi.get()) });
    } catch (cause) {
      setLoadError(cause instanceof Error ? cause.message : "Settings could not be loaded.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  function set<K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (saving) return;
    if (values.contactEmail.trim() && !isValidEmail(values.contactEmail)) {
      setSaveError("The Email us address must be a valid email address.");
      return;
    }
    for (const [key, label] of [["linkedinUrl", "LinkedIn"], ["githubUrl", "GitHub"], ["facebookUrl", "Facebook"], ["instagramUrl", "Instagram"], ["xUrl", "X"]] as const) {
      if (values[key].trim() && !isValidUrl(values[key])) {
        setSaveError(`${label} link must be a valid https:// or http:// URL, or left empty.`);
        return;
      }
    }
    if (values.phone.trim() && !isValidPhone(values.phone)) {
      setSaveError("The Call us number must be a valid phone number with 7 to 15 digits.");
      return;
    }
    setSaving(true);
    setSaveError("");
    try {
      setValues(await settingsApi.update(values));
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (cause) {
      setSaveError(cause instanceof Error ? cause.message : "Could not save settings.");
    } finally {
      setSaving(false);
    }
  }

  if (!canManage) {
    return (
      <div className="max-w-xl space-y-4">
        <p className={adminSuccessCls}>
          Site settings are managed by the Super Admin. You can change your own password below.
        </p>
        <ProfilePhoto onChanged={onProfileChanged} />
        <ChangePassword onChanged={onProfileChanged} />
      </div>
    );
  }

  if (loading) return <div className="rounded-2xl border border-line bg-white"><LoadingState label="Loading settings…" /></div>;
  if (loadError) return <div className="rounded-2xl border border-line bg-white"><ErrorState message={loadError} onRetry={load} /></div>;

  return (
    <form noValidate onSubmit={handleSave} className="grid gap-6 xl:grid-cols-2">
      <div className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
        <h2 className="flex items-center gap-2 font-display text-[15px] font-bold text-charcoal"><Globe className="h-4 w-4 shrink-0 text-brand" /> General</h2>
        <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
          These details appear on the public website. The Contact section in the footer and the Prefer to reach out directly card on the Contact page read them from here.
        </p>
        <div className="mt-5 grid gap-4 [&>*]:min-w-0">
          <div><label htmlFor="settings-site-name" className={labelCls}>Site Name</label><input id="settings-site-name" aria-describedby="settings-site-name-help" autoComplete="organization" className={inputCls} value={values.siteName} onChange={(e) => set("siteName", e.target.value)} /><p id="settings-site-name-help" className={helpCls}>Shown in the footer copyright line, after the year and before All Rights Reserved.</p></div>
          <div><label htmlFor="settings-contact-email" className={labelCls}>Email us</label><input id="settings-contact-email" aria-describedby="settings-contact-email-help" autoComplete="email" className={inputCls} type="email" value={values.contactEmail} onChange={(e) => set("contactEmail", e.target.value)} /><p id="settings-contact-email-help" className={helpCls}>Shown under Email us on the Contact page and under Contact in the footer. Leave empty to hide it in both places.</p></div>
          <div><label htmlFor="settings-phone" className={labelCls}>Call us</label><input id="settings-phone" aria-describedby="settings-phone-help" type="tel" autoComplete="tel" className={inputCls} value={values.phone} onChange={(e) => set("phone", sanitizePhone(e.target.value))} /><p id="settings-phone-help" className={helpCls}>Shown under Call us · Open 7 days on the Contact page, above All 7 days, 9 AM to 6 PM, and under Contact in the footer, above Open 7 days, 9 AM to 6 PM. An Opening Hours line, All 7 days, 9 AM to 6 PM, also appears in both places. Leave empty to hide the number in both places; the Opening Hours line still appears.</p></div>
          <div><label htmlFor="settings-address" className={labelCls}>Visit us</label><input id="settings-address" aria-describedby="settings-address-help" autoComplete="street-address" className={inputCls} value={values.address} onChange={(e) => set("address", e.target.value)} /><p id="settings-address-help" className={helpCls}>Shown under Visit us and under Find us on the Contact page, and under Contact in the footer. The Find us map also uses this address.</p></div>
          <p className="text-[13px] leading-relaxed text-muted">LinkedIn, GitHub, Facebook and Instagram icons appear in the footer and on the Contact page only when filled in. The X icon appears in the footer only. Leave a link empty to hide that icon.</p>
          <div><label htmlFor="settings-linkedin" className={labelCls}>LinkedIn</label><input id="settings-linkedin" aria-describedby="settings-linkedin-help" type="url" placeholder="https://linkedin.com/company/your-company" className={inputCls} value={values.linkedinUrl} onChange={(e) => set("linkedinUrl", e.target.value)} /><p id="settings-linkedin-help" className={helpCls}>Shown as the LinkedIn icon in the footer and on the Contact page. Leave empty to hide the icon.</p></div>
          <div><label htmlFor="settings-github" className={labelCls}>GitHub</label><input id="settings-github" aria-describedby="settings-github-help" type="url" placeholder="https://github.com/your-username" className={inputCls} value={values.githubUrl} onChange={(e) => set("githubUrl", e.target.value)} /><p id="settings-github-help" className={helpCls}>Shown as the GitHub icon in the footer and on the Contact page. Leave empty to hide the icon.</p></div>
          <div><label htmlFor="settings-facebook" className={labelCls}>Facebook</label><input id="settings-facebook" aria-describedby="settings-facebook-help" type="url" placeholder="https://facebook.com/your-page" className={inputCls} value={values.facebookUrl} onChange={(e) => set("facebookUrl", e.target.value)} /><p id="settings-facebook-help" className={helpCls}>Shown as the Facebook icon in the footer and on the Contact page. Leave empty to hide the icon.</p></div>
          <div><label htmlFor="settings-instagram" className={labelCls}>Instagram</label><input id="settings-instagram" aria-describedby="settings-instagram-help" type="url" placeholder="https://instagram.com/your-username" className={inputCls} value={values.instagramUrl} onChange={(e) => set("instagramUrl", e.target.value)} /><p id="settings-instagram-help" className={helpCls}>Shown as the Instagram icon in the footer and on the Contact page. Leave empty to hide the icon.</p></div>
          <div><label htmlFor="settings-x" className={labelCls}>X</label><input id="settings-x" aria-describedby="settings-x-help" type="url" placeholder="https://x.com/your-username" className={inputCls} value={values.xUrl} onChange={(e) => set("xUrl", e.target.value)} /><p id="settings-x-help" className={helpCls}>Shown as the X icon in the footer only. It does not appear on the Contact page. Leave empty to hide the icon.</p></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="settings-timezone" className={labelCls}>Timezone</label>
              <div className="relative">
                <select id="settings-timezone" style={{ paddingRight: "2.5rem" }} className={`${inputCls} appearance-none pr-10`} value={values.timezone} onChange={(e) => set("timezone", e.target.value)}>
                  <option>Asia/Karachi</option><option>America/New_York</option><option>America/Chicago</option><option>America/Los_Angeles</option><option>Europe/London</option>
                  {values.timezone && !["Asia/Karachi", "America/New_York", "America/Chicago", "America/Los_Angeles", "Europe/London"].includes(values.timezone) && (
                    <option value={values.timezone}>{values.timezone}</option>
                  )}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-2" />
              </div>
              <p className={helpCls}>Not shown on the website. Kept here as an internal setting only.</p>
            </div>
            <div>
              <label htmlFor="settings-currency" className={labelCls}>Currency</label>
              <div className="relative">
                <select id="settings-currency" style={{ paddingRight: "2.5rem" }} className={`${inputCls} appearance-none pr-10`} value={values.currency} onChange={(e) => set("currency", e.target.value)}>
                  <option>PKR</option><option>USD</option><option>EUR</option><option>GBP</option>
                  {values.currency && !["PKR", "USD", "EUR", "GBP"].includes(values.currency) && (
                    <option value={values.currency}>{values.currency}</option>
                  )}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-2" />
              </div>
              <p className={helpCls}>Not shown on the website. Kept here as an internal setting only.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-[15px] font-bold text-charcoal"><Bell className="h-4 w-4 shrink-0 text-brand" /> Notifications</h2>
          <div className="mt-2 divide-y divide-line">
            <Toggle label="New contact messages" text="Email me when a visitor sends a message" on={values.notifyMessages} onChange={(v) => set("notifyMessages", v)} />
            <Toggle label="New quote requests" text="Email me when a quote is requested" on={values.notifyQuotes} onChange={(v) => set("notifyQuotes", v)} />
            <Toggle label="New job applications" text="Email me when someone applies" on={values.notifyApplications} onChange={(v) => set("notifyApplications", v)} />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted">Preferences are saved with your settings. Email delivery itself depends on the mail service configured on the server.</p>
        </div>
        <ProfilePhoto onChanged={onProfileChanged} />
        <ChangePassword onChanged={onProfileChanged} />
      </div>

      <div className="xl:col-span-2">
        {saveError && <p role="alert" className={`mb-4 ${adminErrorCls}`}>{saveError}</p>}
        <button type="submit" disabled={saving} className="btn-primary flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : saved ? <Check className="h-4 w-4" /> : null}
          {saving ? "Saving" : saved ? "Saved" : "Save Settings"}
        </button>
      </div>
    </form>
  );
}
