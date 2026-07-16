import type { Locale } from "@/lib/i18n/config";
import { defaultLocale } from "@/lib/i18n/config";
import type { SiteContent } from "./types";
import { vi } from "./vi";

// Bản đồ locale → nội dung. Thêm ngôn ngữ mới bằng cách import và gắn vào đây.
const contentByLocale: Partial<Record<Locale, SiteContent>> = {
  vi,
};

export function getContent(locale: Locale): SiteContent {
  return contentByLocale[locale] ?? contentByLocale[defaultLocale] ?? vi;
}

export type { SiteContent } from "./types";
