import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Clock3, Send, CheckCircle2, MessageSquare } from "lucide-react";
import { PageHero } from "../components/layout/index";
import { Reveal, LinkedinIcon, GithubIcon, FacebookIcon, InstagramIcon, BudgetInput, formatCustomBudget } from "../components/ui/index";
import { useServiceOptions } from "../hooks/usePublicData";
import { API_BASE } from "../lib/api";
import { useSiteSettings } from "../hooks/useSettings";
import { safeExternalUrl } from "../lib/mappers";

const inputCls = "min-h-11 w-full min-w-0 rounded-xl border border-line bg-white px-4 py-3 text-base text-charcoal placeholder:text-muted transition sm:text-sm";
const labelCls = "mb-1.5 block text-[13px] font-semibold text-charcoal";

export default function Contact() {
  const settings = useSiteSettings();
  // Live published services from the admin panel, so a service added
  // there appears in this dropdown automatically.
  const { options: serviceOptions } = useServiceOptions();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const reduce = useReducedMotion();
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
      setError(cause?.message || "Could not send your message. Please make sure the backend is running and try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your project."
        sub="Tell us where you want to go. We will help map a clear route there and reply as soon as we can."
      />

      <section className="bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
            {/* Info column */}
            <div className="space-y-5">
              <Reveal>
                <div className="tilt-3d rounded-2xl bg-ink p-6 sm:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand shadow-blue"><MessageSquare className="h-6 w-6 text-white" /></span>
                  <h2 className="font-display mt-4 break-words text-xl font-extrabold text-white">Prefer to reach out directly?</h2>
                  <p className="mt-1.5 text-sm text-grey/85">Meetings by appointment. Send us a message and we will reply.</p>
                  <div className="mt-6 space-y-4">
                    {[
                      { icon: Mail, l: "Email us", v: settings.contactEmail, s: "For new projects & partnerships", href: settings.contactEmail ? `mailto:${settings.contactEmail}` : "" },
                      { icon: Phone, l: "Call us · Open 7 days", v: settings.phone, s: "All 7 days, 9 AM to 6 PM", href: settings.phone ? `tel:${settings.phone.replace(/[^+0-9]/g, "")}` : "" },
                      { icon: MapPin, l: "Visit us", v: displayAddress, s: "Meetings by appointment", href: "" },
                    ].filter((c) => c.v).map((c) => (
                      <div key={c.l} className="card-lift flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 sm:gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-glow"><c.icon className="h-5 w-5" /></span>
                        <span className="min-w-0">
                          <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-grey/80">{c.l}</span>
                          {c.href ? <a href={c.href} className="mt-0.5 block break-all text-[15px] font-bold leading-snug text-white transition hover:text-accent">{c.v}</a> : <span className="mt-0.5 block break-all text-[15px] font-bold leading-snug text-white">{c.v}</span>}
                          <span className="block text-[12px] text-grey/85">{c.s}</span>
                        </span>
                      </div>
                    ))}
                    <div className="card-lift flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 sm:gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-glow"><Clock className="h-5 w-5" /></span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-grey/80">Opening Hours</span>
                        <span className="mt-0.5 block text-[15px] font-bold leading-snug text-white">All 7 days, 9 AM to 6 PM</span>
                      </span>
                    </div>
                  </div>
                  {[
                      { icon: LinkedinIcon, l: "LinkedIn", url: safeExternalUrl(settings.linkedinUrl) },
                      { icon: GithubIcon, l: "GitHub", url: safeExternalUrl(settings.githubUrl) },
                      { icon: FacebookIcon, l: "Facebook", url: safeExternalUrl(settings.facebookUrl) },
                      { icon: InstagramIcon, l: "Instagram", url: safeExternalUrl(settings.instagramUrl) },
                    ].filter((s) => s.url).length > 0 && (
                  <div className="mt-6 flex gap-2.5 border-t border-white/10 pt-6">
                    {[
                      { icon: LinkedinIcon, l: "LinkedIn", url: safeExternalUrl(settings.linkedinUrl) },
                      { icon: GithubIcon, l: "GitHub", url: safeExternalUrl(settings.githubUrl) },
                      { icon: FacebookIcon, l: "Facebook", url: safeExternalUrl(settings.facebookUrl) },
                      { icon: InstagramIcon, l: "Instagram", url: safeExternalUrl(settings.instagramUrl) },
                    ].filter((s) => s.url).map((s) => (
                      <a key={s.l} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`ElyvoraTech on ${s.l}`} className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-grey transition hover:border-brand hover:bg-brand hover:text-white">
                        <s.icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                  )}
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="card-lift flex items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-card">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand"><Clock3 className="h-6 w-6" /></span>
                  <p className="text-sm text-muted"><span className="font-bold text-charcoal">We read every message.</span><br />Urgent? Mention it in your message and we will prioritize it.</p>
                </div>
              </Reveal>
            </div>

            {/* Form column */}
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-line bg-white p-5 shadow-card sm:p-9">
                {!sent ? (
                  <form onSubmit={handleSubmit}>
                    <h2 className="font-display break-words text-2xl font-extrabold text-charcoal">Send us a message</h2>
                    <p className="mt-1.5 text-sm text-muted">Fields marked * are required. We never share your details.</p>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div><label htmlFor="contact-name" className={labelCls}>Full Name *</label><input id="contact-name" required name="name" autoComplete="name" className={inputCls} /></div>
                      <div><label htmlFor="contact-email" className={labelCls}>Email *</label><input id="contact-email" required name="email" type="email" autoComplete="email" className={inputCls} /></div>
                      <div><label htmlFor="contact-phone" className={labelCls}>Phone</label><input id="contact-phone" name="phone" type="tel" autoComplete="tel" className={inputCls} /></div>
                      <div><label htmlFor="contact-company" className={labelCls}>Company</label><input id="contact-company" name="company" autoComplete="organization" className={inputCls} /></div>
                      <div>
                        <label htmlFor="contact-service" className={labelCls}>Service Needed *</label>
                        <select id="contact-service" required name="service" defaultValue="" className={inputCls}>
                          <option value="" disabled>Select a service</option>
                          {[...serviceOptions, "Not sure yet"].map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="contact-budget" className={labelCls}>Your Budget (PKR)</label>
                        <BudgetInput id="contact-budget" className={inputCls} />
                      </div>
                      <div className="sm:col-span-2"><label htmlFor="contact-message" className={labelCls}>Message *</label><textarea id="contact-message" required name="message" rows={5} placeholder="Tell us about your goals, timeline, and what success looks like…" className={`${inputCls} min-h-32 resize-y leading-relaxed`} /></div>
                    </div>
                    {error && <p role="alert" className="mt-4 break-words rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-semibold text-red-700">{error}</p>}
                    <button type="submit" disabled={sending} className="btn-primary mt-6 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-8 py-4 text-sm font-semibold disabled:opacity-60 sm:w-auto sm:px-12">
                      {sending ? "Sending…" : "Send Message"} <Send className="h-4 w-4" />
                    </button>
                  </form>
                ) : (
                  <div className="py-12 text-center">
                    <motion.div initial={reduce ? { opacity: 0 } : { scale: 0 }} animate={{ scale: 1, opacity: 1 }} transition={reduce ? { duration: 0 } : { type: "spring", damping: 12 }} className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-light">
                      <CheckCircle2 className="h-8 w-8 text-brand" />
                    </motion.div>
                    <h2 className="font-display mt-5 text-2xl font-extrabold text-charcoal">Message sent successfully!</h2>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">Thanks for reaching out. A member of our team will reply as soon as we can.</p>
                    <button type="button" onClick={() => setSent(false)} className="mt-6 min-h-11 w-full rounded-xl border border-line px-8 py-3 text-sm font-semibold text-charcoal transition hover:border-brand hover:text-brand sm:w-auto">Send another message</button>
                  </div>
                )}
              </div>
            </Reveal>
          </div>

          {/* Map, only when an address is set in admin Settings */}
          {settings.address.trim() && (
          <Reveal delay={0.1}>
            <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
              <div className="flex flex-col items-start justify-between gap-3 border-b border-line p-5 sm:flex-row sm:items-center sm:px-7">
                <div>
                  <h2 className="font-display text-lg font-bold text-charcoal">Find us</h2>
                  <p className="break-words text-sm text-muted">{displayAddress}</p>
                </div>
                <a href={`https://maps.google.com/?q=${encodeURIComponent(displayAddress)}`} target="_blank" rel="noopener noreferrer" className="flex min-h-11 w-full items-center justify-center rounded-xl bg-ink px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand sm:w-auto">Get Directions</a>
              </div>
              <iframe
                title="ElyvoraTech office map"
                src={`https://www.google.com/maps?q=${encodeURIComponent(displayAddress)}&output=embed`}
                className="h-[300px] w-full border-0 sm:h-[380px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
