// Mô hình nội dung của site — tách khỏi UI để dễ dịch sang ngôn ngữ khác.
// Mỗi ngôn ngữ export một object SiteContent cùng shape này.

export type AutomationLevel = "full" | "partial" | "none";
export type MetricStatus = "go" | "insufficient" | "pending";

export interface NavItem {
  slug: string; // "" = trang chủ
  label: string;
}

export interface Hypothesis {
  id: string; // H1..H5
  statement: string;
  metric: string;
  threshold: string;
  owner: string;
}

export interface Workstream {
  id: string; // WS1..WS7
  name: string;
  summary: string;
  automation: AutomationLevel;
  wave: string;
}

export interface Gate {
  id: string; // G1..G3
  when: string;
  question: string;
  output: string;
}

export interface TimelineRow {
  id: string;
  label: string;
  weeks: boolean[]; // 12 tuần, true = có hoạt động
}

export interface DashboardMetric {
  n: number;
  name: string;
  source: string;
  thresholdGo: string;
  status: MetricStatus;
  note: string;
}

export interface StatusItem {
  title: string;
  detail: string;
}

export interface NextStep {
  order: number;
  title: string;
  detail: string;
}

export interface CompetencyLevel {
  level: number;
  name: string;
  frameworks: string;
  ladder: string; // ánh xạ sang tầng dịch vụ
  outcomes: string[];
}

export interface UseCase {
  rank: number;
  name: string;
  score: string;
  opex: string;
  inBudget: boolean;
  note: string;
}

export interface Stat {
  value: string;
  label: string;
  hint: string;
}

export interface SiteContent {
  meta: {
    projectName: string;
    tagline: string;
    updatedAt: string;
    disclaimer: string;
  };
  nav: NavItem[];
  common: {
    sourceLabel: string;
    statusLabels: Record<MetricStatus, string>;
    automationLabels: Record<AutomationLevel, string>;
    langNote: string;
    footerNote: string;
  };
  overview: {
    eyebrow: string;
    title: string;
    lead: string;
    goal: string;
    stats: Stat[];
    icpTitle: string;
    icp: { name: string; detail: string }[];
    principle: string;
    hypothesesTitle: string;
    hypothesesLead: string;
    hypotheses: Hypothesis[];
  };
  roadmap: {
    eyebrow: string;
    title: string;
    lead: string;
    workstreamsTitle: string;
    workstreams: Workstream[];
    waveTitle: string;
    waveLead: string;
    waves: { id: string; title: string; detail: string }[];
    timelineTitle: string;
    timeline: TimelineRow[];
    gatesTitle: string;
    gates: Gate[];
  };
  status: {
    eyebrow: string;
    title: string;
    lead: string;
    verdictLabel: string;
    verdict: string;
    verdictNote: string;
    haveTitle: string;
    have: StatusItem[];
    missingTitle: string;
    missing: StatusItem[];
    dashboardTitle: string;
    dashboardLead: string;
    dashboard: DashboardMetric[];
    nextTitle: string;
    nextSteps: NextStep[];
  };
  program: {
    eyebrow: string;
    title: string;
    lead: string;
    mapTitle: string;
    mapLead: string;
    levels: CompetencyLevel[];
    ladderTitle: string;
    ladderLead: string;
    ladder: { tier: string; levels: string; desc: string }[];
    useCaseTitle: string;
    useCaseLead: string;
    useCases: UseCase[];
  };
}
