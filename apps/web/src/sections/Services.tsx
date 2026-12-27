import { site } from "../content/site";
import { Reveal } from "../components/ui/Chapter";
const services=[
 {n:"01",title:"GenAI products, end to end",body:"Production RAG, tool-calling agents, MCP servers and LangGraph workflows, with guardrails, evaluation and cost tracking built in from day one, not bolted on later.",proof:"Shipped for a global hospitality enterprise at HashedIn by Deloitte."},
 {n:"02",title:"Full-stack product builds",body:"React and TypeScript frontends on Python/FastAPI backends. Dense operational workbenches, data grids and dashboards that stay fast under real enterprise load.",proof:"−35% LCP and −28% bundle size on a coordinator workspace; 4.1s → 2.6s on financial grids."},
 {n:"03",title:"Forward-deployed engineering",body:"Embedded with your team and your users: discovery, prototyping, deployment and iteration in the room where the problem lives, until it runs in production.",proof:"Client-facing delivery across banking and hospitality, with awards for ownership."},
];
const process=["Discover","Prototype","Build","Ship & measure"];
export function Services(){
  return(
    <section id="services" aria-labelledby="services-title" className="panel-ink">
      <div className="shell chapter">
        <Reveal>
          <p className="kicker"><span className="no">02</span> For clients &amp; teams</p>
          <h2 id="services-title" className="display-lg mt-8 max-w-3xl">What I can build <em>for you.</em></h2>
          <p className="lede mt-6 max-w-2xl">The same craft behind the case studies, available for select freelance and consulting engagements alongside full-time roles.</p>
        </Reveal>
        <div className="mt-16">
          {services.map((s,i)=>(
            <Reveal key={s.n} delay={i*0.06}>
              <article className="grid gap-4 border-t border-current/20 py-10 md:grid-cols-12 md:gap-8" style={{borderColor:"rgb(var(--ink-panel-text)/0.18)"}}>
                <span className="font-display text-lg italic opacity-60 md:col-span-1">{s.n}</span>
                <h3 className="display-md md:col-span-4">{s.title}</h3>
                <div className="md:col-span-7 lg:col-span-5">
                  <p className="lede" style={{fontSize:16}}>{s.body}</p>
                  <p className="mt-4 font-display italic opacity-70">{s.proof}</p>
                </div>
              </article>
            </Reveal>))}
        </div>
        <Reveal>
          <ol className="mt-6 flex flex-wrap gap-x-10 gap-y-3 border-t pt-8 text-sm" style={{borderColor:"rgb(var(--ink-panel-text)/0.18)"}} aria-label="Engagement process">
            {process.map((p,i)=><li key={p}><span className="font-display italic opacity-60">{String(i+1).padStart(2,"0")}</span>&nbsp;&nbsp;{p}</li>)}
          </ol>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={`mailto:${site.publicEmail}?subject=${encodeURIComponent("Project enquiry")}`} className="btn-accent">Start a project conversation</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{color:"inherit"}}>Connect on LinkedIn</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
