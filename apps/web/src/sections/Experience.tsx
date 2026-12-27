import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { timeline } from "../content/site";
import { SlidingNumber } from "../components/ui/SlidingNumber";
import { ChapterHead, Reveal } from "../components/ui/Chapter";

export type ViewMode = "timeline" | "deep-dive";

interface CompanyMeta {
  badgeName: string;
  metrics: { label: string; value: string }[];
  stack: string[];
}

const COMPANY_DETAILS: Record<string, CompanyMeta> = {
  hashedin: {
    badgeName: "Deloitte / Enterprise Delivery",
    metrics: [
      { label: "LCP Optimization", value: "−35%" },
      { label: "Data Grid Load", value: "4.1s → 2.6s" },
      { label: "Test Coverage", value: "90%+" },
      { label: "Manual QA Reduction", value: "−70%" },
    ],
    stack: [
      "React.js",
      "Angular",
      "TypeScript",
      "TanStack Query",
      "REST APIs",
      "Kafka",
      "Spring Boot",
      "Jasmine",
      "Harness",
    ],
  },
  huntsjob: {
    badgeName: "HuntsJob / Mobile",
    metrics: [
      { label: "Mentees Guided", value: "3 Devs" },
      { label: "Store Delivery", value: "Play Store" },
      { label: "Real-time Push", value: "FCM Engine" },
    ],
    stack: [
      "React Native",
      "Firebase Cloud Messaging",
      "TypeScript",
      "Redux Toolkit",
      "Google Play Console",
    ],
  },
  damco: {
    badgeName: "Damco / Enterprise Mobile",
    metrics: [
      { label: "Critical Defects Fixed", value: "180+" },
      { label: "Production Apps", value: "3 Apps" },
      { label: "Offline Sync", value: "Realm DB" },
    ],
    stack: [
      "React Native",
      "TypeScript",
      "Firebase",
      "Realm DB",
      "Redux",
      "JWT Auth",
      "iOS Xcode",
      "Android Studio",
    ],
  },
};

function Metrics({ metrics, large = false }: { metrics: CompanyMeta["metrics"]; large?: boolean }) {
  return (
    <dl className={`grid gap-x-8 gap-y-5 ${large ? "sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-2 sm:grid-cols-4"}`}>
      {metrics.map((m) => (
        <div key={m.label} className="border-t border-border-subtle pt-3">
          <dd className={`font-display text-t-lime ${large ? "text-3xl md:text-4xl" : "text-2xl"}`}>
            <SlidingNumber value={m.value} />
          </dd>
          <dt className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">
            {m.label}
          </dt>
        </div>
      ))}
    </dl>
  );
}

function Points({ points }: { points: string[] }) {
  return (
    <ul className="space-y-3">
      {points.map((pt, i) => (
        <li key={i} className="flex items-start gap-3 text-[15px] leading-relaxed text-text-secondary">
          <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-t-lime" />
          <span>{pt}</span>
        </li>
      ))}
    </ul>
  );
}

