import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* Sober light page header, matching the human-made home page:
   white/paper ground, navy heading, blue used only for the label.
   No dark gradient, glow or grid decoration. */
export function PageHero({ eyebrow, title, sub, children }: { eyebrow: string; title: string; sub: string; children?: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <section className="border-b border-line bg-paper pb-8 pt-8 sm:pb-14 sm:pt-14">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.45 }}>
          <span className="section-eyebrow">{eyebrow}</span>
          <h1 className="font-display mt-2.5 max-w-3xl break-words text-[1.65rem] font-extrabold leading-[1.15] tracking-tight text-ink text-balance sm:mt-3 sm:text-5xl sm:leading-[1.08]">{title}</h1>
          <p className="mt-2.5 max-w-2xl break-words text-[15px] leading-relaxed text-muted sm:mt-4 sm:text-lg">{sub}</p>
          {children}
        </motion.div>
      </div>
    </section>
  );
}
