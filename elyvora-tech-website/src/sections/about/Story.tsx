import { Quote } from "lucide-react";
import { IMAGES } from "../../data/images";
import { Counter } from "../../components/ui/Counter";
import { Reveal } from "../../components/ui/Reveal";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { useSiteStats } from "../../hooks/useSiteStats";


export function Story() {
  const stats = useSiteStats();
  const storyStats = [
    { v: stats.projectsShipped, s: "", l: "Projects" },
    { v: stats.clients, s: "", l: "Clients" },
    { v: stats.industriesServed, s: "", l: "Industries" },
  ];
  return (
    <section className="bg-white py-12 sm:py-14 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-2 lg:gap-12">
        <div>
          <SectionHeading align="left" eyebrow="Our Story" title="A new software team, starting with care" />
          <Reveal delay={0.15}>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted sm:mt-5 sm:text-[15px] lg:mt-6 lg:space-y-4">
              <p>
                <span className="font-semibold text-charcoal">ElyvoraTech</span> is a software house built on a simple belief. Businesses deserve software that is built carefully, explained clearly and treated like a long term asset.
              </p>
              <p>
                Completed work, results and lessons are shared here.
              </p>
              <p>
                Every project gets clear estimates, regular demos and careful testing before release. If something is uncertain, we say so early.
              </p>
            </div>
            {storyStats.some((s) => s.v > 0) && (
            <div className="mt-5 grid grid-cols-3 gap-2.5 sm:mt-6 lg:mt-7 lg:gap-4">
              {storyStats.filter((s) => s.v > 0).map((s) => (
                <div key={s.l} className="tilt-3d rounded-2xl border border-line bg-paper p-2.5 text-center sm:p-3.5 lg:p-4">
                  <p className="font-display text-xl font-extrabold text-charcoal sm:text-2xl lg:text-3xl"><Counter value={s.v} suffix={s.s} /></p>
                  <p className="mt-1 text-[11px] font-semibold text-muted lg:text-[12px]">{s.l}</p>
                </div>
              ))}
            </div>
            )}
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <div className="tilt-3d relative">
            <img src={IMAGES.teamOffice} alt="Team members collaborating around a table" loading="lazy" className="aspect-[16/10] w-full rounded-2xl object-cover shadow-card sm:aspect-auto sm:h-[340px] lg:h-[420px]" />
            <div className="absolute bottom-3 left-3 right-3 rounded-2xl border border-white/10 bg-ink/85 p-3.5 backdrop-blur sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-sm sm:p-5">
              <Quote className="h-5 w-5 text-brand-glow lg:h-6 lg:w-6" />
              <p className="mt-1.5 text-[13.5px] font-medium leading-relaxed text-white lg:mt-2 lg:text-sm">"We treat your product like our own company depends on it. Because our reputation does."</p>
              <p className="mt-2 text-[12px] font-semibold text-grey lg:mt-3">The ElyvoraTech team</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
