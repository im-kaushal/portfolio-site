import { awards, certifications, experience, metrics, profile, skillGroups } from "./content/portfolio";

const nav = ["Work", "Experience", "Skills", "Recognition", "Contact"];

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="section-title">
      <p>{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  );
}

export function App() {
  return (
    <div className="site">
      <a className="skip" href="#main">Skip to content</a>
      <header className="header">
        <a className="brand" href="#top" aria-label="Kaushal Kumar home">K<span>.</span></a>
        <nav aria-label="Primary">
          {nav.map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}
        </nav>
        <a className="header-cta" href={`mailto:${profile.email}`}>Let&apos;s talk</a>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">Full-stack · GenAI · Bengaluru</p>
            <h1>I build production software that thinks, then proves it.</h1>
            <p className="lede">{profile.summary}</p>
            <div className="actions">
              <a className="button primary" href="#work">See the work</a>
              <a className="button" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="button" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
            <p className="tagline">{profile.tagline}</p>
          </div>
          <aside className="hero-panel" aria-label="Profile summary">
            <img src="/kaushal-headshot.png" alt="Kaushal Kumar" />
            <div>
              <strong>{profile.name}</strong>
              <span>{profile.role}</span>
              <span>{profile.focus}</span>
            </div>
          </aside>
        </section>

        <section className="metrics" aria-label="Selected results">
          {metrics.map((metric) => (
            <article key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></article>
          ))}
        </section>

        <section className="section" id="work">
          <SectionTitle eyebrow="Selected work" title="Systems shipped for real operations." />
          <div className="work-grid">
            {experience.flatMap((job) => job.projects).map((project, index) => (
              <article className="work-card" key={project.name}>
                <span className="number">0{index + 1}</span>
                <p className="period">{project.period}</p>
                <h3>{project.name}</h3>
                <p>{project.points[0]}</p>
                <ul className="chips">{project.stack.slice(0, 6).map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section split" id="experience">
          <SectionTitle eyebrow="Experience" title="From interface to infrastructure." />
          <div className="timeline">
            {experience.map((job) => (
              <article key={job.company}>
                <div className="job-head"><div><h3>{job.title}</h3><p>{job.company}</p></div><span>{job.period}</span></div>
                {job.projects.map((project) => (
                  <div className="project" key={project.name}>
                    <h4>{project.name}</h4>
                    <ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  </div>
                ))}
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="skills">
          <SectionTitle eyebrow="Capabilities" title="One engineer, the whole stack." />
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article key={group.title}><h3>{group.title}</h3><ul className="chips">{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></article>
            ))}
          </div>
          <div className="genai-strip">
            <strong>Production GenAI, not demos.</strong>
            <span>RAG over vector stores · Agent tool calling · MCP servers · LangGraph workflows · Guardrails · Cost tracking</span>
          </div>
        </section>

        <section className="section split" id="recognition">
          <SectionTitle eyebrow="Recognition" title="Certified, awarded, still learning." />
          <div>
            <h3 className="subhead">Certifications</h3>
            {certifications.map((item) => <article className="row" key={item.name}><div><strong>{item.name}</strong><span>{item.issuer}</span></div><time>{item.date}</time></article>)}
            <h3 className="subhead">Awards</h3>
            {awards.map((item) => <article className="row" key={item.name + item.date}><div><strong>{item.name}</strong><span>{item.detail}</span></div><time>{item.date}</time></article>)}
            <h3 className="subhead">Education</h3>
            <article className="row"><div><strong>B.Tech, Computer Science</strong><span>Lovely Professional University · CGPA 7.61</span></div><time>2019 — 2023</time></article>
          </div>
        </section>

        <section className="contact" id="contact">
          <p className="eyebrow">Next role, next system, next hard problem</p>
          <h2>Let&apos;s build something useful.</h2>
          <p>{profile.location} · Open to relocating within India</p>
          <div className="actions center">
            <a className="button primary" href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="button" href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
          </div>
        </section>
      </main>
      <footer><span>© 2026 Kaushal Kumar</span><span>Read less. Learn more.</span></footer>
    </div>
  );
}
