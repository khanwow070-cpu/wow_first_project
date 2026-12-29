import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../data/projects";
import { cn } from "../../lib/cn";

export function ProjectCard({ p, large }: { p: Project; large?: boolean }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition hover:border-[#b9cbe8]">
      <div className={cn("relative overflow-hidden", large ? "aspect-[16/10] sm:aspect-auto sm:h-72" : "aspect-[16/10] sm:aspect-auto sm:h-52")}>
        {p.image ? <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100" /> : <div aria-hidden="true" className="h-full w-full bg-[#dbeafe]" />}
        {p.category && <span title={p.category} className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-md border border-line bg-white px-2.5 py-1 sm:left-4 sm:top-4 sm:max-w-[calc(100%-2rem)] sm:px-3 sm:py-1.5 text-[11px] font-semibold text-charcoal">{p.category}</span>}
        {(p.year || p.duration) && <span className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-ink/85 px-2.5 py-1 sm:bottom-4 sm:left-4 sm:max-w-[calc(100%-2rem)] sm:px-3 sm:py-1.5 text-[11px] font-semibold text-white">{[p.year, p.duration].filter(Boolean).join(" \u2022 ")}</span>}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <h3 className="font-display line-clamp-2 break-words text-base sm:line-clamp-none font-bold leading-snug text-charcoal transition group-hover:text-brand sm:text-lg"><Link to={`/portfolio/${p.slug}`}>{p.name}</Link></h3>
        <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-muted sm:mt-2 sm:line-clamp-3 sm:text-sm">{p.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5 pb-4 sm:mt-4 sm:pb-5">
          {p.technologies.map((t, i) => (
            <span key={t} className={`max-w-full break-words rounded-md bg-paper px-2 py-1 text-[11px] font-semibold text-charcoal/70 sm:px-2.5 sm:text-[11.5px] ${i > 2 ? "hidden sm:inline-block" : ""}`}>{t}</span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3.5 sm:gap-0 sm:pt-4">
          <div className="flex min-w-0 flex-wrap gap-x-5 gap-y-2">
            {p.results.slice(0, 2).map((r) => (
              <span key={r.label} className="min-w-0"><span className="font-display block break-words text-[15px] font-bold text-brand sm:text-[16px]">{r.value}</span><span className="block break-words text-[11px] font-medium text-muted">{r.label}</span></span>
            ))}
          </div>
          <Link to={`/portfolio/${p.slug}`} aria-label={`View ${p.name} case study`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-white text-brand transition hover:border-brand hover:bg-brand hover:text-white">
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
