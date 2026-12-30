import { perks } from "../../data/careers";
import { DynIcon } from "../../components/ui/icons";
import { Reveal } from "../../components/ui/Reveal";

// Working here, from the published careers data. Shown as a dark band.
export function LifeBand() {
  return (
    <section className="ely-section ely-dark">
      <div className="ely-container grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <Reveal>
          <div>
            <p className="ely-eyebrow">Life at ElyvoraTech</p>
            <h2 className="ely-h2 mt-5">Working with ElyvoraTech</h2>
            <p className="mt-5 max-w-sm text-[1rem] leading-relaxed text-[#C9D2E3]">We want work here to feel clear, kind and worthwhile.</p>
          </div>
        </Reveal>
        <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {perks.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={(i % 2) * 0.06}>
                <div className="border-t border-white/15 pt-6">
                  <DynIcon name={p.icon} className="h-5 w-5 text-[var(--color-accent-cyan)]" />
                  <h3 className="font-display mt-5 text-[1.1rem] font-bold text-white">{p.title}</h3>
                  <p className="mt-2 text-[0.93rem] leading-relaxed text-[#C9D2E3]">{p.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
