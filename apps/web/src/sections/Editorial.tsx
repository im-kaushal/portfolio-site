import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "../content/site";
import { career, featuredProject, glance, outcomes, skills } from "../content/recruiter";
import { Icon } from "../components/telemetry/Icon";
import { Scribble } from "../components/Scribble";
import { downloadResume } from "../lib/downloadResume";

/** Section heading in the v5 style: "01 / OVERVIEW" eyebrow, serif title, optional note beside it. */
export function SectionTitle({ index, eyebrow, title, id, aside }: { index: string; eyebrow: string; title: string; id: string; aside?: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow">
        {index} / {eyebrow}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
        <h2 id={id} className="font-display text-[44px] leading-none tracking-[-0.01em] text-text-primary md:text-[52px]">
          {title}
        </h2>
        {aside}
      </div>
    </div>
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const wrap = "mx-auto w-full max-w-page scroll-mt-24 px-6 md:px-12";

export function Glance() {
  return (
    <section id="snapshot" aria-labelledby="glance-title" className={`${wrap} py-20 md:py-24`}>
      <SectionTitle index="01" eyebrow="Overview" title="At a glance" id="glance-title" aside={<Scribble className="-rotate-2">the 20-second version</Scribble>} />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {glance.map((g, i) => (
          <Reveal key={g.id} delay={i * 0.04} className="card-elevation card-elevation-hover p-7">
            <p className="flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.12em] text-text-secondary">
              <Icon name={g.icon} className="h-[18px] w-[18px] text-t-lime" />
              {g.label}
            </p>
            <p className="mt-5 text-[21px] font-medium leading-snug text-text-primary">{g.value}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {tags.map((t, i) => (
        <span key={t} className={`chip ${i === 0 ? "chip-accent" : ""}`}>
          {t}
        </span>
      ))}
    </div>
  );
}

export function Impact() {
  return (
    <section id="impact" aria-labelledby="impact-title" className={`${wrap} border-t border-border-strong/70 py-20 md:py-24`}>
      <SectionTitle index="02" eyebrow="Measurable outcomes" title="Impact in plain English" id="impact-title" />

      <Reveal className="card-elevation card-elevation-hover mt-12 p-8 md:p-10">
        <Link to={featuredProject.href} className="block">
          <p className="eyebrow">{featuredProject.label}</p>
          <h3 className="mt-3 font-display text-[30px] leading-tight text-text-primary md:text-[34px]">{featuredProject.title}</h3>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-text-secondary">{featuredProject.body}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="chip chip-accent">{featuredProject.award}</span>
            <span className="chip">{featuredProject.tech}</span>
            <span className="ml-auto self-center text-sm font-medium text-t-lime">Read the case study →</span>
          </div>
        </Link>
      </Reveal>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {outcomes.map((o, i) => (
          <Reveal key={o.id} delay={i * 0.05} className="card-elevation card-elevation-hover p-8">
            <p className={`font-display text-[44px] leading-none tracking-[-0.02em] md:text-[56px] ${o.accent ? "text-t-lime" : "text-text-primary"}`}>{o.metric}</p>
            <p className="mt-6 text-[17px] leading-relaxed text-text-secondary">{o.body}</p>
            <Tags tags={o.tags} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Career() {
  return (
    <section id="experience" aria-labelledby="career-title" className={`${wrap} border-t border-border-strong/70 py-20 md:py-24`}>
      <SectionTitle index="04" eyebrow="Career" title="Experience" id="career-title" />
      <ol className="mt-12 max-w-3xl border-l border-border-strong">
        {career.map((c) => (
          <li key={c.id} className="relative pb-12 pl-8 last:pb-0">
            <span className={`absolute -left-[6px] top-1.5 h-[11px] w-[11px] rounded-full ${c.current ? "bg-t-lime" : "bg-text-muted"}`} aria-hidden="true" />
            <p className={`font-mono text-[12px] uppercase tracking-[0.12em] ${c.current ? "text-t-lime" : "text-text-muted"}`}>{c.dates}</p>
            <h3 className="mt-2 text-[22px] font-semibold text-text-primary">{c.title}</h3>
            <p className="mt-2 text-[17px] leading-relaxed text-text-secondary">{c.summary}</p>
            {c.links && (
              <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                {c.links.map((l) => (
                  <Link key={l.href} to={l.href} className="font-medium text-t-lime hover:underline">
                    {l.label} →
                  </Link>
                ))}
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Skills() {
  return (
    <section id="stack" aria-labelledby="skills-title" className={`${wrap} border-t border-border-strong/70 py-20 md:py-24`}>
      <SectionTitle index="05" eyebrow="Capabilities" title="Skills & tooling" id="skills-title" />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((g, i) => (
          <Reveal key={g.id} delay={i * 0.04} className="card-elevation p-6">
            <h3 className="font-mono text-[12px] uppercase tracking-[0.12em] text-text-secondary">{g.label}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {g.primary.map((s) => (
                <span key={s} className="chip chip-accent">
                  {s}
                </span>
              ))}
              {g.rest.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ContactCta() {
  const btn = "inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-base font-medium text-white transition-colors hover:bg-white/10";
  return (
    <section id="contact" aria-labelledby="contact-title" className="mt-24 scroll-mt-24 bg-[#30312E] text-white">
      <div className="mx-auto grid w-full max-w-page gap-10 px-6 py-20 md:grid-cols-12 md:px-12">
        <div className="md:col-span-4">
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-white/60">Get in touch</p>
          <h2 id="contact-title" className="mt-3 font-display text-[44px] leading-[1.05] md:text-[52px]">
            Hiring for SDE-2? Let&apos;s talk.
          </h2>
        </div>
        <div className="md:col-span-8 md:pt-10">
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${site.publicEmail}`} className="inline-flex items-center gap-2 rounded-lg bg-[#2F4BFF] px-6 py-3 text-base font-medium text-white transition-colors hover:bg-[#002BE4]">
              <Icon name="mail" className="h-4 w-4" /> Email me
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={btn}>
              LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className={btn}>
              GitHub
            </a>
            <button type="button" onClick={() => void downloadResume()} className={btn}>
              <Icon name="download" className="h-4 w-4" /> Download resume
            </button>
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-white/80">
            <a href={`mailto:${site.publicEmail}`} className="inline-flex items-center gap-2 hover:text-white">
              <Icon name="mail" className="h-4 w-4" /> {site.publicEmail}
            </a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
              <Icon name="chat" className="h-4 w-4" /> {site.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
