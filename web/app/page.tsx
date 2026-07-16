import { redirect } from "next/navigation";
import { defaultLocale } from "@/lib/i18n/config";

// Chuyển hướng gốc "/" sang ngôn ngữ mặc định.
export default function RootPage() {
  redirect(`/${defaultLocale}`);
}
