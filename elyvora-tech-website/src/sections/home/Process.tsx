import { processSteps } from "../../data/process";
import { Reveal } from "../../components/ui/Reveal";

// Seven stages on one horizontal rule on desktop, a single vertical
// column on mobile. Numbers sit on the rule, text stays quiet.
export function Process() {
  return (
    <section id="process" className="ely-section ely-surface-muted">
      <div className="ely-container">
        <Reveal>
          <div className="max-w-2xl">
            <p className="ely-eyebrow">How we work</p>
            <h2 className="ely-h2 mt-5">A clear process from first meeting to support</h2>
            <p className="ely-body mt-5">You always know which stage the project is in, what we need from you and what happens next.</p>
          </div>
        </Reveal>

        <div className="relative mt-14 lg:mt-20">
          <span aria-hidden="true" className="absolute bottom-3 left-[1.1rem] top-3 w-px bg-[var(--color-border)] lg:bottom-auto lg:left-0 lg:right-0 lg:top-[1.1rem] lg:h-px lg:w-auto" />
        <ol className="relative grid gap-10 lg:grid-cols-7 lg:gap-4">
          {processSteps.map((s, i) => (
            <li key={s.n} className="relative pl-12 lg:pl-0 lg:pr-3">
              <Reveal delay={i * 0.05}>
                <span className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-action)] bg-white font-display text-xs font-bold text-[var(--color-action)] lg:static lg:mb-7 lg:flex">
                  {s.n}
                </span>
                <h3 className="ely-h3 lg:mt-0">{s.title}</h3>
                <p className="ely-body mt-2 text-[0.92rem] leading-relaxed">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}
