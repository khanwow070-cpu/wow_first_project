import { useCallback, useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, m as motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight, Menu, X } from "lucide-react";
import { navLinks } from "../../data/site";
import { cn } from "../../lib/cn";
import { Logo } from "./Logo";
import { ServicesMenu } from "./ServicesMenu";
import { useQuote } from "./QuoteProvider";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { open } = useQuote();
  const location = useLocation();
  const reduce = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  // Close the drawer whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const closeMenu = useCallback((returnFocus = true) => {
    setMenuOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // While the drawer is open: lock body scroll, move focus into the
  // panel, close on Escape, keep Tab inside the panel, and close if
  // the viewport grows to the desktop (xl) layout.
  useEffect(() => {
    if (!menuOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    const desktop = window.matchMedia("(min-width: 1280px)");
    const onDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", onDesktop);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [menuOpen, closeMenu]);

  const isHome = location.pathname === "/";
  // The home page now opens on a light background, so the header stays
  // in its readable white state instead of turning transparent.
  const solid = true;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          solid ? "border-b border-line bg-white/92 shadow-card backdrop-blur-xl" : "border-b border-transparent bg-transparent"
        )}
        style={solid ? { background: "rgba(255,255,255,0.94)" } : undefined}
      >
        <div className="mx-auto flex h-[60px] max-w-7xl items-center justify-between gap-2 px-4 sm:h-[68px] sm:gap-4 sm:px-6">
          <div className={cn("shrink-0 max-sm:[&_img]:h-9 max-sm:[&_img]:max-w-[120px]", !solid && "[&_span]:!text-white")}>
            <Logo dark={!solid} />
          </div>

          <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
            {navLinks.map((l) =>
              l.path === "/services" ? (
                <ServicesMenu key={l.path} />
              ) : (
                <NavLink
                  key={l.path}
                  to={l.path}
                  className={({ isActive }) => cn(
                    "link-underline flex min-h-11 items-center whitespace-nowrap rounded-md px-2.5 py-2 text-[13.5px] font-semibold transition-colors",
                    solid ? "text-charcoal/80 hover:text-charcoal" : "text-white/80 hover:text-white",
                    isActive && (solid ? "!text-brand" : "!text-white active")
                  )}
                >
                  {l.label}
                </NavLink>
              )
            )}
          </nav>

          {/* Below xl: a compact quote button on tablet widths and a
              three-lines hamburger that opens the drawer with every
              link. No sideways-scrolling nav strip. */}
          <div className="flex items-center gap-2.5 xl:hidden">
            <button
              type="button"
              onClick={open}
              className="btn-primary hidden min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-semibold sm:flex"
            >
              Get a Quote
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2",
                solid
                  ? "border-line bg-white text-charcoal hover:border-brand hover:text-brand"
                  : "border-white/30 bg-white/10 text-white hover:bg-white/20"
              )}
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="hidden items-center gap-3 xl:flex">
            <button
              type="button"
              onClick={open}
              className="btn-primary group flex min-h-11 items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </header>
      <div className={cn(isHome ? "h-0" : "h-[60px] sm:h-[68px]")} />

      {/* Mobile / tablet drawer. Rendered outside the header so the
          header backdrop blur cannot trap its fixed positioning, and
          layered at z-[80], above the header (z-50) and the floating
          WhatsApp button (z-40). */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-[80] xl:hidden">
            <motion.div
              aria-hidden="true"
              onClick={() => closeMenu()}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, pointerEvents: "none" }}
              transition={{ duration: reduce ? 0 : 0.25 }}
              className="absolute inset-0 bg-ink/55 backdrop-blur-[2px]"
            />
            <motion.aside
              ref={panelRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={reduce ? { opacity: 0 } : { x: "100%" }}
              animate={reduce ? { opacity: 1 } : { x: 0 }}
              exit={reduce ? { opacity: 0, pointerEvents: "none" } : { x: "100%", pointerEvents: "none" }}
              transition={{ duration: reduce ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 flex h-full w-[min(86vw,340px)] flex-col bg-white shadow-2xl sm:w-[360px]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-line px-5 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
                <div onClick={() => closeMenu(false)} className="shrink-0 max-sm:[&_img]:h-9 max-sm:[&_img]:max-w-[132px]">
                  <Logo dark={false} />
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => closeMenu()}
                  aria-label="Close menu"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-white text-charcoal transition-colors hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2"
                >
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
                <ul className="space-y-1">
                  {navLinks.map((l, i) => (
                    <motion.li
                      key={l.path}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: reduce ? 0 : 0.25, delay: reduce ? 0 : 0.04 + i * 0.03, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <NavLink
                        to={l.path}
                        onClick={() => setMenuOpen(false)}
                        className={({ isActive }) => cn(
                          "flex min-h-12 items-center gap-2 rounded-xl px-4 py-2.5 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50",
                          isActive ? "bg-brand-light text-brand" : "text-charcoal/85 hover:bg-paper hover:text-charcoal"
                        )}
                      >
                        {({ isActive }) => (
                          <>
                            {l.label}
                            <ChevronRight
                              aria-hidden="true"
                              className={cn("ml-auto h-4 w-4 shrink-0", isActive ? "text-brand" : "text-charcoal/30")}
                            />
                          </>
                        )}
                      </NavLink>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="border-t border-line px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    open();
                  }}
                  className="btn-primary group flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
