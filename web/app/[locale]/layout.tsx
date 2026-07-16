import { notFound } from "next/navigation";
import { availableLocales, isLocale } from "@/lib/i18n/config";
import { getContent } from "@/lib/content";
import { SiteHeader } from "@/components/organisms/site-header";
import { SiteFooter } from "@/components/organisms/site-footer";

export function generateStaticParams() {
  return availableLocales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || !availableLocales.includes(locale)) {
    notFound();
  }

  const content = getContent(locale);

  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader
        locale={locale}
        projectName={content.meta.projectName}
        nav={content.nav}
      />
      <main className="flex-1">{children}</main>
      <SiteFooter
        updatedAt={content.meta.updatedAt}
        note={content.common.footerNote}
      />
    </div>
  );
}
