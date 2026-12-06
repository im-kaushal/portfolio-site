import { useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { site } from "../content/site";
import { recruiterHero } from "../content/recruiter";
import { Icon } from "../components/telemetry/Icon";
import { VoiceIntro } from "../components/VoiceIntro";
import { Arrow, Scribble } from "../components/Scribble";
import { downloadResume } from "../lib/downloadResume";

/**
 * Recruiter-first hero: who, what, proof and how to reach me, readable in under 20 seconds.
 * The right side is a layered "spatial" profile card (depth via perspective tilt and floating badges)
 * that holds the voice intro.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const [resumeState, setResumeState] = useState<"idle" | "downloading" | "success" | "error">("idle");

  // Pointer-driven tilt for the profile card.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 140, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 140, damping: 18 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.23, 1, 0.32, 1] },
        };

  const resumeLabel =
    resumeState === "downloading" ? "Downloading…" : resumeState === "success" ? "Resume saved" : "Download resume";

  return (
    <section
      id="overview"
      aria-labelledby="hero-title"
      className="hero-spatial relative mx-auto grid w-full max-w-shell grid-cols-1 items-center gap-10 px-4 pb-12 pt-8 md:px-12 md:pt-14 lg:grid-cols-12 lg:gap-12 lg:pb-16"
    >
      {/* Left: who, what, proof, actions */}
      <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
        <motion.p
          {...rise(0)}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-t-emerald/40 bg-t-emerald/10 px-3 py-1.5 text-xs font-medium text-t-emerald sm:text-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-t-emerald opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-t-emerald" />
          </span>
          {recruiterHero.availability}
        </motion.p>

        <motion.div {...rise(0.05)}>
          <h1 id="hero-title" className="font-display text-[44px] font-bold leading-[1.05] tracking-tight text-text-primary sm:text-6xl lg:text-[72px]">
            {recruiterHero.name}
          </h1>
          <p className="mt-3 font-display text-xl font-medium text-t-lime sm:text-2xl">{recruiterHero.role}</p>
          <p className="mt-1 text-sm text-text-muted sm:text-base">{recruiterHero.employerLine}</p>
        </motion.div>

        <motion.div {...rise(0.08)} className="lg:hidden">
          <div className="mb-1 flex items-end gap-1 pl-2" aria-hidden="true">
            <Scribble className="-rotate-2">Hear me out to know me quickly</Scribble>
            <Arrow dir="down" className="h-10 w-7 shrink-0 translate-y-3 text-t-amber" />
          </div>
          <VoiceIntro />
        </motion.div>

        <motion.p {...rise(0.1)} className="max-w-2xl text-lg leading-relaxed text-text-secondary md:text-xl">
          {recruiterHero.pitch}
        </motion.p>

        <motion.ul {...rise(0.15)} className="grid gap-2.5" aria-label="Highlights">
          {recruiterHero.proof.map((p) => (
            <li key={p.text} className="flex items-center gap-3 text-base text-text-primary">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-t-lime/30 bg-t-lime/10 text-t-lime">
                <Icon name={p.icon} className="h-4 w-4" />
              </span>
              {p.text}
            </li>
          ))}
        </motion.ul>

        <motion.div {...rise(0.2)} className="mt-1 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
          <button
            type="button"
            onClick={() => void downloadResume(undefined, setResumeState)}
            disabled={resumeState === "downloading"}
            className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-t-lime px-5 py-3 text-sm font-semibold text-on-accent shadow-glow transition-transform hover:-translate-y-0.5 disabled:opacity-70"
          >
            <Icon name={resumeState === "success" ? "check" : "download"} className="h-4 w-4" />
            {resumeLabel}
          </button>
          <a
            href={site.whatsappLinks.recruiter}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-strong bg-card px-4 sm:px-5 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-t-emerald/60"
          >
            <Icon name="chat" className="h-4 w-4 text-t-emerald" />
            WhatsApp
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-strong bg-card px-4 sm:px-5 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-t-cyan/60"
          >
            <Icon name="linkedin" className="h-4 w-4 text-t-cyan" />
            LinkedIn
          </a>
        </motion.div>
        <motion.p {...rise(0.22)} className="text-xs text-text-muted">
          Or email{" "}
          <a href={`mailto:${site.publicEmail}`} className="text-text-secondary underline underline-offset-2 hover:text-text-primary">
            {site.publicEmail}
          </a>{" "}
          · {site.phoneDisplay}
        </motion.p>
      </div>

      {/* Right: spatial profile card with the voice intro */}
      <motion.div {...rise(0.12)} className="relative min-w-0 lg:col-span-5" style={{ perspective: 1200 }}>
        <motion.div
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative mx-auto w-full max-w-md"
        >
          {/* Back plate for depth */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl border border-border-subtle bg-subtle/80"
            style={{ transform: "translateZ(-40px)" }}
          />

          <div className="spatial-card relative rounded-3xl p-5 sm:p-6">
            <div className="flex items-center gap-4">
              <img
                src={site.headshotSrc}
                alt={`Portrait of ${site.name}`}
                width={88}
                height={88}
                className="h-20 w-20 shrink-0 rounded-2xl object-cover ring-2 ring-t-lime/40 sm:h-[88px] sm:w-[88px]"
              />
              <div className="min-w-0">
                <p className="font-display text-xl font-semibold text-text-primary">{site.name}</p>
                <p className="text-sm text-text-secondary">Software Engineer I · {site.employer}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-text-muted">
                  <Icon name="pin" className="h-3.5 w-3.5" /> {site.location}
                </p>
              </div>
            </div>

            <VoiceIntro className="mt-5 hidden lg:block" />

            <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
              {recruiterHero.stats.map((s) => (
                <div key={s.k} className="rounded-xl border border-border-subtle bg-raised/60 px-2 py-3">
                  <dd className="font-display text-2xl font-bold text-text-primary">{s.v}</dd>
                  <dt className="mt-0.5 text-[11px] text-text-muted">{s.k}</dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Handwritten pointer at the voice intro (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-52 top-[92px] hidden w-48 flex-col items-end xl:flex"
            style={{ transform: "translateZ(40px)" }}
          >
            <Scribble className="-rotate-6 text-right">Hear me out to know me quickly</Scribble>
            <Arrow dir="down-right" className="-mr-6 mt-1 h-14 w-20 text-t-amber" />
          </div>

          {/* Floating badges sit in front of the card */}
          <a
            href="#kind-words"
            className="spatial-badge absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-text-primary sm:-left-8 sm:flex"
            style={{ transform: "translateZ(60px)" }}
          >
            <Icon name="spark" className="h-4 w-4 text-t-lime" />
            Rated “Above” · 2026 review
          </a>
          <a
            href="#awards"
            className="spatial-badge absolute -right-2 -top-4 hidden items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-text-primary sm:-right-6 sm:flex"
            style={{ transform: "translateZ(80px)" }}
          >
            <Icon name="award" className="h-4 w-4 text-t-amber" />
            3 awards at Deloitte
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
