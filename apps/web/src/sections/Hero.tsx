import { motion, useReducedMotion } from "framer-motion";
import { site } from "../content/site";
import { heroMetrics } from "../content/telemetry";
import { AudioIntro } from "../components/AudioIntro";
import { downloadResume } from "../lib/downloadResume";
export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay:number)=> reduce?{}:{initial:{opacity:0,y:28},animate:{opacity:1,y:0},transition:{duration:0.8,delay,ease:[0.22,1,0.36,1]}};
  return (
    <section id="overview" aria-labelledby="hero-title" className="shell pb-14 pt-10 md:pb-28 md:pt-24">
      <motion.p {...rise(0)} className="kicker">{site.name} — {site.role}, {site.employer} · {site.location}</motion.p>
      <div className="mt-8 grid gap-12 md:mt-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          <motion.h1 {...rise(0.06)} id="hero-title" className="display-huge text-text-primary">
            Software,<br/>composed with<br/><em className="text-t-lime">intent.</em>
          </motion.h1>
          <motion.p {...rise(0.16)} className="lede mt-10 max-w-xl">
            I&apos;m Kaushal Kumar, a full-stack &amp; GenAI engineer with {site.years} years shipping
            React/TypeScript frontends, Python/FastAPI backends and production GenAI — RAG, agents,
            MCP and LangGraph — for banking and hospitality enterprises. Read less, learn more.
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a href="#impact" className="btn-ink">See selected work <span aria-hidden="true">↓</span></a>
            <a href="#services" className="btn-accent">Hire me for a project</a>
            <button type="button" onClick={()=>void downloadResume()} className="link-line inline-flex min-h-[44px] items-center justify-center text-sm text-text-primary sm:justify-start">Download résumé</button>
          </motion.div>
          <motion.p {...rise(0.3)} className="mt-10 max-w-xl text-sm leading-relaxed text-text-muted">
            For recruiters: full-stack, GenAI and forward-deployed roles. For clients: select
            freelance builds, shipped end to end. One standard either way — production.
          </motion.p>
        </div>
        <motion.figure {...rise(0.2)} className="lg:col-span-4 lg:pt-24">
          <div className="portrait-frame">
            <img src={site.headshotSrc} alt={`${site.name}, Full-Stack and GenAI Engineer`}
              className="aspect-[4/5] w-full object-cover grayscale-[15%]" loading="eager" fetchPriority="high" decoding="async" width={640} height={800}/>
          </div>
          <figcaption className="mt-5 flex items-baseline justify-between text-sm text-text-muted">
            <span className="font-display italic text-text-secondary">{site.name}</span><span>Bengaluru, India</span>
          </figcaption>
          <div className="mt-6"><AudioIntro/></div>
        </motion.figure>
      </div>
      <motion.ul {...rise(0.36)} aria-label="Key metrics"
        className="mt-14 grid grid-cols-2 gap-x-5 gap-y-8 md:mt-20 md:gap-x-8 md:gap-y-10 border-t border-border-strong pt-10 md:grid-cols-5">
        {heroMetrics.map((m,i)=>(
          <li key={m.label}>
            <span className="font-display text-sm italic text-t-lime">{String(i+1).padStart(2,"0")}</span>
            <div className="display-md mt-2 text-text-primary">{m.value}</div>
            <div className="mt-1 text-sm font-medium text-text-secondary">{m.label}</div>
            <div className="text-sm text-text-muted">{m.note}</div>
          </li>))}
      </motion.ul>
    </section>
  );
}
