import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { usePublicTechnologies } from "../hooks/usePublicData";
import { PageHero, CTASection } from "../components/layout/index";
import { Reveal, SectionHeading, DynIcon, ChipScroller, SearchField, chipClass } from "../components/ui/index";
import type { TechItem } from "../data/technologies";

function TechCard({ t, categoryTitle, delay }: { t: TechItem; categoryTitle: string; delay: number }) {
  const reduce = useReducedMotion();
  const level = Math.min(100, Math.max(0, t.level));
  return (
    <Reveal delay={delay}>
      <Link to={`/technologies/${t.slug}`} className="card-lift group flex h-full flex-col rounded-2xl border border-line bg-white p-4 shadow-card sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light font-mono text-[14px] font-bold text-brand sm:h-12 sm:w-12 sm:text-[15px]">
            {t.name.slice(0, 2).toUpperCase()}
          </span>
          {t.level > 0
            ? <span className="rounded-full bg-brand-light px-2.5 py-1 text-[11.5px] font-bold text-brand sm:px-3 sm:text-[12px]">{level}%</span>
            : <span title={categoryTitle} className="max-w-[55%] truncate rounded-full bg-paper px-2.5 py-1 text-[10.5px] font-semibold text-muted sm:px-3 sm:text-[11px]">{categoryTitle}</span>}
        </div>
        <h3 className="font-display mt-3 line-clamp-1 break-words text-base font-bold leading-snug text-charcoal group-hover:text-brand sm:mt-4 sm:line-clamp-none sm:text-lg">{t.name}</h3>
        <p className="mt-1 line-clamp-2 flex-1 text-[13.5px] leading-relaxed text-muted sm:mt-1.5 sm:line-clamp-3 sm:text-sm">{t.description}</p>
        {t.relatedServices.length > 0 && (
          <div className="mt-3 sm:mt-4">
            <p className="text-[10.5px] font-bold uppercase tracking-wider text-muted sm:text-[11px]">Related services</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {t.relatedServices.slice(0, 3).map((s, i) => (
                <span key={s} className={`max-w-full break-words rounded-md bg-brand-light px-2 py-1 text-[11px] font-semibold text-brand ${i > 1 ? "hidden sm:inline-block" : ""}`}>{s}</span>
              ))}
              {t.relatedServices.length > 3 && (
                <span className="rounded-md bg-paper px-2 py-1 text-[11px] font-semibold text-muted">+{t.relatedServices.length - 3} more</span>
              )}
            </div>
          </div>
        )}
        {t.level > 0 && (
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-paper-2 sm:mt-4" role="progressbar" aria-valuenow={level} aria-valuemin={0} aria-valuemax={100} aria-label={`${t.name} proficiency`}>
            <motion.div
              initial={{ width: reduce ? `${level}%` : 0 }}
              whileInView={{ width: `${level}%` }}
              viewport={{ once: true }}
              transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : 0.15 }}
              className="h-full rounded-full bg-brand"
            />
          </div>
        )}
        <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand sm:mt-4 sm:text-sm">
          View Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </Reveal>
  );
}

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
          ? c.items.filter((t) =>
              [t.name, t.description, c.title, ...t.relatedServices].join(" ").toLowerCase().includes(q))
          : c.items,
      }))
      .filter((c) => c.items.length > 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [techCategories, active, query]);

  return (
    <>
      <PageHero
        eyebrow="Technologies"
        title="A modern stack, chosen with care."
        sub="The technologies and tools behind every ElyvoraTech service, from apps and websites to AI, video, marketing and security. Open any technology to see what it is, how we use it and how we deliver with it."
      >
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-medium text-charcoal/80 sm:mt-7 sm:gap-x-6 sm:text-sm">
          {total > 0 && <span className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-brand" /> {total} {total === 1 ? "technology" : "technologies"}</span>}
          {withItems.length > 0 && <span className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-brand" /> {withItems.length} {withItems.length === 1 ? "category" : "categories"}</span>}
          <span className="flex items-center gap-2"><Check className="h-4 w-4 text-brand" /> Matched to every service</span>
        </div>
      </PageHero>

      <section className="bg-paper pt-8 sm:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <SearchField id="tech-search" label="Search technologies or services" placeholder="Search technologies or services" value={query} onChange={setQuery} />
            <ChipScroller label="Technology categories" className="mt-3 sm:mt-4">
              {["All", ...withItems.map((c) => c.title)].map((title) => (
                <button key={title} type="button" aria-pressed={active === title} onClick={() => setActive(title)} className={chipClass(active === title)}>
                  {title}
                </button>
              ))}
            </ChipScroller>
          </Reveal>
        </div>
      </section>

      {visible.length === 0 && (
        <section className="bg-paper py-10 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-2xl border border-dashed border-line bg-white p-6 text-center sm:p-14">
              <p className="font-display text-lg font-bold text-charcoal">
                {total === 0 ? "No technologies published yet" : "No technologies match your search"}
              </p>
              <p className="mt-1 text-sm text-muted">
                {total === 0
                  ? "Technologies will be listed here once they are published."
                  : "Try a different technology name, category or service."}
              </p>
            </div>
          </div>
        </section>
      )}

      {visible.map((cat, ci) => (
        <section key={cat.title} className={ci % 2 === 0 ? "bg-paper py-9 sm:py-16" : "bg-white py-9 sm:py-16"}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid gap-5 sm:gap-10 lg:grid-cols-[0.85fr_1.5fr] lg:gap-14">
              <div className="lg:sticky lg:top-32 lg:self-start">
                <Reveal>
                  <div className="flex items-center gap-3 lg:block">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand sm:h-12 sm:w-12">
                      <DynIcon name={cat.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
                    </span>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-brand lg:mt-4 sm:text-[12px]">
                      {String(ci + 1).padStart(2, "0")}. Category · {cat.items.length} {cat.items.length === 1 ? "technology" : "technologies"}
                    </p>
                  </div>
                  <h2 className="font-display mt-1.5 break-words text-[1.4rem] font-extrabold leading-tight tracking-tight text-charcoal sm:mt-2 sm:text-3xl">{cat.title}</h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted sm:mt-3 sm:line-clamp-none sm:text-base">{cat.blurb}</p>
                </Reveal>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                {cat.items.map((t, i) => (
                  <TechCard key={t.slug} t={t} categoryTitle={cat.title} delay={(i % 2) * 0.08} />
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-paper pb-10 pt-6 sm:pb-16 sm:pt-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-card sm:p-10">
              <div className="relative flex flex-col items-start justify-between gap-5 sm:gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <SectionHeading align="left" eyebrow="Not sure what fits?" title="We'll recommend the right stack for your goals." sub="No hype and no lock in. We choose technology based on your budget, timeline, team and scale, and explain the trade offs clearly." />
                </div>
                <div className="grid w-full max-w-sm gap-3">
                  {["Free stack consultation", "Architecture review", "Migration planning"].map((t) => (
                    <div key={t} className="flex items-center gap-3 rounded-xl border border-line bg-paper px-4 py-3 text-[13px] font-semibold text-charcoal sm:px-5 sm:py-3.5 sm:text-sm">
                      <Check className="h-4 w-4 shrink-0 text-brand" /><span className="min-w-0">{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
