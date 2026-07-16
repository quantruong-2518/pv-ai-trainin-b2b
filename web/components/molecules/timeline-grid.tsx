import { cn } from "@/lib/utils";
import type { TimelineRow } from "@/lib/content/types";

const WEEKS = Array.from({ length: 12 }, (_, i) => i + 1);
const GRID = "grid grid-cols-[150px_repeat(12,minmax(0,1fr))] gap-1";

export function TimelineGrid({ rows }: { rows: TimelineRow[] }) {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[560px]">
        <div className={cn(GRID, "mb-2 items-center")}>
          <div className="text-xs text-muted-foreground">Tuần →</div>
          {WEEKS.map((w) => (
            <div
              key={w}
              className="text-center font-mono text-[10px] text-muted-foreground"
            >
              {w}
            </div>
          ))}
        </div>
        <div className="space-y-1">
          {rows.map((row) => (
            <div key={row.id} className={cn(GRID, "items-center")}>
              <div className="truncate pr-2 text-xs font-medium text-foreground">
                {row.label}
              </div>
              {row.weeks.map((on, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-5 rounded-sm",
                    on ? "bg-foreground" : "bg-muted",
                  )}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
