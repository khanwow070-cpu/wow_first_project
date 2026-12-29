import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { usePublicProjects } from "../../hooks/usePublicProjects";
import { Reveal } from "../../components/ui/Reveal";
import { cn } from "../../lib/cn";

const caseStudyParts = [
  { label: "The challenge", text: "The problem the client needed solved and why it mattered to their business." },
  { label: "The solution", text: "What we planned, designed and built, and the technology chosen for it." },
  { label: "The result", text: "Outcomes the client has confirmed, shown only where they are verified." },
];

export function FeaturedWork() {
  const { projects } = usePublicProjects();
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))];
  const active = categories.includes(filter) ? filter : "All";
  const list = (active === "All" ? projects : projects.filter((p) => p.category === active)).slice(0, 3);
  const [lead, ...rest] = list;

  return (
    <section id="portfolio" className="ely-section bg-white">
      <div className="ely-container">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="ely-eyebrow">Our work</p>
              <h2 className="ely-h2 mt-5">Recent projects and case studies</h2>
              <p className="ely-body mt-5">See the problem, the work completed and the result for each published project.</p>
            </div>
            {projects.length > 0 && (
              <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-x-6 gap-y-2 border-b border-line">
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={active === c}
                    onClick={() => setFilter(c)}
                    className={cn(
                      "-mb-px min-h-11 border-b-2 px-0.5 pb-2.5 text-sm font-semibold transition-colors",
                      active === c ? "border-[var(--color-action)] text-[var(--color-heading)]" : "border-transparent text-muted hover:text-[var(--color-heading)]"
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        {list.length === 0 ? (
          <Reveal delay={0.08}>
            <div className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-3 lg:mt-16">
              {caseStudyParts.map((part, i) => (
                <div key={part.label} className="flex flex-col bg-white p-8 lg:p-10">
                  <span className="font-display text-xs font-bold tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="ely-h3 mt-6">{part.label}</h3>
                  <p className="ely-body mt-3 text-[0.95rem]">{part.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted">
                {projects.length === 0 ? "Completed projects will be published here, one case study at a time." : "No projects in this category yet."}
              </p>
              <Link to="/contact" className="ely-link">
                Discuss a project <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        ) : (
          <div className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
            {lead && (
              <Reveal>
                <Link to={`/portfolio/${lead.slug}`} className="group block">
                  <div className="ely-media aspect-[16/11]">
                    {lead.image ? (
                      <img src={lead.image} alt={lead.name} loading="lazy" className="transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                    ) : (
                      <div aria-hidden="true" className="h-full w-full bg-[var(--color-surface-muted)]" />
                    )}
                  </div>
                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-action)]">{lead.category || "Featured"}</p>
                  <h3 className="ely-h2 mt-2 text-[1.75rem] transition-colors group-hover:text-[var(--color-action)]">{lead.name}</h3>
                  <p className="ely-body mt-3 max-w-xl">{lead.description}</p>
                </Link>
              </Reveal>
            )}
            <ol className="divide-y divide-line self-start border-y border-line">
              {rest.map((p, i) => (
                <li key={p.slug}>
                  <Reveal delay={i * 0.06}>
                    <Link to={`/portfolio/${p.slug}`} className="group flex items-start justify-between gap-6 py-7">
                      <span className="min-w-0">
                        <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{p.category || "Project"}</span>
                        <span className="ely-h3 mt-2 block transition-colors group-hover:text-[var(--color-action)]">{p.name}</span>
                        <span className="ely-body mt-2 block text-[0.95rem] leading-relaxed">{p.description}</span>
                      </span>
                      <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[var(--color-heading)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
