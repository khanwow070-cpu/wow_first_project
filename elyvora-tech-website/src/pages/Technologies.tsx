import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePublicTechnologies } from "../hooks/usePublicTechnologies";
import { CTASection } from "../components/layout/index";
import { Reveal, SearchField } from "../components/ui/index";

const commitments = ["Free stack consultation", "Architecture review", "Migration planning"];

export default function Technologies() {
  const { categories: techCategories } = usePublicTechnologies();
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const withItems = techCategories.filter((c) => c.items.length > 0);
  const total = withItems.reduce((sum, c) => sum + c.items.length, 0);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return withItems
      .filter((c) => active === "All" || c.title === active)
      .map((c) => ({
        ...c,
        items: q
          ? c.items.filter((t) => [t.name, t.description, c.title, ...t.relatedServices].join(" ").toLowerCase().includes(q))
          : c.items,
      }))
      .filter((c) => c.items.length > 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [techCategories, active, query]);

  return (
    <>
      <section className="border-b border-line bg-white pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="ely-container grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <div>
            <p className="ely-eyebrow">Technologies</p>
            <h1 className="ely-h1 mt-5">A modern stack, chosen with care.</h1>
          </div>
          <div>
            <p className="ely-lead">
              The tools behind our apps, websites, AI, video, marketing and security work. Open any technology to see what it is, how we use it and how we deliver with it.
            </p>
            {total > 0 && (
              <p className="ely-meta mt-6 font-semibold text-[var(--color-heading)]">
                {total} {total === 1 ? "technology" : "technologies"} in {withItems.length} {withItems.length === 1 ? "category" : "categories"}
              </p>
            )}
          </div>
        </div>
      </section>

      {withItems.length === 0 ? (
        <section className="ely-section bg-white">
          <div className="ely-container">
            <div className="ely-empty">
              <p className="ely-h3">Technology stack coming soon</p>
              <p className="ely-body mt-2 max-w-xl text-[0.95rem]">Technologies will be listed here once they are published. Contact us to ask which tools fit your project.</p>
            </div>
          </div>
        </section>
      ) : (
        <section className="ely-section ely-section-top-tight bg-white">
          <div className="ely-container grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-16">
            {/* Sticky index: filter by category, plus search */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <SearchField id="tech-search" label="Search technologies or services" placeholder="Search technologies or services" value={query} onChange={setQuery} />
              <nav aria-label="Technology categories" className="mt-8">
                <p className="ely-meta font-bold uppercase tracking-[0.12em]">Categories</p>
                <ul className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-1 lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {["All", ...withItems.map((c) => c.title)].map((title) => (
                    <li key={title} className="shrink-0 lg:shrink">
                      <button
                        type="button"
                        aria-pressed={active === title}
                        onClick={() => setActive(title)}
                        className={`flex min-h-10 w-full items-center justify-between gap-3 rounded-[var(--radius-sm)] px-3 text-left text-sm font-semibold transition-colors ${active === title ? "bg-[var(--color-heading)] text-white" : "text-[var(--color-heading)] hover:bg-[var(--color-surface-muted)]"}`}
                      >
                        <span className="whitespace-nowrap">{title}</span>
                        {title !== "All" && <span className="text-xs tabular-nums opacity-70">{withItems.find((c) => c.title === title)?.items.length}</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div className="min-w-0">
              {visible.length === 0 && (
                <div className="ely-empty">
                  <p className="ely-h3">No technologies match your search</p>
                  <p className="ely-body mt-2 text-[0.95rem]">Try a different technology name, category or service.</p>
                  <button type="button" onClick={() => { setQuery(""); setActive("All"); }} className="ely-btn ely-btn-outline mt-6">Show all technologies</button>
                </div>
              )}
              <div className="space-y-16">
                {visible.map((cat, ci) => (
                  <Reveal key={cat.title}>
                    <section aria-labelledby={`cat-${ci}`}>
                      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-[var(--color-heading)] pb-4">
                        <h2 id={`cat-${ci}`} className="ely-h2 text-[1.6rem]">{cat.title}</h2>
                        <span className="ely-index">{String(cat.items.length).padStart(2, "0")} {cat.items.length === 1 ? "tool" : "tools"}</span>
                      </div>
                      {cat.blurb && <p className="ely-body mt-4 max-w-2xl text-[0.95rem]">{cat.blurb}</p>}
                      <ul className="mt-4 divide-y divide-line">
                        {cat.items.map((t) => (
                          <li key={t.slug}>
                            <Link to={`/technologies/${t.slug}`} className="group grid gap-3 py-5 sm:grid-cols-[minmax(0,4fr)_minmax(0,6fr)_auto] sm:items-center sm:gap-8">
                              <span className="min-w-0">
                                <span className="font-display block break-words text-[1.05rem] font-bold text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-action)]">{t.name}</span>
                                {t.level > 0 && <span className="ely-meta mt-1 block">Proficiency {Math.min(100, Math.max(0, t.level))}%</span>}
                              </span>
                              <span className="min-w-0 break-words text-[0.92rem] leading-relaxed text-[#475467]">{t.description}</span>
                              <span className="ely-link text-sm sm:justify-self-end">Details <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" /></span>
                            </Link>
                            {t.relatedServices.length > 0 && (
                              <p className="ely-meta -mt-2 pb-5 sm:pl-0">Used in: {t.relatedServices.slice(0, 3).join(", ")}{t.relatedServices.length > 3 ? ` and ${t.relatedServices.length - 3} more` : ""}</p>
                            )}
                          </li>
                        ))}
                      </ul>
                    </section>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="ely-section ely-surface-muted">
        <div className="ely-container grid gap-10 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <div>
              <p className="ely-eyebrow">Not sure what fits?</p>
              <h2 className="ely-h2 mt-5">We will recommend the right stack for your goals.</h2>
              <p className="ely-body mt-5 max-w-md">No hype and no lock-in. We choose technology based on your budget, timeline, team and scale, and explain the trade-offs clearly.</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="divide-y divide-line border-y border-line bg-white">
              {commitments.map((t) => (
                <li key={t} className="flex items-center justify-between gap-4 py-5 font-display text-[1.05rem] font-bold text-[var(--color-heading)]">
                  {t}
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--color-action)]" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
