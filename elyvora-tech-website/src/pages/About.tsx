import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CTASection, PageHero, useQuote } from "../components/layout/index";
import { Story } from "../sections/about/Story";
import { MissionVision } from "../sections/about/MissionVision";
import { Values } from "../sections/about/Values";
import { Journey } from "../sections/about/Journey";
import { TrustStrip } from "../sections/about/TrustStrip";

export default function About() {
  const { open } = useQuote();
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="We're ElyvoraTech. Engineers who care about outcomes."
        sub="A software house building websites, mobile apps and custom software with care and honest communication."
      >
        <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap lg:mt-8">
          <button type="button" onClick={open} className="btn-primary flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold sm:w-auto lg:py-3.5">
            Work With Us <ArrowRight className="h-4 w-4" />
          </button>
          <Link to="/team" className="flex border border-line bg-white text-charcoal transition hover:border-brand hover:text-brand min-h-11 w-full items-center justify-center rounded-xl px-7 py-3 text-sm font-semibold sm:w-auto lg:py-3.5">Meet the Team</Link>
        </div>
      </PageHero>

      <Story />
      <MissionVision />
      <Values />
      <Journey />
      <TrustStrip />
      <CTASection />
    </>
  );
}
