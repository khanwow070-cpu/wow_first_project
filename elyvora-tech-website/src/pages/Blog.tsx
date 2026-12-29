import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Clock3, CalendarDays } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { blogCategories } from "../data/blog";
import { usePublicBlog } from "../hooks/usePublicData";
import { PageHero, CTASection } from "../components/layout/index";
import { Reveal, ChipScroller, SearchField, chipClass } from "../components/ui/index";
import { BlogCard } from "../components/cards/BlogCard";

export default function BlogPage() {
  const { blogPosts } = usePublicBlog();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const location = useLocation();
  const navigate = useNavigate();
  const reduce = useReducedMotion();

  // Legacy links (/blog#post-slug) go to the dedicated article page.
  useEffect(() => {
    const slug = location.hash.replace("#", "");
    if (slug && blogPosts.some((p) => p.slug === slug)) navigate(`/blog/${slug}`, { replace: true });
  }, [location.hash, blogPosts, navigate]);

  const featured = blogPosts.filter((p) => p.featured)[0];
  const filtered = useMemo(() => {
    return blogPosts.filter((p) => {
      // The featured article already shows large above the grid.
      if (!q && cat === "All" && featured && p.slug === featured.slug) return false;
      const matchCat = cat === "All" || p.category === cat;
      const matchQ = q.trim() === "" || (p.title + p.excerpt + p.category).toLowerCase().includes(q.toLowerCase());
      return matchCat && matchQ;
    });
  }, [q, cat, blogPosts, featured]);

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Insights from the ElyvoraTech team."
        sub="Practical guides on web, mobile, AI, security, video, design and branding. Click any article to read it in full."
      >
        <SearchField id="blog-search" label="Search articles" placeholder="Search articles. Try React, AI, security" value={q} onChange={setQ} className="mt-5 sm:mt-7" />
      </PageHero>

      {/* Featured */}
      {!q && cat === "All" && featured && (
        <section className="bg-white pb-2 pt-8 sm:pb-4 sm:pt-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <Link to={`/blog/${featured.slug}`} className="card-lift group grid w-full overflow-hidden rounded-3xl border border-line bg-paper text-left shadow-card lg:grid-cols-2">
                <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto sm:h-64 lg:h-full lg:min-h-[340px]">
                  {featured.image ? <img src={featured.image} alt={featured.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100" /> : <div aria-hidden="true" className="absolute inset-0 bg-brand-light" />}
                  <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-lg bg-brand px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-white sm:left-5 sm:top-5 sm:max-w-[calc(100%-2rem)] sm:px-3 sm:py-1.5 sm:text-[11px]">Featured · {featured.category}</span>
                </div>
                <div className="min-w-0 p-4 sm:p-10">
                  <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] font-medium text-muted">
                    {featured.date && <span className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5 shrink-0" />{featured.date}</span>}
                    {featured.readTime && <span className="flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5 shrink-0" />{featured.readTime}</span>}
                  </p>
                  <h2 className="font-display mt-2 line-clamp-3 break-words text-xl font-extrabold leading-tight text-charcoal transition group-hover:text-brand sm:mt-3 sm:line-clamp-none sm:text-3xl">{featured.title}</h2>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted sm:mt-3 sm:line-clamp-3 sm:text-base">{featured.excerpt}</p>
                  <span className="mt-4 flex items-center gap-3 sm:mt-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-[13px] font-bold text-white sm:h-10 sm:w-10">{featured.author.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("")}</span>
                    <span className="min-w-0"><span className="block break-words text-sm font-bold text-charcoal">{featured.author}</span>{featured.authorRole && <span className="block break-words text-[12px] text-muted">{featured.authorRole}</span>}</span>
                  </span>
                  <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-semibold text-brand sm:mt-6 sm:text-sm">Read Article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {/* Categories + grid */}
      <section className="bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <ChipScroller label="Blog categories">
              {blogCategories.map((c) => (
                <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={chipClass(cat === c)}>
                  {c}
                </button>
              ))}
            </ChipScroller>
          </Reveal>
          {filtered.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-line bg-paper p-6 text-center sm:mt-12 sm:p-14">
              <p className="font-display text-lg font-bold text-charcoal">{blogPosts.length === 0 ? "Insights from ElyvoraTech" : featured && !q && cat === "All" ? "More articles coming as they are published" : "No articles found"}</p>
              <p className="mt-1 text-sm text-muted">{blogPosts.length === 0 ? "For project advice and technology guidance, contact our team." : "Try a different search or category."}</p>
              {blogPosts.length > 0 && (
                <button type="button" onClick={() => { setQ(""); setCat("All"); }} className="mt-5 min-h-11 w-full rounded-xl bg-ink px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand sm:w-auto">Reset filters</button>
              )}
            </div>
          ) : (
            <motion.div layout={!reduce} className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {filtered.map((p) => (
                <motion.div key={p.slug} layout={!reduce} className="h-full" initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.4 }}>
                  <BlogCard p={p} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
