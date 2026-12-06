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
  availability: "Open to SDE-2 & Senior Frontend roles",
  name: site.name,
  role: "Frontend & Mobile Software Engineer",
  employerLine: `Software Engineer at ${site.employer} · ${site.location}`,
  /** One sentence a recruiter can repeat to a hiring manager. */
  pitch:
    "I build fast, reliable websites and mobile apps for global banks and hotel brands, and I own features from the first design to the live release.",
  proof: [
    { icon: "bolt", text: "Made key enterprise pages load 35% faster" },
    { icon: "award", text: "Two Deloitte awards for owning delivery end to end" },
    { icon: "mobile", text: "3 apps shipped to the App Store and Google Play" },
  ],
};

export type SnapshotTile = {
  id: string;
  icon: string;
  label: string;
  value: string;
  note: string;
};

/** Six answers a recruiter looks for, in the order they usually look. */
export const snapshot: SnapshotTile[] = [
  {
    id: "experience",
    icon: "briefcase",
    label: "Experience",
    value: `${site.years} years`,
    note: "Building production web and mobile apps since 2023",
  },
  {
    id: "now",
    icon: "pin",
    label: "Right now",
    value: "HashedIn by Deloitte",
    note: "Software Engineer · Bengaluru · 60-day notice",
  },
  {
    id: "clients",
    icon: "layers",
    label: "Who I've built for",
    value: "Fortune 500 clients",
    note: "A global investment bank and a global hotel group",
  },
  {
    id: "skills",
    icon: "code",
    label: "What I build with",
    value: "React · Angular · React Native",
    note: "TypeScript, Next.js, AWS, automated testing",
  },
  {
    id: "review",
    icon: "spark",
    label: "Latest annual review",
    value: "Rated “Above”",
    note: "Above expectations in delivery, communication and expertise",
  },
  {
    id: "certs",
    icon: "shield",
    label: "Certified",
    value: "AWS ×2 · Claude ×2",
    note: "AWS Developer Associate, Claude Certified Architect",
  },
];
