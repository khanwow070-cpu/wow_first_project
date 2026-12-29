import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { values } from "../../data/about";
import { Reveal } from "../../components/ui/Reveal";

// About is set as an editorial statement with the company's own values,
// not a stock photograph, so no unverified people or offices are shown.
export function AboutTeaser() {
  return (
    <section id="about" className="ely-section ely-surface-muted">
      <div className="ely-container">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-20">
          <Reveal>
            <p className="ely-eyebrow">About ElyvoraTech</p>
            <h2 className="ely-h2 mt-5 max-w-3xl">A software house built on clear work and honest communication</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div>
              <p className="ely-lead">
                We help businesses turn an idea or an operational problem into a dependable website, mobile app or custom software system.
              </p>
              <Link to="/about" className="ely-link mt-6">
                Read our story <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>

        <dl className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06}>
              <div className="h-full bg-white p-7 lg:p-8">
                <dt className="flex items-baseline gap-3">
                  <span className="font-display text-xs font-bold tabular-nums text-[var(--color-action)]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ely-h3">{v.title}</span>
                </dt>
                <dd className="ely-body mt-3 text-[0.95rem] leading-relaxed">{v.text}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
