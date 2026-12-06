import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { nav, site } from "../content/site";
import { CommandPalette } from "./CommandPalette";
import { SkipLink } from "./SkipLink";
import { ThemeToggle } from "./ThemeToggle";
import { Icon } from "./telemetry/Icon";
import { downloadResume } from "../lib/downloadResume";

function openCommandPalette() {
  window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true, bubbles: true }));
}

export function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scrollspy for the active nav tab
  useEffect(() => {
    if (location.pathname.startsWith("/blog")) {
      setActiveSection("blog");
      return;
    }
    if (location.pathname !== "/") {
      setActiveSection("");
      return;
    }
    const observers: IntersectionObserver[] = [];
    nav
      .filter((item) => item.href.startsWith("/#"))
      .forEach((item) => {
        const el = document.getElementById(item.id);
        if (!el) return;
        const obs = new IntersectionObserver(
          (entries) => entries.forEach((e) => e.isIntersecting && setActiveSection(item.id)),
          { rootMargin: "-25% 0px -60% 0px" },
        );
        obs.observe(el);
        observers.push(obs);
      });
    return () => observers.forEach((o) => o.disconnect());
  }, [location.pathname]);


  const isActive = (item: (typeof nav)[number]) =>
    item.href.startsWith("/#") ? location.pathname === "/" && activeSection === item.id : location.pathname.startsWith(item.href);

  const isHome = location.pathname === "/";

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-canvas">
      <SkipLink />

      <header
        className={`sticky top-0 z-40 w-full backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? "bg-canvas/95 shadow-[0_1px_3px_rgba(20,22,26,0.06)]" : "bg-canvas/90"
        }`}
      >
        <div className="mx-auto flex w-full max-w-page items-center justify-between gap-4 px-6 py-4 md:px-12">
          <Link to="/" className="text-xl font-bold tracking-tight text-text-primary sm:text-[22px]" aria-label={`${site.name}, home`}>
            {site.name}
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {nav.map((item) => {
              const on = isActive(item);
              return (
                <Link
                  key={item.id}
                  to={item.href}
                  onClick={() => item.href.startsWith("/#") && setActiveSection(item.id)}
                  aria-current={on ? "page" : undefined}
                  className={`text-[15px] transition-colors ${on ? "text-text-primary" : "text-text-secondary hover:text-text-primary"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => downloadResume("Kaushal_Kumar_Resume.pdf")}
              className="inline-flex items-center justify-center rounded-lg border border-border-strong bg-card px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-t-lime/50"
            >
              Resume
            </button>
            <a
              href={`mailto:${site.publicEmail}`}
              className="inline-flex items-center justify-center rounded-lg bg-t-lime px-4 py-2 text-sm font-medium text-on-accent transition-colors hover:bg-amber-dim"
            >
              Email me
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-strong bg-card text-text-secondary transition-colors hover:text-t-lime"
            >
              <Icon name="linkedin" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      <CommandPalette />

      <main id="main" className="w-full min-w-0 flex-1">
        <Outlet />
      </main>

      <footer className={`${isHome ? "" : "mt-16"} bg-[#30312E] text-white/75`}>
        <div className="mx-auto flex w-full max-w-page flex-col gap-4 border-t border-white/10 px-6 py-8 text-[15px] md:flex-row md:items-center md:justify-between md:px-12">
          <p>
            © {new Date().getFullYear()} {site.name} · Bengaluru, India
          </p>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/blog" className="hover:text-white">
              Blog
            </Link>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              GitHub
            </a>
            <button type="button" onClick={openCommandPalette} className="hover:text-white">
              Search
            </button>
            <ThemeToggle className="!border-white/25 !bg-transparent" />
          </nav>
        </div>
      </footer>
    </div>
  );
}
