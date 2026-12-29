import { useEffect, useState } from "react";
import { cn } from "../../lib/cn";

export function initialsOf(name?: string, email?: string): string {
  const source = (name || "").trim();
  if (source) {
    const parts = source.split(/\s+/);
    return ((parts[0]?.[0] || "") + (parts[1]?.[0] || "")).toUpperCase() || "A";
  }
  const local = (email || "").split("@")[0] || "";
  return (local.slice(0, 2) || "A").toUpperCase();
}

// Round admin photo: the uploaded picture when there is one, otherwise
// the name's initials on the brand gradient.
export function Avatar({ name, email, src, className }: { name?: string; email?: string; src?: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  // A new photo must get a fresh chance to load even if the old one failed.
  useEffect(() => { setFailed(false); }, [src]);
  if (src && !failed) {
    return <img src={src} alt="" onError={() => setFailed(true)} className={cn("shrink-0 rounded-full object-cover ring-1 ring-line", className)} />;
  }
  return (
    <span aria-hidden="true" className={cn("flex shrink-0 select-none items-center justify-center rounded-full bg-gradient-to-br from-brand via-brand-2 to-accent font-display font-bold text-white", className)}>
      {initialsOf(name, email)}
    </span>
  );
}
