import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/atoms/section-heading";

interface SectionProps {
  eyebrow?: string;
  heading?: string;
  lead?: string;
  children: React.ReactNode;
  className?: string;
}

// Khối nội dung chuẩn: cùng container + cùng nhịp dọc trên mọi trang.
export function Section({
  eyebrow,
  heading,
  lead,
  children,
  className,
}: SectionProps) {
  return (
    <section
      className={cn("mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12", className)}
    >
      {heading ? (
        <SectionHeading
          eyebrow={eyebrow}
          title={heading}
          lead={lead}
          className="mb-6 sm:mb-8"
        />
      ) : null}
      {children}
    </section>
  );
}
