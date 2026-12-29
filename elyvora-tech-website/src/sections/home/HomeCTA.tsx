import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "../../components/ui/Reveal";
import { useQuote } from "../../components/layout/QuoteProvider";

const points = ["Free initial consultation", "Honest, written estimate", "NDA available on request"];

export function HomeCTA() {
  const { open } = useQuote();

  return (
    <section className="ely-section bg-white !pt-0">
      <div className="ely-container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-heading)] px-7 py-12 text-white sm:px-12 sm:py-14 lg:grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:px-16 lg:py-16">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-[var(--color-accent-cyan)]" />
            <div>
              <p className="ely-eyebrow !text-[#8FB4FF]">Start a conversation</p>
              <h2 className="mt-5 font-display text-[2rem] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[2.6rem]">
                Tell us what you want to build.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#B9C3D6]">
                Share your idea, current system or business problem. We reply with practical next steps, a clear scope and an honest estimate.
              </p>
              <ul className="mt-7 flex flex-col gap-2.5 text-sm text-[#DCE3EF] sm:flex-row sm:flex-wrap sm:gap-x-7">
                {points.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[var(--color-accent-cyan)]" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-10 flex flex-col gap-3 lg:mt-0">
              <button type="button" onClick={open} className="ely-btn ely-btn-primary !min-h-12 justify-between px-6">
                Get a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link to="/contact" className="ely-btn !min-h-12 justify-between border border-white/25 px-6 text-white hover:border-white hover:bg-white/5">
                Contact us <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
