import { usePublicList } from "./usePublicList";
import { mapService, mapTeamMember, mapTestimonial, mapBlogPost, mapJob } from "../lib/mappers";
import { services, type Service } from "../data/services";
import { team, type TeamMember } from "../data/team";
import { testimonials, type Testimonial } from "../data/testimonials";
import { blogPosts, type BlogPost } from "../data/blog";
import { jobs, type Job } from "../data/jobs";
import { techCategories, type TechItem } from "../data/technologies";
import type { ApiRow } from "../lib/mappers";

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

export type TechCategoryView = { title: string; icon: string; blurb: string; items: TechItem[] };

function parseList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((v) => String(v).trim()).filter(Boolean);
  if (typeof value === "string" && value.trim()) {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed.map((v) => String(v).trim()).filter(Boolean);
    } catch { /* plain comma list below */ }
    return value.split(",").map((v) => v.trim()).filter(Boolean);
  }
  return [];
}

const techFallbackRows: ApiRow[] = techCategories.flatMap((c) =>
  c.items.map((it) => ({
    name: it.name, slug: it.slug, category: c.title, description: it.description,
    overview: it.overview, how_we_use: it.howWeUse, how_we_deliver: it.howWeDeliver,
    use_cases: it.useCases, related_services: it.relatedServices,
    features: it.features, level: it.level,
  }))
);

// Technologies are managed in the admin panel; the category icon and
// blurb are presentation details that stay with the static category
// list, and a brand-new category falls back to a generic icon.
export function usePublicTechnologies() {
  const { items, loading } = usePublicList<ApiRow>("/api/public/technologies", techFallbackRows, (row) => row);
  const categories: TechCategoryView[] = techCategories.map((c) => ({ title: c.title, icon: c.icon, blurb: c.blurb, items: [] }));
  for (const row of items) {
    const rawTitle = String(row.category || "Other").trim() || "Other";
    const title = techCategories.find((c) => c.title.toLowerCase() === rawTitle.toLowerCase())?.title || rawTitle;
    let cat = categories.find((c) => c.title === title);
    if (!cat) {
      const meta = techCategories.find((c) => c.title === title);
      cat = { title, icon: meta?.icon ?? "Cpu", blurb: meta?.blurb ?? "", items: [] };
      categories.push(cat);
    }
    const name = String(row.name || "");
    cat.items.push({
      name,
      slug: String(row.slug || "") || name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      description: String(row.description || ""),
      overview: String(row.overview || ""),
      howWeUse: String(row.how_we_use || ""),
      howWeDeliver: parseList(row.how_we_deliver),
      useCases: parseList(row.use_cases),
      relatedServices: parseList(row.related_services),
      features: parseList(row.features),
      level: Math.min(100, Math.max(0, Number(row.level) || 0)),
    });
  }
  // Categories with technologies first, in catalogue order, so previews
  // open on real content while empty categories keep their place.
  categories.sort((a, b) => Number(b.items.length > 0) - Number(a.items.length > 0));
  return { categories, loading };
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
