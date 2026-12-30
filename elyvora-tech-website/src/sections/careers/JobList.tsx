import { AnimatePresence, m as motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, MapPin, Clock3 } from "lucide-react";
import type { Job } from "../../data/jobs";
import { Reveal } from "../../components/ui/Reveal";
import { cn } from "../../lib/cn";

type Props = {
  jobs: Job[];
  dept: string;
  onDeptChange: (dept: string) => void;
  expanded: string | null;
  onToggle: (id: string | null) => void;
};

// Openings as a ruled list. Each role expands in place to show its detail.
export function JobList({ jobs, dept, onDeptChange, expanded, onToggle }: Props) {
  const reduce = useReducedMotion();
  const depts = ["All", ...Array.from(new Set(jobs.map((j) => j.department).filter(Boolean)))];
  const list = dept === "All" ? jobs : jobs.filter((j) => j.department === dept);
  return (
    <section id="openings" className="ely-section scroll-mt-28 bg-white">
      <div className="ely-container">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-end">
          <Reveal>
            <div>
              <p className="ely-eyebrow">Open positions</p>
              <h2 className="ely-h2 mt-5">Find your role</h2>
            </div>
          </Reveal>
          {depts.length > 1 && (
            <div role="group" aria-label="Filter roles by department" className="flex flex-wrap gap-2 lg:justify-end">
              {depts.map((d) => (
                <button key={d} type="button" aria-pressed={dept === d} onClick={() => onDeptChange(d)} className="ely-chip">{d}</button>
              ))}
            </div>
          )}
        </div>

        {list.length === 0 ? (
          <Reveal>
            <div className="ely-empty mt-12">
              <p className="ely-h3">{jobs.length === 0 ? "No open positions right now" : "No roles in this department"}</p>
              <p className="ely-body mt-2 max-w-xl text-[0.95rem]">Can't see your fit? Send your portfolio through the contact page and we will keep it on file for suitable roles.</p>
              <Link to="/contact" className="ely-btn ely-btn-outline mt-7">Send your portfolio</Link>
            </div>
          </Reveal>
        ) : (
          <ul className="mt-12 divide-y divide-line border-y border-line">
            {list.map((j) => {
              const isOpen = expanded === j.id;
              return (
                <li key={j.id}>
                  <Reveal>
                    <div className="py-6">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`job-${j.id}`}
                        onClick={() => onToggle(isOpen ? null : j.id)}
                        className="group flex w-full items-start justify-between gap-6 text-left"
                      >
                        <span className="min-w-0">
                          <span className="font-display block break-words text-[1.2rem] font-bold leading-snug text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-action)] sm:text-[1.35rem]">{j.title}</span>
                          <span className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                            {j.location && <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{j.location}</span>}
                            {(j.type || j.experience) && <span className="flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" aria-hidden="true" />{[j.type, j.experience].filter(Boolean).join(" · ")}</span>}
                          </span>
                        </span>
                        <ChevronDown className={cn("mt-1 h-5 w-5 shrink-0 text-[var(--color-heading)] transition-transform", isOpen && "rotate-180 text-[var(--color-action)]")} aria-hidden="true" />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`job-${j.id}`}
                            initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            transition={{ duration: reduce ? 0 : 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="grid gap-10 pt-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
                              <div>
                                {j.description && <p className="whitespace-pre-wrap break-words text-[0.97rem] leading-[1.75] text-[#344054]">{j.description}</p>}
                                {j.responsibilities.length > 0 && (
                                  <>
                                    <h3 className="ely-meta mt-8 font-bold uppercase tracking-[0.12em]">Responsibilities</h3>
                                    <ul className="mt-3 space-y-2.5">
                                      {j.responsibilities.map((r) => <li key={r} className="flex gap-2.5 text-[0.93rem] leading-relaxed text-[#344054]"><span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-[var(--color-action)]" />{r}</li>)}
                                    </ul>
                                  </>
                                )}
                              </div>
                              <div>
                                {j.skills.length > 0 && (
                                  <>
                                    <h3 className="ely-meta font-bold uppercase tracking-[0.12em]">Required skills</h3>
                                    <div className="mt-3 flex flex-wrap gap-2">{j.skills.map((s) => <span key={s} className="ely-chip min-h-8 cursor-default px-2.5 text-[0.8rem]">{s}</span>)}</div>
                                  </>
                                )}
                                {(j.department || j.experience || j.posted) && (
                                  <dl className="mt-8 space-y-2 border-t border-line pt-6 text-sm">
                                    {j.department && <div className="flex justify-between gap-4"><dt className="text-muted">Department</dt><dd className="font-semibold text-[var(--color-heading)]">{j.department}</dd></div>}
                                    {j.experience && <div className="flex justify-between gap-4"><dt className="text-muted">Experience</dt><dd className="font-semibold text-[var(--color-heading)]">{j.experience}</dd></div>}
                                    {j.posted && <div className="flex justify-between gap-4"><dt className="text-muted">Posted</dt><dd className="font-semibold text-[var(--color-heading)]">{j.posted}</dd></div>}
                                  </dl>
                                )}
                                <Link to={`/careers/${encodeURIComponent(j.id)}/apply`} className="ely-btn ely-btn-primary mt-8 w-full sm:w-auto">
                                  Apply for this role <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
