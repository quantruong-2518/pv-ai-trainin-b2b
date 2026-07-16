import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/config";
import { getContent } from "@/lib/content";
import { PageIntro } from "@/components/organisms/page-intro";
import { Section } from "@/components/organisms/section";
import { Panel } from "@/components/molecules/panel";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { title: getContent(locale as Locale).program.eyebrow };
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const c = getContent(locale as Locale).program;

  return (
    <>
      <PageIntro eyebrow={c.eyebrow} title={c.title} lead={c.lead} />

      <Section heading={c.mapTitle} lead={c.mapLead}>
        <Accordion
          multiple={false}
          defaultValue={["l1"]}
          className="rounded-xl bg-muted/40 px-5 sm:px-6"
        >
          {c.levels.map((lv) => (
            <AccordionItem key={lv.level} value={`l${lv.level}`}>
              <AccordionTrigger>
                <span className="flex items-center gap-3">
                  <span className="flex size-6 items-center justify-center rounded-full bg-foreground font-mono text-xs font-semibold text-background">
                    {lv.level}
                  </span>
                  <span className="text-[15px] font-semibold text-foreground">
                    {lv.name}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 pl-9">
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-background px-2 py-0.5 text-muted-foreground">
                      {lv.frameworks}
                    </span>
                    <span className="rounded-full bg-foreground px-2 py-0.5 font-medium text-background">
                      Tầng: {lv.ladder}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {lv.outcomes.map((o, i) => (
                      <li
                        key={i}
                        className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span aria-hidden className="text-foreground">
                          —
                        </span>
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      <Section heading={c.ladderTitle} lead={c.ladderLead}>
        <div className="grid gap-4 md:grid-cols-3">
          {c.ladder.map((t, i) => (
            <Panel key={t.tier} className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-muted-foreground">
                  {i + 1}
                </span>
                <h3 className="font-semibold tracking-tight text-foreground">
                  {t.tier}
                </h3>
              </div>
              <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {t.levels}
              </span>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t.desc}
              </p>
            </Panel>
          ))}
        </div>
      </Section>

      <Section heading={c.useCaseTitle} lead={c.useCaseLead}>
        <div className="grid gap-4 md:grid-cols-3">
          {c.useCases.map((u) => (
            <Panel key={u.rank} className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground">
                  #{u.rank}
                </span>
                <span className="rounded-full bg-foreground px-2 py-0.5 font-mono text-xs font-semibold text-background">
                  {u.score} điểm
                </span>
              </div>
              <h3 className="font-semibold leading-snug tracking-tight text-foreground">
                {u.name}
              </h3>
              <div className="font-mono text-xs text-muted-foreground">
                {u.opex}
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {u.note}
              </p>
            </Panel>
          ))}
        </div>
      </Section>
    </>
  );
}
