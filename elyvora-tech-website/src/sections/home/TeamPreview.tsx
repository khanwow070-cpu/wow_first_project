import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePublicTeam } from "../../hooks/usePublicData";
import { Reveal } from "../../components/ui/Reveal";

// Team members as portrait columns. A member without a real photo gets a
// neutral monogram, never a stock face.
export function TeamPreview() {
  const { team } = usePublicTeam();
  const shown = team.slice(0, 4);

  return (
    <section id="team" className="ely-section bg-white">
      <div className="ely-container">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <div className="max-w-2xl">
              <p className="ely-eyebrow">Our team</p>
              <h2 className="ely-h2 mt-5">Meet the people behind the work</h2>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <Link to="/team" className="ely-link">
              Meet the full team <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        {shown.length > 0 ? (
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
            {shown.map((m, i) => (
              <li key={m.slug}>
                <Reveal delay={i * 0.06}>
                  <Link to={`/team/${m.slug}`} className="group block">
                    <div className="ely-media aspect-[4/5]">
                      {m.image ? (
                        <img src={m.image} alt={`${m.name}, ${m.role}`} loading="lazy" className="object-cover object-[center_18%] transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                      ) : (
                        <div aria-hidden="true" className="flex h-full w-full items-center justify-center bg-[var(--color-surface-muted)] font-display text-4xl font-bold text-[var(--color-action)]">
                          {m.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                        </div>
                      )}
                    </div>
                    <p className="mt-5 font-display text-lg font-bold text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-action)]">{m.name}</p>
                    <p className="mt-1 text-sm text-muted">{m.role}</p>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <Reveal delay={0.08}>
            <div className="mt-12 border-y border-line py-12">
              <p className="ely-h3">Team profiles coming soon</p>
              <p className="ely-body mt-2">Profiles of the designers, developers and project leads will be published here.</p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
