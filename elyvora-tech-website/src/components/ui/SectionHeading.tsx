import { Reveal } from "./Reveal";
import { cn } from "../../lib/cn";

export function SectionHeading({
  eyebrow, title, sub, dark, align = "center",
}: { eyebrow: string; title: string; sub?: string; dark?: boolean; align?: "center" | "left" }) {
  return (
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-left")}>
      <Reveal>
        <span className={cn("section-eyebrow", dark && "on-dark", align === "center" && "justify-center")}>{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className={cn("font-display mt-3 break-words text-[1.6rem] font-bold leading-[1.18] tracking-tight text-balance sm:text-[2rem] lg:mt-3 lg:text-[2.45rem] lg:leading-[1.15]", dark ? "text-white" : "text-charcoal")}>
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.16}>
          <p className={cn("mt-3 text-[15px] leading-relaxed sm:text-base lg:mt-4 lg:text-lg", dark ? "text-grey" : "text-muted")}>{sub}</p>
        </Reveal>
      )}
    </div>
  );
}
