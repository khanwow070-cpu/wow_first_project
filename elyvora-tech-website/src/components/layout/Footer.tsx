import { Link } from "react-router-dom";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, GithubIcon, InstagramIcon, LinkedinIcon, XSocialIcon } from "../ui/icons";
import { Logo } from "./Logo";
import { useSiteSettings } from "../../hooks/useSettings";
import { usePublicServices } from "../../hooks/usePublicData";
import { safeExternalUrl } from "../../lib/mappers";
import { OPENING_HOURS } from "../../data/site";

const footerNav = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Technologies", path: "/technologies" },
  { label: "Team", path: "/team" },
  { label: "Careers", path: "/careers" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

const columnHeading = "font-display text-xs font-bold uppercase tracking-[0.16em] text-[#8FA0BD]";
const linkClass = "inline-flex min-h-10 items-center text-[0.95rem] text-[#DCE3EF] transition-colors hover:text-white";

export function Footer() {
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
    <footer className="bg-[var(--color-heading)] text-[#B9C3D6]">
      <div className="ely-container py-16 lg:py-20">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,2fr)_minmax(0,2fr)_minmax(0,3fr)] lg:gap-12">
          <div>
            <Logo dark />
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-[#B9C3D6]">
              ElyvoraTech is a software house building websites, mobile apps and custom software with care and honest communication.
            </p>
            {socials.length > 0 && (
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`ElyvoraTech on ${s.label}`}
                      className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border border-white/15 text-white transition-colors hover:border-[var(--color-accent-cyan)] hover:text-[var(--color-accent-cyan)]"
                    >
                      <s.icon className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Footer">
            <h2 className={columnHeading}>Navigate</h2>
            <ul className="mt-5 space-y-1">
              {footerNav.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className={linkClass}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={columnHeading}>Services</h2>
            <ul className="mt-5 space-y-1">
              {services.length === 0 ? (
                <li><Link to="/services" className={linkClass}>View our services</Link></li>
              ) : (
                services.slice(0, 6).map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className={linkClass}>{s.title}</Link>
                  </li>
                ))
              )}
            </ul>
          </div>

          <div>
            <h2 className={columnHeading}>Contact</h2>
            <ul className="mt-5 space-y-4 text-[0.95rem]">
              {settings.contactEmail && (
                <li className="flex items-start gap-3">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]" aria-hidden="true" />
                  <a href={`mailto:${settings.contactEmail}`} className="min-w-0 break-all text-white transition-colors hover:text-[var(--color-accent-cyan)]">{settings.contactEmail}</a>
                </li>
              )}
              {settings.phone && (
                <li className="flex items-start gap-3">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]" aria-hidden="true" />
                  <a href={`tel:${settings.phone.replace(/[^+0-9]/g, "")}`} className="min-w-0 break-words text-white transition-colors hover:text-[var(--color-accent-cyan)]">{settings.phone}</a>
                </li>
              )}
              {settings.address.trim() && (
                <li className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]" aria-hidden="true" />
                  <span className="min-w-0 break-words">{settings.address}</span>
                </li>
              )}
              <li className="flex items-start gap-3">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]" aria-hidden="true" />
                <span>{OPENING_HOURS}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-sm text-[#8FA0BD] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {settings.siteName}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-7 gap-y-2">
            <Link to="/privacy-policy" className="inline-flex min-h-10 items-center transition-colors hover:text-white">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="inline-flex min-h-10 items-center transition-colors hover:text-white">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
