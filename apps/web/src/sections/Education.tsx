import { educationHistory, languages } from "../content/site";
import { ChapterHead, Reveal } from "../components/ui/Chapter";

const ACADEMIC_DISCIPLINES = [
  "Data Structures",
  "Algorithms",
  "Operating Systems",
  "Database Systems",
  "Software Architecture",
  "Computer Networks",
  "Object-Oriented Design",
  "Discrete Mathematics",
];

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="chapter">
      <div className="shell">
        <ChapterHead
          no="No. 07"
          label="Foundations"
          id="education-title"
          title={
            <>
              Education &amp; <em className="italic text-t-lime">languages.</em>
            </>
          }
          lede="Bachelor of Technology in Computer Science & Engineering with strong foundations in algorithms, distributed systems, and computer science theory."
        />

        {/* Academic history as ruled rows */}
        <div className="mt-16">
          {educationHistory.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <article className="index-row md:grid-cols-[180px_1fr_1fr] md:gap-10">
                <div>
                  <p className="font-display text-lg italic text-t-lime">{item.period}</p>
                  {item.score && (
                    <p className="mt-2 font-display text-2xl text-text-primary">{item.score}</p>
                  )}
                </div>
                <div>
                  <h3 className="display-md text-text-primary">{item.school}</h3>
                  <p className="mt-2 text-sm font-semibold text-text-secondary">{item.degree}</p>
                </div>
                {item.notes && (
                  <p className="text-[15px] leading-relaxed text-text-secondary">{item.notes}</p>
                )}
              </article>
            </Reveal>
          ))}
          <div className="rule" aria-hidden="true" />
        </div>

        {/* Languages & disciplines */}
        <div className="mt-16 grid gap-14 md:grid-cols-2 md:gap-16">
          <Reveal>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
              Languages
            </h3>
            <dl className="mt-4">
              {languages.map((lang) => (
                <div
                  key={lang.language}
                  className="flex items-baseline justify-between gap-4 border-t border-border-subtle py-5"
                >
                  <dt className="font-display text-2xl italic text-text-primary">{lang.language}</dt>
                  <dd className="text-right text-sm text-text-secondary">{lang.proficiency}</dd>
                </div>
              ))}
            </dl>
            <div className="rule" aria-hidden="true" />
          </Reveal>

          <Reveal delay={0.06}>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
              Core academic disciplines
            </h3>
            <ul className="mt-4">
              {ACADEMIC_DISCIPLINES.map((subject) => (
                <li
                  key={subject}
                  className="border-t border-border-subtle py-3 font-display text-xl text-text-primary"
                >
                  {subject}
                </li>
              ))}
            </ul>
            <div className="rule" aria-hidden="true" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
