import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Awards } from "../sections/Awards";
import { Builds } from "../sections/Builds";
import { Education } from "../sections/Education";
import { Experience } from "../sections/Experience";
import { FeaturedBlogs } from "../sections/FeaturedBlogs";
import { FurtherOutcomes } from "../sections/ImpactMatrix";
import { KindWords } from "../sections/KindWords";
import { StackArsenal } from "../sections/StackArsenal";
import { usePageSeo } from "../lib/seo";

// Full-detail profile, moved off the landing page (27 Dec 2026 short-scan
// redesign) so the home page stays a 30-second recruiter scan. All content
// preserved here: experience, stack, outcomes, awards, kind words, builds,
// education and featured writing.
export function ProfilePage() {
  usePageSeo(
    "Profile — Kaushal Kumar, Full-Stack & GenAI Engineer, Bengaluru",
    "Full profile of Kaushal Kumar: 4 years of enterprise software experience since 2023, HashedIn by Deloitte since July 2024, React, TypeScript, Angular, React Native, Python, FastAPI, Kafka and production GenAI. Awards, stack and education.",
    "/profile",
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
        <p className="kicker"><span className="no">§</span> Full profile</p>
        <h1 className="display-lg mt-8 max-w-4xl text-text-primary">
          The long version, <em className="text-t-lime">for the record.</em>
        </h1>
        <p className="lede mt-6 max-w-2xl">
          Experience, stack, measured outcomes, awards and education — everything
          behind the thirty-second scan on the home page.
        </p>
      </header>
      <Experience />
      <StackArsenal />
      <FurtherOutcomes />
      <Awards />
      <KindWords no="No. 05" />
      <Builds />
      <Education />
      <FeaturedBlogs />
    </div>
  );
}
