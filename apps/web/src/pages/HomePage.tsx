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
// import { MtrustDeskDemo } from "../sections/MtrustDeskDemo";

export function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        const timer = setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 100);
        return () => clearTimeout(timer);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location.hash, location.pathname]);
  return (
    <div className="w-full min-w-0">
      <Hero />
      <ImpactMatrix />
      <Services />
      <section aria-label="Interactive terminal" className="mx-auto w-full max-w-shell px-4 pb-4 md:px-12">
        <p className="section-label">For the curious</p>
        <h2 className="mb-6 mt-3 font-display text-headline-lg text-text-primary">Ask the terminal</h2>
        <TerminalRunner />
      </section>
      <WorkspaceInspector />
      <StackArsenal />
      {/* Interactive Architecture Simulation / Incident Coordinator Desk (temporarily disabled) */}
      {/* <MtrustDeskDemo /> */}
      <Experience />
      <Awards />
      <KindWords />
      <FeaturedBlogs />
      <Builds />
      <Education />
      <Contact />
    </div>
  );
}
