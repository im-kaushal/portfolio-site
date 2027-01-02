import { Link } from "react-router-dom";
import { caseStudies } from "../content/site";
import { impactMatrix } from "../content/telemetry";
import { ChapterHead, Reveal } from "../components/ui/Chapter";
export function FurtherOutcomes(){
  const rest=impactMatrix.filter(c=>!c.caseStudy);
  return(
    <section id="impact-more" aria-label="Further measured outcomes" className="shell chapter">
      <Reveal>
        <h2 className="kicker"><span className="no">+</span> Further measured outcomes</h2>
        <div className="mt-4 grid md:grid-cols-3">
          {rest.map(c=>(
            <article key={c.id} className="border-t border-border-subtle py-8 pr-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">{c.sector} · {c.tag}</p>
              <div className="display-md mt-3 text-t-lime">{c.metric}</div>
              <h3 className="mt-2 font-display text-xl text-text-primary">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{c.body}</p>
              <p className="mt-3 text-sm text-text-muted">{c.metricLabel} · {c.metricAside}</p>
              <p className="mt-4 flex flex-wrap gap-2">{c.stack.map(s=><span key={s} className="chip">{s}</span>)}</p>
            </article>))}
        </div>
      </Reveal>
    </section>
  );
}
export function ImpactMatrix({compact=false}:{compact?:boolean}={}){
  return(
    <section id="impact" aria-labelledby="impact-title" className="shell chapter">
      <ChapterHead no="01" label="Selected work" id="impact-title"
        title={<>Enterprise systems,<br/><em className="text-t-lime">measured</em> in production.</>}
        lede="Real performance budgets and delivery wins shipped for Fortune 500 banking and hospitality teams. Every number here comes from production."/>
      <div className="mt-16">
        {caseStudies.map((c,i)=>(
          <Reveal key={c.slug} delay={i*0.05}>
            <Link to={`/work/${c.slug}`} className="index-row group md:grid-cols-12 md:items-baseline" aria-label={`${c.title}: read the case study`}>
              <span className="font-display text-lg italic text-t-lime md:col-span-1">{String(i+1).padStart(2,"0")}</span>
              <span className="md:col-span-5">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">{c.client} · {c.period}</span>
                <span className="display-md mt-2 block text-text-primary transition group-hover:text-t-lime">{c.title}</span>
                <span className="mt-2 block text-sm text-text-muted">{c.role}</span>
              </span>
              <span className="md:col-span-4">
                <span className="block leading-relaxed text-text-secondary">{c.blurb}</span>
                <span className="mt-3 block font-display italic text-text-secondary">{c.outcomes[0]}</span>
                <span className="mt-4 flex flex-wrap gap-2">{c.stack.slice(0,5).map(s=><span key={s} className="chip">{s}</span>)}</span>
              </span>
              <span className="font-display text-2xl text-text-muted transition group-hover:translate-x-1 group-hover:text-t-lime md:col-span-2 md:text-right" aria-hidden="true">→</span>
            </Link>
          </Reveal>))}
      </div>
      {compact ? (
        <Reveal>
          <p className="mt-12 text-sm text-text-muted">
            More measured outcomes, experience and stack live on the{" "}
            <Link to="/profile" className="link-line font-medium text-text-primary">full profile →</Link>
          </p>
        </Reveal>
      ) : null}
    </section>
  );
}
