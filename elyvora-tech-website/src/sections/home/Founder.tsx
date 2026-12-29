import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { IMAGES } from "../../data/images";
import { usePublicTeam } from "../../hooks/usePublicData";
import { Reveal } from "../../components/ui/Reveal";

export const FOUNDER_MESSAGE =
  "Technology should not just look impressive. It should solve real problems, earn trust, and help people move forward with confidence. At ElyvoraTech, we build intelligent solutions with honesty, quality, and care in every detail, so our clients can focus on growth while we take responsibility for the technology behind it. Your success is the standard we measure ourselves by, and we are committed to earning it on every project.";

const principles = ["Quality first", "Honest communication", "Innovation with purpose", "Trust in every delivery"];

export function Founder() {
  const { team, loading } = usePublicTeam();
  const founder = team.find((m) => /founder/i.test(m.role)) || team.find((m) => m.name === "Muhammad Ibrahim");
  if (!loading && !founder) return null;
  const name = founder?.name || "Muhammad Ibrahim";
  const role = founder?.role || "Founder and CEO";
  const message = founder?.bio || FOUNDER_MESSAGE;
  const image = founder?.image || IMAGES.founder;

  return (
    <section id="founder" className="ely-section bg-white">
      <div className="ely-container grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <Reveal>
          <figure className="relative mx-auto w-full max-w-md lg:mx-0">
            <div className="ely-media aspect-[4/5]">
              <img src={image} alt={`${name}, ${role} of ElyvoraTech`} width={1080} height={744} loading="lazy" className="object-cover object-[center_18%]" />
            </div>
            <figcaption className="mt-5 border-l-2 border-[var(--color-action)] pl-4">
              <p className="font-display text-lg font-bold text-[var(--color-heading)]">{name}</p>
              <p className="text-sm text-muted">{role}, ElyvoraTech</p>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.08}>
          <div>
            <p className="ely-eyebrow">Message from the founder</p>
            <h2 className="ely-h2 mt-5">Good technology should solve a real problem.</h2>
            <blockquote className="mt-7 font-display text-[1.15rem] leading-[1.7] text-[#2A3346] sm:text-[1.25rem]">
              “{message}”
            </blockquote>
            <ul className="mt-9 grid gap-x-8 gap-y-3 border-t border-line pt-7 sm:grid-cols-2">
              {principles.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm font-semibold text-[var(--color-heading)]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--color-action)]" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link to="/contact" className="ely-btn ely-btn-primary">
                Start a project <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/about" className="ely-link">
                Read about ElyvoraTech <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
