import { useState, useRef, useEffect } from "react";
import { awards, certs, education, learningCerts, type Award, type Cert } from "../content/site";
import { ChapterHead, Reveal } from "../components/ui/Chapter";

function SubHead({ children }: { children: string }) {
  return (
    <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
      {children}
    </h3>
  );
}

export function Awards() {
  const [letterOpen, setLetterOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!letterOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setLetterOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prev?.focus();
    };
  }, [letterOpen]);

  return (
    <section id="awards" aria-labelledby="awards-title" className="chapter">
      <div className="shell">
        <ChapterHead
          no="No. 06"
          label="Honors"
          id="awards-title"
          title={
            <>
              Awards &amp; <em className="italic text-t-lime">certifications.</em>
            </>
          }
          lede="Industry-recognized cloud architecture certifications and corporate spot awards received for engineering excellence, performance optimization, and automation tooling."
        />

        {/* Honors index */}
        <div className="mt-16">
          <SubHead>Deloitte spot &amp; excellence honors</SubHead>
          <div className="mt-4">
            {awards.map((a: Award, idx) => {
              const isSpotAward = a.id === "rising-star-deloitte";
              return (
                <Reveal key={a.id} delay={idx * 0.05}>
                  <article className="index-row md:grid-cols-[160px_1fr_240px] md:gap-10">
                    <div>
                      <p className="font-display text-lg italic text-t-lime">{a.date}</p>
                      {a.official && (
                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">
                          Official honor
                        </p>
                      )}
                    </div>
                    <div>
                      <h4 className="display-md text-text-primary">{a.title}</h4>
                      <p className="mt-2 text-sm font-semibold text-text-primary">{a.org}</p>
                      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-text-secondary">
                        {a.note}
                      </p>
                    </div>
                    <div className="flex flex-col items-start gap-4 md:items-end md:text-right">
                      {a.metric && (
                        <p className="font-display text-xl italic text-t-lime">{a.metric}</p>
                      )}
                      {isSpotAward && (
                        <button
                          type="button"
                          onClick={() => setLetterOpen(true)}
                          aria-haspopup="dialog"
                          aria-expanded={letterOpen}
                          className="btn-ghost !px-5 !py-2.5 text-[13px]"
                        >
                          Spot award letter <span aria-hidden="true">↗</span>
                        </button>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
            <div className="rule" aria-hidden="true" />
          </div>
        </div>

        {/* Certifications index */}
        <div className="mt-16">
          <SubHead>Cloud &amp; system architecture certifications</SubHead>
          <div className="mt-4">
            {certs.map((c: Cert) => (
              <div key={c.id} className="index-row items-baseline md:grid-cols-[140px_1fr_auto] md:gap-10">
                <p className="font-display text-lg italic text-t-lime">{c.code}</p>
                <div>
                  <h4 className="font-display text-2xl text-text-primary">{c.title}</h4>
                  <p className="mt-1 text-sm text-text-muted">
                    {c.issuer} · {c.date}
                  </p>
                </div>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line text-sm text-text-primary"
                >
                  Verify credential ↗
                </a>
              </div>
            ))}
            <div className="rule" aria-hidden="true" />
          </div>
        </div>

        {/* Continuing education */}
        <div className="mt-16">
          <SubHead>Continuing education &amp; specializations</SubHead>
          <ul className="mt-4 grid gap-x-12 md:grid-cols-2">
            {learningCerts.map((c) => (
              <li
                key={c.title}
                className="flex items-baseline justify-between gap-4 border-t border-border-subtle py-4 text-[15px]"
              >
                <span className="text-text-primary">
                  {c.title}
                  <span className="ml-2 text-sm italic text-text-muted">({c.issuer})</span>
                </span>
                {c.href && (
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-line shrink-0 text-sm text-text-primary"
                  >
                    Verify ↗
                  </a>
                )}
              </li>
            ))}
          </ul>
          <div className="rule" aria-hidden="true" />
        </div>

        {/* Academic footnote */}
        <p className="mt-10 text-sm leading-relaxed text-text-muted">
          <span className="font-semibold text-text-primary">Academic discipline:</span>{" "}
          {education.degree} · {education.school} ({education.period}) · GPA {education.score}
        </p>
      </div>

      {/* Spot award letter modal */}
      {letterOpen && (
        <div
          ref={dialogRef}
          tabIndex={-1}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 outline-none backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Deloitte Spot Award Letter"
          onClick={() => setLetterOpen(false)}
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden border border-border-strong bg-card p-4 shadow-card sm:p-6">
            <div className="flex items-center justify-between gap-4 border-b border-border-subtle pb-4">
              <span className="font-display text-lg italic text-text-primary">
                Deloitte Spot Award Letter · May 2025
              </span>
              <button
                type="button"
                onClick={() => setLetterOpen(false)}
                className="shrink-0 rounded-full border border-border-strong px-3 py-1 text-sm text-text-primary transition-colors hover:border-t-lime hover:text-t-lime"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>
            <img
              src="/deloitte-spot-award-letter.png"
              alt="Deloitte Spot Award Letter recognizing Kaushal Kumar"
              className="mt-4 max-h-[78vh] w-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </section>
  );
}
