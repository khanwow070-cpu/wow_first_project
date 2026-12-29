import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { usePublicTestimonials } from "../../hooks/usePublicData";
import { Reveal } from "../../components/ui/Reveal";
import { Stars } from "../../components/ui/Stars";
import { cn } from "../../lib/cn";

// Only approved testimonials from the API are shown. With none published,
// an honest empty state is rendered instead of sample quotes.
export function Testimonials() {
  const { testimonials } = usePublicTestimonials();
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const count = testimonials.length;
  const safeIdx = count ? idx % count : 0;

  useEffect(() => {
    if (paused || reduce || count < 2) return;
    const t = setInterval(() => setIdx((p) => (p + 1) % count), 6000);
    return () => clearInterval(t);
  }, [paused, reduce, count]);

  return (
    <section id="testimonials" className="ely-section ely-surface-muted">
      <div className="ely-container">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-20">
          <Reveal>
            <div>
              <p className="ely-eyebrow">Client feedback</p>
              <h2 className="ely-h2 mt-5">What clients say about working with us</h2>
              <p className="ely-body mt-5 max-w-md">Published feedback from completed client work.</p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            {count === 0 ? (
              <div className="relative rounded-[var(--radius-md)] border border-dashed border-[var(--color-border)] bg-white p-8 sm:p-12">
                <Quote aria-hidden="true" className="h-9 w-9 text-[var(--color-action)]/40" />
                <p className="ely-h3 mt-6">Client testimonials will appear here</p>
                <p className="ely-body mt-3 max-w-md">Feedback is published once a client has approved it. We never display placeholder quotes.</p>
              </div>
            ) : (
              <div
                className="relative rounded-[var(--radius-md)] border border-line bg-white p-8 sm:p-12"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onFocus={() => setPaused(true)}
                onBlur={() => setPaused(false)}
                aria-roledescription="carousel"
                aria-label="Client testimonials"
              >
                <Quote aria-hidden="true" className="h-9 w-9 text-[var(--color-action)]/40" />
                {testimonials.map((t, i) => (
                  <figure key={`${t.name}-${i}`} hidden={i !== safeIdx} className="mt-6">
                    <blockquote className="font-display text-[1.2rem] leading-[1.6] text-[#2A3346] sm:text-[1.35rem]">“{t.review}”</blockquote>
                    <figcaption className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-6">
                      <span className="font-display font-bold text-[var(--color-heading)]">{t.name}</span>
                      <span className="text-sm text-muted">{[t.role, t.company].filter(Boolean).join(", ")}</span>
                      {t.rating > 0 && <Stars n={Math.round(t.rating)} className="text-[var(--color-action)]" />}
                    </figcaption>
                  </figure>
                ))}
                {count > 1 && (
                  <div className="mt-8 flex items-center gap-3">
                    <button type="button" aria-label="Previous testimonial" onClick={() => setIdx((p) => (p - 1 + count) % count)} className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border border-line text-[var(--color-heading)] hover:border-[var(--color-action)] hover:text-[var(--color-action)]">
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button type="button" aria-label="Next testimonial" onClick={() => setIdx((p) => (p + 1) % count)} className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border border-line text-[var(--color-heading)] hover:border-[var(--color-action)] hover:text-[var(--color-action)]">
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <span className="ml-2 flex gap-1.5" aria-hidden="true">
                      {testimonials.map((_, i) => (
                        <span key={i} className={cn("h-1.5 rounded-full transition-all", i === safeIdx ? "w-6 bg-[var(--color-action)]" : "w-1.5 bg-[var(--color-border)]")} />
                      ))}
                    </span>
                  </div>
                )}
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
