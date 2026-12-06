import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { annualReview, kindWords, type KindWord } from "../content/site";
import { CardSpotlight } from "../components/ui/CardSpotlight";
import { Arrow, Scribble } from "../components/Scribble";

function QuoteBlock({
  item,
  onOpenLetter,
  letterOpen = false,
}: {
  item: KindWord;
  onOpenLetter?: () => void;
  letterOpen?: boolean;
}) {
  return (
    <CardSpotlight className="p-6 sm:p-8 border-line/70">
      <div className="flex items-center justify-between text-xs font-mono text-steel">
        <span className="text-phosphor uppercase tracking-wider font-semibold">{item.source}</span>
        <span className="rounded bg-ink-3 px-2 py-0.5 text-[10px] text-steel">{item.channel}</span>
      </div>

      <blockquote className="mt-4">
        <p className="text-base sm:text-lg leading-relaxed text-paper/95 italic">
          &ldquo;{item.quote}&rdquo;
        </p>
        <footer className="mt-4 text-xs font-mono text-amber">
          — {item.source}
        </footer>
      </blockquote>

      {item.letterSrc && onOpenLetter ? (
        <button
          type="button"
          onClick={onOpenLetter}
          className="mt-6 inline-flex items-center gap-1.5 rounded-lg border border-amber/40 bg-amber/10 px-3.5 py-2 text-xs font-medium text-amber hover:bg-amber hover:text-on-accent transition-all font-mono"
          aria-haspopup="dialog"
          aria-expanded={letterOpen}
        >
          <span>View Official Spot Award Letter</span>
          <span aria-hidden="true">↗</span>
        </button>
      ) : null}
    </CardSpotlight>
  );
}

export function KindWords() {
  const reduce = useReducedMotion();
  const [letterOpen, setLetterOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const featured = kindWords.items.filter(
    (item) => item.variant !== "highlight" && !item.letterSrc,
  );
  const highlights = kindWords.items.filter((item) => item.variant === "highlight");
  const spot = kindWords.items.find((item) => item.letterSrc);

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
    <section id="kind-words" className="relative mx-auto w-full max-w-shell scroll-mt-24 px-4 py-10 md:px-12 md:py-14">
      {/* Header */}
      <div className="flex flex-col max-w-2xl">
        <span className="section-label">
            03. What people say
          </span>
        <h2 className="mt-2 font-display text-headline-lg-mobile text-text-primary md:text-headline-lg">
          Kind words from leads & stakeholders
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-text-muted md:text-base">
          {kindWords.intro}
        </p>
      </div>

      {/* 2026 annual review: overall verdict up front, one card per pillar */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.4 }}
        className="spatial-card mt-10 rounded-3xl p-6 sm:p-8"
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-wide text-text-muted">
              {annualReview.title} · {annualReview.context}
            </p>
            <blockquote className="mt-3">
              <p className="font-display text-xl leading-snug text-text-primary sm:text-2xl">
                <span aria-hidden="true" className="mr-1 font-display text-4xl leading-none text-t-lime align-[-0.35em]">&ldquo;</span>
                {annualReview.summary}
              </p>
              <footer className="mt-3 text-sm text-text-secondary">{annualReview.summarySource}</footer>
            </blockquote>
          </div>
          <div className="relative shrink-0 rounded-2xl border border-t-lime/40 bg-t-lime/10 px-5 py-4 text-center">
            <div aria-hidden="true" className="pointer-events-none absolute -top-12 right-full mr-2 hidden items-end md:flex">
              <Scribble className="-rotate-3 whitespace-nowrap">their words, not mine</Scribble>
              <Arrow dir="down-right" className="h-10 w-14 translate-y-6 text-t-amber" />
            </div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-text-muted">Overall rating</p>
            <p className="mt-1 font-display text-3xl font-bold text-t-lime">{annualReview.overall}</p>
            <p className="text-xs text-text-secondary">expectations</p>
          </div>
        </div>

        <ul className="mt-7 grid gap-4 md:grid-cols-2">
          {annualReview.pillars.map((p) => (
            <li key={p.id} className="rounded-2xl border border-border-subtle bg-raised/50 p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-text-primary">{p.label}</h3>
                <span className="rounded-full border border-t-emerald/40 bg-t-emerald/10 px-2.5 py-0.5 text-[11px] font-semibold text-t-emerald">
                  {p.rating}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">&ldquo;{p.quote}&rdquo;</p>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Featured Testimonials */}
      <div className="mt-10 space-y-6">
        {featured.map((item) => (
          <motion.div
            key={item.id}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
          >
            <QuoteBlock item={item} />
          </motion.div>
        ))}

        {spot ? (
          <motion.div
            key={spot.id}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
          >
            <QuoteBlock
              item={spot}
              onOpenLetter={() => setLetterOpen(true)}
              letterOpen={letterOpen}
            />
          </motion.div>
        ) : null}
      </div>

      {/* Highlights Grid (Enterprise Client & Team Reviews) */}
      {highlights.length > 0 && (
        <div className="mt-12">
          <h3 className="text-xs font-bold font-mono text-phosphor uppercase tracking-wider">
            Enterprise Client & Stakeholder Execution Reviews
          </h3>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {highlights.map((item) => (
              <CardSpotlight
                key={item.id}
                className="p-5 flex flex-col justify-between border-line/60"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-steel">
                    <span className="text-phosphor font-medium">{item.source}</span>
                    <span>{item.channel}</span>
                  </div>
                  <blockquote className="mt-3">
                    <p className="text-xs sm:text-sm text-steel leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </blockquote>
                </div>
              </CardSpotlight>
            ))}
          </div>
        </div>
      )}

      {/* Testimonial Letter Modal with Backdrop Blur */}
      {letterOpen && spot?.letterSrc && (
        <div
          ref={dialogRef}
          tabIndex={-1}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md outline-none"
          role="dialog"
          aria-modal="true"
          aria-label={spot.letterAlt ?? "Deloitte Spot Award Letter"}
          onClick={() => setLetterOpen(false)}
        >
          <div className="relative max-h-[90vh] max-w-2xl overflow-hidden rounded-2xl bg-ink-2 shadow-2xl p-4 border border-line">
            <div className="flex items-center justify-between pb-3 border-b border-line/60">
              <span className="font-mono text-xs text-amber font-semibold">
                Official Recognition · Deloitte Spot Award
              </span>
              <button
                type="button"
                onClick={() => setLetterOpen(false)}
                className="rounded-full bg-black/60 p-1.5 text-white hover:bg-black transition-colors"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>
            <img
              src={spot.letterSrc}
              alt={spot.letterAlt}
              className="mt-3 max-h-[80vh] w-full object-contain rounded-xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </section>
  );
}
