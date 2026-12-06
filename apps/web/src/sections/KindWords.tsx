import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { annualReview, kindWords } from "../content/site";
import { Arrow, Scribble } from "../components/Scribble";
import { SectionTitle } from "./Editorial";

type Quote = { id: string; text: string; who: string; context: string; letter?: boolean };

/** The two pillar quotes the v5 design features, then the strongest quotes from earlier reviews. */
const pillarQuotes: Quote[] = [
  {
    id: "delivery",
    text: "During the 9/30 release he showed exceptional accountability and urgency, resolving critical issues under tight timelines. He single-handedly delivered the Coordinator persona on the front end.",
    who: "Delivery leads",
    context: "Delivery & process",
  },
  {
    id: "communication",
    text: "Communicates clearly and proactively, and escalates blockers with actionable context. He coordinates well with Design, Backend, QA, and DevOps.",
    who: "Delivery leads",
    context: "Business communication",
  },
];

const byId = (id: string) => kindWords.items.find((k) => k.id === id);
const earlier: Quote[] = [
  { id: "coordinator-leads", text: byId("coordinator-leads")?.quote ?? "", who: "Himanshu Mahajan & Amit Bhavikatti", context: "Engineering leads · Marriott project" },
  { id: "citi-overall", text: byId("citi-overall")?.quote ?? "", who: "Delivery leadership", context: "Annual review · Citi engagement" },
  { id: "spot-award", text: byId("spot-award")?.quote ?? "", who: "Deloitte Spot Award letter", context: "Citi engagement · May 2025", letter: true },
].filter((q) => q.text);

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
        {pillarQuotes.map((q, i) => (
          <motion.blockquote key={q.id} {...reveal(i + 1)} className="card-elevation p-8">
            <p className="font-display text-[26px] leading-[1.2] text-text-primary md:text-[30px]">&ldquo;{q.text}&rdquo;</p>
            <Attribution who={q.who} context={q.context} />
          </motion.blockquote>
        ))}
      </div>

      <h3 className="mt-14 font-mono text-[12px] uppercase tracking-[0.12em] text-text-muted">Earlier reviews</h3>
      <div className="mt-5 grid gap-6 md:grid-cols-3">
        {earlier.map((q, i) => (
          <motion.blockquote key={q.id} {...reveal(i)} className="card-elevation flex flex-col p-7">
            <p className="text-[16px] leading-relaxed text-text-secondary">&ldquo;{q.text}&rdquo;</p>
            <div className="mt-auto">
              <Attribution who={q.who} context={q.context} />
              {q.letter && spot?.letterSrc && (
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
        ))}
      </div>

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
