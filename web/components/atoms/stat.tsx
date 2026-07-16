import { cn } from "@/lib/utils";

interface StatProps {
  value: string;
  label: string;
  hint?: string;
  className?: string;
}

export function Stat({ value, label, hint, className }: StatProps) {
  return (
    <div className={cn("space-y-1", className)}>
      <div className="font-mono text-3xl font-semibold tabular-nums tracking-tight text-foreground sm:text-4xl">
        {value}
      </div>
      <div className="text-sm font-medium text-foreground">{label}</div>
      {hint ? <div className="text-xs text-muted-foreground">{hint}</div> : null}
    </div>
  );
}
