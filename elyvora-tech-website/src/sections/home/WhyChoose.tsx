import { ArrowRight } from "lucide-react";
import { whyChooseUs } from "../../data/site";
import { useQuote } from "../../components/layout/QuoteProvider";
import { Reveal } from "../../components/ui/Reveal";

export function WhyChoose() {
  const { open } = useQuote();
  return (
    <section className="ely-section bg-white">
      <div className="ely-container grid gap-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <Reveal>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="ely-eyebrow">Why ElyvoraTech</p>
            <h2 className="ely-h2 mt-5">A practical team for your next project</h2>
            <p className="ely-body mt-5">
              We keep the work understandable: agreed scope, regular progress updates and honest advice about what your product actually needs.
            </p>
            <button type="button" onClick={open} className="ely-btn ely-btn-primary mt-8">
              Discuss your project <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <ul className="grid gap-x-12 sm:grid-cols-2">
          {whyChooseUs.map((item, i) => (
            <li key={item.title} className="border-t border-line">
              <Reveal delay={(i % 2) * 0.06}>
                <div className="py-8 sm:py-9">
                  <span className="font-display text-xs font-bold tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="ely-h3 mt-3">{item.title}</h3>
                  <p className="ely-body mt-2.5 text-[0.95rem] leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
