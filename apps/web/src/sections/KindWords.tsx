import { useEffect, useRef, useState } from "react";
import { kindWords, type KindWord } from "../content/site";
import { ChapterHead, Reveal } from "../components/ui/Chapter";

function PullQuote({
  item,
  onOpenLetter,
  letterOpen = false,
}: {
  item: KindWord;
  onOpenLetter?: () => void;
  letterOpen?: boolean;
}) {
  return (
    <figure className="border-t border-border-strong py-12 md:py-16">
      <span aria-hidden="true" className="font-display text-6xl leading-none text-t-lime">
        &ldquo;
      </span>
      <blockquote className="mt-2 max-w-4xl">
        <p className="display-md italic leading-snug text-text-primary">{item.quote}</p>
        <figcaption className="mt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
          — {item.source}
        </figcaption>
      </blockquote>

      {item.letterSrc && onOpenLetter ? (
        <button
          type="button"
          onClick={onOpenLetter}
          className="btn-ghost mt-8"
          aria-haspopup="dialog"
          aria-expanded={letterOpen}
        >
          View official spot award letter <span aria-hidden="true">↗</span>
        </button>
      ) : null}
    </figure>
  );
}

export function KindWords({ no = "No. 07" }: { no?: string } = {}) {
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
    <section id="kind-words" aria-labelledby="kind-words-title" className="chapter">
      <div className="shell">
        <ChapterHead
          no={no}
          label="Kind words"
          id="kind-words-title"
          title={
            <>
              In <em className="italic text-t-lime">their</em> words.
            </>
          }
          lede={kindWords.intro}
        />

        {/* Featured pull-quotes */}
        <div className="mt-16">
          {featured.map((item) => (
            <Reveal key={item.id}>
              <PullQuote item={item} />
            </Reveal>
          ))}

          {spot ? (
            <Reveal key={spot.id}>
              <PullQuote
                item={spot}
                onOpenLetter={() => setLetterOpen(true)}
                letterOpen={letterOpen}
              />
            </Reveal>
          ) : null}
          <div className="rule" aria-hidden="true" />
        </div>

        {/* Shorter notes from reviews */}
        {highlights.length > 0 && (
          <div className="mt-16">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
              From client &amp; stakeholder reviews
            </h3>
            <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
              {highlights.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.06}>
                  <figure className="border-t-2 border-t-lime pt-6">
                    <blockquote>
                      <p className="font-display text-xl italic leading-relaxed text-text-primary">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </blockquote>
                    <figcaption className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">
                      {item.source}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Award letter modal */}
      {letterOpen && spot?.letterSrc && (
        <div
          ref={dialogRef}
          tabIndex={-1}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 outline-none backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={spot.letterAlt ?? "Deloitte Spot Award Letter"}
          onClick={() => setLetterOpen(false)}
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden border border-border-strong bg-card p-4 shadow-card sm:p-6">
            <div className="flex items-center justify-between gap-4 border-b border-border-subtle pb-4">
              <span className="font-display text-lg italic text-text-primary">
                Official recognition · Deloitte Spot Award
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
              src={spot.letterSrc}
              alt={spot.letterAlt}
              className="mt-4 max-h-[78vh] w-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </section>
  );
}
