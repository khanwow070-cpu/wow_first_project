import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { whyChooseUs } from "../../data/site";
import { usePublicTeam } from "../../hooks/usePublicData";
import { DynIcon } from "../../components/ui/icons";
import { Reveal } from "../../components/ui/Reveal";
import { SectionHeading } from "../../components/ui/SectionHeading";

export function TrustStrip() {
  const { team } = usePublicTeam();
  return (
    <section className="bg-paper py-12 sm:py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Trust" title="Why work with us" sub="How we plan to earn trust from our first project onward." />
        <div className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-10">
          {whyChooseUs.map((w, i) => (
            <Reveal key={w.title} delay={(i % 3) * 0.07}>
              <div className="card-lift flex h-full gap-3.5 rounded-2xl border border-line bg-white p-4 shadow-card sm:p-5 lg:gap-4 lg:p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand lg:h-11 lg:w-11"><DynIcon name={w.icon} className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <h3 className="font-display break-words text-sm font-bold text-charcoal lg:text-[15px]">{w.title}</h3>
                  <p className="mt-1 line-clamp-3 text-[13px] leading-relaxed text-muted lg:line-clamp-none">{w.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-ink p-5 text-center sm:mt-10 sm:p-7 lg:mt-12 lg:flex-row lg:gap-6 lg:p-10 lg:text-left">
            <div className="flex min-w-0 flex-col items-center gap-3 sm:flex-row sm:gap-4 lg:gap-5">
              <div className="flex shrink-0 -space-x-3">
                {team.slice(0, 5).map((m) => m.image ? (
                  <img key={m.slug} src={m.image} alt={m.name} className="h-10 w-10 rounded-full border-[3px] border-ink object-cover sm:h-11 sm:w-11 lg:h-12 lg:w-12" />
                ) : (
                  <span key={m.slug} aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-ink bg-brand text-[12px] font-bold text-white sm:h-11 sm:w-11 lg:h-12 lg:w-12">{m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                ))}
              </div>
              <div>
                <p className="text-sm text-grey">{team.length === 0 ? <span className="font-bold text-white">No team profiles published yet</span> : <><span className="font-bold text-white">{team.length} team member{team.length === 1 ? "" : "s"}</span> across engineering, design and delivery</>}</p>
              </div>
            </div>
            <Link to="/team" className="btn-primary flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold sm:w-auto">
              Meet Our Team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
