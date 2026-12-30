import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { useQuote } from "./QuoteProvider";

// Closing call to action shared by dedicated pages. Solid navy band with
// one primary action and one quiet secondary link.
const points = ["Free initial consultation", "Honest, written estimate", "NDA available on request"];

export function CTASection() {
  const { open } = useQuote();
  return (
    <section className="ely-section pt-0 bg-white">
      <div className="ely-container">
        <Reveal>
          <div className="ely-dark grid gap-10 rounded-[var(--radius-md)] p-8 sm:p-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:p-16">
            <div>
              <p className="ely-eyebrow">Start a project</p>
              <h2 className="ely-h2 mt-5 max-w-xl">Have a project in mind? Let's plan it together.</h2>
              <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
                {points.map((p) => (
                  <li key={p} className="text-sm text-[#C9D2E3]">{p}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <button type="button" onClick={open} className="ely-btn ely-btn-primary">
                Get a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link to="/portfolio" className="ely-btn ely-btn-ghost-light">View our work</Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
