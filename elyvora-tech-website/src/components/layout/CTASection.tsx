import { Link } from "react-router-dom";
import { ArrowRight, Check, Rocket } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { useQuote } from "./QuoteProvider";

export function CTASection() {
  const { open } = useQuote();
  return (
    <section className="border-t border-line bg-paper pb-24 pt-12 sm:py-20">
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <Reveal>
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light text-brand sm:mb-6 sm:h-14 sm:w-14">
            <Rocket className="h-6 w-6" />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display text-[1.65rem] font-extrabold leading-tight tracking-tight text-ink text-balance sm:text-5xl">
            Have a Project in Mind? Let's Build It Together.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-muted sm:mt-5 sm:text-lg">
            Tell us about your idea and our team will help turn it into a powerful digital solution.
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="mt-6 flex flex-col items-center justify-center gap-2.5 sm:mt-8 sm:flex-row sm:gap-3">
            <button type="button" onClick={open} className="btn-primary group flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold sm:w-auto sm:px-8 sm:py-4">
              Get a Quote <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <Link to="/portfolio" className="flex border border-line bg-white text-charcoal transition hover:border-brand hover:text-brand min-h-11 w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold sm:w-auto sm:px-8 sm:py-4">
              View Our Work
            </Link>
          </div>
          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[12.5px] text-muted sm:mt-6 sm:gap-x-6 sm:text-[13px]">
            <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-brand" /> Free consultation</span>
            <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-brand" /> Honest estimates</span>
            <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-brand" /> NDA on request</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
