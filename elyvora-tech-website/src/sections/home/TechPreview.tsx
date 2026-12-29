import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { DynIcon } from "../../components/ui/icons";
import { usePublicTechnologies } from "../../hooks/usePublicData";
import { Reveal } from "../../components/ui/Reveal";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { cn } from "../../lib/cn";


export function TechPreview() {
  const { categories: techCategories } = usePublicTechnologies();
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Technologies" title="Tools we use to build and support your product" sub="We choose established technologies that fit the project, your budget and future maintenance." />
        <Reveal delay={0.1}>
          <div className="mt-7 flex flex-wrap justify-center gap-2 sm:mt-8 lg:mt-10 lg:gap-2.5">
            {techCategories.filter((c) => c.items.length > 0).map((c) => {
              const i = techCategories.indexOf(c);
              return (
                <button
                  key={c.title}
                  type="button" aria-pressed={active === i} onClick={() => setActive(i)}
                  className={cn(
                    "flex min-h-11 max-w-full items-center gap-1.5 break-words rounded-lg border px-3.5 py-2 text-left text-[13px] font-semibold transition sm:px-4 lg:gap-2 lg:px-4 lg:py-2.5 lg:text-sm",
                    active === i ? "border-brand bg-brand text-white" : "border-line bg-white text-charcoal hover:border-brand/50"
                  )}
                >
                  <DynIcon name={c.icon} className="h-4 w-4 shrink-0" /> {c.title}
                </button>
              );
            })}
          </div>
        </Reveal>
        {(techCategories.length === 0 || (techCategories[active] ?? techCategories[0])?.items.length === 0) && (
          <div className="mt-8 rounded-lg border border-dashed border-line bg-paper p-6 text-center sm:p-10 lg:mt-10 lg:p-14">
            <p className="font-display text-lg font-bold text-charcoal">No technologies published yet</p>
            <p className="mt-1 text-sm text-muted">Technologies will be listed here once they are published.</p>
          </div>
        )}
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3 mt-6 lg:mt-8">
          {(techCategories[active] ?? techCategories[0])?.items.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.07} className="col">
              <Link to={`/technologies/${t.slug}`} className="group flex h-full flex-col rounded-lg border border-line bg-white p-5 transition hover:border-[#b9cbe8] lg:p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-light font-mono text-[13px] font-bold text-brand lg:h-11 lg:w-11 lg:text-[15px]">
                    {t.name.slice(0, 2).toUpperCase()}
                  </span>
                  {t.level > 0 && <span className="rounded-md bg-brand-light px-2.5 py-1 text-[11px] font-bold text-brand">{Math.min(100, Math.max(0, t.level))}%</span>}
                </div>
                <h3 className="font-display mt-3 break-words text-[15px] font-bold text-charcoal group-hover:text-brand lg:mt-4 lg:text-[16px]">{t.name}</h3>
                <p className="mt-1 line-clamp-2 flex-1 text-[13px] leading-relaxed text-muted lg:line-clamp-3">{t.description}</p>
                {t.level > 0 && (
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-paper-2 lg:mt-4" role="progressbar" aria-valuenow={Math.min(100, Math.max(0, t.level))} aria-valuemin={0} aria-valuemax={100} aria-label={`${t.name} proficiency`}>
                  <motion.div
                    key={active + t.name}
                    initial={{ width: reduce ? `${Math.min(100, Math.max(0, t.level))}%` : 0 }}
                    whileInView={{ width: `${Math.min(100, Math.max(0, t.level))}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : 0.2, ease: "easeOut" }}
                    className="h-full rounded-full bg-brand"
                  />
                </div>
                )}
                <span className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-[13px] font-semibold text-brand lg:mt-4 lg:min-h-0 lg:text-sm">View Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-7 text-center lg:mt-10">
          <Link to="/technologies" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand sm:w-auto">
            View All Technologies <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
