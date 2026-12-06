import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { annualReview, kindWords, type KindWord } from "../content/site";
import { Arrow, Scribble } from "../components/Scribble";
import { SectionTitle } from "./Editorial";

const items: readonly KindWord[] = kindWords.items;
const featured = items.filter((k) => k.variant === "featured");
const highlights = items.filter((k) => k.variant === "highlight");
const byId = (id: string) => items.find((k) => k.id === id);

/** "Name · context" sources become a name line and a small-caps context line. */
function splitSource(source: string) {
  const [who, ...rest] = source.split(" · ");
  return { who, context: rest.join(" · ") };
}

function Attribution({ who, context }: { who: string; context: string }) {
  return (
    <footer className="mt-6 flex items-start gap-4">
      <span className="mt-3 h-px w-6 shrink-0 bg-border-strong" aria-hidden="true" />
      <div>
        <p className="text-[16px] font-medium text-text-primary">{who}</p>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">{context}</p>
      </div>
    </footer>
  );
}

export function KindWords() {
  const reduce = useReducedMotion();
  const [letterOpen, setLetterOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const spot = byId("spot-award");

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

  const reveal = (i: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-40px" }, transition: { duration: 0.4, delay: i * 0.05 } };

  return (
    <section id="kind-words" aria-labelledby="words-title" className="mx-auto w-full max-w-page scroll-mt-24 border-t border-border-strong/70 px-6 py-20 md:px-12 md:py-24">
      <SectionTitle
        index="03"
        eyebrow="Testimonials"
        title="Kind words"
        id="words-title"
        aside={
          <>
            <span className="rounded-full border border-border-strong bg-card px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-text-secondary">
              Rated {annualReview.overall} · 2026 annual review
            </span>
            <span className="flex items-center gap-1" aria-hidden="true">
              <Arrow dir="down-left" className="hidden h-6 w-10 -rotate-[25deg] text-t-lime sm:block" />
              <Scribble className="-rotate-3">their words, not mine</Scribble>
            </span>
          </>
        }
      />

      <motion.blockquote {...reveal(0)} className="card-elevation mt-12 p-8 md:p-12">
        <p className="font-display text-[30px] leading-[1.15] text-text-primary md:text-[44px]">&ldquo;{annualReview.summary}&rdquo;</p>
        <Attribution who="Manager assessment" context="2026 annual review" />
      </motion.blockquote>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {annualReview.pillars.map((p, i) => (
          <motion.blockquote key={p.id} {...reveal(i + 1)} className="card-elevation flex flex-col p-8">
            <span className="w-fit rounded-full bg-t-lime/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-t-lime">
              Rated {p.rating}
            </span>
            <p className="mt-5 font-display text-[24px] leading-[1.25] text-text-primary md:text-[26px]">&ldquo;{p.quote}&rdquo;</p>
            <div className="mt-auto">
              <Attribution who={p.label} context="2026 annual review · Marriott project" />
            </div>
          </motion.blockquote>
        ))}
      </div>

      <h3 className="mt-14 font-mono text-[12px] uppercase tracking-[0.12em] text-text-muted">Earlier reviews</h3>
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {featured.map((q, i) => {
          const { who, context } = splitSource(q.source);
          return (
            <motion.blockquote key={q.id} {...reveal(i)} className="card-elevation flex flex-col p-7">
              <p className="text-[16px] leading-relaxed text-text-secondary">&ldquo;{q.quote}&rdquo;</p>
              <div className="mt-auto">
                <Attribution who={who} context={context} />
                {q.letterSrc && (
                  <button
                    type="button"
                    onClick={() => setLetterOpen(true)}
                    aria-haspopup="dialog"
                    className="mt-5 text-sm font-medium text-t-lime hover:underline"
                  >
                    View the award letter →
                  </button>
                )}
              </div>
            </motion.blockquote>
          );
        })}
      </div>

      <ul className="mt-6 grid gap-4 md:grid-cols-3" aria-label="Review highlights">
        {highlights.map((q, i) => {
          const { who, context } = splitSource(q.source);
          return (
            <motion.li key={q.id} {...reveal(i)} className="rounded-2xl border border-border-strong/70 bg-raised/50 p-6">
              <p className="text-[15px] leading-relaxed text-text-secondary">&ldquo;{q.quote}&rdquo;</p>
              <p className="mt-4 text-sm font-medium text-text-primary">{who}</p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">{context}</p>
            </motion.li>
          );
        })}
      </ul>

      {letterOpen && spot?.letterSrc && (
        <div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={spot.letterAlt ?? "Deloitte Spot Award letter"}
          onClick={() => setLetterOpen(false)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 outline-none backdrop-blur-sm"
        >
          <div className="card-elevation relative max-h-[90vh] max-w-2xl overflow-hidden p-4">
            <div className="flex items-center justify-between border-b border-border-subtle pb-3">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-text-secondary">Deloitte Spot Award letter</span>
              <button type="button" onClick={() => setLetterOpen(false)} className="rounded-full px-2 text-text-secondary hover:text-text-primary" aria-label="Close">
                ✕
              </button>
            </div>
            <img src={spot.letterSrc} alt={spot.letterAlt} className="mt-3 max-h-[78vh] w-full rounded-lg object-contain" onClick={(e) => e.stopPropagation()} />
          </div>
        </div>
      )}
    </section>
  );
}
