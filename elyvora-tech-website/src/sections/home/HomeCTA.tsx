import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "../../components/ui/Reveal";
import { useQuote } from "../../components/layout/QuoteProvider";

const points = ["Free initial consultation", "Honest estimate", "NDA available on request"];

export function HomeCTA() {
  const { open } = useQuote();

  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="grid gap-8 rounded-lg border border-[#d7e3f5] bg-[#eef3fb] px-6 py-8 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center lg:px-12 lg:py-12">
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-brand">Start a conversation</p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                Tell us what you want to build.
              </h2>
              <p className="mt-3 text-base leading-7 text-muted">
                Share your idea, current system or business problem. We will reply with practical next steps, a clear scope and an honest estimate.
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-charcoal/80">
                {points.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-brand" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <button
                type="button"
                onClick={open}
                className="btn-primary inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold"
              >
                Get a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#b9cbe8] bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
              >
                Contact us
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
