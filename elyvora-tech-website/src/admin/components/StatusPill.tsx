import { statusStyle } from "../utils";
import { cn } from "../../lib/cn";

export function StatusPill({ status }: { status: string }) {
  const label = status?.trim() ? status : "Not set";
  return (
    <span className={cn("inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold leading-none ring-1", statusStyle(label))}>
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
      <span className="truncate">{label}</span>
    </span>
  );
}
