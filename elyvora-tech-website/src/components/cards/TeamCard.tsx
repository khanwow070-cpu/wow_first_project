import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { TeamMember } from "../../data/team";

export function TeamCard({ m }: { m: TeamMember }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition hover:border-[#b9cbe8]">
      <div className="relative aspect-[4/3] overflow-hidden bg-paper sm:aspect-auto sm:h-64">
        {m.image ? <img src={m.image} alt={m.name} loading="lazy" className="h-full w-full object-cover object-[center_18%] transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100" /> : <div aria-hidden="true" className="flex h-full w-full items-center justify-center bg-brand-light font-display text-5xl font-bold text-brand">{m.name.split(" ").map((w) => w[0]).join("")}</div>}
        {m.location && <span title={m.location} className="absolute right-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-md border border-line bg-white px-2 py-1 sm:px-2.5 text-[11px] font-semibold text-charcoal">{m.location}</span>}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-display line-clamp-1 break-words text-[15px] font-bold leading-snug text-charcoal sm:line-clamp-none sm:text-[16px]"><Link to={`/team/${m.slug}`} className="transition hover:text-brand">{m.name}</Link></h3>
        {m.role && <p className="line-clamp-1 break-words text-[12.5px] font-semibold text-brand sm:line-clamp-none sm:text-[13px]">{m.role}</p>}
        <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-muted sm:mt-2 sm:text-[13px]">{m.bio}</p>
        <Link to={`/team/${m.slug}`} className="mt-1 inline-flex min-h-11 w-fit items-center gap-1.5 text-[13px] font-bold text-brand transition hover:gap-2.5">
          View Profile <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        {m.portfolioUrl && (
          <a href={m.portfolioUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-[12px] font-bold text-white transition hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
            View Portfolio <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2.5 sm:pt-3">
          {m.skills.map((s, i) => <span key={s} className={`max-w-full break-words rounded-md bg-paper px-2 py-1 text-[11px] font-semibold text-charcoal/70 ${i > 2 ? "hidden sm:inline-block" : ""}`}>{s}</span>)}
        </div>
      </div>
    </div>
  );
}
