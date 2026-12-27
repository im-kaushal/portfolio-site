import { motion, useReducedMotion } from "framer-motion";
import { site } from "../content/site";
import { heroMetrics } from "../content/telemetry";
import { AudioIntro } from "../components/AudioIntro";
import { downloadResume } from "../lib/downloadResume";

export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] } };

  return (
    <section id="overview" aria-labelledby="hero-title" className="mx-auto w-full max-w-shell px-4 pb-16 pt-12 md:px-12 md:pb-24 md:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p {...rise(0)} className="section-label">
            {site.name} · {site.location}
          </motion.p>
          <motion.h1 {...rise(0.05)} id="hero-title" className="mt-5 font-display text-[42px] font-medium leading-[1.05] tracking-tight text-text-primary md:text-[68px]">
            Full-stack &amp; GenAI engineering, <em className="text-t-lime">quietly excellent.</em>
          </motion.h1>
          <motion.p {...rise(0.12)} className="mt-6 max-w-2xl text-lg leading-relaxed text-text-secondary">
            I&apos;m a Software Engineer at {site.employer} with {site.years} years shipping React/TypeScript
            frontends, Python/FastAPI backends and production GenAI — RAG, agents, MCP and LangGraph — for
            banking and hospitality enterprises. Read less, learn more.
          </motion.p>
          <motion.div {...rise(0.18)} className="mt-8 flex flex-wrap gap-3">
            <a href="#impact" className="rounded-full bg-t-lime px-6 py-3 text-sm font-semibold text-on-accent transition hover:opacity-90">
              See the work
            </a>
            <button type="button" onClick={() => void downloadResume()} className="rounded-full border border-border-strong px-6 py-3 text-sm font-semibold text-text-primary transition hover:border-t-lime">
              Download résumé
            </button>
            <a href="#services" className="rounded-full px-2 py-3 text-sm font-semibold text-text-secondary underline decoration-t-lime decoration-2 underline-offset-4 hover:text-text-primary">
              Hire me for a project
            </a>
          </motion.div>
          <motion.div {...rise(0.24)} className="mt-10 max-w-xl">
            <AudioIntro />
          </motion.div>
        </div>
        <motion.figure {...rise(0.15)} className="lg:col-span-5">
          <div className="overflow-hidden rounded-[28px] border border-border-subtle shadow-card">
            <img src={site.headshotSrc} alt={`${site.name}, Full-Stack and GenAI Engineer`} className="aspect-[4/5] w-full object-cover" loading="eager" />
          </div>
          <figcaption className="mt-3 text-center text-sm italic text-text-muted">
            {site.role}, {site.employer} · Bengaluru
          </figcaption>
        </motion.figure>
      </div>

      <motion.ul {...rise(0.3)} className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-border-subtle pt-10 sm:grid-cols-3 xl:grid-cols-5" aria-label="Key metrics">
        {heroMetrics.map((m) => (
          <li key={m.label}>
            <div className="font-display text-4xl text-text-primary">{m.value}</div>
            <div className="mt-1 text-sm font-medium text-text-secondary">{m.label}</div>
            <div className="text-sm text-text-muted">{m.note}</div>
          </li>
        ))}
      </motion.ul>
    </section>
  );
}
