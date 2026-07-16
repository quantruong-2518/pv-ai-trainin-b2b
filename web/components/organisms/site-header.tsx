import Link from "next/link";
import type { NavItem } from "@/lib/content/types";
import { NavLink } from "@/components/molecules/nav-link";
import { LocaleSwitcher } from "@/components/molecules/locale-switcher";

export function SiteHeader({
  locale,
  projectName,
  nav,
}: {
  locale: string;
  projectName: string;
  nav: NavItem[];
}) {
  const base = `/${locale}`;
  const href = (slug: string) => (slug ? `${base}/${slug}` : base);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={base}
          className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
        >
          <span className="inline-block size-2.5 rounded-sm bg-foreground" />
          {projectName}
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <NavLink key={item.slug} href={href(item.slug)}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <LocaleSwitcher current={locale} />
      </div>
      <nav className="flex items-center gap-1 overflow-x-auto border-t border-border/60 px-3 py-2 md:hidden">
        {nav.map((item) => (
          <NavLink key={item.slug} href={href(item.slug)}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
