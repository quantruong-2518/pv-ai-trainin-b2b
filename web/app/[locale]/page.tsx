import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/config";
import { getContent } from "@/lib/content";
import { PageIntro } from "@/components/organisms/page-intro";
import { Section } from "@/components/organisms/section";
import { Panel } from "@/components/molecules/panel";
import { Stat } from "@/components/atoms/stat";
import { KeyValue } from "@/components/atoms/key-value";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { title: getContent(locale as Locale).overview.eyebrow };
}

export default async function OverviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const c = getContent(locale as Locale).overview;
  const disclaimer = getContent(locale as Locale).meta.disclaimer;

  return (
    <>
      <PageIntro eyebrow={c.eyebrow} title={c.title} lead={c.lead} />

      <Section>
        <div className="grid grid-cols-2 gap-6 rounded-xl bg-muted/40 p-6 sm:grid-cols-4 sm:gap-8">
          {c.stats.map((s) => (
            <Stat key={s.label} value={s.value} label={s.label} hint={s.hint} />
          ))}
        </div>

        <p className="mt-8 border-l-2 border-foreground pl-4 text-lg font-medium leading-relaxed text-foreground">
          {c.goal}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {disclaimer}
        </p>
      </Section>

      <Section heading={c.icpTitle}>
        <div className="grid gap-4 sm:grid-cols-2">
          {c.icp.map((p) => (
            <Panel key={p.name} className="space-y-2">
              <h3 className="font-semibold tracking-tight text-foreground">
                {p.name}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {p.detail}
              </p>
            </Panel>
          ))}
        </div>
        <p className="mt-6 text-sm font-medium text-foreground">{c.principle}</p>
      </Section>

      <Section heading={c.hypothesesTitle} lead={c.hypothesesLead}>
        <div className="space-y-3">
          {c.hypotheses.map((h) => (
            <Panel
              key={h.id}
              className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6"
            >
              <div className="flex items-center gap-3 sm:w-36 sm:flex-col sm:items-start">
                <span className="font-mono text-base font-semibold text-foreground">
                  {h.id}
                </span>
                <span className="text-xs text-muted-foreground">{h.owner}</span>
              </div>
              <div className="flex-1 space-y-4">
                <p className="font-medium leading-relaxed text-foreground">
                  {h.statement}
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <KeyValue label="Chỉ số kiểm chứng" value={h.metric} />
                  <KeyValue label="Ngưỡng chấp nhận" value={h.threshold} />
                </div>
              </div>
            </Panel>
          ))}
        </div>
      </Section>
    </>
  );
}
