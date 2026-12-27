import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Awards } from "../sections/Awards";
import { Builds } from "../sections/Builds";
import { Contact } from "../sections/Contact";
import { Education } from "../sections/Education";
import { Experience } from "../sections/Experience";
import { FeaturedBlogs } from "../sections/FeaturedBlogs";
import { Hero } from "../sections/Hero";
import { ImpactMatrix } from "../sections/ImpactMatrix";
import { StackArsenal } from "../sections/StackArsenal";
import { WorkspaceInspector } from "../sections/WorkspaceInspector";
import { KindWords } from "../sections/KindWords";
import { Services } from "../sections/Services";
import { TerminalRunner } from "../components/telemetry/TerminalRunner";
import { ChapterHead } from "../components/ui/Chapter";

const disciplines=["GenAI","RAG","MCP","Agents","React","TypeScript","Python","FastAPI","LangGraph","Kafka","React Native","Angular"];
function Ticker(){
  const row=(hidden:boolean)=>(
    <span className="inline-flex items-center" aria-hidden={hidden||undefined}>
      {disciplines.map(d=>(
        <span key={d} className="inline-flex items-center">
          <span className="px-6 font-display text-xl italic text-text-secondary md:text-2xl">{d}</span>
          <span className="text-t-lime" aria-hidden="true">✦</span>
        </span>))}
    </span>);
  return(<div className="ticker" aria-label="Disciplines"><div className="ticker-track">{row(false)}{row(true)}</div></div>);
}
export function HomePage(){
  const location=useLocation();
  useEffect(()=>{
    if(location.hash){
      const el=document.getElementById(location.hash.replace("#",""));
      if(el){const t=setTimeout(()=>el.scrollIntoView({behavior:"smooth"}),100);return()=>clearTimeout(t);}
    }else window.scrollTo({top:0,behavior:"instant"});
  },[location.hash,location.pathname]);
  return(
    <div className="w-full min-w-0">
      <Hero/>
      <Ticker/>
      <ImpactMatrix/>
      <Services/>
      <Experience/>
      <StackArsenal/>
      <WorkspaceInspector/>
      <section aria-label="Interactive terminal" className="shell chapter">
        <ChapterHead no="05" label="For the curious" title={<>Ask the <em className="text-t-lime">terminal.</em></>}
          lede="A small interactive console over the same facts on this page. Type help to begin."/>
        <div className="mt-12"><TerminalRunner/></div>
      </section>
      <Awards/>
      <KindWords/>
      <FeaturedBlogs/>
      <Builds/>
      <Education/>
      <Contact/>
    </div>
  );
}
