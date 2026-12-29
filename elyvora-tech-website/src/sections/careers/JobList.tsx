import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, ChevronDown, Clock3, MapPin, Sparkles } from "lucide-react";
import type { Job } from "../../data/jobs";
import { Reveal } from "../../components/ui/Reveal";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { ChipScroller, chipClass } from "../../components/ui/FilterBar";
import { cn } from "../../lib/cn";

type Props = {
  jobs: Job[];
  dept: string;
  onDeptChange: (dept: string) => void;
  expanded: string | null;
  onToggle: (id: string | null) => void;
};

export function JobList({ jobs, dept, onDeptChange, expanded, onToggle }: Props) {
  const reduce = useReducedMotion();
  const depts = ["All", ...Array.from(new Set(jobs.map((j) => j.department).filter(Boolean)))];
  const list = dept === "All" ? jobs : jobs.filter((j) => j.department === dept);
  return (
    <section id="openings" className="scroll-mt-28 bg-paper py-10 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading eyebrow="Open Positions" title="Find your role" sub="Can't see your fit? Send your portfolio through the contact page. We always read them." />
        <Reveal delay={0.1}>
          <ChipScroller label="Departments" className="mt-6 sm:mt-8 sm:justify-center">
            {depts.map((d) => (
              <button type="button" aria-pressed={dept === d} key={d} onClick={() => onDeptChange(d)} className={chipClass(dept === d)}>
                {d}
              </button>
            ))}
          </ChipScroller>
        </Reveal>
        {list.length === 0 && (
          <div className="mt-6 rounded-2xl border border-dashed border-line bg-white p-6 text-center sm:mt-8 sm:p-14">
            <p className="font-display text-lg font-bold text-charcoal">No open positions right now</p>
            <p className="mt-1 text-sm text-muted">Send your portfolio through the contact page and we will keep it on file for suitable roles.</p>
          </div>
        )}
        <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
          {list.map((j) => {
            const isOpen = expanded === j.id;
            return (
              <Reveal key={j.id}>
                <div className="card-lift overflow-hidden rounded-2xl border border-line bg-white shadow-card">
                  <button type="button" aria-expanded={isOpen} onClick={() => onToggle(isOpen ? null : j.id)} className="flex w-full items-center gap-3 p-4 text-left sm:gap-4 sm:p-6">
                    <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand min-[420px]:flex"><Briefcase className="h-5 w-5" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="font-display block break-words text-[15px] font-bold leading-snug text-charcoal sm:text-lg">{j.title}</span>
                      <span className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[12px] font-medium text-muted sm:gap-x-4 sm:text-[12.5px]">
                        {j.location && <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{j.location}</span>}
                        {(j.type || j.experience) && <span className="flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" />{[j.type, j.experience].filter(Boolean).join(" · ")}</span>}
                        {j.posted && <span className="hidden sm:inline">Posted {j.posted}</span>}
                      </span>
                    </span>
                    <span className={cn("hidden max-w-[140px] shrink-0 truncate rounded-full px-3 py-1.5 text-[11px] font-bold sm:block", j.type === "Internship" ? "bg-accent/15 text-ink" : j.type === "Contract" ? "bg-ink text-white" : "bg-brand-light text-brand")}>{j.type}</span>
                    <ChevronDown className={cn("h-5 w-5 shrink-0 text-muted transition", isOpen && "rotate-180 text-brand")} />
                  </button>
                  <div className="border-t border-line px-4 py-3 sm:px-6 sm:py-4">
                    <Link to={`/careers/${encodeURIComponent(j.id)}/apply`} className="btn-primary flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold sm:w-auto sm:px-8 sm:py-3">
                      Apply Now <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }} animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }} exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }} transition={{ duration: reduce ? 0 : 0.3 }} className="overflow-hidden">
                        <div className="border-t border-line p-4 sm:p-6">
                          <p className="whitespace-pre-wrap break-words text-[13.5px] leading-relaxed text-muted sm:text-sm">{j.description}</p>
                          <div className="mt-4 grid gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5">
                            <div>
                              {j.responsibilities.length > 0 && <h3 className="text-[12px] font-bold uppercase tracking-[0.12em] text-charcoal">Responsibilities</h3>}
                              <ul className="mt-2 space-y-1.5 sm:mt-2.5 sm:space-y-2">
                                {j.responsibilities.map((r) => (
                                  <li key={r} className="flex min-w-0 items-start gap-2 text-[13px] leading-snug text-muted sm:text-[13.5px]"><Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />{r}</li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              {j.skills.length > 0 && (
                                <>
                                  <h3 className="text-[12px] font-bold uppercase tracking-[0.12em] text-charcoal">Required Skills</h3>
                                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                                    {j.skills.map((s) => (
                                      <span key={s} className="max-w-full break-words rounded-md bg-ink px-2 py-1 text-[11.5px] font-semibold text-white sm:px-2.5 sm:py-1.5 sm:text-[12px]">{s}</span>
                                    ))}
                                  </div>
                                </>
                              )}
                              {(j.department || j.experience || j.posted) && <p className={`${j.skills.length > 0 ? "mt-4 " : ""}rounded-xl bg-paper p-3 text-[12px] leading-relaxed text-muted sm:p-3.5 sm:text-[12.5px]`}>{[j.department, j.experience ? `${j.experience} experience` : "", j.posted ? `Posted ${j.posted}` : ""].filter(Boolean).join(" · ")}</p>}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
