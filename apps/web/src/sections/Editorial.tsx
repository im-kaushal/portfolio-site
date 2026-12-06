import { motion, useReducedMotion } from "framer-motion";
import { glance } from "../content/recruiter";
import { Icon } from "../components/telemetry/Icon";
import { Scribble } from "../components/Scribble";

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
