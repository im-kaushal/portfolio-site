import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function ChapterHead({
  no, label, title, lede, id,
}: { no: string; label: string; title: ReactNode; lede?: string; id?: string }) {
  return (
    <Reveal>
      <p className="kicker"><span className="no">{no}</span> {label}</p>
      <h2 id={id} className="display-lg mt-8 max-w-4xl text-text-primary">{title}</h2>
      {lede && <p className="lede mt-6 max-w-2xl">{lede}</p>}
    </Reveal>
  );
}
