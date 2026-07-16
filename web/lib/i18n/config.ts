// Cấu hình đa ngôn ngữ. Hiện chỉ bật tiếng Việt; khung sẵn sàng để thêm "en" sau
// (chỉ cần thêm file lib/content/en.ts và đưa "en" vào availableLocales).

export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "vi";

// Ngôn ngữ đã có nội dung đầy đủ và được phép truy cập.
export const availableLocales: Locale[] = ["vi"];

export const localeNames: Record<Locale, string> = {
  vi: "Tiếng Việt",
  en: "English",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
