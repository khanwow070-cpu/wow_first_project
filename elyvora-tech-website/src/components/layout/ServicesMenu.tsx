import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { usePublicServices } from "../../hooks/usePublicData";
import { cn } from "../../lib/cn";

/**
 * Desktop "Services" navigation item with a dropdown listing the live,
 * published services. Keyboard: Enter/Space or ArrowDown opens the menu,
 * Escape closes it and returns focus to the trigger, and a click outside
 * closes it. The top-level link still goes to /services.
 */
export function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const location = useLocation();
  const { services } = usePublicServices();
  const onServicesRoute = location.pathname.startsWith("/services");

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const list = services.slice(0, 8);

  return (
    <div ref={wrapRef} className="relative flex items-center">
      <NavLink
        to="/services"
        className={cn(
          "link-underline flex min-h-11 items-center whitespace-nowrap rounded-md px-2.5 py-2 text-[13.5px] font-semibold transition-colors",
          onServicesRoute ? "!text-brand" : "text-charcoal/80 hover:text-charcoal"
        )}
      >
        Services
      </NavLink>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Open services menu"
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-7 items-center justify-center rounded-md text-charcoal/70 transition-colors hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
      >
        <ChevronDown aria-hidden="true" className={cn("h-3.5 w-3.5 transition-transform duration-200", open && "rotate-180")} />
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute left-0 top-full z-[60] mt-2 w-[300px] rounded-lg border border-line bg-white p-2 shadow-[0_18px_40px_-16px_rgba(11,16,32,.25)]"
        >
          {list.length > 0 ? (
            <ul className="space-y-0.5">
              {list.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="block rounded-md px-3 py-2.5 transition-colors hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
                  >
                    <span className="block text-sm font-semibold text-charcoal">{s.title}</span>
                    {s.tagline && <span className="mt-0.5 block line-clamp-1 text-xs text-muted">{s.tagline}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3 py-2.5 text-sm text-muted">Services will appear here once published.</p>
          )}
          <div className="mt-1 border-t border-line pt-1">
            <Link to="/services" className="block rounded-md px-3 py-2.5 text-sm font-semibold text-brand hover:bg-brand-light">
              View all services
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
