import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePublicProjects } from "../hooks/usePublicProjects";
import { useSiteStats } from "../hooks/useSiteStats";
import { CTASection, useQuote } from "../components/layout/index";
import { Reveal, Counter, SearchField } from "../components/ui/index";

const filters = ["All", "Web", "Mobile", "UI/UX", "Software", "E-Commerce", "Video Editing", "Graphic Designing", "Branding"];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const { open } = useQuote();
  const { projects } = usePublicProjects();
  const stats = useSiteStats();
  const location = useLocation();
  const navigate = useNavigate();
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) =>
      (filter === "All" || p.category === filter) &&
      (!q || [p.name, p.category, p.client, p.description, p.longDescription, ...p.technologies].join(" ").toLowerCase().includes(q)));
  }, [projects, filter, query]);

  // Legacy links (/portfolio#project-slug) go to the case study page.
  useEffect(() => {
    const slug = location.hash.replace("#", "");
    if (slug && projects.some((p) => p.slug === slug)) navigate(`/portfolio/${slug}`, { replace: true });
  }, [location.hash, projects, navigate]);

  const liveStats = [
    { v: stats.projectsShipped, s: "", l: "Projects published" },
    { v: stats.industriesServed, s: "", l: "Industries served" },
    ...(stats.clientSatisfaction !== null ? [{ v: stats.clientSatisfaction, s: "%", l: "Client satisfaction" }] : []),
  ].filter((s) => s.v > 0);

  return (
    <>
      <section className="border-b border-line bg-white pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="ely-container">
          <p className="ely-eyebrow">Portfolio</p>
          <h1 className="ely-h1 mt-5 max-w-3xl">Our work, published as it ships.</h1>
          <p className="ely-lead mt-6 max-w-2xl">
            Each case study explains the challenge, the solution and the result. Only completed projects and confirmed outcomes are shown here.
          </p>
          {liveStats.length > 0 && (
            <dl className="mt-12 grid max-w-2xl grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-3">
              {liveStats.map((s) => (
                <div key={s.l} className="bg-white p-5">
                  <dd className="font-display text-2xl font-extrabold tabular-nums text-[var(--color-heading)]"><Counter value={s.v} suffix={s.s} /></dd>
                  <dt className="ely-meta mt-1">{s.l}</dt>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      <section className="ely-section ely-section-flush bg-white">
        <div className="ely-container">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Project categories" className="flex min-w-0 gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {filters.map((f) => (
                <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className="ely-chip shrink-0">{f}</button>
              ))}
            </div>
            <div className="w-full lg:max-w-sm">
              <SearchField id="portfolio-search" label="Search projects" placeholder="Search projects, client or technology" value={query} onChange={setQuery} />
            </div>
          </div>
          <p className="ely-meta mt-6" aria-live="polite">Showing {list.length} project{list.length === 1 ? "" : "s"}</p>
        </div>
      </section>

      <section className="ely-section ely-section-top-tight bg-white">
        <div className="ely-container">
          {list.length === 0 ? (
            <Reveal>
              <div className="ely-empty">
                <p className="ely-h3">{projects.length === 0 ? "No case studies published yet" : query ? "No projects match your search" : "No projects in this category yet"}</p>
                <p className="ely-body mt-2 max-w-xl text-[0.95rem]">
                  {projects.length === 0
                    ? "Completed projects will be published here as case studies once they are ready to share. In the meantime, tell us about your project."
                    : "Try a different search or category to see more of our work."}
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  {projects.length > 0 && <button type="button" onClick={() => { setFilter("All"); setQuery(""); }} className="ely-btn ely-btn-outline">Show all projects</button>}
                  <button type="button" onClick={open} className="ely-btn ely-btn-primary">Start a project <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
                </div>
              </div>
            </Reveal>
          ) : (
            <ol className="space-y-20 lg:space-y-28">
              {list.map((p, i) => (
                <li key={p.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                  <Reveal className={i % 2 ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"}>
                    <Link to={`/portfolio/${p.slug}`} className="group block">
                      <div className="ely-media aspect-[16/10]">
                        {p.image ? <img src={p.image} alt={p.name} loading="lazy" className="transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" /> : <div aria-hidden="true" className="h-full w-full bg-[var(--color-surface-muted)]" />}
                      </div>
                    </Link>
                  </Reveal>
                  <Reveal delay={0.08} className={i % 2 ? "lg:order-1 lg:col-span-5" : "lg:col-span-5"}>
                    <div>
                      {p.category && <p className="ely-eyebrow">{p.category}</p>}
                      <h2 className="ely-h2 mt-4 break-words text-[1.7rem]">
                        <Link to={`/portfolio/${p.slug}`} className="transition-colors hover:text-[var(--color-action)]">{p.name}</Link>
                      </h2>
                      {(p.longDescription || p.description) && <p className="ely-body mt-4 line-clamp-4 text-[0.98rem]">{p.longDescription || p.description}</p>}
                      {(p.client || p.year || p.industry) && (
                        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-5 text-sm">
                          {p.client && <div><dt className="ely-meta">Client</dt><dd className="font-semibold text-[var(--color-heading)]">{p.client}</dd></div>}
                          {p.year && <div><dt className="ely-meta">Year</dt><dd className="font-semibold text-[var(--color-heading)]">{p.year}</dd></div>}
                          {p.industry && <div><dt className="ely-meta">Industry</dt><dd className="font-semibold text-[var(--color-heading)]">{p.industry}</dd></div>}
                        </dl>
                      )}
                      {p.technologies.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {p.technologies.slice(0, 5).map((t) => <span key={t} className="ely-chip min-h-8 cursor-default px-2.5 text-[0.78rem] font-medium">{t}</span>)}
                        </div>
                      )}
                      <Link to={`/portfolio/${p.slug}`} className="ely-link mt-8">View case study <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" /></Link>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
