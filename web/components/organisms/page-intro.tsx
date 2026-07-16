import { Eyebrow } from "@/components/atoms/eyebrow";

// Phần mở đầu chuẩn cho mọi trang — giữ layout nhất quán giữa các route.
export function PageIntro({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-2 pt-12 sm:px-6 sm:pt-16">
      <div className="max-w-3xl space-y-4">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-[2.75rem] md:leading-[1.08]">
          {title}
        </h1>
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
          {lead}
        </p>
      </div>
    </div>
  );
}
