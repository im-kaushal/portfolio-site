import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Hero } from "../sections/Hero";
import { Career, ContactCta, Glance, Impact, Skills } from "../sections/Editorial";
import { KindWords } from "../sections/KindWords";

/** Home page laid out like the Stitch v5 "Editorial" design. */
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
      <Impact />
      <KindWords />
      <Career />
      <Skills />
      <ContactCta />
    </div>
  );
}
