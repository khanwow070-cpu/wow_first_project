import { values } from "../../data/about";
import { DynIcon } from "../../components/ui/icons";
import { Reveal } from "../../components/ui/Reveal";
import { SectionHeading } from "../../components/ui/SectionHeading";

export function Values() {
  return (
    <section className="bg-white py-12 sm:py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Core Values" title="What we stand for" sub="Four principles guide every estimate, every sprint and every line of code." />
        <div className="mt-8 grid gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:mt-12 lg:grid-cols-4 lg:gap-5">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="card-lift h-full rounded-2xl border border-line bg-white p-5 text-center shadow-card sm:p-6 lg:p-7">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white lg:h-14 lg:w-14"><DynIcon name={v.icon} className="h-5 w-5 lg:h-6 lg:w-6" /></span>
                <h3 className="font-display mt-4 text-base font-bold text-charcoal lg:mt-5 lg:text-lg">{v.title}</h3>
                <p className="mt-1.5 line-clamp-3 text-[13.5px] leading-relaxed text-muted lg:mt-2 lg:line-clamp-none lg:text-sm">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
