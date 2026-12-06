/**
 * Content for the home page, laid out like the Stitch v5 "Editorial" design.
 * Every fact here matches Kaushal's Dec 2026 resume (and LinkedIn where the resume is silent).
 */
import { site } from "./site";

export const voiceIntro = {
  src: "/greeting.mp3",
  /** Shown before the file's metadata loads. */
  fallbackDuration: "0:58",
  title: "Hear me in 58 seconds",
  hint: "A quick intro in my own voice",
};

export const hero = {
  availability: "Open to SDE-2 roles",
  eyebrow: `${site.name} · Full-Stack Software Engineer · ${site.employer}`,
  headline: "I build production web apps for Citi Bank and Marriott.",
  lead:
    "Full-stack engineer with 3.5+ years across React, Angular, TypeScript, React Native and Python/FastAPI. Recently I have been building LLM features (RAG, tool calling, agents) into enterprise workflows.",
  facts: [
    { icon: "pin", text: "Bengaluru, India" },
    { icon: "clock", text: "60-day notice · can join in 30–45 days" },
    { icon: "briefcase", text: "3.5+ years" },
    { icon: "grad", text: "B.Tech CS, LPU 2023" },
    { icon: "verified", text: "3 awards · 5 certifications" },
  ],
  clients: "Citi Bank · Marriott International (HashedIn by Deloitte) · Colina Insurance (Damco Solutions)",
  awards: ["Deloitte Excellence Award ×2", "Rising Star Award, HashedIn by Deloitte"],
};

export type GlanceCard = { id: string; icon: string; label: string; value: string };

export const glance: GlanceCard[] = [
  { id: "role", icon: "id", label: "Current role", value: "Software Engineer I, HashedIn by Deloitte, since Jul 2024" },
  { id: "clients", icon: "building", label: "Clients", value: "Citi Bank (Aug 2024 – Feb 2026), Marriott International (Mar – Nov 2026)" },
  { id: "stack", icon: "layers", label: "Stack", value: "React, Angular, TypeScript, React Native, Python/FastAPI, PostgreSQL" },
  { id: "genai", icon: "sparkles", label: "GenAI", value: "RAG, LLM tool calling, AI agents, guardrails, prompt caching" },
  {
    id: "certs",
    icon: "verified",
    label: "Certifications",
    value:
      "AWS Certified Developer – Associate; AWS Certified Cloud Practitioner; Claude Certified Architect – Foundations; Claude Certified Developer – Foundations; JavaScript Security Specialization (Coursera)",
  },
  { id: "edu", icon: "grad", label: "Education", value: "B.Tech Computer Science, Lovely Professional University (2019 – 2023)" },
];

export const featuredProject = {
  label: "Featured project",
  title: "Incident management platform · Marriott International (Mar – Nov 2026)",
  body:
    "Built the Coordinator dashboard from scratch across the React/TypeScript front end and Python/FastAPI back end, integrated with ServiceNow. Added AI insights using RAG and an AI agent chat that updates incidents through LLM tool calling, with guardrails and cost tracking.",
  award: "Deloitte Excellence Award · Jun 2026",
  tech: "React · TypeScript · FastAPI · RAG",
  href: "/work/marriott",
};

export type Outcome = { id: string; metric: string; accent: boolean; body: string; tags: string[]; href?: string };

export const outcomes: Outcome[] = [
  {
    id: "lcp",
    metric: "~13–14s → ~5.8s",
    accent: true,
    body: "Largest Contentful Paint on the Marriott incident platform, via code splitting, lazy loading and asset optimisation.",
    tags: ["Marriott", "Core Web Vitals"],
    href: "/work/marriott",
  },
  {
    id: "qa",
    metric: "70% less manual QA",
    accent: false,
    body: "AI-assisted Python/React tool that auto-matches Citi Bank inbound and outbound trades. Rising Star Award, May 2025.",
    tags: ["Citi Bank", "Python", "React"],
    href: "/work/citi",
  },
  {
    id: "releases",
    metric: "2 production releases led",
    accent: false,
    body: "First owner for Citi Bank releases; wrote runbooks and trained the team and 50+ interns. Deloitte Excellence Award, Jan 2026.",
    tags: ["Citi Bank", "CI/CD"],
    href: "/work/citi",
  },
  {
    id: "defects",
    metric: "180+ defects resolved",
    accent: true,
    body: "UI and API integration issues across development and UAT on the Colina Insurance React Native app.",
    tags: ["Damco", "React Native"],
    href: "/work/colina",
  },
];

export type CareerEntry = {
  id: string;
  dates: string;
  title: string;
  summary: string;
  current?: boolean;
  links?: { label: string; href: string }[];
};

export const career: CareerEntry[] = [
  {
    id: "hashedin",
    dates: "Jul 2024 – Present",
    title: "Software Engineer I, HashedIn by Deloitte",
    summary: "Marriott incident management platform (2026); Citi Bank trade-settlement application (2024 – 2026).",
    current: true,
    links: [
      { label: "Marriott case study", href: "/work/marriott" },
      { label: "Citi Bank case study", href: "/work/citi" },
    ],
  },
  {
    id: "huntsjob",
    dates: "Mar 2024 – Jun 2024",
    title: "Software Consultant, Huntsjob",
    summary: "React Native app for Android and iOS with Firebase push notifications; managed the Google Play release.",
  },
  {
    id: "damco",
    dates: "Jan 2023 – Feb 2024",
    title: "Software Engineer Trainee, Damco Solutions",
    summary: "Worked on 3 apps; main project: Colina Insurance React Native app, released on the App Store and Google Play.",
    links: [{ label: "Colina Insurance case study", href: "/work/colina" }],
  },
];

export const skills: { id: string; label: string; primary: string[]; rest: string[] }[] = [
  { id: "fe", label: "Frontend & Mobile", primary: ["React", "Angular", "React Native"], rest: ["TypeScript", "RxJS", "NgRx", "Redux Toolkit", "Tailwind"] },
  { id: "be", label: "Backend", primary: ["Python", "FastAPI"], rest: ["PostgreSQL", "Kafka", "Airflow", "REST APIs"] },
  { id: "ai", label: "GenAI", primary: ["RAG"], rest: ["Vector DBs", "Tool calling", "AI agents", "Guardrails"] },
  { id: "ops", label: "Cloud & DevOps", primary: ["AWS"], rest: ["Docker", "Kubernetes", "OpenShift", "Helm", "Harness"] },
];
