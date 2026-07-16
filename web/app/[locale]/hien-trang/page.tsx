import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/config";
import { getContent } from "@/lib/content";
import { PageIntro } from "@/components/organisms/page-intro";
import { Section } from "@/components/organisms/section";
import { Panel } from "@/components/molecules/panel";
import { DashboardTable } from "@/components/molecules/dashboard-table";
import { NumberedItem } from "@/components/molecules/numbered-item";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { title: getContent(locale as Locale).status.eyebrow };
}

export default async function StatusPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const root = getContent(locale as Locale);
  const c = root.status;
  const goCount = c.dashboard.filter((d) => d.status === "go").length;

  return (
    <>
      <PageIntro eyebrow={c.eyebrow} title={c.title} lead={c.lead} />

      <Section>
        <div className="rounded-xl bg-foreground p-6 text-background sm:p-8">
          <div className="text-xs font-medium uppercase tracking-[0.18em] text-background/60">
            {c.verdictLabel}
          </div>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {c.verdict}
            </span>
            <span className="font-mono text-sm text-background/70">
              {goCount}/{c.dashboard.length} chỉ số GO
            </span>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-background/80">
            {c.verdictNote}
          </p>
        </div>
      </Section>

      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          <Panel className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground">
              {c.haveTitle}
            </h3>
            <ul className="space-y-3">
              {c.have.map((it) => (
                <li key={it.title} className="flex gap-3">
                  <span className="mt-1 flex size-4 shrink-0 items-center justify-center rounded-full bg-foreground text-[10px] font-bold text-background">
                    ✓
                  </span>
                  <div>
                    <div className="text-sm font-medium text-foreground">
                      {it.title}
                    </div>
                    <div className="text-xs leading-relaxed text-muted-foreground">
                      {it.detail}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground">
              {c.missingTitle}
            </h3>
            <ul className="space-y-3">
              {c.missing.map((it) => (
                <li key={it.title} className="flex gap-3">
                  <span className="mt-1 size-4 shrink-0 rounded-full border border-dashed border-foreground/40" />
                  <div>
                    <div className="text-sm font-medium text-foreground">
                      {it.title}
                    </div>
                    <div className="text-xs leading-relaxed text-muted-foreground">
                      {it.detail}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </Section>

      <Section heading={c.dashboardTitle} lead={c.dashboardLead}>
        <Panel>
          <DashboardTable
            rows={c.dashboard}
            statusLabels={root.common.statusLabels}
          />
        </Panel>
      </Section>

      <Section heading={c.nextTitle}>
        <div className="space-y-5">
          {c.nextSteps.map((s) => (
            <NumberedItem
              key={s.order}
              order={s.order}
              title={s.title}
              detail={s.detail}
            />
          ))}
        </div>
      </Section>
    </>
  );
}
