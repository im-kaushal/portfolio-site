import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Contact } from "../sections/Contact";
import { Hero } from "../sections/Hero";
import { ImpactMatrix } from "../sections/ImpactMatrix";
import { KindWords } from "../sections/KindWords";
import { Services } from "../sections/Services";
import { Reveal } from "../components/ui/Chapter";
import { impact } from "../content/site";
import { usePageSeo } from "../lib/seo";

// Short-scan landing (27 Dec 2026, Kaushal's correction: the old landing
// dumped every chapter into one long scroll). Home is now a 30-second
// recruiter scan + freelance path: hero (audio intro, dual CTA) → selected
// work → services → manager appreciations/Spot Award → proof strip →
// explore index → contact. Full detail
// lives on /profile and /craft; nothing was deleted.
const disciplines = ["GenAI", "RAG", "MCP", "Agents", "React", "TypeScript", "Python", "FastAPI", "LangGraph", "Kafka", "React Native", "Angular"];
function Ticker() {
  const row = (hidden: boolean) => (
    <span className="inline-flex items-center" aria-hidden={hidden || undefined}>
      {disciplines.map((d) => (
        <span key={d} className="inline-flex items-center">
          <span className="px-6 font-display text-xl italic text-text-secondary md:text-2xl">{d}</span>
          <span className="text-t-lime" aria-hidden="true">✦</span>
        </span>))}
    </span>);
  return (<div className="ticker" aria-label="Disciplines"><div className="ticker-track">{row(false)}{row(true)}</div></div>);
}

const explore = [
  { to: "/profile", label: "Full profile", note: "Experience, stack, awards, kind words, education" },
  { to: "/craft", label: "Craft", note: "Workspace inspector and the interactive terminal" },
  { to: "/blog", label: "Writing", note: "Notes on GenAI, performance and enterprise frontends" },
  { to: "/profile#builds", label: "Builds", note: "Personal projects and experiments" },
];

function ProofAndExplore() {
  return (
    <section aria-label="Proof and further reading" className="shell chapter">
      <Reveal>
        <p className="kicker"><span className="no">04</span> Proof, briefly</p>
        <ul aria-label="Measured outcomes" className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-border-strong pt-10 md:grid-cols-4">
          {impact.slice(0, 4).map((m) => (
            <li key={m.id}>
              <div className="display-md text-t-lime">{m.readout}</div>
              <div className="mt-1 text-sm font-medium text-text-secondary">{m.label}</div>
              <div className="text-sm text-text-muted">{m.note}</div>
            </li>))}
        </ul>
      </Reveal>
      <Reveal>
        <h2 className="kicker mt-20"><span className="no">05</span> Go deeper</h2>
        <div className="mt-6">
          {explore.map((e, i) => (
            <Link key={e.to} to={e.to} className="index-row group md:grid-cols-12 md:items-baseline" aria-label={`${e.label}: ${e.note}`}>
              <span className="font-display text-lg italic text-t-lime md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <span className="display-md text-text-primary transition group-hover:text-t-lime md:col-span-4">{e.label}</span>
              <span className="leading-relaxed text-text-secondary md:col-span-6">{e.note}</span>
              <span className="font-display text-2xl text-text-muted transition group-hover:translate-x-1 group-hover:text-t-lime md:col-span-1 md:text-right" aria-hidden="true">→</span>
            </Link>))}
        </div>
      </Reveal>
    </section>
  );
}

export function HomePage() {
  usePageSeo(
    "Kaushal Kumar — Software Engineer in Bengaluru | Full-Stack, Frontend, Backend & GenAI",
    "Kaushal Kumar is a software engineer in Bengaluru (Bangalore) with 4 years of enterprise experience: React/TypeScript frontend, Python/FastAPI backend, and production GenAI with RAG, MCP and LangGraph at HashedIn by Deloitte. Open to full-stack, GenAI, forward deployed and freelance work.",
    "/",
  );
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.replace("#", ""));
      if (el) { const t = setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100); return () => clearTimeout(t); }
    } else window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.hash, location.pathname]);
  return (
    <div className="w-full min-w-0">
      <Hero />
      <Ticker />
      <ImpactMatrix compact />
      <Services />
      {/* Impact appreciations stay on the landing per Kaushal (27 Dec):
          manager kind words + Deloitte Spot Award letter, prominent. */}
      <KindWords no="03" />
      <ProofAndExplore />
      <Contact />
    </div>
  );
}
