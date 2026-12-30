import { usePublicList } from "./usePublicList";
import { mapService, mapTeamMember, mapTestimonial, mapBlogPost, mapJob } from "../lib/mappers";
import { services, type Service } from "../data/services";
import { team, type TeamMember } from "../data/team";
import { testimonials, type Testimonial } from "../data/testimonials";
import { blogPosts, type BlogPost } from "../data/blog";
import { jobs, type Job } from "../data/jobs";

export function usePublicServices() {
  const { items, loading } = usePublicList<Service>("/api/public/services", services, mapService);
  return { services: items, loading };
}

export function usePublicTeam() {
  const { items, loading } = usePublicList<TeamMember>("/api/public/team", team, mapTeamMember);
  // Profile links are made from names, so two members sharing a name
  // would share one link. Later duplicates get a numeric suffix so
  // every card opens its own profile.
  const seen = new Map<string, number>();
  const deduped = items.map((m) => {
    const count = (seen.get(m.slug) || 0) + 1;
    seen.set(m.slug, count);
    return count > 1 ? { ...m, slug: `${m.slug}-${count}` } : m;
  });
  return { team: deduped, loading };
}

export function usePublicTestimonials() {
  const { items, loading } = usePublicList<Testimonial>("/api/public/testimonials", testimonials, mapTestimonial);
  return { testimonials: items, loading };
}

export function usePublicBlog() {
  const { items, loading } = usePublicList<BlogPost>("/api/public/blog", blogPosts, mapBlogPost);
  return { blogPosts: items, loading };
}

export function usePublicJobs() {
  const { items, loading } = usePublicList<Job>("/api/public/jobs", jobs, mapJob);
  return { jobs: items, loading };
}


// Service names for dropdowns (Get a Quote, Contact). These come from
// the published services managed in the admin panel, so a service the
// admin adds there appears here automatically and a drafted service
// disappears. The seeded list only shows while loading or when the
// API is unreachable (usePublicList keeps it then).
export function useServiceOptions(extra?: string) {
  const { services: live, loading } = usePublicServices();
  // While loading, `live` is the static fallback; once loaded it is the
  // real published list, even when empty (all drafted), so the
  // dropdown never offers a service the admin has hidden.
  const titles = live.map((s) => s.title.trim()).filter(Boolean);
  const options = [...new Set(titles)];
  const preset = (extra || "").trim();
  if (preset && !options.includes(preset)) options.unshift(preset);
  return { options, loading };
}
