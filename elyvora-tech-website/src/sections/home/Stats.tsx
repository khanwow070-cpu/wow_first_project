import type { CSSProperties } from "react";
import { Counter } from "../../components/ui/Counter";
import { DynIcon } from "../../components/ui/icons";
import { Reveal } from "../../components/ui/Reveal";
import { useSiteStats } from "../../hooks/useSiteStats";

export function Stats() {
  const stats = useSiteStats();
  const homeStats = [
    { icon: "FolderKanban", value: stats.projectsShipped, suffix: "", label: "Projects Completed" },
    stats.clientSatisfaction !== null
      ? { icon: "Star", value: stats.clientSatisfaction, suffix: "%", label: "Client Satisfaction" }
      : { icon: "Star", value: stats.happyClients, suffix: "", label: "Happy Clients" },
    { icon: "Code2", value: stats.teamMembers, suffix: "", label: "Team Members" },
    { icon: "ShieldCheck", value: stats.industriesServed, suffix: "", label: "Industries Served" },
  ];
  const visibleStats = homeStats.filter((s) => s.value > 0);
  if (visibleStats.length === 0) return null;
  return (
    <section className="relative z-10 border-b border-line bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className={`grid divide-line lg:divide-x ${visibleStats.length === 1 ? "grid-cols-1" : "grid-cols-2"}`} style={{ "--stat-cols": visibleStats.length } as CSSProperties}>
          {visibleStats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className={visibleStats.length === 3 && i === 2 ? "col-span-2 lg:col-span-1" : undefined}>
              <div className={`flex h-full flex-col items-center gap-2 px-2 py-5 text-center sm:flex-row sm:gap-3 sm:px-6 sm:py-6 sm:text-left lg:justify-center lg:gap-4 lg:py-7 ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i % 2 === 1 ? "border-l border-line lg:border-l-0" : ""}`}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-light text-brand sm:h-11 sm:w-11 lg:h-12 lg:w-12">
                  <DynIcon name={s.icon} className="h-[18px] w-[18px] lg:h-5 lg:w-5" />
                </span>
                <span>
                  <span className="font-display block text-[22px] font-bold leading-7 text-charcoal sm:text-2xl sm:leading-8 lg:text-[28px]"><Counter value={s.value} suffix={s.suffix} /></span>
                  <span className="block text-xs font-medium leading-snug text-muted sm:text-[12.5px] lg:text-[13px]">{s.label}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
