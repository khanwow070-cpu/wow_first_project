import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { IMAGES } from "../../data/images";
import { Reveal } from "../../components/ui/Reveal";
import { SectionHeading } from "../../components/ui/SectionHeading";

const points = [
  "Honest estimates before work begins",
  "Weekly demos and progress reports",
  "Clear pricing and agreed milestones",
  "Support after your product goes live",
];

export function AboutTeaser() {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <img
            src={IMAGES.teamOffice}
            alt="ElyvoraTech team members working together in an office"
            width={1200}
            height={627}
            loading="lazy"
            className="aspect-[16/10] w-full rounded-lg border border-line object-cover"
          />
        </Reveal>
        <div>
          <SectionHeading
            align="left"
            eyebrow="About ElyvoraTech"
            title="A software house built around clear work and honest communication"
            sub="We help businesses turn an idea or an operational problem into a dependable website, mobile app or custom software system."
          />
          <Reveal delay={0.1}>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm leading-6 text-charcoal/85">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand sm:w-auto"
            >
              More about us <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
