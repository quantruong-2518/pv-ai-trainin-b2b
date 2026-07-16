import { cn } from "@/lib/utils";

// Surface tối giản dùng chung toàn site: nền muted rất nhẹ, bo góc, KHÔNG viền —
// giữ layout sạch, ít border theo yêu cầu thiết kế.
export function Panel({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("rounded-xl bg-muted/40 p-5 sm:p-6", className)} {...props}>
      {children}
    </div>
  );
}
