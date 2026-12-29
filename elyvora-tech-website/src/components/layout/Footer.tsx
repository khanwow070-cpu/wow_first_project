import { Link } from "react-router-dom";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, GithubIcon, InstagramIcon, LinkedinIcon, XSocialIcon } from "../ui/icons";

// Six quick links, matching the six services shown beside them so the
// two footer columns stay equal in height and spacing.
const footerQuickLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Team", path: "/team" },
  { label: "Contact", path: "/contact" },
];
import { Logo } from "./Logo";
import { useQuote } from "./QuoteProvider";
import { useSiteSettings } from "../../hooks/useSettings";
import { usePublicServices } from "../../hooks/usePublicData";
import { safeExternalUrl } from "../../lib/mappers";

export function Footer() {
  const { open } = useQuote();
  const settings = useSiteSettings();
  const { services } = usePublicServices();
  const socials = [
    { icon: LinkedinIcon, label: "LinkedIn", url: safeExternalUrl(settings.linkedinUrl) },
    { icon: GithubIcon, label: "GitHub", url: safeExternalUrl(settings.githubUrl) },
    { icon: FacebookIcon, label: "Facebook", url: safeExternalUrl(settings.facebookUrl) },
    { icon: InstagramIcon, label: "Instagram", url: safeExternalUrl(settings.instagramUrl) },
    { icon: XSocialIcon, label: "X", url: safeExternalUrl(settings.xUrl) },
  ].filter((s) => s.url);
  return (
    <footer className="relative overflow-hidden bg-ink text-grey">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-5 border-b border-white/10 py-8 lg:flex-row lg:items-center lg:gap-6 lg:py-10">
          <div>
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Ready to build something exceptional?</h3>
            <p className="mt-2 text-grey">Get a free consultation and a clear project estimate.</p>
          </div>
          <button type="button" onClick={open} className="btn-primary group flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold sm:w-auto">
            Start Your Project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Below lg: brand and contact span the full width while Quick
            Links and Services sit side by side in two compact columns.
            The lg classes restore the original desktop grid exactly. */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 py-10 sm:gap-x-8 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr] lg:gap-10 lg:py-14">
          <div className="col-span-2 lg:col-span-1">
            <Logo dark />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-grey/85 lg:mt-5 lg:max-w-xs">
              <span className="mb-2 block break-words text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">Building Intelligent Solutions</span>
              ElyvoraTech is a software house building websites, mobile apps and custom software with care and honest communication.
            </p>
            {socials.length > 0 && (
            <div className="mt-5 flex gap-2.5 lg:mt-6">
              {socials.map((s) => (
                <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`ElyvoraTech on ${s.label}`} className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-grey transition hover:border-brand hover:bg-brand hover:text-white">
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            )}
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.14em] text-white">Quick Links</h4>
            <ul className="mt-3 space-y-1 lg:mt-5 lg:space-y-2.5">
              {footerQuickLinks.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="inline-flex min-h-10 items-center break-words py-0.5 text-sm text-grey transition hover:translate-x-1 hover:text-white lg:min-h-11">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.14em] text-white">Services</h4>
            <ul className="mt-3 space-y-1 lg:mt-5 lg:space-y-2.5">
              {services.length === 0 ? (
                <li><Link to="/services" className="inline-flex min-h-10 items-center break-words py-0.5 text-sm text-grey transition hover:translate-x-1 hover:text-white lg:min-h-11">View our services</Link></li>
              ) : services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="inline-flex min-h-10 items-center break-words py-0.5 text-sm text-grey transition hover:translate-x-1 hover:text-white lg:min-h-11">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 lg:col-span-1">
            <h4 className="text-sm font-bold uppercase tracking-[0.14em] text-white">Contact</h4>
            <ul className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2 lg:mt-5 lg:block lg:space-y-3.5">
              {settings.contactEmail && (<li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-glow"><Mail className="h-4 w-4" /></span>
                <a href={`mailto:${settings.contactEmail}`} className="min-w-0 break-all transition hover:text-white">{settings.contactEmail}</a>
              </li>)}
              {settings.phone && (<li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-glow"><Phone className="h-4 w-4" /></span>
                <a href={`tel:${settings.phone.replace(/[^+0-9]/g, "")}`} className="min-w-0 break-words transition hover:text-white">{settings.phone}</a>
              </li>)}
              {settings.address.trim() && (<li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-glow"><MapPin className="h-4 w-4" /></span>
                <span className="min-w-0 break-words">{settings.address}</span>
              </li>)}
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-glow"><Clock className="h-4 w-4" /></span>
                <span><span className="font-semibold text-white">Opening Hours</span><br /><span className="text-grey/85">All 7 days, 9 AM to 6 PM</span></span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-5 text-[13px] text-grey/85 sm:flex-row lg:gap-4 lg:py-6">
          <p className="text-center sm:text-left">© {new Date().getFullYear()} {settings.siteName}. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 lg:gap-y-2">
            <Link to="/privacy-policy" className="inline-flex min-h-10 items-center transition hover:text-white lg:min-h-11">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="inline-flex min-h-10 items-center transition hover:text-white lg:min-h-11">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
