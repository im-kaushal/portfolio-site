/**
 * Plain-English content for the recruiter-first hero and the "20-second snapshot".
 * Written for a non-technical reader: no jargon in the headline facts, numbers up front.
 * Facts come from site.ts, the public LinkedIn profile and the 2026 annual review.
 */
import { site } from "./site";

export const voiceIntro = {
  src: "/greeting.mp3",
  /** Shown before the file's metadata loads. */
  fallbackDuration: "0:58",
  label: "Hear a quick intro from me",
  hint: "In my own voice · under a minute",
};

export const recruiterHero = {
  availability: "Open to SDE-2 roles",
  name: site.name,
  role: "Full-Stack Software Engineer",
  employerLine: `Software Engineer I at ${site.employer} · ${site.location}`,
  /** One sentence a recruiter can repeat to a hiring manager. Every claim matches the resume. */
  pitch:
    "I build production web apps end to end, from React and Angular frontends to Python APIs. Most recently I built the Coordinator dashboard of Marriott's incident-management platform, including its LLM features.",
  proof: [
    { icon: "bolt", text: "Cut page load (LCP) on the Marriott dashboard from ~13–14 s to ~5.8 s" },
    { icon: "check", text: "Cut manual QA effort on a Citi project by 70% with an internal tool" },
    { icon: "award", text: "Two Deloitte Excellence Awards and a Rising Star Award" },
  ],
  stats: [
    { k: "Years", v: "3.5+" },
    { k: "Awards", v: "3" },
    { k: "Certifications", v: "5" },
  ],
};

export type SnapshotTile = {
  id: string;
  icon: string;
  label: string;
  value: string;
  note: string;
};

/** Six answers a recruiter looks for, in the order they usually look. Sourced from the resume. */
export const snapshot: SnapshotTile[] = [
  {
    id: "experience",
    icon: "briefcase",
    label: "Experience",
    value: `${site.years} years`,
    note: "Production web and mobile apps since 2023",
  },
  {
    id: "now",
    icon: "pin",
    label: "Right now",
    value: "HashedIn by Deloitte",
    note: "Software Engineer I since Jul 2024 · 60-day notice, can join in 30–45 days if needed",
  },
  {
    id: "clients",
    icon: "layers",
    label: "Who I've built for",
    value: "Citi · Marriott",
    note: "Plus Colina Insurance's mobile app, at Damco Solutions",
  },
  {
    id: "skills",
    icon: "code",
    label: "What I build with",
    value: "React · Angular · Python",
    note: "TypeScript, FastAPI, React Native, AWS, LLM APIs and RAG",
  },
  {
    id: "review",
    icon: "spark",
    label: "2026 annual review",
    value: "Rated “Above”",
    note: "Above expectations in delivery, communication and role expertise",
  },
  {
    id: "certs",
    icon: "shield",
    label: "Certified",
    value: "AWS ×2 · Claude ×2",
    note: "Plus JavaScript Security (Coursera / Infosec)",
  },
];
