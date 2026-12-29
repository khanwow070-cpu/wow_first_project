import { Check, Eye, Target } from "lucide-react";
import { Reveal } from "../../components/ui/Reveal";

const missionPoints = [
  "Ship software that works, first time",
  "Make quality software accessible",
  "Build partnerships on trust",
];

export function MissionVision() {
  return (
    <section className="bg-paper py-12 sm:py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-2 lg:gap-6">
          <Reveal>
            <div className="tilt-3d relative h-full overflow-hidden rounded-2xl bg-ink p-5 sm:p-7 lg:p-10">
              <div className="hero-glow absolute inset-0" />
              <div className="relative">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand shadow-blue lg:h-12 lg:w-12"><Target className="h-5 w-5 text-white lg:h-6 lg:w-6" /></span>
                <h2 className="font-display mt-4 text-xl font-extrabold text-white lg:mt-5 lg:text-2xl">Our Mission</h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-grey lg:mt-3 lg:text-base">
                  To give ambitious businesses access to careful software craftsmanship. Reliable engineering, honest communication and products built to support real growth.
                </p>
                <ul className="mt-5 space-y-2 lg:mt-6 lg:space-y-2.5">
                  {missionPoints.map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-sm text-grey"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><span className="min-w-0">{t}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="tilt-3d h-full rounded-2xl border border-line bg-white p-5 shadow-card sm:p-7 lg:p-10">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand lg:h-12 lg:w-12"><Eye className="h-5 w-5 lg:h-6 lg:w-6" /></span>
              <h2 className="font-display mt-4 text-xl font-extrabold text-charcoal lg:mt-5 lg:text-2xl">Our Vision</h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted lg:mt-3 lg:text-base">
                To become a software partner companies recommend without hesitation, known for quality, integrity and products that stand the test of scale.
              </p>
              <div className="mt-5 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:mt-6">
                <div className="rounded-xl bg-paper p-3.5 lg:p-4"><p className="font-display text-base font-extrabold leading-snug text-brand sm:text-lg lg:text-xl">Projects</p><p className="mt-1 text-[12px] font-medium text-muted">Published as they are completed</p></div>
                <div className="rounded-xl bg-paper p-3.5 lg:p-4"><p className="break-words font-display text-base font-extrabold leading-snug text-brand sm:text-lg lg:text-xl">Hazara University</p><p className="mt-1 text-[12px] font-medium text-muted">Where we work from</p></div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
