import { cn } from "@/lib/utils";
import type { MetricStatus } from "@/lib/content/types";

// Biểu thị trạng thái bằng đen-trắng: GO = pill đặc, chưa đủ = viền, chờ = viền nét đứt.
const styles: Record<MetricStatus, string> = {
  go: "bg-foreground text-background",
  insufficient: "border border-foreground/25 text-foreground",
  pending: "border border-dashed border-foreground/25 text-muted-foreground",
};

const dot: Record<MetricStatus, string> = {
  go: "bg-background",
  insufficient: "bg-foreground/50",
  pending: "bg-foreground/25",
};

export function StatusBadge({
  status,
  label,
  className,
}: {
  status: MetricStatus;
  label: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium",
        styles[status],
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", dot[status])} />
      {label}
    </span>
  );
}
