import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePublicTechnologies } from "../../hooks/usePublicTechnologies";
import { Reveal } from "../../components/ui/Reveal";
import { cn } from "../../lib/cn";

// A category index beside a ruled list of the tools in that category.
// Names only, no logo wall, so the stack reads as deliberate choices.
export function TechPreview() {
  const { categories } = usePublicTechnologies();
  const populated = categories.filter((c) => c.items.length > 0);
  const [active, setActive] = useState(0);
  const current = populated[Math.min(active, Math.max(populated.length - 1, 0))];

  return (
    <section id="technologies" className="ely-section ely-surface-muted">
      <div className="ely-container grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <Reveal>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="ely-eyebrow">Technologies</p>
            <h2 className="ely-h2 mt-5">Tools we use to build and support your product</h2>
            <p className="ely-body mt-5">
              We choose established technologies that fit the project, your budget and future maintenance.
            </p>
            <Link to="/technologies" className="ely-link mt-8">
              Explore the stack <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          {populated.length === 0 ? (
            <div className="border-y border-line py-12">
              <p className="ely-h3">Technology stack coming soon</p>
              <p className="ely-body mt-2">The tools we use will be listed here as they are published. Ask us which stack fits your project.</p>
            </div>
          ) : (
            <div className="bg-white">
              <div role="tablist" aria-label="Technology categories" className="flex flex-wrap gap-x-6 gap-y-1 border-b border-line px-5 pt-4 sm:px-7">
                {populated.map((c, i) => (
                  <button
                    key={c.title}
                    role="tab"
                    type="button"
                    aria-selected={i === active}
                    onClick={() => setActive(i)}
                    className={cn(
                      "-mb-px min-h-11 border-b-2 pb-3 text-sm font-semibold transition-colors",
                      i === active ? "border-[var(--color-action)] text-[var(--color-heading)]" : "border-transparent text-muted hover:text-[var(--color-heading)]"
                    )}
                  >
                    {c.title}
                  </button>
                ))}
              </div>
              <div role="tabpanel" className="p-5 sm:p-7">
                {current?.blurb && <p className="ely-body mb-6 max-w-2xl text-[0.95rem]">{current.blurb}</p>}
                <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
                  {current?.items.map((t) => (
                    <li key={t.slug} className="border-t border-line py-4">
                      <span className="font-display text-[0.98rem] font-bold text-[var(--color-heading)]">{t.name}</span>
                      {t.description && <span className="mt-1 block text-sm leading-relaxed text-muted">{t.description}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
