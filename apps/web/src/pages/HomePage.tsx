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
import { Glance } from "../sections/Editorial";
// import { MtrustDeskDemo } from "../sections/MtrustDeskDemo";

/** Home page: every section from before, in the Stitch v5 editorial look. */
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
      <Glance />
      <ImpactMatrix />
      <KindWords />
      <Experience />
      <Awards />
      <WorkspaceInspector />
      <StackArsenal />
      {/* Interactive Architecture Simulation / Incident Coordinator Desk (temporarily disabled) */}
      {/* <MtrustDeskDemo /> */}
      <FeaturedBlogs />
      <Builds />
      <Education />
      <Contact />
    </div>
  );
}
