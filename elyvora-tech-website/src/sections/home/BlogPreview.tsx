import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePublicBlog } from "../../hooks/usePublicData";
import { blogCategories } from "../../data/blog";
import { Reveal } from "../../components/ui/Reveal";

export function BlogPreview() {
  const { blogPosts } = usePublicBlog();
  const [lead, ...rest] = blogPosts.slice(0, 3);

  return (
    <section id="blog" className="ely-section bg-white">
      <div className="ely-container">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <div className="max-w-2xl">
              <p className="ely-eyebrow">Insights</p>
              <h2 className="ely-h2 mt-5">Useful notes on software and digital products</h2>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <Link to="/blog" className="ely-link">
              All articles <ArrowRight className="ely-link-arrow h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        {lead ? (
          <div className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
            <Reveal>
              <Link to={`/blog/${lead.slug}`} className="group block">
                <div className="ely-media aspect-[16/10]">
                  {lead.image && <img src={lead.image} alt={lead.title} loading="lazy" className="transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none" />}
                </div>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-action)]">{lead.category}</p>
                <h3 className="ely-h2 mt-2 text-[1.6rem] transition-colors group-hover:text-[var(--color-action)]">{lead.title}</h3>
                <p className="ely-body mt-3">{lead.excerpt}</p>
                <p className="mt-4 text-sm text-muted">{[lead.date, lead.readTime].filter(Boolean).join(" • ")}</p>
              </Link>
            </Reveal>
            <ol className="divide-y divide-line self-start border-y border-line">
              {rest.map((p, i) => (
                <li key={p.slug}>
                  <Reveal delay={i * 0.06}>
                    <Link to={`/blog/${p.slug}`} className="group block py-7">
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{p.category}</span>
                      <span className="ely-h3 mt-2 block transition-colors group-hover:text-[var(--color-action)]">{p.title}</span>
                      <span className="mt-2 block text-sm text-muted">{[p.date, p.readTime].filter(Boolean).join(" • ")}</span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <Reveal delay={0.08}>
            <div className="mt-12 lg:mt-14">
              <p className="ely-h3">Articles are published here as they are written</p>
              <p className="ely-body mt-2 max-w-xl">Browse the topics we cover. Published articles will appear in each category.</p>
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {blogCategories.filter((c) => c !== "All").map((c) => (
                  <li key={c}>
                    <Link to="/blog" className="inline-flex min-h-11 items-center rounded-[var(--radius-sm)] border border-line px-4 text-sm font-semibold text-[var(--color-heading)] transition-colors hover:border-[var(--color-action)] hover:text-[var(--color-action)]">
                      {c}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
