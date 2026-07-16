import type { DashboardMetric, MetricStatus } from "@/lib/content/types";
import { StatusBadge } from "@/components/atoms/status-badge";

export function DashboardTable({
  rows,
  statusLabels,
}: {
  rows: DashboardMetric[];
  statusLabels: Record<MetricStatus, string>;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <thead>
          <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
            <th className="w-8 py-2 font-medium">#</th>
            <th className="py-2 pr-4 font-medium">Chỉ số</th>
            <th className="py-2 pr-4 font-medium">Nguồn</th>
            <th className="py-2 pr-4 font-medium">Ngưỡng GO</th>
            <th className="py-2 text-right font-medium">Trạng thái</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/60">
          {rows.map((r) => (
            <tr key={r.n} className="align-top">
              <td className="py-3 font-mono text-muted-foreground">{r.n}</td>
              <td className="py-3 pr-4">
                <div className="font-medium text-foreground">{r.name}</div>
                <div className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  {r.note}
                </div>
              </td>
              <td className="whitespace-nowrap py-3 pr-4 text-muted-foreground">
                {r.source}
              </td>
              <td className="whitespace-nowrap py-3 pr-4 font-mono text-xs text-foreground">
                {r.thresholdGo}
              </td>
              <td className="py-3 text-right">
                <StatusBadge status={r.status} label={statusLabels[r.status]} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
