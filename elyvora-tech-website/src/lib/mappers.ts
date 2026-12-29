import { parseArray, parseStringArray, formatDate } from "./parse";
import type { Service } from "../data/services";
import type { TeamMember } from "../data/team";
import type { Testimonial } from "../data/testimonials";
import type { BlogBlock, BlogPost } from "../data/blog";
import type { Job } from "../data/jobs";
import type { Project } from "../data/projects";

export type ApiRow = Record<string, unknown>;
const str = (v: unknown, fallback = "") => (v === undefined || v === null ? fallback : String(v));

export function safeExternalUrl(v: unknown): string | undefined {
  const value = str(v).trim();
  if (!value || /\s/.test(value)) return undefined;
  // Accept a full https:// link, and also repair a scheme-less domain
  // saved by an older admin entry (for example www.example.com/page)
  // so Portfolio, LinkedIn and GitHub buttons never become dead links.
  const candidate = /^https?:\/\//i.test(value) ? value : `https://${value.replace(/^\/\//, "")}`;
  try {
    const url = new URL(candidate);
    return (url.protocol === "http:" || url.protocol === "https:") && url.hostname.includes(".") ? candidate : undefined;
  } catch { return undefined; }
}

export function safeEmail(v: unknown): string | undefined {
  const value = str(v).trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? value : undefined;
}

export function slugifyText(value: string): string {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "item";
}

// Blog content is stored as structured blocks. Older posts only have a
// plain content string, split into paragraphs on blank lines, with
// lines starting with ## treated as headings.
export function parseBlogBlocks(row: ApiRow): BlogBlock[] {
  const raw = row.content_blocks ?? row.contentBlocks;
  let parsed: unknown = Array.isArray(raw) ? raw : null;
  if (!parsed && typeof raw === "string" && raw.trim()) {
    try { parsed = JSON.parse(raw); } catch { parsed = null; }
  }
  if (Array.isArray(parsed)) {
    const blocks = parsed.filter((b) => b && typeof b === "object").map((b, i) => {
      const block = b as ApiRow;
      const type = (["heading", "paragraph", "quote", "list", "image"].includes(String(block.type)) ? String(block.type) : "paragraph") as BlogBlock["type"];
      return {
        id: str(block.id, `block-${i}`), type, text: str(block.text),
        level: block.level === 3 ? 3 as const : 2 as const,
        items: parseStringArray(block.items), src: str(block.src), caption: str(block.caption),
      };
    }).filter((b) => b.type === "image" ? Boolean(b.src) : b.type === "list" ? (b.items?.length ?? 0) > 0 : Boolean(b.text?.trim()));
    if (blocks.length) return blocks;
  }
  const content = str(row.content).trim();
  if (!content) return [];
  if (content.startsWith("[")) {
    const fromJson = parseBlogBlocks({ content_blocks: content });
    if (fromJson.length) return fromJson;
  }
  return content.split(/\n\s*\n/).map((chunk, i) => {
    const text = chunk.trim();
    if (text.startsWith("## ")) return { id: `legacy-${i}`, type: "heading" as const, text: text.slice(3).trim(), level: 2 as const };
    if (text.startsWith("> ")) return { id: `legacy-${i}`, type: "quote" as const, text: text.slice(2).trim() };
    return { id: `legacy-${i}`, type: "paragraph" as const, text };
  }).filter((b) => b.text);
}

export function mapService(row: ApiRow): Service {
  // Live DB values only: a field the admin cleared stays cleared.
  // The static catalogue is the whole-list fallback for when the API
  // is unreachable (usePublicList), never a per-field refill.
  const shortDescription = str(row.short_description).trim();
  const description = str(row.description).trim();
  return {
    slug: str(row.slug || row.id, "service"),
    icon: str(row.icon).trim() || "Globe",
    title: str(row.name).trim() || "Service",
    category: str(row.category).trim() || "Service",
    tagline: shortDescription,
    description: description || shortDescription,
    longDescription: str(row.long_description).trim() || description || shortDescription,
    image: str(row.image).trim(),
    features: parseStringArray(row.features),
    benefits: parseStringArray(row.benefits),
    technologies: parseStringArray(row.technologies),
    deliverables: parseStringArray(row.deliverables),
    deliveryTime: str(row.delivery_time).trim(),
  };
}

