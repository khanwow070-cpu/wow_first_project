import { ArrowRight } from "lucide-react";
import { whyChooseUs } from "../../data/site";
import { useQuote } from "../../components/layout/QuoteProvider";
import { DynIcon } from "../../components/ui/icons";
import { Reveal } from "../../components/ui/Reveal";
import { SectionHeading } from "../../components/ui/SectionHeading";

export function WhyChoose() {
  const { open } = useQuote();
  return (
    <section className="border-y border-line bg-[#f7f8fa] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="Why ElyvoraTech"
              title="A practical team for your next project"
              sub="We keep the work understandable: agreed scope, regular progress updates and honest advice about what your product actually needs."
            />
            <Reveal delay={0.12}>
              <button
                type="button"
                onClick={open}
                className="btn-primary mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold sm:w-auto"
              >
                Discuss your project <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {whyChooseUs.map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 0.05}>
                <article className="h-full rounded-lg border border-line bg-white p-5 sm:p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-light text-brand">
                    <DynIcon name={item.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
