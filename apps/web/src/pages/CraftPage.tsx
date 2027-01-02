import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { WorkspaceInspector } from "../sections/WorkspaceInspector";
import { TerminalRunner } from "../components/telemetry/TerminalRunner";
import { ChapterHead } from "../components/ui/Chapter";
import { usePageSeo } from "../lib/seo";

// Interactive craft pieces, moved off the landing page (27 Dec 2026
// short-scan redesign): workspace inspector + terminal, preserved intact.
export function CraftPage() {
  usePageSeo(
    "Craft — Kaushal Kumar, Full-Stack & GenAI Engineer",
    "Interactive craft pieces by Kaushal Kumar, a Bengaluru software engineer: workspace inspector and terminal over his enterprise frontend, backend and GenAI work.",
    "/craft",
  );
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.replace("#", ""));
      if (el) {
        const t = setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100);
        return () => clearTimeout(t);
      }
    } else window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.hash, location.pathname]);
  return (
    <div className="w-full min-w-0">
      <header className="shell pb-4 pt-14 md:pt-24">
        <p className="kicker"><span className="no">§</span> Craft</p>
        <h1 className="display-lg mt-8 max-w-4xl text-text-primary">
          How the work <em className="text-t-lime">actually runs.</em>
        </h1>
        <p className="lede mt-6 max-w-2xl">
          The interactive pieces — a workspace inspector and a small terminal
          over the same facts as the rest of the site.
        </p>
      </header>
      <WorkspaceInspector />
      <section aria-label="Interactive terminal" className="shell chapter">
        <ChapterHead no="No. 02" label="For the curious" title={<>Ask the <em className="text-t-lime">terminal.</em></>}
          lede="A small interactive console over the same facts on this page. Type help to begin." />
        <div className="mt-12"><TerminalRunner /></div>
      </section>
    </div>
  );
}
