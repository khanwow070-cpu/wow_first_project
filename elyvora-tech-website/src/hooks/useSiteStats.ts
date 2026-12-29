import { useMemo } from "react";
import { usePublicProjects } from "./usePublicProjects";
import { usePublicTeam, usePublicTestimonials } from "./usePublicData";

// Website stats are calculated from real published data only.
// They increase automatically when admin publishes projects/testimonials.
export function useSiteStats() {
  const { projects } = usePublicProjects();
  const { testimonials } = usePublicTestimonials();
  const { team } = usePublicTeam();

  return useMemo(() => {
    const industries = new Set(
      projects.map((p) => (p.industry || "").trim().toLowerCase()).filter(Boolean)
    );
    const clients = new Set(
      projects.map((p) => (p.client || "").trim().toLowerCase()).filter(Boolean)
    );
    const ratings = testimonials.map((t) => Number(t.rating)).filter((r) => r > 0 && r <= 5);
    const happyClients = new Set(
      testimonials.map((t) => (t.company || t.name || "").trim().toLowerCase()).filter(Boolean)
    );
    return {
      projectsShipped: projects.length,
      industriesServed: industries.size,
      clients: clients.size,
      happyClients: happyClients.size,
      teamMembers: team.length,
      // null when no testimonials, so UI hides it instead of showing fake %
      clientSatisfaction: ratings.length
        ? Math.round((ratings.reduce((a, b) => a + b, 0) / ratings.length / 5) * 100)
        : null,
    };
  }, [projects, testimonials, team]);
}
