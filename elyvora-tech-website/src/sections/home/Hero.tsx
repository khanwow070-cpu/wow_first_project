import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { useQuote } from "../../components/layout/QuoteProvider";
import { IMAGES } from "../../data/images";
import { Reveal } from "../../components/ui/Reveal";

const points = [
  "Websites, mobile apps and custom software",
  "Clear scope, timelines and estimates",
  "Support after your product goes live",
];

export function Hero() {
  const { open } = useQuote();

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Quiet background field: two soft blue wash planes, no glow or particles. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-32 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.07),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-line" />
      </div>

      <div className="ely-container relative grid items-center gap-12 pb-16 pt-28 sm:pt-32 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:pb-24 lg:pt-40">
        <Reveal>
          <div className="max-w-[40rem]">
            <p className="ely-eyebrow">Innovate • Build • Grow</p>
            <h1 className="mt-6 font-display text-[2.5rem] font-bold leading-[1.06] tracking-[-0.025em] text-[var(--color-heading)] sm:text-[3rem] lg:text-[3.35rem]">
              Software, websites and mobile apps for <span className="text-[var(--color-action)]">growing businesses.</span>
            </h1>
            <p className="ely-lead mt-6 max-w-xl">
              ElyvoraTech plans, designs and builds practical digital products, with reliable technology and clear communication from the first meeting to launch.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="button" onClick={open} className="ely-btn ely-btn-primary">
                Start a project <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link to="/services" className="ely-btn ely-btn-outline">
                Explore services
              </Link>
            </div>

            <ul className="mt-12 grid gap-4 border-t border-line pt-7 text-sm text-charcoal/85 sm:grid-cols-3 sm:gap-6">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 leading-6">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--color-action)]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <figure className="relative">
            <div className="ely-media aspect-[4/3] shadow-[0_30px_60px_-30px_rgba(11,16,32,0.35)] lg:aspect-[5/4]">
              <img
                src={IMAGES.laptopPerson}
                srcSet={IMAGES.laptopPersonSrcSet}
                sizes="(min-width: 1024px) 46vw, 92vw"
                alt="A professional working on a laptop that displays the ElyvoraTech logo"
                width={1400}
                height={1050}
                fetchPriority="high"
                className="object-[60%_center]"
              />
            </div>
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm">
              <span className="font-display font-bold text-[var(--color-heading)]">Design, development and support</span>
              <span className="text-muted">Websites • Mobile apps • Custom software</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
