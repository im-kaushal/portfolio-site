import { Link, useParams } from "react-router-dom";
import { caseStudies } from "../content/site";
import { Reveal } from "../components/ui/Chapter";
import { usePageSeo } from "../lib/seo";

function SectionHead({ no, children }: { no: string; children: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="font-display text-lg italic text-t-lime">{no}</span>
      <h2 className="display-md text-text-primary">{children}</h2>
    </div>
  );
}

export function CaseStudyPage() {
  const { slug } = useParams();
  const study = caseStudies.find((s) => s.slug === slug);
  usePageSeo(
    study ? `${study.title} — Kaushal Kumar, Software Engineer` : "Case study — Kaushal Kumar",
    study ? `${study.blurb} Enterprise software case study by Kaushal Kumar, full-stack and GenAI engineer in Bengaluru.` : "Enterprise software case studies by Kaushal Kumar.",
    study ? `/work/${study.slug}` : "/",
  );

  if (!study) {
    return (
      <main id="main" className="shell chapter">
        <p className="kicker">
          <span className="no">—</span> Case study
        </p>
        <h1 className="display-lg mt-8 text-text-primary">Case study not found.</h1>
        <p className="lede mt-6 max-w-xl">
          The requested project profile could not be located.
        </p>
        <Link to="/" className="btn-ink mt-10">
          ← Return to portfolio overview
        </Link>
      </main>
    );
  }

  const meta = [
    { label: "Client", value: study.client },
    { label: "Period", value: study.period },
    { label: "Role", value: study.role },
  ];

  return (
    <article className="shell chapter">
      <Reveal>
        <Link
          to="/#impact"
          className="text-sm font-semibold text-text-muted transition-colors hover:text-t-lime"
        >
          ← Back to selected work
        </Link>

        <p className="kicker mt-12">
          <span className="no">Case study</span> {study.client}
        </p>
        <h1 className="display-lg mt-8 max-w-4xl text-text-primary">{study.title}</h1>
        <p className="lede mt-8 max-w-3xl">{study.blurb}</p>

        {/* Ruled meta */}
        <dl className="mt-14 grid gap-x-10 border-b border-border-subtle sm:grid-cols-3">
          {meta.map((m) => (
            <div key={m.label} className="border-t border-border-strong py-5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                {m.label}
              </dt>
              <dd className="mt-2 font-display text-xl italic text-text-primary">{m.value}</dd>
            </div>
          ))}
        </dl>

        {/* Technologies */}
        <div className="mt-10">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
            Technologies &amp; tools
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {study.stack.map((s) => (
              <li key={s} className="chip">{s}</li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Highlights */}
      <Reveal className="mt-20">
        <SectionHead no="01">Key engineering highlights</SectionHead>
        <div className="mt-6">
          {study.highlights.map((h, i) => (
            <div key={i} className="index-row md:grid-cols-[80px_1fr] md:gap-8">
              <span className="font-display text-xl italic text-t-lime">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="max-w-3xl text-base leading-relaxed text-text-secondary">{h}</p>
            </div>
          ))}
          <div className="rule" aria-hidden="true" />
        </div>
      </Reveal>

      {/* Outcomes */}
      <Reveal className="mt-20">
        <SectionHead no="02">Measurable outcomes</SectionHead>
        <div className="mt-6 grid gap-x-12 md:grid-cols-2">
          {study.outcomes.map((o, i) => (
            <div key={i} className="flex items-start gap-4 border-t border-border-subtle py-6">
              <span aria-hidden="true" className="font-display text-xl italic text-t-lime">✓</span>
              <p className="text-[15px] leading-relaxed text-text-primary">{o}</p>
            </div>
          ))}
        </div>
        <div className="rule" aria-hidden="true" />
      </Reveal>

      {/* Architecture */}
      <Reveal className="mt-20">
        <SectionHead no="03">Architectural patterns &amp; solutions</SectionHead>
        <div className="mt-6">
          {study.architecture.map((item, i) => (
            <div key={i} className="index-row md:grid-cols-[80px_1fr] md:gap-8">
              <span className="font-display text-xl italic text-t-lime">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="max-w-3xl text-base leading-relaxed text-text-secondary">{item}</p>
            </div>
          ))}
          <div className="rule" aria-hidden="true" />
        </div>
      </Reveal>

      {/* Bottom actions */}
      <div className="mt-16 flex flex-wrap items-center justify-between gap-4">
        <Link to="/#impact" className="btn-ghost">
          ← Return to all case studies
        </Link>
        <a
          href="#contact"
          onClick={() => {
            window.location.href = "/#contact";
          }}
          className="btn-ink"
        >
          Discuss this project →
        </a>
      </div>
    </article>
  );
}
