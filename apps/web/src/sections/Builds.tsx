import { personalProjects, type PersonalProject } from "../content/site";
import { Branches } from "@lucasmarkes/hairline/react";
import { ChapterHead, Reveal } from "../components/ui/Chapter";

const GITHUB_PATH =
  "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z";

export function Builds() {
  return (
    <section id="builds" aria-labelledby="builds-title" className="chapter">
      <div className="shell">
        <div className="flex items-end justify-between gap-10">
          <div className="min-w-0 flex-1">
            <ChapterHead
              no="No. 06"
              label="Independent work"
              id="builds-title"
              title={
                <>
                  Things built <em className="italic text-t-lime">after hours.</em>
                </>
              }
              lede="Open-source developer tools, AI-assisted agents, and web applications exploring emerging patterns in modern full-stack engineering, LLM orchestration, and high-performance client architectures."
            />
          </div>
          <Branches
            play
            intensity={0.6}
            label="Isometric line figure of a branching commit graph"
            className="hairline-figure hidden w-56 shrink-0 lg:block"
          />
        </div>

        {/* Project index */}
        <div className="mt-16">
          {personalProjects.map((project: PersonalProject, idx) => {
            const hasLiveApp = project.liveHref && project.liveHref !== project.repoHref;
            return (
              <Reveal key={project.id} delay={idx * 0.04}>
                <article className="index-row md:grid-cols-[220px_1fr_220px] md:gap-10">
                  <div>
                    <p className="font-display text-2xl italic text-t-lime">{project.name}</p>
                    {hasLiveApp && (
                      <p className="mt-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-t-emerald">
                        <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-t-emerald" />
                        Live
                      </p>
                    )}
                  </div>

                  <div>
                    <h3 className="display-md text-text-primary">{project.title}</h3>
                    <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-text-secondary">
                      {project.blurb}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <li key={tech} className="chip">{tech}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-start gap-x-6 gap-y-3 md:flex-col md:items-end">
                    {hasLiveApp && (
                      <a
                        href={project.liveHref}
                        target="_blank"
                        rel="noreferrer"
                        className="link-line text-sm text-text-primary"
                      >
                        Visit live app <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    <a
                      href={project.repoHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-text-secondary transition-colors hover:text-t-lime"
                    >
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" clipRule="evenodd" d={GITHUB_PATH} />
                      </svg>
                      GitHub repository <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
          <div className="rule" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
