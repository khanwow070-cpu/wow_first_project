import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "../../data/blog";

export function BlogCard({ p }: { p: BlogPost }) {
  const cls = "group flex h-full w-full flex-col overflow-hidden rounded-lg border border-line bg-white text-left transition hover:border-[#b9cbe8]";
  const body = (
    <>
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden sm:aspect-auto sm:h-48">
        {p.image ? <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100" /> : <div className="h-full w-full bg-[#dbeafe]" />}
        {p.category && <span title={p.category} className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-white px-2.5 py-1 sm:left-4 sm:top-4 sm:max-w-[calc(100%-2rem)] sm:px-3 sm:py-1.5 text-[11px] font-semibold text-brand ">{p.category}</span>}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        {(p.date || p.readTime) && <p className="text-[12px] font-medium text-muted">{[p.date, p.readTime].filter(Boolean).join(" \u2022 ")}</p>}
        <h3 className="font-display mt-1.5 line-clamp-2 break-words text-base sm:line-clamp-none font-bold leading-snug text-charcoal transition group-hover:text-brand sm:mt-2 sm:text-[17px]">{p.title}</h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-[13.5px] leading-relaxed text-muted sm:mt-2 sm:text-sm">{p.excerpt}</p>
        <span className="mt-2.5 flex items-center gap-2 text-[12.5px] font-medium text-muted sm:mt-3">
          <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-light text-[10px] font-bold text-brand">{p.author.split(" ").map((w) => w[0]).join("")}</span>
          <span className="min-w-0 break-words font-semibold text-charcoal">{p.author}</span>
        </span>
        {p.tags.length > 0 && (
          <span className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3">{p.tags.slice(0, 3).map((t, i) => <span key={t} className={`max-w-full break-words rounded-md bg-paper px-2 py-1 text-[11px] font-semibold text-charcoal/70 ${i > 1 ? "hidden sm:inline-block" : ""}`}>{t}</span>)}</span>
        )}
        <span className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold text-charcoal transition group-hover:text-brand sm:mt-4 sm:text-sm">
          Read More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </>
  );
  return <Link to={`/blog/${p.slug}`} className={cls} aria-label={`Read article: ${p.title}`}>{body}</Link>;
}
