import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/config";
import { getContent } from "@/lib/content";
import { PageIntro } from "@/components/organisms/page-intro";
import { Section } from "@/components/organisms/section";
import { Panel } from "@/components/molecules/panel";
import { AutomationTag } from "@/components/molecules/automation-tag";
import { TimelineGrid } from "@/components/molecules/timeline-grid";
import { KeyValue } from "@/components/atoms/key-value";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { title: getContent(locale as Locale).roadmap.eyebrow };
}

export default async function RoadmapPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const root = getContent(locale as Locale);
  const c = root.roadmap;
  const autoLabels = root.common.automationLabels;

  return (
    <>
      <PageIntro eyebrow={c.eyebrow} title={c.title} lead={c.lead} />

      <Section heading={c.workstreamsTitle}>
        <div className="grid gap-4 sm:grid-cols-2">
          {c.workstreams.map((ws) => (
            <Panel key={ws.id} className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-sm font-semibold text-foreground">
                  {ws.id}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">{ws.wave}</span>
                  <AutomationTag
                    level={ws.automation}
                    label={autoLabels[ws.automation]}
                  />
                </div>
              </div>
              <h3 className="font-semibold leading-snug tracking-tight text-foreground">
                {ws.name}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {ws.summary}
              </p>
            </Panel>
          ))}
        </div>
      </Section>

      <Section heading={c.waveTitle} lead={c.waveLead}>
        <ol className="grid gap-3 lg:grid-cols-5">
          {c.waves.map((w, i) => (
            <li key={w.id}>
              <Panel className="flex h-full flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex size-6 items-center justify-center rounded-full bg-foreground font-mono text-xs font-semibold text-background">
                    {i + 1}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {w.id}
                  </span>
                </div>
                <h3 className="text-sm font-semibold tracking-tight text-foreground">
                  {w.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {w.detail}
                </p>
              </Panel>
            </li>
          ))}
        </ol>
      </Section>

      <Section heading={c.timelineTitle}>
        <Panel>
          <TimelineGrid rows={c.timeline} />
        </Panel>
      </Section>

      <Section heading={c.gatesTitle}>
        <div className="grid gap-4 md:grid-cols-3">
          {c.gates.map((g) => (
            <Panel key={g.id} className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-lg font-semibold text-foreground">
                  {g.id}
                </span>
                <span className="text-xs text-muted-foreground">{g.when}</span>
              </div>
              <p className="font-medium leading-relaxed text-foreground">
                {g.question}
              </p>
              <KeyValue label="Kết quả" value={g.output} />
            </Panel>
          ))}
        </div>
      </Section>
    </>
  );
}
