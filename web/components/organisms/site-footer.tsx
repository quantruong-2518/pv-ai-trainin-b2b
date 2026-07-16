export function SiteFooter({
  updatedAt,
  note,
}: {
  updatedAt: string;
  note: string;
}) {
  return (
    <footer className="mt-16 border-t border-border/60">
      <div className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-8 text-xs text-muted-foreground sm:px-6">
        <span>{note}</span>
        <span>Cập nhật {updatedAt}.</span>
      </div>
    </footer>
  );
}