export function mapTeamMember(row: ApiRow): TeamMember {
  let location = str(row.location).trim();
  if (!location && row.social_links && typeof row.social_links === "object") location = str((row.social_links as ApiRow).location).trim();
  if (!location && typeof row.social_links === "string") {
    try { location = str((JSON.parse(row.social_links) as ApiRow)?.location).trim(); } catch { /* not JSON */ }
  }
  const name = str(row.name).trim() || "Team Member";
  return {
    slug: str(row.slug).trim() || slugifyText(name),
    name,
    role: str(row.role).trim(),
    department: str(row.department).trim(),
    email: safeEmail(row.email),
    bio: str(row.bio).trim(),
    skills: parseStringArray(row.skills),
    image: str(row.image).trim(),
    location: location || "Hazara University",
    portfolioUrl: safeExternalUrl(row.portfolio_url || row.portfolioUrl),
    linkedinUrl: safeExternalUrl(row.linkedin_url || row.linkedinUrl),
    githubUrl: safeExternalUrl(row.github_url || row.githubUrl),
  };
}

export function mapTestimonial(row: ApiRow): Testimonial {
  const rating = Number(row.rating);
  return {
    name: str(row.name).trim(), company: str(row.company).trim(), role: str(row.role).trim(),
    review: str(row.content || row.review).trim(),
    rating: Number.isFinite(rating) ? Math.min(5, Math.max(1, Math.round(rating))) : 5,
    image: str(row.image).trim(),
  };
}

export function mapBlogPost(row: ApiRow): BlogPost {
  const slug = str(row.slug || row.id, "post");
  const blocks = parseBlogBlocks(row);
  const words = blocks.map((b) => `${b.text || ""} ${(b.items || []).join(" ")}`).join(" ").trim().split(/\s+/).filter(Boolean).length
    || str(row.excerpt).trim().split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: str(row.title).trim() || "Untitled",
    excerpt: str(row.excerpt).trim(),
    category: str(row.category).trim() || "Software Trends",
    date: formatDate(row.published_at || row.created_at),
    readTime: `${Math.max(1, Math.round(words / 200) || 1)} min read`,
    image: str(row.image).trim(),
    author: str(row.author).trim() || "ElyvoraTech Team",
    authorRole: str(row.author_role || row.authorRole).trim() || "Contributor",
    tags: parseStringArray(row.tags),
    blocks,
    featured: Boolean(Number(row.featured || 0)) || undefined,
  };
}

export function mapJob(row: ApiRow): Job {
  return {
    id: row.id !== undefined && row.id !== null ? String(row.id) : str(row.title).trim() || "job",
    title: str(row.title).trim(), department: str(row.department).trim(),
    location: str(row.location).trim(), type: str(row.employment_type || row.type).trim() || "Full-Time",
    experience: str(row.experience).trim(), skills: parseStringArray(row.required_skills),
    description: str(row.description).trim(),
    responsibilities: parseStringArray(row.requirements),
    posted: formatDate(row.created_at),
  };
}

export function mapProject(row: ApiRow): Project {
  const results = parseArray(row.results).map((result) => {
    if (result && typeof result === "object") {
      const r = result as ApiRow;
      return { value: str(r.value ?? r.metric), label: str(r.label ?? r.name, "Result") };
    }
    const text = String(result);
    const sep = text.indexOf(":");
    return sep > -1 ? { value: text.slice(0, sep).trim(), label: text.slice(sep + 1).trim() || "Result" } : { value: text.trim(), label: "Result" };
  }).filter((r) => r.value);
  return {
    slug: str(row.slug || row.id, "project"),
    name: str(row.name).trim() || "Untitled project",
    category: str(row.category).trim() || "Web",
    description: str(row.description).trim(),
    longDescription: str(row.long_description || row.longDescription || row.description).trim(),
    challenge: str(row.challenge).trim(),
    solution: str(row.solution).trim(),
    features: parseStringArray(row.features),
    image: str(row.image).trim(),
    technologies: parseStringArray(row.technologies),
    results,
    year: str(row.year).trim(),
    client: str(row.client).trim(),
    industry: str(row.industry).trim(),
    projectType: str(row.project_type || row.projectType).trim(),
    duration: str(row.duration).trim(),
    liveUrl: safeExternalUrl(row.live_url),
    githubUrl: safeExternalUrl(row.github_url),
    demoUrl: safeExternalUrl(row.demo_url),
  };
}
