import { useState } from "react";
import { ArrowRight, Mail, Phone, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { BudgetInput, formatCustomBudget, LinkedinIcon, GithubIcon, FacebookIcon, InstagramIcon } from "../components/ui/index";
import { Reveal } from "../components/ui/Reveal";
import { useServiceOptions } from "../hooks/usePublicData";
import { API_BASE } from "../lib/api";
import { useSiteSettings } from "../hooks/useSettings";
import { safeExternalUrl } from "../lib/mappers";
import { OPENING_HOURS } from "../data/site";

const inputCls = "ely-input";
const labelCls = "ely-label";

export default function Contact() {
  const settings = useSiteSettings();
  // Live published services from the admin panel, so a service added
  // there appears in this dropdown automatically.
  const { options: serviceOptions } = useServiceOptions();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const displayAddress = settings.address || "Hazara University";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");
    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(Array.from(formData.entries()).map(([k, v]) => [k, String(v).trim()]));
    if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(payload.name || "")) {
      setSending(false);
      setError("Full Name can contain letters and spaces only.");
      return;
    }
    if (payload.phone && (!/^[+()\-\s0-9]+$/.test(payload.phone) || payload.phone.replace(/\D/g, "").length < 7 || payload.phone.replace(/\D/g, "").length > 15)) {
      setSending(false);
      setError("Enter a valid phone number with 7 to 15 digits.");
      return;
    }
    const budget = formatCustomBudget(payload.budget || "");
    if (budget === null) {
      setSending(false);
      setError("Please enter your budget as a positive amount in PKR, for example 150,000.");
      return;
    }
    payload.budget = budget;
    try {
      const response = await fetch(`${API_BASE}/api/public/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) throw new Error(data?.error || "Could not send your message. Please try again.");
      setSent(true);
    } catch (cause: any) {
      // A TypeError from fetch means the request never reached the server.
      const unreachable = cause instanceof TypeError;
      setError(unreachable ? "We could not reach our server just now. Please check your connection and try again." : cause?.message || "Could not send your message. Please try again.");
    } finally {
      setSending(false);
    }
  }

  const socials = [
    { icon: LinkedinIcon, label: "LinkedIn", url: safeExternalUrl(settings.linkedinUrl) },
    { icon: GithubIcon, label: "GitHub", url: safeExternalUrl(settings.githubUrl) },
    { icon: FacebookIcon, label: "Facebook", url: safeExternalUrl(settings.facebookUrl) },
    { icon: InstagramIcon, label: "Instagram", url: safeExternalUrl(settings.instagramUrl) },
  ].filter((s) => s.url);

  const channels = [
    { icon: Mail, label: "Email", value: settings.contactEmail, href: settings.contactEmail ? `mailto:${settings.contactEmail}` : "" },
    { icon: Phone, label: "Phone", value: settings.phone, href: settings.phone ? `tel:${settings.phone.replace(/[^+0-9]/g, "")}` : "" },
    { icon: MapPin, label: "Visit", value: displayAddress, href: "" },
    { icon: Clock, label: "Opening hours", value: OPENING_HOURS, href: "" },
  ].filter((c) => c.value);

  return (
    <>
      <section className="border-b border-line bg-white pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="ely-container grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <div>
            <p className="ely-eyebrow">Contact</p>
            <h1 className="ely-h1 mt-5">Let's talk about your project.</h1>
          </div>
          <p className="ely-lead lg:pb-2">Tell us where you want to go. We will help map a clear route there and reply as soon as we can.</p>
        </div>
      </section>

      <section className="ely-section bg-white">
        <div className="ely-container grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          {/* Contact channels: ruled list, only real published details */}
          <Reveal>
            <div>
              <h2 className="ely-h2 text-[1.6rem]">Other ways to reach us</h2>
              <ul className="mt-8 divide-y divide-line border-y border-line">
                {channels.map((c) => (
                  <li key={c.label} className="flex items-start gap-4 py-5">
                    <c.icon className="mt-1 h-5 w-5 shrink-0 text-[var(--color-action)]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="ely-meta font-bold uppercase tracking-[0.12em]">{c.label}</p>
                      {c.href
                        ? <a href={c.href} className="mt-1 block break-all font-semibold text-[var(--color-heading)] transition-colors hover:text-[var(--color-action)]">{c.value}</a>
                        : <p className="mt-1 break-words font-semibold text-[var(--color-heading)]">{c.value}</p>}
                    </div>
                  </li>
                ))}
              </ul>
              {socials.length > 0 && (
                <ul className="mt-8 flex flex-wrap gap-2.5">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`ElyvoraTech on ${s.label}`} className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border border-line text-[var(--color-heading)] transition-colors hover:border-[var(--color-action)] hover:text-[var(--color-action)]">
                        <s.icon className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              <p className="ely-body mt-10 max-w-md text-[0.95rem]">We read every message. If your request is urgent, say so in the message and we will prioritise it.</p>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.08}>
            <div className="ely-card p-6 sm:p-10">
              {!sent ? (
                <form onSubmit={handleSubmit} noValidate={false}>
                  <h2 className="ely-h2 text-[1.6rem]">Send us a message</h2>
                  <p className="ely-meta mt-2">Fields marked * are required. We never share your details.</p>
                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <div><label htmlFor="contact-name" className={labelCls}>Full name *</label><input id="contact-name" required name="name" autoComplete="name" className={inputCls} /></div>
                    <div><label htmlFor="contact-email" className={labelCls}>Email *</label><input id="contact-email" required name="email" type="email" autoComplete="email" className={inputCls} /></div>
                    <div><label htmlFor="contact-phone" className={labelCls}>Phone</label><input id="contact-phone" name="phone" type="tel" autoComplete="tel" className={inputCls} /></div>
                    <div><label htmlFor="contact-company" className={labelCls}>Company</label><input id="contact-company" name="company" autoComplete="organization" className={inputCls} /></div>
                    <div>
                      <label htmlFor="contact-service" className={labelCls}>Service needed *</label>
                      <select id="contact-service" required name="service" defaultValue="" className={inputCls}>
                        <option value="" disabled>Select a service</option>
                        {[...serviceOptions, "Not sure yet"].map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-budget" className={labelCls}>Your budget (PKR)</label>
                      <BudgetInput id="contact-budget" className={inputCls} />
                    </div>
                    <div className="sm:col-span-2"><label htmlFor="contact-message" className={labelCls}>Message *</label><textarea id="contact-message" required name="message" rows={5} placeholder="Tell us about your goals, timeline and what success looks like." className={`${inputCls} min-h-32 resize-y leading-relaxed`} /></div>
                  </div>
                  {error && <p role="alert" className="mt-6 break-words rounded-[var(--radius-sm)] border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
                  <button type="submit" disabled={sending} className="ely-btn ely-btn-primary mt-8 w-full sm:w-auto disabled:opacity-60">
                    {sending ? "Sending…" : "Send message"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              ) : (
                <div role="status" className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[var(--color-action)]" aria-hidden="true" />
                  <h2 className="ely-h2 mt-6 text-[1.6rem]">Message sent</h2>
                  <p className="ely-body mx-auto mt-3 max-w-md text-[0.95rem]">Thanks for reaching out. A member of our team will reply as soon as we can.</p>
                  <button type="button" onClick={() => setSent(false)} className="ely-btn ely-btn-outline mt-8">Send another message</button>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map only when an address is set in admin Settings */}
      {settings.address.trim() && (
        <section className="bg-white pb-16 sm:pb-24">
          <div className="ely-container">
            <div className="ely-card overflow-hidden">
              <div className="flex flex-col items-start justify-between gap-4 border-b border-line p-6 sm:flex-row sm:items-center sm:px-8">
                <div>
                  <h2 className="ely-h3">Find us</h2>
                  <p className="ely-meta mt-1 break-words">{displayAddress}</p>
                </div>
                <a href={`https://maps.google.com/?q=${encodeURIComponent(displayAddress)}`} target="_blank" rel="noopener noreferrer" className="ely-btn ely-btn-outline w-full sm:w-auto">Get directions</a>
              </div>
              <iframe
                title="ElyvoraTech office map"
                src={`https://www.google.com/maps?q=${encodeURIComponent(displayAddress)}&output=embed`}
                className="h-[300px] w-full border-0 sm:h-[380px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
