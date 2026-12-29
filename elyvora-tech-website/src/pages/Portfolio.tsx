import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Calendar, User, Clock3 } from "lucide-react";
import { usePublicProjects } from "../hooks/usePublicProjects";
import { useSiteStats } from "../hooks/useSiteStats";
import { PageHero, CTASection, useQuote } from "../components/layout/index";
import { Reveal, Counter, ChipScroller, SearchField, chipClass } from "../components/ui/index";

const filters = ["All", "Web", "Mobile", "UI/UX", "Software", "E-Commerce", "Video Editing", "Graphic Designing", "Branding"];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const { open } = useQuote();
  const { projects } = usePublicProjects();
  const stats = useSiteStats();
  const location = useLocation();
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) =>
      (filter === "All" || p.category === filter) &&
      (!q || [p.name, p.category, p.client, p.description, p.longDescription, ...p.technologies].join(" ").toLowerCase().includes(q)));
  }, [projects, filter, query]);
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  // Legacy links (/portfolio#project-slug) go to the case study page.
  useEffect(() => {
    const slug = location.hash.replace("#", "");
    if (slug && projects.some((p) => p.slug === slug)) navigate(`/portfolio/${slug}`, { replace: true });
  }, [location.hash, projects, navigate]);

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Our work, shared as it ships."
        sub="Completed work and case studies are published here."
      >
        <div className="mt-5 grid max-w-xl grid-cols-3 gap-2 empty:hidden sm:mt-8 sm:gap-4">
          {[
            { v: stats.projectsShipped, s: "", l: "Projects shipped" },
            ...(stats.clientSatisfaction !== null ? [{ v: stats.clientSatisfaction, s: "%", l: "Client satisfaction" }] : []),
            { v: stats.industriesServed, s: "", l: "Industries served" },
          ].filter((s) => s.v > 0).map((s) => (
            <div key={s.l} className="rounded-xl border border-line bg-white p-2.5 shadow-card sm:p-4">
              <p className="font-display text-lg font-extrabold text-ink sm:text-2xl"><Counter value={s.v} suffix={s.s} /></p>
              <p className="mt-0.5 text-[10.5px] font-medium leading-tight text-muted sm:text-[11.5px]">{s.l}</p>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="bg-paper py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <SearchField id="portfolio-search" label="Search projects" placeholder="Search projects, client or technology" value={query} onChange={setQuery} />
            <div className="mt-3 flex items-center justify-between gap-3 sm:mt-4">
              <ChipScroller label="Project categories" className="min-w-0 flex-1">
                {filters.map((f) => (
                  <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={chipClass(filter === f)}>
                    {f}
                  </button>
                ))}
              </ChipScroller>
              <p className="hidden shrink-0 text-sm font-medium text-muted sm:block">Showing <span className="font-bold text-charcoal">{list.length}</span> project{list.length === 1 ? "" : "s"}</p>
            </div>
            <p className="mt-2 text-[13px] font-medium text-muted sm:hidden">Showing <span className="font-bold text-charcoal">{list.length}</span> project{list.length === 1 ? "" : "s"}</p>
          </Reveal>

          <motion.div layout={!reduce} className="mt-6 grid gap-4 sm:mt-8 sm:gap-6 lg:grid-cols-2">
            {list.map((p) => (
              <motion.article
                key={p.slug}
                layout={!reduce}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0 : 0.45 }}
                className="card-lift group overflow-hidden rounded-2xl border border-line bg-white shadow-card"
              >
                <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto sm:h-72">
                  {p.image ? <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /> : <div aria-hidden="true" className="h-full w-full bg-brand-light" />}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
                  <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-lg bg-white/95 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-charcoal sm:left-5 sm:top-5 sm:max-w-[calc(100%-2rem)] sm:px-3 sm:py-1.5 sm:text-[11px]">{p.category}</span>
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3 sm:bottom-5 sm:left-5 sm:right-5 sm:gap-4">
                    <h2 className="font-display line-clamp-2 min-w-0 break-words text-lg font-extrabold leading-tight text-white sm:line-clamp-none sm:text-2xl">{p.name}</h2>
                  </div>
                </div>
                <div className="p-4 sm:p-7">
                  {(p.client || p.year || p.duration) && (
                  <div className="flex flex-wrap gap-x-3.5 gap-y-1 text-[11.5px] font-medium text-muted sm:gap-x-5 sm:gap-y-1.5 sm:text-[12px]">
                    {p.client && <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5" />{p.client}</span>}
                    {p.year && <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{p.year}</span>}
                    {p.duration && <span className="flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" />{p.duration}</span>}
                  </div>
                  )}
                  {(p.longDescription || p.description) && <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-relaxed text-muted sm:mt-3 sm:line-clamp-none sm:text-sm">{(p.longDescription || p.description).length > 160 ? `${(p.longDescription || p.description).slice(0, 160)}…` : (p.longDescription || p.description)}</p>}
                  <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4">
                    {p.technologies.map((t, i) => (
                      <span key={t} className={`max-w-full break-words rounded-md bg-paper px-2 py-1 text-[11px] font-semibold text-charcoal/70 sm:px-2.5 sm:text-[11.5px] ${i > 3 ? "hidden sm:inline-block" : ""}`}>{t}</span>
                    ))}
                  </div>
                  {p.results.length > 0 && (
                  <div className="mt-4 grid gap-2 rounded-2xl bg-paper p-3 sm:mt-5 sm:gap-3 sm:p-4" style={{ gridTemplateColumns: `repeat(${Math.min(p.results.length, 3)}, minmax(0, 1fr))` }}>
                    {p.results.slice(0, 3).map((r) => (
                      <div key={r.label} className="text-center">
                        <p className="font-display break-words text-base font-extrabold text-brand sm:text-xl">{r.value}</p>
                        <p className="mt-0.5 text-[11px] font-medium leading-tight text-muted">{r.label}</p>
                      </div>
                    ))}
                  </div>
                  )}
                  <div className="mt-4 flex flex-col gap-2 min-[480px]:flex-row sm:mt-5 sm:gap-3">
                    <Link to={`/portfolio/${p.slug}`} className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white sm:px-5 sm:py-3 transition hover:bg-brand">
                      View Case Study <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <button type="button" onClick={open} className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-charcoal sm:px-5 sm:py-3 transition hover:border-brand hover:text-brand">
                      Start Similar <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
          {list.length === 0 && (
            <div className="mt-6 rounded-2xl border border-dashed border-line bg-white p-6 text-center sm:mt-8 sm:p-14">
              <p className="font-display text-lg font-bold text-charcoal">{projects.length === 0 ? "No projects published yet" : query ? "No projects match your search" : "No projects in this category yet"}</p>
              <p className="mt-1 text-sm text-muted">{projects.length === 0 ? "Completed projects will be published here as they ship." : "Try a different search or category to see more of our work."}</p>
              {projects.length > 0 && (
                <button type="button" onClick={() => { setFilter("All"); setQuery(""); }} className="btn-primary mt-5 min-h-11 rounded-xl px-6 py-2.5 text-sm font-semibold">Show all projects</button>
              )}
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
