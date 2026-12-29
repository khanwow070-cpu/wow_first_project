import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { IMAGES } from "../../data/images";
import { usePublicTeam } from "../../hooks/usePublicData";
import { Reveal } from "../../components/ui/Reveal";

const values = [
  "Quality first",
  "Honest communication",
  "Innovation with purpose",
  "Trust in every delivery",
];

export const FOUNDER_MESSAGE =
  "Technology should not just look impressive. It should solve real problems, earn trust, and help people move forward with confidence. At ElyvoraTech, we build intelligent solutions with honesty, quality, and care in every detail, so our clients can focus on growth while we take responsibility for the technology behind it. Your success is the standard we measure ourselves by, and we are committed to earning it on every project.";

export function Founder() {
  // The founder record is managed in the admin Team section: name,
  // role, photo and About (Bio) text shown here follow that record.
  // The static values below only cover the API-down fallback, which
  // carries the same founder. If the founder is hidden in admin
  // (not in the published team list once loaded), this section hides.
  const { team, loading } = usePublicTeam();
  const founder = team.find((m) => /founder/i.test(m.role)) || team.find((m) => m.name === "Muhammad Ibrahim");
  if (!loading && !founder) return null;
  const name = founder?.name || "Muhammad Ibrahim";
  const role = founder?.role || "Founder and CEO";
  const message = founder?.bio || FOUNDER_MESSAGE;
  const image = founder?.image || IMAGES.founder;

  return (
    <section className="border-y border-line bg-[#f7f8fa] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <Reveal>
          <figure className="mx-auto w-full max-w-sm lg:mx-0">
            <img
              src={image}
              alt={`${name}, ${role} of ElyvoraTech`}
              width={1080}
              height={744}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-lg border border-line object-cover object-[center_18%]"
            />
            <figcaption className="border-x border-b border-line bg-white px-5 py-4">
              <p className="font-display text-base font-bold text-ink">{name}</p>
              <p className="mt-0.5 text-sm text-muted">{role}, ElyvoraTech</p>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="max-w-3xl">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-brand">Message from the founder</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Good technology should solve a real problem.
            </h2>
            <blockquote className="mt-5 border-l-2 border-brand pl-5 text-base leading-8 text-charcoal/85 sm:text-lg">
              {message}
            </blockquote>
            <p className="mt-5 font-display text-base font-bold text-ink">{name}</p>
            <p className="text-sm text-muted">{role}, ElyvoraTech</p>

            <ul className="mt-7 grid gap-x-6 gap-y-3 border-t border-line pt-6 sm:grid-cols-2">
              {values.map((value) => (
                <li key={value} className="flex items-center gap-2.5 text-sm font-medium text-charcoal/85">
                  <Check className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  {value}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/contact" className="btn-primary inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold">
                Start a project <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/team"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#cbd5e1] bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
              >
                Meet the team
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
