import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { m as motion, useReducedMotion } from "framer-motion";
import { WhatsAppIcon } from "./icons";

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    // Deep links like /services#slug, /blog#slug and /portfolio#slug are
    // handled by those pages. Scrolling to top here would fight them.
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

// Floating WhatsApp chat button, shown on every public page in place
// of the old back-to-top arrow. Opens a chat with the ElyvoraTech
// number in a new tab.
export function WhatsAppButton() {
  const reduce = useReducedMotion();
  return (
    <motion.a
      href="https://wa.me/923480955654"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ElyvoraTech on WhatsApp"
      title="Chat on WhatsApp"
      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-ink)] text-white shadow-[0_12px_30px_-10px_rgba(11,16,32,0.6)] transition hover:bg-[var(--color-brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </motion.a>
  );
}
