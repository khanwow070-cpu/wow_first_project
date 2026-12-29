import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { processSteps } from "../data/process";
import { usePublicServices } from "../hooks/usePublicData";
import { PageHero, CTASection, useQuote } from "../components/layout/index";
import { Reveal, SectionHeading, DynIcon, ChipScroller, SearchField, chipClass } from "../components/ui/index";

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
      <PageHero
        eyebrow="Services"
        title="Technology and creative services for every stage of growth."
        sub="Web, mobile, software, AI, cloud, video editing, graphic designing and branding. Click any service to see full details."
      >
        <SearchField id="services-search" label="Search services" placeholder="Search services, for example video, SEO, app" value={query} onChange={setQuery} className="mt-5 sm:mt-7" />
        <ChipScroller label="All services" className="mt-3 sm:mt-4">
          {services.map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`} className={chipClass(false)}>
              {s.title}
            </Link>
          ))}
        </ChipScroller>
      </PageHero>

      <section className="bg-paper py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {visible.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line bg-white p-6 text-center sm:p-14">
              <p className="font-display text-lg font-bold text-charcoal">{services.length === 0 ? "No services published yet" : "No services match your search"}</p>
              <p className="mt-1 text-sm text-muted">{services.length === 0 ? "Services will be listed here once they are published. Contact us to discuss your project." : "Try a different word, or clear the search to see every service."}</p>
              {services.length > 0 && <button type="button" onClick={() => setQuery("")} className="btn-primary mt-5 min-h-11 rounded-xl px-6 py-2.5 text-sm font-semibold">Show all services</button>}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {visible.map((s, i) => (
                <Reveal key={s.slug} delay={(i % 3) * 0.07}>
                  <article className="card-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card">
                    <div className="border-b border-line bg-white p-4 pb-3.5 sm:p-6 sm:pb-5">
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand sm:h-12 sm:w-12">
                          <DynIcon name={s.icon} className="h-6 w-6" />
                        </span>
                        {s.category && <span title={s.category} className="max-w-[55%] truncate rounded-full bg-paper px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-muted sm:px-3 sm:text-[11px]">{s.category}</span>}
                      </div>
                      <h2 className="font-display mt-3.5 line-clamp-2 break-words text-lg font-extrabold leading-tight text-ink sm:mt-4 sm:line-clamp-none sm:text-xl">
                        <Link to={`/services/${s.slug}`} className="transition hover:text-brand">{s.title}</Link>
                      </h2>
                      {s.tagline && <p className="mt-1 line-clamp-2 break-words text-[12.5px] font-semibold leading-snug text-brand sm:line-clamp-none sm:text-[13px]">{s.tagline}</p>}
                    </div>
                    <div className="flex flex-1 flex-col p-4 sm:p-6">
                      <p className="line-clamp-2 text-[13.5px] leading-relaxed text-muted sm:line-clamp-3 sm:text-sm">{s.description}</p>
                      {s.features.length > 0 && (
                        <ul className="mt-3 space-y-1.5 sm:mt-4 sm:space-y-2">
                          {s.features.slice(0, 3).map((f, fi) => (
                            <li key={f} className={`min-w-0 items-start gap-2 text-[13px] font-medium leading-snug text-charcoal/80 sm:text-[13.5px] ${fi > 1 ? "hidden sm:flex" : "flex"}`}>
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{f}
                            </li>
                          ))}
                        </ul>
                      )}
                      <div className="mt-auto flex flex-col gap-2 pt-4 min-[420px]:flex-row sm:gap-2.5 sm:pt-6">
                        <Link to={`/services/${s.slug}`} className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white sm:px-5 sm:py-3 transition hover:bg-brand">
                          View Details <ArrowRight className="h-4 w-4" />
                        </Link>
                        <button type="button" onClick={() => openWithService(s.title)} className="flex min-h-11 flex-1 items-center justify-center rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-charcoal sm:px-5 sm:py-3 transition hover:border-brand hover:text-brand">
                          Get a Quote
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-white py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="How We Deliver" title="A delivery process you can set your watch to" sub="Every service follows the same disciplined path from discovery to long-term support." />
          <div className="relative mt-8 sm:mt-12">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-7">
              {processSteps.map((s, i) => (
                <Reveal key={s.n} delay={i * 0.06}>
                  <div className="card-lift group relative h-full rounded-2xl border border-line bg-white p-3.5 text-center shadow-card transition hover:border-brand/50 sm:p-5">
                    <span className="relative z-10 mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-white transition group-hover:bg-brand group-hover:shadow-blue sm:h-14 sm:w-14 sm:rounded-2xl">
                      <DynIcon name={s.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
                    </span>
                    <p className="mt-2.5 font-mono text-[11px] font-bold text-brand sm:mt-3">{s.n}</p>
                    <p className="break-words font-display text-[13.5px] font-bold leading-snug text-charcoal sm:text-[15px]">{s.title}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
