import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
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
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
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

  useEffect(() => setMobileNavOpen(false), [location.pathname, location.hash]);


  const isActive = (item: (typeof nav)[number]) =>
    item.href.startsWith("/#") ? location.pathname === "/" && activeSection === item.id : location.pathname.startsWith(item.href);


  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-canvas">
      <SkipLink />

      <header
        className={`sticky top-0 z-40 w-full backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? "bg-canvas/95 shadow-[0_1px_3px_rgba(20,22,26,0.06)]" : "bg-canvas/90"
        }`}
      >
        <div className="mx-auto flex w-full max-w-page items-center justify-between gap-4 px-6 py-4 md:px-12">
          <Link to="/" className="whitespace-nowrap text-xl font-bold tracking-tight text-text-primary sm:text-[22px]" aria-label={`${site.name}, home`}>
            {site.name}
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-5 xl:flex">
            {nav.map((item) => {
              const on = isActive(item);
              return (
                <Link
                  key={item.id}
                  to={item.href}
                  onClick={() => item.href.startsWith("/#") && setActiveSection(item.id)}
                  aria-current={on ? "page" : undefined}
                  className={`whitespace-nowrap text-[15px] transition-colors ${on ? "text-text-primary" : "text-text-secondary hover:text-text-primary"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={openCommandPalette}
              className="hidden h-9 w-9 items-center justify-center rounded-lg border border-border-strong bg-card text-text-muted transition-colors hover:text-text-primary md:inline-flex"
              title="Search (⌘K)"
              aria-label="Search (⌘K)"
            >
              <Icon name="search" className="h-4 w-4" />
            </button>
            <ThemeToggle className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => downloadResume("Kaushal_Kumar_Resume.pdf")}
              className="hidden sm:inline-flex items-center justify-center rounded-lg border border-border-strong bg-card px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-t-lime/50"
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
            <button
              type="button"
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileNavOpen((o) => !o)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-strong bg-card text-text-secondary xl:hidden"
            >
              <Icon name={mobileNavOpen ? "close" : "menu"} className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileNavOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileNavOpen(false)}
              className="fixed inset-0 z-30 bg-canvas/70 backdrop-blur-sm xl:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="card-elevation fixed inset-x-4 top-[76px] z-40 mx-auto max-w-lg p-4 xl:hidden"
            >
              <ul className="space-y-1">
                {nav.map((item, i) => {
                  const on = isActive(item);
                  return (
                    <li key={item.id}>
                      <Link
                        to={item.href}
                        onClick={() => setMobileNavOpen(false)}
                        className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-[15px] ${
                          on ? "bg-t-lime/10 text-t-lime" : "text-text-secondary hover:bg-raised"
                        }`}
                      >
                        <span>
                          <span className="font-mono text-xs text-text-muted">{String(i + 1).padStart(2, "0")}</span> {item.label}
                        </span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border-subtle pt-4 text-sm">
                <button
                  type="button"
                  onClick={() => {
                    setMobileNavOpen(false);
                    void downloadResume("Kaushal_Kumar_Resume.pdf");
                  }}
                  className="col-span-2 flex items-center justify-center gap-2 rounded-lg bg-t-lime px-3 py-2.5 font-medium text-on-accent"
                >
                  <Icon name="download" className="h-4 w-4" /> Resume
                </button>
                <ThemeToggle className="!h-auto !w-auto justify-self-stretch" />
                <button
                  type="button"
                  onClick={() => {
                    setMobileNavOpen(false);
                    openCommandPalette();
                  }}
                  className="col-span-3 flex items-center justify-center gap-2 rounded-lg border border-border-strong bg-card px-3 py-2.5 text-text-secondary"
                >
                  <Icon name="search" className="h-4 w-4" /> Search ⌘K
                </button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      <CommandPalette />

      <main id="main" className="w-full min-w-0 flex-1">
        <Outlet />
      </main>

      <footer className="mt-16 bg-[#30312E] text-white/75">
        <div className="mx-auto flex w-full max-w-page flex-col gap-4 border-t border-white/10 px-6 py-8 text-[15px] md:flex-row md:items-center md:justify-between md:px-12">
          <p>
            © {new Date().getFullYear()} {site.name} · Bengaluru, India
          </p>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              GitHub
            </a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              WhatsApp
            </a>
            <Link to="/blog" className="hover:text-white">
              Blog
            </Link>
            <button type="button" onClick={openCommandPalette} className="hover:text-white">
              Search ⌘K
            </button>
          </nav>
        </div>
      </footer>
    </div>
  );
}
