import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { usePublicProjects } from "../../hooks/usePublicProjects";
import { ProjectCard } from "../../components/cards/ProjectCard";
import { Reveal } from "../../components/ui/Reveal";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { cn } from "../../lib/cn";



export function FeaturedWork() {
  const [filter, setFilter] = useState("All");
  const reduce = useReducedMotion();
  const { projects: liveProjects } = usePublicProjects();
  const filters = ["All", ...Array.from(new Set(liveProjects.map((p) => p.category).filter(Boolean)))];
  useEffect(() => { if (filter !== "All" && !filters.includes(filter)) setFilter("All"); }, [filter, filters]);
  const list = (filter === "All" ? liveProjects : liveProjects.filter((p) => p.category === filter)).slice(0, 3);
  return (
    <section className="border-y border-line bg-[#f7f8fa] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Our work" title="Recent projects and case studies" sub="See the problem, the work completed and the result for each published project." />
        <Reveal delay={0.1}>
          <div className="mt-7 flex flex-wrap justify-center gap-1.5 sm:mt-8 lg:mt-9 lg:gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
                className={cn(
                  "min-h-11 max-w-full break-words rounded-lg border px-3.5 py-2 text-xs font-semibold transition sm:px-4 lg:px-4 lg:py-2.5 lg:text-[13px]",
                  filter === f ? "border-brand bg-brand text-white" : "border-line bg-white text-charcoal/75 hover:border-brand hover:text-brand"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>
        {list.length === 0 ? (
          <div className="mt-7 rounded-lg border border-dashed border-line bg-white p-6 text-center sm:p-10 lg:mt-10 lg:p-14">
            <p className="font-display text-lg font-bold text-charcoal">{liveProjects.length === 0 ? "No projects published yet" : "No projects in this category yet"}</p>
            <p className="mt-1 text-sm text-muted">{liveProjects.length === 0 ? "Completed projects will be published here as they ship." : "Try another category, or view the full portfolio."}</p>
            {liveProjects.length > 0 && (
              <button type="button" onClick={() => setFilter("All")} className="btn-primary mt-5 min-h-11 rounded-lg px-6 py-2.5 text-sm font-semibold">Show all work</button>
            )}
          </div>
        ) : (
        <motion.div layout={!reduce} className="mt-7 grid gap-4 sm:gap-5 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {list.map((p) => (
            <motion.div key={p.slug} layout={!reduce} className="h-full min-w-0" initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.45 }}>
              <ProjectCard p={p} />
            </motion.div>
          ))}
        </motion.div>
        )}
        <Reveal className="mt-7 text-center lg:mt-10">
          <Link to="/portfolio" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand sm:w-auto">
            View Full Portfolio <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
