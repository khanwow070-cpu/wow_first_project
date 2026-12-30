import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { CTASection } from "../components/layout/index";
import { usePublicJobs } from "../hooks/usePublicData";
import { LifeBand } from "../sections/careers/Perks";
import { JobList } from "../sections/careers/JobList";

export default function Careers() {
  const { jobs } = usePublicJobs();
  const [dept, setDept] = useState("All");
  const [expanded, setExpanded] = useState<string | null>(null);
  useEffect(() => {
    if (expanded === null && jobs.length > 0) setExpanded(jobs[0].id);
    // Only auto-expand the first role once jobs load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jobs.length]);

  return (
    <>
      <section className="border-b border-line bg-white pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="ely-container grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <div>
            <p className="ely-eyebrow">Careers</p>
            <h1 className="ely-h1 mt-5">Do the best work of your career, with people who care.</h1>
          </div>
          <div className="lg:pb-2">
            <p className="ely-lead">Join our team and help us build websites, mobile apps and custom software for our clients.</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => document.getElementById("openings")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
                className="ely-btn ely-btn-primary"
              >
                View open positions <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="ely-meta" aria-live="polite">
                {jobs.length === 0 ? "No open roles right now. New roles are listed here." : `${jobs.length} open ${jobs.length === 1 ? "role" : "roles"}`}
              </p>
            </div>
          </div>
        </div>
      </section>

      <LifeBand />
      <JobList jobs={jobs} dept={dept} onDeptChange={setDept} expanded={expanded} onToggle={setExpanded} />
      <CTASection />
    </>
  );
}
