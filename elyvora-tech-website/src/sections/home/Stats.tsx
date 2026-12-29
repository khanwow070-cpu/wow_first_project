import { Counter } from "../../components/ui/Counter";
import { Reveal } from "../../components/ui/Reveal";
import { useSiteStats } from "../../hooks/useSiteStats";

// Figures come only from real published records (projects, testimonials,
// team). A value that is zero is hidden instead of being filled in.
export function Stats() {
  const stats = useSiteStats();
  const items = [
    { value: stats.projectsShipped, suffix: "", label: "Projects completed" },
    stats.clientSatisfaction !== null
      ? { value: stats.clientSatisfaction, suffix: "%", label: "Client satisfaction" }
      : { value: stats.happyClients, suffix: "", label: "Happy clients" },
    { value: stats.teamMembers, suffix: "", label: "Team members" },
    { value: stats.industriesServed, suffix: "", label: "Industries served" },
  ].filter((s) => s.value > 0);
  if (items.length === 0) return null;

  return (
    <section aria-label="ElyvoraTech at a glance" className="bg-[var(--color-heading)] text-white">
      <div className="ely-container py-14 sm:py-16 lg:py-20">
        <div className="grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className={`h-full px-0 sm:px-8 ${i > 0 ? "lg:border-l lg:border-white/10" : ""} ${i % 2 === 1 ? "sm:border-l sm:border-white/10 lg:border-l" : ""}`}>
                <p className="font-display text-[2.75rem] font-bold leading-none tracking-[-0.02em] text-white sm:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-3 text-sm font-medium text-[#AEB8C9]">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
