import type { ReactNode } from "react";
import { m as motion, useReducedMotion } from "framer-motion";

/* Editorial page header shared by all dedicated pages: paper ground,
   a single blue eyebrow rule, and the heading set with the homepage
   type scale. No gradients, glow or decorative shapes. */
export function PageHero({ eyebrow, title, sub, children }: { eyebrow: string; title: string; sub: string; children?: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <section className="border-b border-line bg-[var(--color-surface-muted)] pb-14 pt-16 sm:pb-20 sm:pt-24">
      <div className="ely-container">
        <motion.div initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.45 }}>
          <p className="ely-eyebrow">{eyebrow}</p>
          <h1 className="ely-h1 mt-5 max-w-3xl break-words">{title}</h1>
          <p className="ely-body mt-5 max-w-2xl break-words text-[1.02rem] sm:text-lg">{sub}</p>
          {children}
        </motion.div>
      </div>
    </section>
  );
}
