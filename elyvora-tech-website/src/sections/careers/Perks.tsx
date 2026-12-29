import { IMAGES } from "../../data/images";
import { perks } from "../../data/careers";
import { DynIcon } from "../../components/ui/icons";
import { Reveal } from "../../components/ui/Reveal";
import { SectionHeading } from "../../components/ui/SectionHeading";

export function LifeBand() {
  return (
    <section className="bg-white py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-6 sm:gap-10 lg:grid-cols-2">
          <Reveal>
            <img src={IMAGES.teamBreak} alt="Colleagues talking and laughing together" loading="lazy" className="tilt-3d aspect-[16/10] w-full rounded-2xl object-cover shadow-card sm:aspect-auto sm:h-[360px]" />
          </Reveal>
          <div>
            <SectionHeading align="left" eyebrow="Life at ElyvoraTech" title="Working with ElyvoraTech" sub="We want work here to feel clear, kind and worthwhile." />
            <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-4">
              {perks.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.07}>
                  <div className="card-lift h-full rounded-2xl border border-line bg-paper p-3.5 sm:p-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-white sm:h-10 sm:w-10"><DynIcon name={p.icon} className="h-5 w-5" /></span>
                    <h3 className="font-display mt-2.5 break-words text-[13.5px] font-bold leading-snug text-charcoal sm:mt-3 sm:text-[15px]">{p.title}</h3>
                    <p className="mt-1 line-clamp-4 text-[12px] leading-relaxed text-muted sm:line-clamp-none sm:text-[13px]">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
