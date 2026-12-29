import type { ReactNode } from "react";
import { Search, X } from "lucide-react";
import { cn } from "../../lib/cn";

/**
 * One-row horizontal scroller on phones, ordinary wrapped row on
 * larger screens. Chips must be shrink-0 / whitespace-nowrap so the
 * row scrolls sideways instead of wrapping into a tall messy block.
 */
export function ChipScroller({ children, label, className = "" }: { children: ReactNode; label: string; className?: string }) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "chip-scroller -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1",
        "sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0",
        className
      )}
    >
      {children}
    </div>
  );
}

export const chipClass = (active: boolean) =>
  cn(
    "inline-flex min-h-10 shrink-0 snap-start items-center whitespace-nowrap rounded-full border px-3.5 py-2 text-[12.5px] font-semibold leading-none transition",
    "sm:min-h-11 sm:px-4 sm:text-[13px]",
    active
      ? "border-brand bg-brand text-white"
      : "border-line bg-white text-charcoal/75 hover:border-brand/60 hover:text-brand"
  );

/** Clean light search box used above the chip scrollers. */
export function SearchField({
  id,
  value,
  onChange,
  placeholder,
  label,
  className = "",
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("relative w-full max-w-xl", className)}>
      <label htmlFor={id} className="sr-only">{label}</label>
      <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className="min-h-11 w-full rounded-xl border border-line bg-white py-2.5 pl-11 pr-11 text-base text-charcoal shadow-card outline-none transition placeholder:text-muted focus:border-brand sm:min-h-12 sm:text-sm"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted transition hover:bg-paper hover:text-charcoal"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
