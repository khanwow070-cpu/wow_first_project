import type { ReactNode } from "react";
import { Download, Plus, Search, X } from "lucide-react";

type Props = {
  title: string;
  sub: string;
  search: string;
  onSearch: (value: string) => void;
  searchPlaceholder: string;
  actionLabel?: string;
  onAction?: () => void;
  onExport?: () => void;
  footerText?: string;
  children: ReactNode;
};

export function TableCard({ title, sub, search, onSearch, searchPlaceholder, actionLabel, onAction, onExport, footerText, children }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-line px-4 py-4 sm:flex-row sm:flex-wrap sm:items-center sm:px-5">
        <div className="min-w-0 sm:mr-auto">
          <h2 className="break-words font-display text-[15px] font-bold text-charcoal">{title}</h2>
          <p className="mt-0.5 text-xs leading-relaxed text-muted">{sub}</p>
        </div>
        <div className="relative w-full sm:w-60">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-2" />
          <input
            type="search"
            aria-label={searchPlaceholder}
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder={searchPlaceholder}
            className="min-h-11 w-full rounded-xl border border-line bg-paper py-2 pl-9 pr-11 text-base outline-none transition placeholder:text-muted focus:border-brand focus:bg-white sm:text-sm"
          />
          {search && (
            <button type="button" onClick={() => onSearch("")} aria-label="Clear search" className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted transition hover:bg-brand-light hover:text-brand">
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <div className="flex w-full gap-2 sm:w-auto">
          {onExport && (
            <button type="button" onClick={onExport} className="flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-line px-4 py-2 text-sm font-semibold text-charcoal/80 transition hover:border-brand/40 hover:bg-brand-light hover:text-brand sm:flex-none">
              <Download className="h-4 w-4" /> Export CSV
            </button>
          )}
          {actionLabel && onAction && (
            <button type="button" onClick={onAction} className="btn-primary flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold sm:flex-none">
              <Plus className="h-4 w-4" /> {actionLabel}
            </button>
          )}
        </div>
      </div>
      {children}
      <div className="border-t border-line bg-paper/50 px-4 py-3 text-xs font-medium text-muted sm:px-5">
        {footerText || "Showing all items"}
      </div>
    </div>
  );
}
