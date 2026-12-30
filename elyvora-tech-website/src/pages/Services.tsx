import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { processSteps } from "../data/process";
import { usePublicServices } from "../hooks/usePublicData";
import { CTASection, useQuote } from "../components/layout/index";
import { Reveal, DynIcon, SearchField } from "../components/ui/index";

export default function ServicesPage() {
  const { openWithService } = useQuote();
  const { services } = usePublicServices();
  const location = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return services;
    return services.filter((s) => [s.title, s.tagline, s.category, s.description, ...s.features].join(" ").toLowerCase().includes(q));
  }, [services, query]);

  // Legacy links (/services#service-slug) go to the service detail page.
  useEffect(() => {
    const slug = location.hash.replace("#", "");
    if (slug && services.some((s) => s.slug === slug)) navigate(`/services/${slug}`, { replace: true });
  }, [location.hash, services, navigate]);

  return (
    <>
      {/* Header: statement and search, with the service count from live data */}
      <section className="border-b border-line bg-white pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="ely-container grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <div>
            <p className="ely-eyebrow">Services</p>
            <h1 className="ely-h1 mt-5">Technology and creative services for every stage of growth.</h1>
          </div>
          <div className="lg:pb-2">
            <p className="ely-lead">
              {services.length > 0
                ? `${services.length} ${services.length === 1 ? "service" : "services"} across web, mobile, software, AI, cloud, video, design and branding. Open any service for full details.`
                : "Web, mobile, software, AI, cloud, video editing, graphic design and branding. Services are listed here as they are published."}
            </p>
            {services.length > 0 && (
              <div className="mt-7">
                <SearchField id="services-search" label="Search services" placeholder="Search services, for example video, SEO, app" value={query} onChange={setQuery} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Service index: hairline grid of numbered entries */}
      <section className="ely-section bg-white">
        <div className="ely-container">
          {visible.length === 0 ? (
            <div className="ely-empty text-center">
              <p className="ely-h3">{services.length === 0 ? "Services will be published here" : "No services match your search"}</p>
              <p className="ely-body mx-auto mt-2 max-w-md text-[0.95rem]">
                {services.length === 0 ? "Tell us what you need and we will recommend the right service for it." : "Try a different word, or clear the search to see every service."}
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                {services.length > 0 && <button type="button" onClick={() => setQuery("")} className="ely-btn ely-btn-outline">Show all services</button>}
                <Link to="/contact" className="ely-btn ely-btn-primary">Contact us</Link>
              </div>
            </div>
          ) : (
            <ol className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-2">
              {visible.map((s, i) => (
                <li key={s.slug} className="bg-white">
                  <Reveal delay={(i % 2) * 0.05}>
                    <article className="group flex h-full flex-col p-7 sm:p-10">
                      <div className="flex items-start justify-between gap-4">
                        <span className="ely-index">{String(i + 1).padStart(2, "0")}</span>
                        <DynIcon name={s.icon} className="h-5 w-5 text-[var(--color-action)]" />
                      </div>
                      {s.category && <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.16em] text-muted">{s.category}</p>}
                      <h2 className="font-display mt-2 break-words text-[1.5rem] font-bold leading-tight tracking-tight text-[var(--color-heading)] sm:text-[1.7rem]">
                        <Link to={`/services/${s.slug}`} className="transition-colors after:absolute after:inset-0 hover:text-[var(--color-action)] focus-visible:outline-none">{s.title}</Link>
                      </h2>
                      {s.tagline && <p className="mt-2 text-[0.95rem] font-semibold text-[var(--color-action)]">{s.tagline}</p>}
                      <p className="ely-body mt-4 text-[0.95rem]">{s.description}</p>
                      {s.features.length > 0 && (
                        <ul className="mt-6 space-y-2">
                          {s.features.slice(0, 4).map((f) => (
                            <li key={f} className="flex items-start gap-2.5 text-sm text-[#344054]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-action)]" aria-hidden="true" />{f}</li>
                          ))}
                        </ul>
                      )}
                      <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row sm:items-center sm:justify-between">
                        <span className="ely-link text-[0.95rem]">View details <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" /></span>
                        <button type="button" onClick={() => openWithService(s.title)} className="relative z-10 self-start text-sm font-semibold text-[var(--color-heading)] underline-offset-4 hover:text-[var(--color-action)] hover:underline sm:self-auto">
                          Request a quote
                        </button>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {/* Delivery process */}
      <section className="ely-section ely-surface-muted">
        <div className="ely-container">
          <Reveal>
            <div className="max-w-2xl">
              <p className="ely-eyebrow">How we deliver</p>
              <h2 className="ely-h2 mt-5">The same clear path for every service</h2>
              <p className="ely-body mt-4">Each service moves through the same stages, from discovery to long-term support.</p>
            </div>
          </Reveal>
          <ol className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s, i) => (
              <li key={s.n}>
                <Reveal delay={(i % 4) * 0.05}>
                  <div className="border-t border-[var(--color-heading)] pt-5">
                    <span className="ely-index">{s.n}</span>
                    <h3 className="ely-h3 mt-3">{s.title}</h3>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTASection />
    </>
  );
}
