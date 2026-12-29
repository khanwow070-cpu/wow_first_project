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
    <section className="border-b border-line bg-white">
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-40">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <Reveal>
            <div className="max-w-2xl">
              <p className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-brand">
                ElyvoraTech software house
              </p>
              <h1 className="mt-5 font-display text-[2.35rem] font-bold leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.45rem] lg:leading-[1.08]">
                Software, websites and mobile apps for growing businesses.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                We plan, design and build practical digital products for companies that need reliable technology and clear communication from the first meeting to launch.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={open}
                  className="btn-primary inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold"
                >
                  Start a project <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  to="/services"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#cbd5e1] bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
                >
                  View our services
                </Link>
              </div>

              <ul className="mt-8 space-y-2.5 border-t border-line pt-6 text-sm text-charcoal/80 sm:grid sm:grid-cols-3 sm:gap-4 sm:space-y-0">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-2 leading-6">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <figure className="overflow-hidden rounded-lg border border-line bg-white shadow-[0_12px_32px_-24px_rgba(11,16,32,0.35)]">
              <img
                src={IMAGES.laptopPerson}
                alt="Professional opening a laptop showing the ElyvoraTech logo"
                width={2048}
                height={1152}
                className="aspect-[16/10] w-full object-cover object-[52%_center] lg:aspect-[4/3]"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line px-5 py-4 text-sm">
                <span className="font-semibold text-ink">Building Intelligent Solutions</span>
                <span className="text-muted">Design, development and support</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
