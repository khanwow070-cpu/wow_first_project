import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { CTASection, PageHero } from "../components/layout/index";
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
      <PageHero
        eyebrow="Careers"
        title="Do the best work of your career, with people who care."
        sub="Join our team and help us build websites, mobile apps and custom software for our clients."
      >
        <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
          <button type="button" onClick={() => document.getElementById("openings")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} className="btn-primary flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold sm:w-auto sm:px-7 sm:py-3.5">
            View Open Positions <ArrowRight className="h-4 w-4" />
          </button>
          <p className="text-[13px] text-muted sm:text-sm"><span className="font-bold text-ink">{jobs.length} open role{jobs.length === 1 ? "" : "s"}</span>{jobs.length === 0 ? " · new roles will be listed here" : ""}</p>
        </div>
      </PageHero>

      <LifeBand />
      <JobList jobs={jobs} dept={dept} onDeptChange={setDept} expanded={expanded} onToggle={setExpanded} />
      <CTASection />
    </>
  );
}
