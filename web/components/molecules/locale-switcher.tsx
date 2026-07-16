"use client";

import { locales, availableLocales, localeNames } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

// Chuyển ngôn ngữ. Hiện chỉ tiếng Việt được bật; các ngôn ngữ khác hiển thị mờ (sắp có)
// để thể hiện kiến trúc đa ngôn ngữ đã sẵn sàng.
export function LocaleSwitcher({ current }: { current: string }) {
  return (
    <div className="inline-flex items-center gap-0.5 rounded-md bg-muted/60 p-0.5">
      {locales.map((locale) => {
        const enabled = availableLocales.includes(locale);
        const active = locale === current;
        return (
          <span
            key={locale}
            title={
              enabled
                ? localeNames[locale]
                : `${localeNames[locale]} — sắp có`
            }
            aria-disabled={!enabled}
            className={cn(
              "rounded px-2 py-1 text-xs font-medium uppercase transition-colors",
              active && "bg-background text-foreground shadow-sm",
              !active && enabled && "text-muted-foreground",
              !enabled && "text-muted-foreground/40",
            )}
          >
            {locale}
          </span>
        );
      })}
    </div>
  );
}
