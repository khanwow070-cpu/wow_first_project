import { Star } from "lucide-react";
import { cn } from "../../lib/cn";

export function Stars({ n = 5, className }: { n?: number; className?: string }) {
  return (
    <div className={cn("flex gap-0.5", className)} role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={cn("h-4 w-4", i < n ? "fill-accent text-accent" : "fill-grey text-grey")} />
      ))}
    </div>
  );
}
