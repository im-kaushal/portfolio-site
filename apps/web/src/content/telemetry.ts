/**
 * Content for the "Obsidian Telemetry" home page (Stitch board redesign).
 * Facts come from site.ts; this file only shapes them for the new sections.
 */

export type Tone = "lime" | "cyan" | "emerald" | "amber" | "indigo" | "crimson" | "muted";

/** Tailwind text/bg/border classes per telemetry tone (kept static so Tailwind can see them). */
export const toneText: Record<Tone, string> = {
  lime: "text-t-lime",
  cyan: "text-t-cyan",
  emerald: "text-t-emerald",
  amber: "text-t-amber",
  indigo: "text-t-indigo",
  crimson: "text-t-crimson",
  muted: "text-text-primary",
};

export const toneDot: Record<Tone, string> = {
  lime: "bg-t-lime",
  cyan: "bg-t-cyan",
  emerald: "bg-t-emerald",
  amber: "bg-t-amber",
  indigo: "bg-t-indigo",
  crimson: "bg-t-crimson",
  muted: "bg-text-secondary",
};

export const toneChip: Record<Tone, string> = {
  lime: "text-t-lime border-t-lime/30 bg-t-lime/5",
  cyan: "text-t-cyan border-t-cyan/30 bg-t-cyan/5",
  emerald: "text-t-emerald border-t-emerald/30 bg-t-emerald/5",
  amber: "text-t-amber border-t-amber/30 bg-t-amber/5",
  indigo: "text-t-indigo border-t-indigo/30 bg-t-indigo/5",
  crimson: "text-t-crimson border-t-crimson/30 bg-t-crimson/5",
  muted: "text-text-secondary border-border-strong bg-raised",
};

export type ImpactCard = {
  id: string;
  sector: string;
  sectorTone: Tone;
  tag: string;
  title: string;
  body: string;
  metric: string;
  metricTone: Tone;
  metricLabel: string;
  metricAside: string;
  stack: string[];
  highlight?: boolean;
  caseStudy?: string;
};

export const impactMatrix: ImpactCard[] = [
  {
    id: "marriott",
    sector: "Marriott",
    sectorTone: "lime",
    tag: "Incident management",
    title: "Coordinator Dashboard, built end to end",
    body: "Built the Coordinator dashboard from scratch across a React/TypeScript frontend and a Python/FastAPI + PostgreSQL backend integrated with ServiceNow.",
    metric: "~13–14s → 5.8s",
    metricTone: "lime",
    metricLabel: "Largest Contentful Paint",
    metricAside: "Code splitting & lazy loading",
    stack: ["React", "FastAPI", "PostgreSQL"],
    caseStudy: "marriott",
  },
  {
    id: "marriott-ai",
    sector: "Marriott",
    sectorTone: "indigo",
    tag: "GenAI in production",
    title: "AI Insights & Incident Agent",
    body: "RAG-based AI Insights for SERs, a Contact Requester workflow that drafts emails for review, and an agent chat that updates incidents through ServiceNow with tool calling.",
    metric: "RAG + Agents",
    metricTone: "indigo",
    metricLabel: "Guardrails & cost tracking",
    metricAside: "Prompt caching",
    stack: ["LLM APIs", "RAG", "Tool Calling"],
    caseStudy: "marriott",
  },
  {
    id: "qa-utility",
    sector: "Citi · Rising Star Award",
    sectorTone: "lime",
    tag: "QA automation",
    title: "Trade-Matching Utility",
    body: "Built an AI-assisted Python/React utility that auto-matches inbound and outbound trades for the QA team.",
    metric: "−70% Effort",
    metricTone: "lime",
    metricLabel: "Manual QA effort",
    metricAside: "Rising Star, May 2025",
    stack: ["Python", "React"],
    highlight: true,
  },
  {
    id: "citi",
    sector: "Citi",
    sectorTone: "cyan",
    tag: "Trade settlement",
    title: "Trade-Settlement Interfaces",
    body: "Angular and RxJS screens for exchange and clearing-house data flowing through Kafka, with bulk Excel processing in 1,000-row batches.",
    metric: "1,000-row",
    metricTone: "cyan",
    metricLabel: "Bulk Excel batches",
    metricAside: "Kafka · Airflow",
    stack: ["Angular", "RxJS", "Kafka"],
    caseStudy: "citi",
  },
  {
    id: "governance",
    sector: "Citi",
    sectorTone: "emerald",
    tag: "CI/CD & testing",
    title: "Pipeline Migration & BDD Tests",
    body: "Migrated CI/CD from Bitbucket and Jenkins/TeamCity to GitHub with Harness and uDeploy, and wrote Gherkin BDD scenarios run by post-deployment hooks.",
    metric: "2 Releases",
    metricTone: "emerald",
    metricLabel: "Led as first owner",
    metricAside: "Runbooks written",
    stack: ["Harness", "uDeploy", "Gherkin"],
  },
  {
    id: "damco",
    sector: "Colina Insurance",
    sectorTone: "muted",
    tag: "iOS / Android",
    title: "Insurance Mobile App",
    body: "React Native features with Redux Toolkit, Firebase authentication, JWT and offline data sync, released on the App Store and Google Play.",
    metric: "180+ Fixed",
    metricTone: "muted",
    metricLabel: "UI & API defects",
    metricAside: "Dev & UAT",
    stack: ["React Native", "Redux Toolkit", "Firebase"],
    caseStudy: "colina",
  },
];

export type StackTile = { meta: string; metaTone: Tone; name: string; detail: string; icon: string; featured?: boolean };

export const stackArsenal: StackTile[] = [
  { meta: "GenAI / LLM", metaTone: "lime", name: "Claude Certified", detail: "Developer & Architect", icon: "spark", featured: true },
  { meta: "Core", metaTone: "cyan", name: "React", detail: "Marriott Coordinator dashboard", icon: "atom" },
  { meta: "Typed", metaTone: "cyan", name: "TypeScript", detail: "Frontend and mobile", icon: "code" },
  { meta: "Enterprise", metaTone: "crimson", name: "Angular", detail: "Citi settlement screens, RxJS", icon: "layers" },
  { meta: "Backend", metaTone: "amber", name: "Python & FastAPI", detail: "REST APIs, Airflow DAGs", icon: "braces" },
  { meta: "Data", metaTone: "muted", name: "PostgreSQL", detail: "Incident platform backend", icon: "stack" },
  { meta: "AI", metaTone: "indigo", name: "RAG & Agents", detail: "Tool calling, guardrails", icon: "network" },
  { meta: "Mobile", metaTone: "emerald", name: "React Native", detail: "App Store & Google Play", icon: "phone" },
  { meta: "Streaming", metaTone: "cyan", name: "Apache Kafka", detail: "Producers & consumers", icon: "sync" },
  { meta: "State", metaTone: "indigo", name: "Redux Toolkit", detail: "With TanStack Query", icon: "tree" },
  { meta: "Cloud", metaTone: "amber", name: "AWS Certified", detail: "Developer Associate", icon: "cloud" },
  { meta: "DevOps", metaTone: "emerald", name: "Harness & Helm", detail: "CI/CD, OpenShift", icon: "check" },
];
