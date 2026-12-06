import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "../content/site";
import { hero } from "../content/recruiter";
import { Icon } from "../components/telemetry/Icon";
import { VoiceIntro } from "../components/VoiceIntro";
import { Arrow, Scribble } from "../components/Scribble";
import { downloadResume } from "../lib/downloadResume";

/** Stitch v5 hero: serif headline and facts on the left, identity + voice intro cards on the right. */
const chip =
  "inline-flex items-center gap-2 rounded-full border border-border-strong bg-card px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-text-primary transition-colors hover:border-t-lime/60 hover:text-t-lime";

export function Hero() {
  const reduce = useReducedMotion();
  const [resumeState, setResumeState] = useState<"idle" | "downloading" | "success" | "error">("idle");
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.23, 1, 0.32, 1] },
        };

  return (
    <section id="overview" aria-labelledby="hero-title" className="mx-auto w-full max-w-page px-6 pt-14 md:px-12 md:pt-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left */}
        <div className="min-w-0 lg:col-span-7">
          <motion.p
            {...rise(0)}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-card px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary"
          >
            <span className="h-2 w-2 rounded-full bg-t-emerald" />
            {hero.availability}
          </motion.p>
          <motion.p {...rise(0.04)} className="eyebrow mt-7">
            {hero.eyebrow}
          </motion.p>
          <motion.h1
            {...rise(0.08)}
            id="hero-title"
            className="mt-4 font-display text-[52px] leading-[1.02] tracking-[-0.02em] text-text-primary sm:text-[64px] lg:text-[80px]"
          >
            {hero.headline}
          </motion.h1>
          <motion.p {...rise(0.12)} className="mt-7 max-w-[600px] text-lg leading-relaxed text-text-secondary">
            {hero.lead}
          </motion.p>

          <motion.div {...rise(0.16)} className="mt-9 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
            <a
              href={`mailto:${site.publicEmail}`}
              className="inline-flex items-center justify-center rounded-lg bg-t-lime px-6 py-3.5 text-base font-medium text-on-accent transition-colors hover:bg-amber-dim"
            >
              Email me
            </a>
            <button
              type="button"
              onClick={() => void downloadResume(undefined, setResumeState)}
              disabled={resumeState === "downloading"}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border-strong bg-card px-4 py-3.5 text-base font-medium text-text-primary whitespace-nowrap transition-colors hover:border-t-lime/50 disabled:opacity-70 sm:px-6"
            >
              <Icon name={resumeState === "success" ? "check" : "download"} className="h-4 w-4" />
              {resumeState === "downloading" ? "Downloading…" : resumeState === "success" ? "Resume saved" : (<><span className="sm:hidden">Resume (PDF)</span><span className="hidden sm:inline">Download resume (PDF)</span></>)}
            </button>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-2 inline-flex items-center gap-2 px-1 py-3 text-base font-medium text-t-lime sm:px-4 sm:text-text-primary sm:hover:text-t-lime"
            >
              <Icon name="linkedin" className="h-4 w-4" /> View LinkedIn
            </a>
          </motion.div>
          <motion.p {...rise(0.18)} className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] text-text-secondary">
            <a href={`mailto:${site.publicEmail}`} className="inline-flex items-center gap-2 hover:text-t-lime">
              <Icon name="mail" className="h-4 w-4 text-t-lime" /> {site.publicEmail}
            </a>
            <a href={site.whatsappLinks.recruiter} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-t-lime">
              <Icon name="chat" className="h-4 w-4 text-t-emerald" /> WhatsApp · {site.phoneDisplay}
            </a>
          </motion.p>

          <motion.ul
            {...rise(0.2)}
            aria-label="Quick facts"
            className="mt-9 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border-strong/70 pt-6 text-[15px] text-text-secondary sm:flex sm:flex-wrap sm:gap-x-7"
          >
            {hero.facts.map((f) => (
              <li key={f.text} className="flex items-start gap-2">
                <Icon name={f.icon} className="mt-0.5 h-[18px] w-[18px] shrink-0 text-t-lime" />
                {f.text}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Right: identity + voice intro */}
        <motion.div {...rise(0.12)} className="relative min-w-0 lg:col-span-5 lg:pt-16">
          <div className="card-elevation flex items-center gap-4 p-5">
            <img
              src={site.headshotSrc}
              alt={`Portrait of ${site.name}`}
              width={64}
              height={64}
              className="h-16 w-16 shrink-0 rounded-full border border-border-strong object-cover"
            />
            <div className="min-w-0">
              <p className="text-2xl font-medium text-text-primary">{site.name}</p>
              <p className="mt-0.5 font-mono text-[12px] uppercase tracking-[0.14em] text-text-muted">Bengaluru · IST</p>
            </div>
          </div>

          {/* Handwritten pointer to the voice intro */}
          <div aria-hidden="true" className="relative my-4 flex items-end gap-2 pl-1 lg:my-0 lg:block lg:h-0">
            <Arrow dir="down" className="h-10 w-7 shrink-0 text-t-lime lg:hidden" />
            <Scribble className="-rotate-3 lg:absolute lg:-top-[132px] lg:right-0 lg:whitespace-nowrap">
              Hear me out to know me quickly!
            </Scribble>
            <svg
              viewBox="0 0 60 190"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="absolute -left-12 -top-[118px] hidden h-[190px] w-[60px] text-t-lime lg:block"
            >
              <path d="M30 4 C 4 40, 2 120, 44 170" />
              <path d="M30 166 L46 172 L44 154" />
            </svg>
          </div>

          <VoiceIntro className="lg:mt-5" />
        </motion.div>
      </div>

      {/* Client work strip */}
      <div className="mt-16 grid gap-6 border-y border-border-strong/70 py-8 md:grid-cols-2 md:items-center">
        <div>
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-text-muted">Client work</p>
          <p className="mt-3 text-[17px] text-text-secondary">{hero.clients}</p>
        </div>
        <ul className="flex flex-wrap gap-2 md:justify-start" aria-label="Awards">
          <li>
            <a href="#kind-words" className={chip}>
              <Icon name="spark" className="h-3.5 w-3.5 text-t-lime" />
              Rated “Above” · 2026 review
            </a>
          </li>
          {hero.awards.map((a) => (
            <li key={a}>
              <a href="#awards" className={chip}>
                <Icon name="verified" className="h-3.5 w-3.5 text-t-lime" />
                {a}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
