import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, MapPin } from "lucide-react";
import { usePublicTeam } from "../hooks/usePublicData";
import { PageHero, CTASection } from "../components/layout/index";
import { Reveal, SectionHeading, LinkedinIcon, GithubIcon } from "../components/ui/index";

export default function TeamPage() {
  const { team } = usePublicTeam();
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title="Meet the people behind ElyvoraTech."
        sub="Meet the people behind ElyvoraTech, building websites, mobile apps and custom software."
      >
        <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
          <div className="flex -space-x-3">
            {team.slice(0, 6).map((m) => m.image ? (
              <img key={m.slug} src={m.image} alt={m.name} className="h-9 w-9 rounded-full border-[3px] border-white object-cover sm:h-11 sm:w-11" />
            ) : (
              <span key={m.slug} aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-white bg-brand text-[11px] font-bold text-white sm:h-11 sm:w-11">{m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
            ))}
          </div>
          <p className="flex flex-wrap items-center gap-x-1.5 text-sm leading-relaxed text-muted">{team.length === 0 ? <span className="font-bold text-ink">No team profiles published yet</span> : <><span className="font-bold text-ink">{team.length}</span> team member{team.length === 1 ? "" : "s"}</>}</p>
        </div>
      </PageHero>

      <section className="bg-paper py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Leadership & Engineers" title="Meet the people behind the work" sub="Profiles will appear here as the team is introduced." />
          {team.length === 0 && (
            <div className="mt-8 rounded-2xl border border-dashed border-line bg-white p-6 text-center sm:mt-12 sm:p-14">
              <p className="font-display text-lg font-bold text-charcoal">No team profiles published yet</p>
              <p className="mt-1 text-sm text-muted">Team profiles will be listed here once they are published.</p>
            </div>
          )}
          {team.length > 0 && (
          <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.slug} delay={(i % 4) * 0.07}>
                <div className="card-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card">
                  <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto sm:h-72">
                    {m.image ? <img src={m.image} alt={m.name} loading="lazy" className="h-full w-full object-cover object-[center_18%] transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100" /> : <div aria-hidden="true" className="flex h-full w-full items-center justify-center bg-ink font-display text-5xl font-extrabold text-white">{m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</div>}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                    {m.location && (
                    <span title={m.location} className="absolute left-3 top-3 flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-lg bg-white/95 px-2 py-1 text-[11px] font-semibold text-charcoal sm:left-4 sm:top-4 sm:max-w-[calc(100%-2rem)] sm:px-2.5 sm:py-1.5">
                      <MapPin className="h-3 w-3 shrink-0 text-brand" /><span className="truncate">{m.location}</span>
                    </span>
                    )}
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3 sm:bottom-4 sm:left-4 sm:right-4">
                      <div className="min-w-0">
                        <h3 className="font-display line-clamp-1 break-words text-base font-bold leading-tight text-white sm:line-clamp-2 sm:text-[17px]">{m.name}</h3>
                        {m.role && <p className="line-clamp-2 break-words text-[12.5px] font-semibold leading-snug text-accent">{m.role}</p>}
                      </div>
                      {(m.linkedinUrl || m.githubUrl) && (
                      <div className="flex shrink-0 gap-1.5">
                        {m.linkedinUrl && <a href={m.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur transition hover:bg-brand"><LinkedinIcon className="h-4 w-4" /></a>}
                        {m.githubUrl && <a href={m.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on GitHub`} className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur transition hover:bg-brand"><GithubIcon className="h-4 w-4" /></a>}
                      </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <p className="line-clamp-2 text-[13px] leading-relaxed text-muted sm:line-clamp-3 sm:text-[13.5px]">{m.bio}</p>
                    <Link to={`/team/${m.slug}`} className="mt-1 inline-flex min-h-11 w-fit items-center gap-1.5 text-[13px] font-bold text-brand transition hover:gap-2.5">View Profile <ArrowRight className="h-3.5 w-3.5" /></Link>
                    {m.portfolioUrl && (
                      <a href={m.portfolioUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-[12px] font-bold text-white transition hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
                        View Portfolio <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {m.skills.length > 0 && (
                    <div className="mt-auto flex flex-wrap gap-1.5 border-t border-line pt-3 sm:pt-4">
                      {m.skills.map((s, i) => (
                        <span key={s} className={`max-w-full break-words rounded-md bg-paper px-2 py-1 text-[11px] font-semibold text-charcoal/70 sm:px-2.5 sm:text-[11.5px] ${i > 2 ? "hidden sm:inline-block" : ""}`}>{s}</span>
                      ))}
                    </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          )}

          {/* culture band */}
          <Reveal delay={0.1}>
            <div className="mt-10 grid gap-5 rounded-3xl bg-ink p-5 sm:mt-14 sm:gap-8 sm:p-10 lg:grid-cols-[1fr_1fr]">
              <div>
                <span className="section-eyebrow on-dark">Our Culture</span>
                <h2 className="font-display mt-2.5 break-words text-xl font-extrabold leading-tight text-white sm:mt-3 sm:text-3xl">Built for people who take pride in their work</h2>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-grey sm:mt-3 sm:text-sm">Clear communication, room to learn and respect for focused work. We want good people to do good work without micromanagement.</p>
                <Link to="/careers" className="btn-primary mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold sm:mt-6 sm:w-auto sm:px-6 sm:py-3">
                  Join the Team <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {[
                  { v: "Open", l: "Honest communication" },
                  { v: "Learning", l: "Room to grow" },
                  { v: "Craft", l: "Care in every detail" },
                  { v: "Respect", l: "No micromanagement" },
                ].map((s) => (
                  <div key={s.l} className="tilt-3d rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:p-5">
                    <p className="font-display break-words text-base font-extrabold text-white sm:text-2xl">{s.v}</p>
                    <p className="mt-1 text-[12px] text-grey/85">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
