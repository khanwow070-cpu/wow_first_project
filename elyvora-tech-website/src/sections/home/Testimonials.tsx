import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { usePublicTestimonials } from "../../hooks/usePublicData";
import { Reveal } from "../../components/ui/Reveal";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { Stars } from "../../components/ui/Stars";
import { cn } from "../../lib/cn";

export function Testimonials() {
  const { testimonials } = usePublicTestimonials();
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const safeIdx = testimonials.length ? Math.min(idx, testimonials.length - 1) : 0;
  useEffect(() => {
    if (paused || reduce || testimonials.length < 2) return;
    const t = setInterval(() => setIdx((p) => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, [paused, reduce, testimonials]);

  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Client feedback" title="What clients say about working with us" sub="Published feedback from completed client work." />
        <Reveal delay={0.1}>
          <div
            className="relative mx-auto mt-8 max-w-4xl overflow-hidden rounded-lg border border-line bg-white p-5 sm:mt-10 sm:p-8 lg:mt-12 lg:p-10"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <Quote aria-hidden="true" className="pointer-events-none absolute right-4 top-4 h-7 w-7 text-brand/15 sm:right-6 sm:top-6 sm:h-9 sm:w-9" />
            <div className="relative grid">
              {testimonials.map((t, i) => (
                <motion.div
                  key={`${t.name}-${i}`}
                  initial={false}
                  animate={{ opacity: i === safeIdx ? 1 : 0, x: reduce ? 0 : i === safeIdx ? 0 : 40 }}
                  transition={{ duration: reduce ? 0 : 0.5 }}
                  aria-hidden={i !== safeIdx}
                  className={cn("col-start-1 row-start-1 min-w-0", i === safeIdx ? "pointer-events-auto" : "pointer-events-none invisible")}
                >
                  <Stars n={t.rating} />
                  <p className="font-display mt-3 break-words pr-8 text-[15px] font-semibold leading-relaxed text-charcoal sm:mt-4 sm:pr-12 sm:text-lg lg:pr-16 lg:text-xl">"{t.review}"</p>
                  <div className="mt-5 flex items-center gap-3 sm:gap-4 lg:mt-6">
                    {t.image ? <img src={t.image} alt={t.name} className="h-11 w-11 shrink-0 rounded-full border border-line object-cover sm:h-12 sm:w-12 lg:h-[52px] lg:w-[52px]" /> : <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-brand-light text-sm font-bold text-brand sm:h-12 sm:w-12 lg:h-[52px] lg:w-[52px]">{t.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>}
                    <div className="min-w-0">
                      <p className="break-words text-[15px] font-bold text-charcoal">{t.name}</p>
                      {(t.role || t.company) && <p className="text-[13px] text-muted">{[t.role, t.company].filter(Boolean).join(" · ")}</p>}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            {testimonials.length === 0 && (
              <div className="relative py-4 text-center lg:py-6">
                <p className="font-display text-lg font-bold text-charcoal">No testimonials yet</p>
                <p className="mt-1 text-sm text-muted">Client feedback will be published here as projects complete.</p>
              </div>
            )}
            {testimonials.length > 1 && (
            <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5 lg:mt-8 lg:pt-6">
              <div className="flex flex-wrap gap-1">
                {testimonials.map((_, i) => (
                  <button type="button" key={i} onClick={() => setIdx(i)} aria-label={`Go to testimonial ${i + 1}`} aria-current={i === safeIdx} className="flex h-11 items-center px-1">
                    <span className={cn("h-2 rounded-full transition-all", i === safeIdx ? "w-8 bg-brand" : "w-2 bg-grey hover:bg-brand-2")} />
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button type="button" disabled={testimonials.length < 2} onClick={() => setIdx((safeIdx - 1 + testimonials.length) % testimonials.length)} className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-white text-charcoal transition hover:border-brand hover:text-brand" aria-label="Previous testimonial"><ChevronLeft className="h-5 w-5" /></button>
                <button type="button" disabled={testimonials.length < 2} onClick={() => setIdx((safeIdx + 1) % testimonials.length)} className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand text-white transition hover:bg-ink" aria-label="Next testimonial"><ChevronRight className="h-5 w-5" /></button>
              </div>
            </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
