import type { ReactNode } from "react";
import { m as motion, useReducedMotion } from "framer-motion";

/**
 * Scroll reveal: a short fade and rise. No rotation, scaling or
 * perspective effect, so content settles like a normal web page.
 */
export function Reveal({ children, delay = 0, y = 18, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className ? `h-full ${className}` : "h-full"}>{children}</div>;
  return (
    <motion.div
      className={className ? `h-full ${className}` : "h-full"}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
