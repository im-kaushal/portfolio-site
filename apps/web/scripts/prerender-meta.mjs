// Build-time per-route meta: crawlers/social scrapers that do not run JS
// must see each route's own title/description/canonical/OG, not the
// homepage defaults. Writes dist/<route>/index.html copies of the SPA
// shell with head meta swapped; vercel.json rewrites route to them.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const webRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(webRoot, "dist");
const shell = readFileSync(join(dist, "index.html"), "utf8");
const HOST = "https://www.kausal.in";

const routes = [
  { path: "/profile", title: "Profile — Kaushal Kumar, Full-Stack & GenAI Engineer, Bengaluru",
    description: "Full profile of Kaushal Kumar: 4 years of enterprise software experience since 2023, HashedIn by Deloitte since July 2024, React, TypeScript, Angular, React Native, Python, FastAPI, Kafka and production GenAI. Awards, stack and education." },
  { path: "/craft", title: "Craft — Kaushal Kumar, Full-Stack & GenAI Engineer",
    description: "Interactive craft pieces by Kaushal Kumar, a Bengaluru software engineer: workspace inspector and terminal over his enterprise frontend, backend and GenAI work." },
  { path: "/blog", title: "Writing — Kaushal Kumar, Software Engineer, Bengaluru",
    description: "Technical writing by Kaushal Kumar on GenAI, RAG, React and TypeScript performance, enterprise frontend architecture and JavaScript interviews." },
  { path: "/work/enterprise-incident-operations", title: "Enterprise Incident Operations Platform — Kaushal Kumar, Software Engineer",
    description: "High-throughput operational workbench for mission-critical service operations. Enterprise software case study by Kaushal Kumar, full-stack and GenAI engineer in Bengaluru." },
  { path: "/work/financial-data-grid-trade-settlements", title: "High-Frequency Financial Data Grid & Trade Settlements — Kaushal Kumar, Software Engineer",
    description: "Angular and TypeScript transaction ledger processing high-concurrency settlement feeds. Enterprise software case study by Kaushal Kumar, full-stack and GenAI engineer in Bengaluru." },
  { path: "/work/offline-first-mobile-insurtech", title: "Offline-First Cross-Platform Mobile Application — Kaushal Kumar, Software Engineer",
    description: "React Native insurance application with offline local database sync. Enterprise software case study by Kaushal Kumar, full-stack and GenAI engineer in Bengaluru." },
];

// Blog posts: parse slug/title/description triples from content source.
const blogs = readFileSync(join(webRoot, "src/content/blogs.ts"), "utf8");
const postRe = /"?slug"?\s*:\s*"([^"]+)",\s*\n\s*"?title"?\s*:\s*"((?:[^"\\]|\\.)*)",\s*\n\s*"?description"?\s*:\s*\n?\s*"((?:[^"\\]|\\.)*)"/g;
for (const m of blogs.matchAll(postRe)) {
  routes.push({ path: `/blog/${m[1]}`, title: `${m[2]} | Kaushal Kumar`, description: m[3] });
}
if (routes.length < 10) throw new Error(`prerender-meta: only ${routes.length} routes parsed`);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
function swap(html, route) {
  const url = `${HOST}${route.path}`;
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(route.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(route.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(route.title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/s, `$1${esc(route.description)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(route.title)}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/s, `$1${esc(route.description)}$2`);
}
for (const route of routes) {
  const dir = join(dist, route.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), swap(shell, route));
}
console.log(`prerender-meta: wrote ${routes.length} route shells`);
