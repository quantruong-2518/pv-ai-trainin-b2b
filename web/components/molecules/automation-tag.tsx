import { cn } from "@/lib/utils";
import type { AutomationLevel } from "@/lib/content/types";

const map: Record<AutomationLevel, string> = {
  full: "bg-foreground text-background",
  partial: "bg-foreground/10 text-foreground",
  none: "border border-dashed border-foreground/30 text-muted-foreground",
};

export function AutomationTag({
  level,
  label,
  className,
}: {
  level: AutomationLevel;
  label: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium",
        map[level],
        className,
      )}
    >
      {label}
    </span>
  );
}
