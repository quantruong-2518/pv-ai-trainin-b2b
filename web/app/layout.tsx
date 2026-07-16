import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

// Inter có subset "vietnamese" — đảm bảo dấu tiếng Việt hiển thị sạch, đồng nhất.
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AI Training B2B — Trạng thái nghiên cứu",
    template: "%s · AI Training B2B",
  },
  description:
    "Trạng thái nghiên cứu validate dịch vụ đào tạo AI B2B cho SME và nhà cung cấp tier-2/3 FDI tại Việt Nam.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // lang cố định "vi" vì hiện chỉ bật tiếng Việt; nâng cấp động khi thêm ngôn ngữ.
  return (
    <html
      lang="vi"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* suppressHydrationWarning: một số extension trình duyệt (vd ColorZilla) chèn
          attribute vào <body> trước khi React hydrate — cảnh báo này vô hại, không do app. */}
      <body
        suppressHydrationWarning
        className="min-h-full bg-background text-foreground"
      >
        {children}
      </body>
    </html>
  );
}