export function Experience() {
  const [viewMode, setViewMode] = useState<ViewMode>("timeline");
  const [activeId, setActiveId] = useState(timeline[0].id);
  const activeRole = timeline.find((r) => r.id === activeId) ?? timeline[0];
  const activeMeta = COMPANY_DETAILS[activeRole.id] ?? COMPANY_DETAILS.hashedin;

  return (
    <section id="experience" aria-labelledby="experience-title" className="chapter">
      <div className="shell">
        <ChapterHead
          no="No. 05"
          label="Experience"
          id="experience-title"
          title={
            <>
              Three chapters, <em className="italic text-t-lime">one craft.</em>
            </>
          }
          lede="3.5+ years of delivering high-concurrency enterprise web and mobile solutions at HashedIn by Deloitte for Fortune 500 financial, hospitality, and insurance leaders."
        />

        {/* View switcher: quiet text tabs on a rule */}
        <Reveal className="mt-12">
          <div role="tablist" aria-label="Experience view modes" className="flex gap-8 border-b border-border-strong">
            {(
              [
                ["timeline", "Timeline"],
                ["deep-dive", "In detail"],
              ] as [ViewMode, string][]
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                role="tab"
                aria-selected={viewMode === mode}
                onClick={() => setViewMode(mode)}
                className={`relative -mb-px pb-3 text-sm font-semibold transition-colors ${
                  viewMode === mode ? "text-text-primary" : "text-text-muted hover:text-text-primary"
                }`}
              >
                {label}
                {viewMode === mode && (
                  <motion.span
                    layoutId="expViewModeIndicator"
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-t-lime"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            ))}
          </div>
        </Reveal>

        {viewMode === "timeline" ? (
          <div>
            {timeline.map((item, idx) => {
              const meta = COMPANY_DETAILS[item.id] ?? COMPANY_DETAILS.hashedin;
              return (
                <Reveal key={item.id} delay={idx * 0.05}>
                  <article className="index-row md:grid-cols-[200px_1fr] md:gap-12 lg:grid-cols-[240px_1fr_1.2fr]">
                    <div>
                      <p className="font-display text-lg italic text-t-lime">{item.dates}</p>
                      {item.location && (
                        <p className="mt-1 text-sm text-text-muted">{item.location}</p>
                      )}
                      {item.clientBadge && (
                        <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">
                          {item.clientBadge}
                        </p>
                      )}
                    </div>

                    <div>
                      <h3 className="display-md text-text-primary">{item.title}</h3>
                      <p className="mt-2 text-base font-semibold text-text-primary">{item.org}</p>
                      <p className="mt-1 text-sm italic text-text-muted">{meta.badgeName}</p>
                      <div className="mt-8">
                        <Metrics metrics={meta.metrics} />
                      </div>
                    </div>

                    <div className="md:col-start-2 lg:col-start-auto">
                      <Points points={item.points} />
                    </div>
                  </article>
                </Reveal>
              );
            })}
            <div className="rule" aria-hidden="true" />
          </div>
        ) : (
          <div className="mt-4 grid items-start gap-12 lg:grid-cols-[300px_1fr]">
            {/* Role index */}
            <div>
              <p className="py-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                Choose a role
              </p>
              <div className="border-b border-border-subtle">
                {timeline.map((item) => {
                  const isSelected = activeId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      aria-pressed={isSelected}
                      className={`block w-full border-t border-border-subtle py-5 text-left transition-colors ${
                        isSelected ? "text-text-primary" : "text-text-muted hover:text-text-primary"
                      }`}
                    >
                      <span className="flex items-baseline justify-between gap-3">
                        <span className={`font-display text-xl ${isSelected ? "italic text-t-lime" : ""}`}>
                          {item.org}
                        </span>
                        <span aria-hidden="true">{isSelected ? "→" : ""}</span>
                      </span>
                      <span className="mt-1 block text-sm">{item.title}</span>
                      <span className="mt-1 block text-xs text-text-muted">
                        {item.dates}
                        {item.location && <> · {item.location}</>}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Role in detail */}
            <AnimatePresence mode="wait">
              <motion.article
                key={activeRole.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="border-t border-border-strong pt-8 lg:mt-[52px]"
              >
                <p className="font-display text-lg italic text-t-lime">{activeRole.dates}</p>
                <h3 className="display-lg mt-3 text-text-primary">{activeRole.title}</h3>
                <p className="mt-3 text-base font-semibold text-text-primary">
                  {activeRole.org}
                  {activeRole.location && (
                    <span className="font-normal text-text-muted"> · {activeRole.location}</span>
                  )}
                </p>
                <p className="mt-1 text-sm italic text-text-muted">{activeMeta.badgeName}</p>
                {activeRole.clientBadge && (
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">
                    Scope — <span className="text-t-lime">{activeRole.clientBadge}</span>
                  </p>
                )}

                <h4 className="mt-12 text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                  Outcomes
                </h4>
                <div className="mt-4">
                  <Metrics metrics={activeMeta.metrics} large />
                </div>

                <h4 className="mt-12 text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                  Tools of the work
                </h4>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {activeMeta.stack.map((tech) => (
                    <li key={tech} className="chip">{tech}</li>
                  ))}
                </ul>

                <h4 className="mt-12 text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                  The work itself
                </h4>
                <div className="mt-4 max-w-3xl">
                  <Points points={activeRole.points} />
                </div>

                <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-6 text-sm text-text-muted">
                  <span>{activeRole.org}</span>
                  <a
                    href="https://www.linkedin.com/in/im-kaushal/details/experience/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-line text-text-primary"
                  >
                    View LinkedIn profile ↗
                  </a>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
