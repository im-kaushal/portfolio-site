import { motion, useReducedMotion } from "framer-motion";
import { site } from "../content/site";

const services = [
  {
    n: "01",
    title: "GenAI products, end to end",
    body: "Production RAG, tool-calling agents, MCP servers and LangGraph workflows, with guardrails, evaluation and cost tracking built in from day one, not bolted on later.",
    proof: "Shipped for a global hospitality enterprise at HashedIn by Deloitte.",
  },
  {
    n: "02",
    title: "Full-stack product builds",
    body: "React and TypeScript frontends on Python/FastAPI backends. Dense operational workbenches, data grids and dashboards that stay fast under real enterprise load.",
    proof: "−35% LCP and −28% bundle size on a coordinator workspace; 4.1s → 2.6s on financial grids.",
  },
  {
    n: "03",
    title: "Forward-deployed engineering",
    body: "Embedded with your team and your users: discovery, prototyping, deployment and iteration in the room where the problem lives, until it runs in production.",
    proof: "Client-facing delivery across banking and hospitality, with awards for ownership.",
  },
];

const process = ["Discover", "Prototype", "Build", "Ship & measure"];

export function Services() {
  const reduce = useReducedMotion();
  return (
    <section id="services" aria-labelledby="services-title" className="mx-auto w-full max-w-shell px-4 py-16 md:px-12 md:py-24">
      <p className="section-label">For clients & teams</p>
      <h2 id="services-title" className="mt-3 max-w-2xl font-display text-headline-lg text-text-primary md:text-[40px] md:leading-[48px]">
        What I can build for you
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary md:text-lg">
        The same craft behind the case studies below, available for select freelance and consulting engagements alongside full-time roles.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {services.map((s, i) => (
          <motion.article
            key={s.n}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="tm-card tm-card-interactive flex flex-col p-6 md:p-7"
          >
            <span className="font-display text-sm tracking-widest text-t-lime">{s.n}</span>
            <h3 className="mt-3 font-display text-xl text-text-primary">{s.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">{s.body}</p>
            <p className="mt-5 border-t border-border-subtle pt-4 text-sm italic text-text-muted">{s.proof}</p>
          </motion.article>
        ))}
      </div>
      <ol className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-text-secondary" aria-label="Engagement process">
        {process.map((p, i) => (
          <li key={p} className="flex items-center gap-3">
            <span><span className="font-mono text-xs text-t-lime">{String(i + 1).padStart(2, "0")}</span> {p}</span>
            {i < process.length - 1 && <span aria-hidden="true" className="text-text-muted">→</span>}
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={`mailto:${site.publicEmail}?subject=${encodeURIComponent("Project enquiry")}`} className="rounded-full bg-t-lime px-6 py-3 text-sm font-semibold text-on-accent transition hover:opacity-90">
          Start a project conversation
        </a>
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full border border-border-strong px-6 py-3 text-sm font-semibold text-text-primary transition hover:border-t-lime">
          Connect on LinkedIn
        </a>
      </div>
    </section>
  );
}
