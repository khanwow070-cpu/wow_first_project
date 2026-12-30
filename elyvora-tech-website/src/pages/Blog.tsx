import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { blogCategories } from "../data/blog";
import { usePublicBlog } from "../hooks/usePublicData";
import { CTASection } from "../components/layout/index";
import { Reveal, SearchField } from "../components/ui/index";

export default function BlogPage() {
  const { blogPosts } = usePublicBlog();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const location = useLocation();
  const navigate = useNavigate();

  // Legacy links (/blog#post-slug) go to the dedicated article page.
  useEffect(() => {
    const slug = location.hash.replace("#", "");
    if (slug && blogPosts.some((p) => p.slug === slug)) navigate(`/blog/${slug}`, { replace: true });
  }, [location.hash, blogPosts, navigate]);

  const featured = blogPosts.find((p) => p.featured);
  const showFeatured = !!featured && !q && cat === "All";
  const filtered = useMemo(() => blogPosts.filter((p) => {
    // The featured article already shows large above the list.
    if (showFeatured && featured && p.slug === featured.slug) return false;
    const matchCat = cat === "All" || p.category === cat;
    const matchQ = q.trim() === "" || (p.title + p.excerpt + p.category).toLowerCase().includes(q.toLowerCase());
    return matchCat && matchQ;
  }), [q, cat, blogPosts, featured, showFeatured]);

  return (
    <>
      <section className="border-b border-line bg-white pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="ely-container grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:items-end lg:gap-16">
          <div>
            <p className="ely-eyebrow">Blog</p>
            <h1 className="ely-h1 mt-5">Practical notes from the ElyvoraTech team.</h1>
          </div>
          <div>
            <p className="ely-lead">Guides on web, mobile, AI, security, video, design and branding. Search or filter to find a topic.</p>
            <div className="mt-7">
              <SearchField id="blog-search" label="Search articles" placeholder="Search articles, for example React, AI, security" value={q} onChange={setQ} />
            </div>
          </div>
        </div>
      </section>

      {showFeatured && featured && (
        <section className="ely-section ely-section-flush bg-white">
          <div className="ely-container">
            <Reveal>
              <Link to={`/blog/${featured.slug}`} className="group grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
                {featured.image && (
                  <div className="ely-media aspect-[16/10] lg:col-span-7">
                    <img src={featured.image} alt={featured.title} className="transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />
                  </div>
                )}
                <div className={featured.image ? "lg:col-span-5" : "lg:col-span-12"}>
                  <p className="ely-eyebrow">Featured · {featured.category}</p>
                  <h2 className="ely-h2 mt-5 break-words text-[1.9rem] transition-colors group-hover:text-[var(--color-action)]">{featured.title}</h2>
                  <p className="ely-body mt-4 text-[1rem]">{featured.excerpt}</p>
                  <p className="ely-meta mt-5">{[featured.author, featured.date, featured.readTime].filter(Boolean).join(" · ")}</p>
                  <span className="ely-link mt-7">Read article <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" /></span>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      <section className="ely-section bg-white">
        <div className="ely-container">
          <div role="group" aria-label="Blog categories" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {blogCategories.map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className="ely-chip shrink-0">{c}</button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="ely-empty mt-12">
              <p className="ely-h3">{blogPosts.length === 0 ? "Articles are published here as they are written" : q || cat !== "All" ? "No articles match these filters" : "More articles coming soon"}</p>
              <p className="ely-body mt-2 max-w-xl text-[0.95rem]">
                {blogPosts.length === 0 ? "Browse the topics we cover. Published articles will appear in each category." : "Try a different search or category."}
              </p>
              {(q || cat !== "All") && (
                <button type="button" onClick={() => { setQ(""); setCat("All"); }} className="ely-btn ely-btn-outline mt-7">Reset filters</button>
              )}
            </div>
          ) : (
            <ol className="mt-12 divide-y divide-line border-y border-line">
              {filtered.map((p, i) => (
                <li key={p.slug}>
                  <Reveal delay={(i % 3) * 0.04}>
                    <Link to={`/blog/${p.slug}`} className="group grid gap-4 py-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,3fr)_auto] sm:items-baseline sm:gap-10">
                      <span className="ely-meta font-bold uppercase tracking-[0.12em] text-[var(--color-action)]">{p.category}</span>
                      <span className="min-w-0">
                        <span className="font-display block break-words text-[1.25rem] font-bold leading-snug text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-action)]">{p.title}</span>
                        {p.excerpt && <span className="ely-body mt-2 line-clamp-2 block text-[0.95rem]">{p.excerpt}</span>}
                        <span className="ely-meta mt-3 block">{[p.date, p.readTime].filter(Boolean).join(" · ")}</span>
                      </span>
                      <span className="ely-link text-sm sm:justify-self-end">Read <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" /></span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
