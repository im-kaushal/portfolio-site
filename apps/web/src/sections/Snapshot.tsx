import { motion, useReducedMotion } from "framer-motion";
import { snapshot } from "../content/recruiter";
import { Icon } from "../components/telemetry/Icon";
import { Scribble } from "../components/Scribble";

/** "At a glance": six plain-English answers a recruiter checks first. */
export function Snapshot() {
  const reduce = useReducedMotion();
  return (
    <section id="snapshot" aria-labelledby="snapshot-title" className="mx-auto w-full max-w-shell scroll-mt-24 px-4 pb-6 md:px-12">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 id="snapshot-title" className="font-display text-headline-md text-text-primary md:text-headline-lg">
          At a glance
        </h2>
        <Scribble className="-rotate-2">the 20-second version</Scribble>
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {snapshot.map((t, i) => (
          <motion.li
            key={t.id}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="spatial-card spatial-tile flex gap-4 rounded-2xl p-5"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-t-lime/30 bg-t-lime/10 text-t-lime">
              <Icon name={t.icon} className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wide text-text-muted">{t.label}</p>
              <p className="mt-1 font-display text-xl font-semibold leading-tight text-text-primary">{t.value}</p>
              <p className="mt-1.5 text-sm leading-snug text-text-secondary">{t.note}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
