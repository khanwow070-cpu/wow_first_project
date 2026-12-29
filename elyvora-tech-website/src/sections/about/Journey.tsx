import { journey } from "../../data/about";
import { Reveal } from "../../components/ui/Reveal";
import { SectionHeading } from "../../components/ui/SectionHeading";

export function Journey() {
  return (
    <section className="relative overflow-hidden bg-ink py-12 sm:py-16 lg:py-24">
      <div className="hero-glow absolute inset-0" />
      <div className="bg-grid-dark absolute inset-0" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading dark eyebrow="Company Journey" title="Our journey so far" sub="How ElyvoraTech works, grows and publishes its work." />
        <div className="relative mt-9 sm:mt-11 lg:mt-14">
          <div aria-hidden="true" className="absolute bottom-4 left-[17px] top-4 w-px bg-gradient-to-b from-brand via-white/20 to-accent sm:left-1/2" />
          <div className="space-y-5 sm:space-y-6 lg:space-y-8">
            {journey.map((j, i) => (
              <Reveal key={j.year} delay={0.05}>
                <div className={`relative flex gap-4 sm:items-center sm:gap-6 ${i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"}`}>
                  <div className="relative z-10 flex shrink-0 sm:absolute sm:left-1/2 sm:-translate-x-1/2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-brand bg-ink font-mono text-[10px] font-bold text-white sm:h-10 sm:w-10 sm:text-[11px]">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className={`min-w-0 flex-1 sm:w-[calc(50%-2.5rem)] sm:flex-none ${i % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:ml-auto sm:pl-12"}`}>
                    <div className={`card-lift rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-left backdrop-blur sm:p-5 lg:p-6 ${i % 2 === 0 ? "sm:ml-auto sm:max-w-md" : "sm:max-w-md"}`}>
                      <p className="font-mono text-[12px] font-bold text-accent">{j.year}</p>
                      <h3 className="font-display mt-1 break-words text-[15px] font-bold text-white sm:text-base lg:text-[17px]">{j.title}</h3>
                      <p className="mt-1.5 line-clamp-3 break-words text-[13.5px] leading-relaxed text-grey lg:mt-2 lg:line-clamp-none lg:text-sm">{j.text}</p>
                    </div>
                  </div>
                  <div aria-hidden="true" className="hidden sm:block sm:w-[calc(50%-2.5rem)] sm:flex-none" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
