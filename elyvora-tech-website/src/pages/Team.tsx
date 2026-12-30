import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { usePublicTeam } from "../hooks/usePublicData";
import { CTASection } from "../components/layout/index";
import { Reveal, DynIcon } from "../components/ui/index";
import { perks } from "../data/careers";

export default function TeamPage() {
  const { team } = usePublicTeam();
  return (
    <>
      <section className="border-b border-line bg-white pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="ely-container grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <div>
            <p className="ely-eyebrow">Our team</p>
            <h1 className="ely-h1 mt-5">The people behind ElyvoraTech.</h1>
          </div>
          <div>
            <p className="ely-lead">
              Designers, developers and project leads who plan, build and support every ElyvoraTech project.
            </p>
            <p className="ely-meta mt-6 font-semibold text-[var(--color-heading)]" aria-live="polite">
              {team.length === 0 ? "No team profiles published yet" : `${team.length} ${team.length === 1 ? "team member" : "team members"}`}
            </p>
          </div>
        </div>
      </section>

      <section className="ely-section bg-white">
        <div className="ely-container">
          {team.length === 0 ? (
            <Reveal>
              <div className="ely-empty">
                <p className="ely-h3">Team profiles coming soon</p>
                <p className="ely-body mt-2 max-w-xl text-[0.95rem]">Profiles will be published here as team members are introduced. Contact us to talk to the people who would work on your project.</p>
                <Link to="/contact" className="ely-btn ely-btn-primary mt-7">Contact us <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
            </Reveal>
          ) : (
            <ol className="grid gap-x-8 gap-y-14 md:grid-cols-2">
              {team.map((m, i) => (
                <li key={m.slug}>
                  <Reveal delay={(i % 2) * 0.06}>
                    <article className="grid gap-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:items-start">
                      <Link to={`/team/${m.slug}`} className="group block" aria-label={`View profile of ${m.name}`}>
                        <div className="ely-media aspect-[4/5]">
                          {m.image ? (
                            <img src={m.image} alt={`${m.name}, ${m.role}`} loading="lazy" className="object-cover object-[center_18%] transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                          ) : (
                            <div aria-hidden="true" className="flex h-full w-full items-center justify-center bg-[var(--color-heading)] font-display text-4xl font-extrabold text-white">
                              {m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                            </div>
                          )}
                        </div>
                      </Link>
                      <div className="min-w-0 pt-1">
                        {m.department && <p className="ely-meta font-bold uppercase tracking-[0.12em] text-[var(--color-action)]">{m.department}</p>}
                        <h2 className="font-display mt-2 break-words text-[1.4rem] font-bold leading-tight text-[var(--color-heading)]">
                          <Link to={`/team/${m.slug}`} className="transition-colors hover:text-[var(--color-action)]">{m.name}</Link>
                        </h2>
                        {m.role && <p className="mt-1.5 text-[0.95rem] font-semibold text-[#344054]">{m.role}</p>}
                        {m.location && <p className="ely-meta mt-3 flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />{m.location}</p>}
                        {m.bio && <p className="ely-body mt-4 line-clamp-4 text-[0.94rem]">{m.bio}</p>}
                        {m.skills.length > 0 && (
                          <ul className="mt-5 flex flex-wrap gap-1.5">
                            {m.skills.slice(0, 4).map((s) => <li key={s} className="rounded-[var(--radius-sm)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-[0.78rem] font-medium text-[#344054]">{s}</li>)}
                          </ul>
                        )}
                        <Link to={`/team/${m.slug}`} className="ely-link mt-6 text-sm">View profile <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" /></Link>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {/* Working here: the perks published in the careers data */}
      <section className="ely-section ely-surface-muted">
        <div className="ely-container">
          <Reveal>
            <div className="max-w-2xl">
              <p className="ely-eyebrow">Working with us</p>
              <h2 className="ely-h2 mt-5">We want the work here to feel clear, kind and worthwhile.</h2>
            </div>
          </Reveal>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p, i) => (
              <li key={p.title} className="bg-white">
                <Reveal delay={(i % 4) * 0.05}>
                  <div className="flex h-full flex-col p-7">
                    <DynIcon name={p.icon} className="h-5 w-5 text-[var(--color-action)]" />
                    <h3 className="ely-h3 mt-6">{p.title}</h3>
                    <p className="ely-body mt-3 text-[0.92rem]">{p.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="ely-meta">Open roles, when available, are listed on the careers page.</p>
            <Link to="/careers" className="ely-btn ely-btn-primary">View careers <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
