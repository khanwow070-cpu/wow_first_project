import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePublicTeam } from "../../hooks/usePublicData";
import { TeamCard } from "../../components/cards/TeamCard";
import { Reveal } from "../../components/ui/Reveal";
import { SectionHeading } from "../../components/ui/SectionHeading";

export function TeamPreview() {
  const { team } = usePublicTeam();
  return (
    <section className="border-t border-line bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Our team" title="Meet the people behind the work" sub="The designers, developers and project leads responsible for planning and delivering your product." />
        {team.length > 0 && (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 mt-8 [--bs-gutter-x:1rem] [--bs-gutter-y:1rem] sm:mt-10 lg:mt-12 lg:[--bs-gutter-x:1.25rem] lg:[--bs-gutter-y:1.25rem]">
            {team.slice(0, 4).map((m, i) => (
              <Reveal key={m.slug} delay={(i % 4) * 0.08} className="col"><TeamCard m={m} /></Reveal>
            ))}
          </div>
        )}
        {team.length === 0 && (
          <div className="mt-8 rounded-lg border border-dashed border-line bg-white p-6 text-center sm:p-10 lg:mt-12 lg:p-14">
            <p className="font-display text-lg font-bold text-charcoal">No team profiles published yet</p>
            <p className="mt-1 text-sm text-muted">Team profiles will be listed here once they are published.</p>
          </div>
        )}
        <Reveal className="mt-7 text-center lg:mt-10">
          <Link to="/team" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand sm:w-auto">
            Meet the Full Team <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
