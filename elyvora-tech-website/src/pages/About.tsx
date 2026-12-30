import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { CTASection, useQuote } from "../components/layout/index";
import { Reveal, Counter, DynIcon } from "../components/ui/index";
import { useSiteStats } from "../hooks/useSiteStats";
import { usePublicTeam } from "../hooks/usePublicData";
import { values, journey } from "../data/about";
import { OPENING_HOURS } from "../data/site";

const missionPoints = [
  "Ship software that works, first time",
  "Make quality software accessible",
  "Build partnerships on trust",
];

const visionPoints = [
  "Known for quality, integrity and honest delivery",
  "Products that stand the test of growth and scale",
  "A partner clients recommend without hesitation",
];

export default function About() {
  const { open } = useQuote();
  const stats = useSiteStats();
  const { team } = usePublicTeam();
  const storyStats = [
    { v: stats.projectsShipped, l: "Projects published" },
    { v: stats.clients, l: "Clients" },
    { v: stats.industriesServed, l: "Industries served" },
  ].filter((s) => s.v > 0);

  return (
    <>
      {/* Hero: statement on the left, the real studio photograph on the right */}
      <section className="border-b border-line bg-white pb-16 pt-14 sm:pb-24 sm:pt-20">
        <div className="ely-container grid items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <p className="ely-eyebrow">About ElyvoraTech</p>
            <h1 className="ely-h1 mt-5">Engineers who care about the outcome.</h1>
            <p className="ely-lead mt-6 max-w-xl">
              ElyvoraTech is a software house building websites, mobile apps and custom software, with careful engineering and honest communication at every stage.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={open} className="ely-btn ely-btn-primary">
                Work with us <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link to="/team" className="ely-btn ely-btn-outline">Meet the team</Link>
            </div>
          </div>
          <Reveal delay={0.1}>
            <figure>
              <div className="ely-media aspect-[4/3] lg:aspect-[5/4]">
                <img src="/images/elyvora-laptop-person-900.webp" srcSet="/images/elyvora-laptop-person-900.webp 900w, /images/elyvora-laptop-person-1600.webp 1600w" sizes="(min-width: 1024px) 46vw, 92vw" alt="A person working on a laptop that displays the ElyvoraTech logo" width={1600} height={900} loading="lazy" decoding="async" className="object-cover" />
              </div>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="ely-section bg-white">
        <div className="ely-container grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <Reveal>
            <h2 className="ely-h2">Software built carefully, explained clearly.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="space-y-5">
              <p className="ely-body">
                Businesses deserve software that is built carefully, explained clearly and treated like a long-term asset. That belief shapes how we plan, build and hand over every project.
              </p>
              <p className="ely-body">
                Every project gets clear estimates, regular demos and careful testing before release. If something is uncertain, we say so early, so decisions are made with real information.
              </p>
              <p className="ely-body">
                Completed work and lessons are published here as they are finished. Until then, we are happy to walk you through how we would approach your project.
              </p>
            </div>
            {storyStats.length > 0 && (
              <dl className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-3">
                {storyStats.map((s) => (
                  <div key={s.l} className="bg-white p-6">
                    <dd className="font-display text-3xl font-extrabold tabular-nums text-[var(--color-heading)]"><Counter value={s.v} /></dd>
                    <dt className="mt-2 text-sm font-medium text-muted">{s.l}</dt>
                  </div>
                ))}
              </dl>
            )}
          </Reveal>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="ely-section ely-surface-muted">
        <div className="ely-container grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="ely-dark h-full rounded-[var(--radius-md)] p-8 sm:p-12">
              <p className="ely-eyebrow">Our mission</p>
              <p className="font-display mt-6 text-[1.35rem] font-semibold leading-snug text-white sm:text-[1.6rem]">
                To give ambitious businesses access to careful software craftsmanship: reliable engineering, honest communication and products built to support real growth.
              </p>
              <ul className="mt-9 space-y-3 border-t border-white/10 pt-7">
                {missionPoints.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[0.95rem] text-[#C9D2E3]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]" aria-hidden="true" />{p}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
          <Reveal delay={0.08}>
            <article className="ely-card h-full p-8 sm:p-12">
              <p className="ely-eyebrow">Our vision</p>
              <p className="font-display mt-6 text-[1.35rem] font-semibold leading-snug text-[var(--color-heading)] sm:text-[1.6rem]">
                To become a software partner companies recommend without hesitation, known for quality, integrity and products that stand the test of scale.
              </p>
              <ul className="mt-9 space-y-3 border-t border-line pt-7">
                {visionPoints.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[0.95rem] text-[#475467]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--color-action)]" aria-hidden="true" />{p}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Values: numbered rows, not cards */}
      <section className="ely-section bg-white">
        <div className="ely-container">
          <Reveal>
            <div className="max-w-2xl">
              <p className="ely-eyebrow">What guides us</p>
              <h2 className="ely-h2 mt-5">Four values we hold ourselves to on every project</h2>
            </div>
          </Reveal>
          <ol className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={i * 0.06}>
                  <div className="border-t-2 border-[var(--color-heading)] pt-6">
                    <div className="flex items-center justify-between">
                      <span className="ely-index">0{i + 1}</span>
                      <DynIcon name={v.icon} className="h-5 w-5 text-[var(--color-action)]" />
                    </div>
                    <h3 className="ely-h3 mt-8">{v.title}</h3>
                    <p className="ely-body mt-3 text-[0.95rem]">{v.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Journey */}
      <section className="ely-section ely-surface-muted">
        <div className="ely-container grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
          <Reveal>
            <div>
              <p className="ely-eyebrow">Where we are</p>
              <h2 className="ely-h2 mt-5">Our journey so far</h2>
            </div>
          </Reveal>
          <ol className="relative space-y-10 border-l border-[var(--color-border)] pl-8">
            {journey.map((j, i) => (
              <li key={j.title} className="relative">
                <Reveal delay={i * 0.08}>
                  <span aria-hidden="true" className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 border-[var(--color-action)] bg-white" />
                  <p className="ely-index text-[var(--color-action)]">{j.year}</p>
                  <h3 className="ely-h3 mt-2">{j.title}</h3>
                  <p className="ely-body mt-2 max-w-xl text-[0.95rem]">{j.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Team and hours, from live data */}
      <section className="ely-section bg-white">
        <div className="ely-container grid gap-10 lg:grid-cols-2 lg:items-end">
          <Reveal>
            <div>
              <p className="ely-eyebrow">The people</p>
              <h2 className="ely-h2 mt-5">{team.length > 0 ? `${team.length} ${team.length === 1 ? "person" : "people"} on the team` : "Team profiles coming soon"}</h2>
              <p className="ely-body mt-4 max-w-md">Profiles of the people who plan, design and build each project are published on our team page.</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="flex flex-col gap-6 lg:items-end">
              <p className="ely-meta">Opening hours: {OPENING_HOURS}</p>
              <Link to="/team" className="ely-btn ely-btn-outline self-start lg:self-end">
                View the team <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
