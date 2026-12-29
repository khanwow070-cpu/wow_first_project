import { processSteps, type ProcessStep } from "../../data/process";
import { DynIcon } from "../../components/ui/icons";
import { Reveal } from "../../components/ui/Reveal";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { cn } from "../../lib/cn";

function StepBody({ s }: { s: ProcessStep }) {
  return (
    <>
      <p className="break-words font-display text-base font-bold text-charcoal lg:text-lg">{s.title}</p>
      <p className="mt-1.5 line-clamp-3 break-words text-[13.5px] leading-relaxed text-muted lg:mt-2 lg:line-clamp-none lg:text-sm">{s.text}</p>
    </>
  );
}

export function Process() {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="How we work" title="A clear process from first meeting to support" sub="You always know what stage the project is at, what we need from you and what happens next." />
        <div className="relative mt-9 sm:mt-11 lg:mt-14">
          <div aria-hidden="true" className="absolute left-[21px] top-4 h-[calc(100%-32px)] w-px bg-line sm:left-[23px] lg:left-1/2" />
          <div className="space-y-4 lg:space-y-0">
            {processSteps.map((s, i) => (
              <Reveal key={s.n} delay={0.05}>
                <div className={cn("relative flex gap-3.5 sm:gap-4 lg:items-center lg:gap-5", i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse")}>
                  <div className={cn("hidden flex-1 lg:block", i % 2 === 0 ? "lg:pr-14 lg:text-right" : "lg:pl-14")}>
                    {i % 2 === 0 ? (
                      <div className="inline-block w-full max-w-md rounded-lg border border-line bg-white p-6 text-left">
                        <StepBody s={s} />
                      </div>
                    ) : <div />}
                  </div>
                  <div className="relative z-10 flex shrink-0 flex-col items-center">
                    <span className="flex h-11 w-11 items-center justify-center rounded-md border border-[#d7e3f5] bg-brand-light text-brand ring-4 ring-white sm:h-12 sm:w-12 lg:h-12 lg:w-12">
                      <DynIcon name={s.icon} className="h-5 w-5 lg:h-6 lg:w-6" />
                    </span>
                    <span className="mt-1.5 rounded-md bg-brand-light px-1.5 py-0.5 font-mono text-[10px] font-bold text-brand lg:px-2 lg:text-[11px]">{s.n}</span>
                  </div>
                  <div className="min-w-0 flex-1 lg:hidden">
                    <div className="rounded-lg border border-line bg-white p-4 sm:p-5"><StepBody s={s} /></div>
                  </div>
                  <div className={cn("hidden flex-1 lg:block", i % 2 === 0 ? "lg:pl-14" : "lg:pr-14 lg:text-right")}>
                    {i % 2 !== 0 ? (
                      <div className="inline-block w-full max-w-md rounded-lg border border-line bg-white p-6 text-left">
                        <StepBody s={s} />
                      </div>
                    ) : <div />}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
