import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m as motion, useReducedMotion } from "framer-motion";
import { Calendar, CheckCircle2, X } from "lucide-react";
import { QuoteForm } from "./QuoteForm";

export function QuoteModal({ isOpen, onClose, presetService }: { isOpen: boolean; onClose: () => void; presetService: string }) {
  const [sent, setSent] = useState(false);
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);
  useEffect(() => { if (!isOpen) setSent(false); }, [isOpen]);
  useEffect(() => {
    if (!isOpen) return;
    restoreRef.current = document.activeElement as HTMLElement | null;
    const t = window.setTimeout(() => panelRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      restoreRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            initial={reduce ? { opacity: 0 } : { y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { y: 40, opacity: 0, scale: 0.98 }}
            transition={reduce ? { duration: 0 } : { type: "spring", damping: 28, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog" aria-modal="true" aria-labelledby="quote-dialog-title" className="relative max-h-[94dvh] outline-none w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
          >
            {!sent ? (
              <>
                <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-line bg-white/95 px-4 py-4 backdrop-blur sm:gap-4 sm:px-8 sm:py-5">
                  <div className="min-w-0">
                    <span className="section-eyebrow">Get a Quote</span>
                    <h2 id="quote-dialog-title" className="font-display mt-1 break-words text-lg font-extrabold leading-snug text-charcoal sm:mt-1.5 sm:text-2xl">Tell us about your project</h2>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-muted sm:mt-1 sm:text-sm">Tell us about your goals and we will reply with next steps.</p>
                  </div>
                  <button type="button" onClick={onClose} aria-label="Close quote form" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-paper text-charcoal transition hover:bg-paper-2">
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <QuoteForm presetService={presetService} onSuccess={() => setSent(true)} />
              </>
            ) : (
              <div className="px-5 pb-16 pt-10 text-center sm:px-12 sm:py-14">
                <motion.div initial={reduce ? { opacity: 0 } : { scale: 0 }} animate={{ scale: 1, opacity: 1 }} transition={reduce ? { duration: 0 } : { type: "spring", damping: 12 }} className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-light">
                  <CheckCircle2 className="h-8 w-8 text-brand" />
                </motion.div>
                <h2 id="quote-dialog-title" className="font-display mt-4 text-xl font-extrabold text-charcoal sm:mt-5 sm:text-2xl">Request received!</h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                  Thank you for considering ElyvoraTech. Our team will review your project and get back to you with next steps.
                </p>
                <div className="mx-auto mt-5 flex max-w-sm items-center gap-3 rounded-xl bg-paper p-3.5 text-left text-[13px] sm:mt-6 sm:p-4 sm:text-sm">
                  <Calendar className="h-8 w-8 shrink-0 text-brand" />
                  <p className="text-charcoal"><span className="font-semibold">What happens next?</span><br /><span className="text-muted">We will arrange a free discovery call to talk through your project.</span></p>
                </div>
                <button type="button" onClick={onClose} className="mt-7 min-h-11 w-full rounded-xl bg-ink px-8 py-3 text-sm font-semibold text-white transition hover:bg-brand sm:w-auto">Close</button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
