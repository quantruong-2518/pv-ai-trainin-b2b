export function NumberedItem({
  order,
  title,
  detail,
}: {
  order: number;
  title: string;
  detail: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-xs font-semibold text-background">
        {order}
      </div>
      <div className="space-y-0.5 pt-0.5">
        <div className="font-medium text-foreground">{title}</div>
        <div className="text-sm leading-relaxed text-muted-foreground">
          {detail}
        </div>
      </div>
    </div>
  );
}
