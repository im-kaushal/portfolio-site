import { useState } from "react";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { skillGroups } from "../content/site";
import { stackArsenal } from "../content/telemetry";
import { ChapterHead, Reveal } from "../components/ui/Chapter";

export function StackArsenal() {
  const [showAll, setShowAll] = useState(false);
  const [listRef] = useAutoAnimate<HTMLDivElement>({ duration: 260 });

  return (
    <section id="stack" aria-labelledby="stack-title" className="chapter">
      <div className="shell">
        <ChapterHead
          no="No. 02"
          label="The tools"
          id="stack-title"
          title={
            <>
              A working stack, <em className="italic text-t-lime">kept sharp.</em>
            </>
          }
          lede="Libraries, frameworks, state management and quality tools I've used in mission-critical applications."
        />
      </div>

      {/* Ticker of the featured tools, full-bleed between rules */}
      <Reveal className="mt-14">
        <div className="ticker" aria-label="Featured tools">
          <div className="ticker-track">
            {[0, 1].map((copy) => (
              <span key={copy} aria-hidden={copy === 1} className="inline-flex items-baseline">
                {stackArsenal.map((t) => (
                  <span key={`${copy}-${t.name}`} className="inline-flex items-baseline">
                    <span className="font-display text-xl italic text-text-primary md:text-2xl">
                      {t.name}
                    </span>
                    <span aria-hidden="true" className="mx-6 text-t-lime">✦</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="shell">
        {/* Featured tools as a typographic index */}
        <div className="mt-6">
          {stackArsenal.map((t, idx) => (
            <Reveal key={t.name} delay={Math.min(idx, 4) * 0.04}>
              <div className="index-row items-baseline md:grid-cols-[180px_1fr_1fr] md:gap-10">
                <p
                  className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
                    t.featured ? "text-t-lime" : "text-text-muted"
                  }`}
                >
                  {t.meta}
                  {t.featured && (
                    <span className="mt-1 block font-display text-sm normal-case italic tracking-normal">
                      featured
                    </span>
                  )}
                </p>
                <h3
                  className={`font-display ${
                    t.featured ? "display-md italic text-t-lime" : "text-2xl text-text-primary md:text-3xl"
                  }`}
                >
                  {t.name}
                </h3>
                <p className="text-[15px] leading-relaxed text-text-secondary">{t.detail}</p>
              </div>
            </Reveal>
          ))}
          <div className="rule" aria-hidden="true" />
        </div>

        {/* The full list, grouped */}
        <div className="mt-12">
          <button
            type="button"
            aria-expanded={showAll}
            aria-controls="full-skill-list"
            onClick={() => setShowAll((s) => !s)}
            className="btn-ghost"
          >
            {showAll ? "Show less" : "Show the full list"}
            <span aria-hidden="true">{showAll ? "↑" : "↓"}</span>
          </button>

          {showAll && (
            <div ref={listRef} id="full-skill-list" className="mt-10">
              {skillGroups.map((g) => (
                <div key={g.id} className="index-row md:grid-cols-[280px_1fr] md:gap-10">
                  <h3 className="font-display text-xl italic text-text-primary">{g.label}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li key={s} className="chip">{s}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="rule" aria-hidden="true" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
