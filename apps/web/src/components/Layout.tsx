import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { nav, site } from "../content/site";
import { CommandPalette } from "./CommandPalette";
import { SkipLink } from "./SkipLink";
import { ThemeToggle } from "./ThemeToggle";
import { Icon } from "./telemetry/Icon";
import { downloadResume } from "../lib/downloadResume";

function openCommandPalette(){window.dispatchEvent(new KeyboardEvent("keydown",{key:"k",metaKey:true,bubbles:true}));}

export function Layout(){
  const [mobileNavOpen,setMobileNavOpen]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  const [activeSection,setActiveSection]=useState("overview");
  const location=useLocation();
  useEffect(()=>{const f=()=>setScrolled(window.scrollY>8);f();window.addEventListener("scroll",f,{passive:true});return()=>window.removeEventListener("scroll",f);},[]);
  useEffect(()=>{
    if(location.pathname.startsWith("/blog")){setActiveSection("blog");return;}
    if(location.pathname!=="/"){setActiveSection("");return;}
    const obs:IntersectionObserver[]=[];
    nav.filter(i=>i.href.startsWith("/#")).forEach(item=>{
      const el=document.getElementById(item.id); if(!el)return;
      const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActiveSection(item.id)),{rootMargin:"-25% 0px -60% 0px"});
      o.observe(el);obs.push(o);
    });
    return()=>obs.forEach(o=>o.disconnect());
  },[location.pathname]);
  useEffect(()=>setMobileNavOpen(false),[location.pathname,location.hash]);
  const isActive=(item:(typeof nav)[number])=>item.href.startsWith("/#")?location.pathname==="/"&&activeSection===item.id:location.pathname.startsWith(item.href);
  return(
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <SkipLink/>
      <header className={`sticky top-0 z-40 w-full transition-colors ${scrolled?"border-b border-border-subtle bg-canvas/90 backdrop-blur-xl":"bg-canvas/60 backdrop-blur-md"}`}>
        <div className="shell flex h-[68px] items-center justify-between gap-3 md:h-[72px] md:gap-4">
          <Link to="/" className="shrink-0" aria-label={`${site.name}, home`}>
            <span className="font-display text-[22px] leading-none text-text-primary">Kaushal <em className="text-t-lime">Kumar</em></span>
            <span className="mt-1 hidden text-[11px] font-medium uppercase tracking-[0.18em] text-text-muted sm:block">Full-Stack &amp; GenAI · Bengaluru</span>
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {nav.map((item,i)=>{const on=isActive(item);return(
              <Link key={item.id} to={item.href} onClick={()=>item.href.startsWith("/#")&&setActiveSection(item.id)}
                aria-current={on?"page":undefined}
                className={`text-sm transition-colors ${on?"font-semibold text-text-primary":"text-text-muted hover:text-text-primary"}`}>
                <sup className="mr-1 font-display italic text-t-lime">{String(i+1).padStart(2,"0")}</sup>{item.label}
              </Link>);})}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={openCommandPalette} title="Search (⌘K)" aria-label="Open search"
              className="hidden h-10 items-center gap-2 rounded-full border border-border-subtle px-3 text-text-muted transition hover:border-border-strong hover:text-text-primary md:inline-flex">
              <Icon name="search" className="h-4 w-4"/><kbd className="font-mono text-[10px]">⌘K</kbd>
            </button>
            <ThemeToggle/>
            <button type="button" onClick={()=>downloadResume("Kaushal_Kumar_Resume.pdf")}
              className="hidden h-10 items-center rounded-full border border-border-strong px-4 text-sm font-semibold text-text-primary transition hover:border-t-lime sm:inline-flex">Résumé</button>
            <Link to="/#contact" className="hidden h-10 items-center rounded-full bg-t-lime px-4 text-sm font-semibold text-on-accent transition hover:-translate-y-px md:inline-flex">Contact</Link>
            <button type="button" aria-expanded={mobileNavOpen} aria-controls="mobile-navigation"
              aria-label={mobileNavOpen?"Close menu":"Open menu"} onClick={()=>setMobileNavOpen(o=>!o)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle text-text-secondary lg:hidden">
              <Icon name={mobileNavOpen?"close":"menu"} className="h-4 w-4"/>
            </button>
          </div>
        </div>
      </header>

      {/* Section index rail */}
      <nav aria-label="Section index" className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-4 2xl:flex">
        {nav.map((item,i)=>{const on=isActive(item);return(
          <Link key={item.id} to={item.href} aria-label={item.label} title={item.label}
            className={`font-display text-xs italic transition ${on?"text-t-lime":"text-text-muted/60 hover:text-text-primary"}`}>
            {String(i+1).padStart(2,"0")}
          </Link>);})}
      </nav>

      <AnimatePresence>
        {mobileNavOpen&&(<>
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setMobileNavOpen(false)}
            className="fixed inset-0 z-30 bg-canvas/70 backdrop-blur-sm lg:hidden" aria-hidden="true"/>
          <motion.nav id="mobile-navigation" aria-label="Mobile" initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}
            transition={{duration:0.18}} className="fixed inset-x-0 top-[68px] z-40 md:top-[72px] border-b border-border-strong bg-canvas px-5 py-6 lg:hidden">
            <ul className="mx-auto max-w-lg">
              {nav.map((item,i)=>{const on=isActive(item);return(
                <li key={item.id} className="border-t border-border-subtle first:border-t-0">
                  <Link to={item.href} onClick={()=>setMobileNavOpen(false)}
                    className={`flex min-h-[52px] items-center justify-between py-3 font-display text-2xl ${on?"text-t-lime":"text-text-primary"}`}>
                    <span><span className="mr-3 text-sm italic text-text-muted">{String(i+1).padStart(2,"0")}</span>{item.label}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>);})}
            </ul>
            <div className="mx-auto mt-5 flex max-w-lg gap-3">
              <button type="button" onClick={()=>{setMobileNavOpen(false);void downloadResume("Kaushal_Kumar_Resume.pdf");}} className="btn-ink flex-1 justify-center">Résumé</button>
              <button type="button" onClick={()=>{setMobileNavOpen(false);openCommandPalette();}} className="btn-ghost flex-1 justify-center">Search ⌘K</button>
            </div>
          </motion.nav>
        </>)}
      </AnimatePresence>

      <CommandPalette/>
      <main id="main" className="w-full min-w-0 flex-1"><Outlet/></main>

      <footer className="panel-ink mt-0">
        <div className="shell py-16 md:py-20">
          <p className="kicker"><span className="no">§</span> Colophon</p>
          <p className="display-lg mt-8">Kaushal <em>Kumar</em></p>
          <p className="lede mt-4 max-w-xl">Full-stack &amp; GenAI engineering from Bengaluru. Read less, learn more.</p>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t pt-8 text-sm" style={{borderColor:"rgb(var(--ink-panel-text)/0.18)"}}>
            <p className="opacity-70">© {new Date().getFullYear()} {site.name} · {site.employer} · Bengaluru, UTC+5:30</p>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2">
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:underline">WhatsApp</a>
              <a href={site.techInstagram} target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a>
              <a href={site.youtube} target="_blank" rel="noopener noreferrer" className="hover:underline">YouTube</a>
              <Link to="/blog" className="hover:underline">Blog</Link>
              <Link to="/#overview" className="hover:underline">Back to top ↑</Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
