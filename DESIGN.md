# Portfolio design notes

Theme: Obsidian Telemetry. Dark canvas, lime accent, Space Grotesk display,
Inter body, JetBrains Mono labels. All colour flows through CSS variables in
apps/web/src/index.css; Tailwind maps tokens in apps/web/tailwind.config.js.
Corners are machined near-square (4px). Light theme swaps the same tokens.

## Design-tool pass, 19 December 2026

Source: reel listing Astryx, Hairline, Unslop, Hallmark, 21st.dev.

- Astryx (Meta, MIT, beta): verified real, 13,000+ internal apps claim is
  Meta's own. Requires React 19+; this site is React 18, so the package was
  not installed. Applied instead: token discipline (spacing and type scale
  variables), one accent, component consistency.
- Hairline (@lucasmarkes/hairline 0.5.1, MIT): installed. Branches figure in
  the Builds header, pointer-reactive, respects reduced motion, themed via
  CSS variables.
- Unslop / Hallmark (agent design skills, MIT): audit applied manually.
  Findings fixed: legacy amber-gradient cards flattened to token surfaces,
  shimmer badge removed, phosphor glow calmed, duplicated CSS polish blocks
  (with a scroll-behavior conflict against Lenis) consolidated.
- 21st.dev MCP: verified real, 10,000+ components claim is theirs. Component
  retrieval needs a 21st account/API key, so no components were pulled.
  Existing ui components (CardSpotlight, BorderBeam, Magnetic) already cover
  the patterns it would supply.

Rules going forward: no purple gradients, no gradient cards, no glow spam,
spacing snaps to the scale, new illustration uses Hairline figures, content
is never invented.

Purple-default check (nexa_.byte lesson): no purple/indigo gradient, no
cream/orange default. Indigo survives only as one telemetry/syntax tone;
raw purple-500 classes were replaced with the t-indigo token. Inter is body
text only; identity comes from Space Grotesk display and JetBrains Mono
labels. No generic three-card hero pattern; metrics are five telemetry
tiles and the stack is a dense grid.

## Animation-tools pass, 26 December 2026

Source: @gaurav.build reel listing 10 animation tools (GSAP, Lenis,
Motion.dev, React Bits, Anime.js, React Spring, Auto Animate, Rive,
Motion Primitives, Magic UI). Kaushal: "Use them in my portfolio".
Not all 10 installed: duplicate animation engines cost bundle and
conflict. Fitting subset applied, all existing content preserved.

Already present before this pass:
- Lenis 1.3 (smooth scroll, reduced-motion respected).
- Motion lineage: framer-motion 11 (Motion.dev is its successor name;
  migrating the import was skipped as churn with no visual gain).
- React Bits / Magic UI style patterns already in ui/: BorderBeam,
  CardSpotlight, Magnetic, SlidingNumber.

Added in this pass:
- GSAP 3.15 (free standard licence incl. plugins since Webflow made it
  free in 2025; not MIT): hero headline word-stagger timeline only,
  reduced-motion gated, cleanup on unmount.
- AutoAnimate @formkit/auto-animate 0.11 (MIT, ~3kb): blog filter/search
  grid transitions and stack skill-matrix expand; honours
  prefers-reduced-motion itself. Replaced framer AnimatePresence there.
- Motion Primitives pattern (MIT, copy-paste kit): TextLoop rotating
  focus line in hero, rebuilt on existing framer-motion.
- Magic UI pattern (MIT, copy-paste kit): CSS-only Marquee strip of
  existing stack names above the stack grid, pause on hover,
  duplicated copy aria-hidden, reduced-motion stops it.

Skipped with reasons:
- Anime.js (MIT): duplicates GSAP/framer tweening, no unique need.
- React Spring (MIT): framer-motion useSpring already covers physics
  (Magnetic, blog progress bar).
- Rive (MIT runtime, editor is SaaS): no .riv asset exists and creating
  one needs the editor/account; Hairline figures already cover
  illustration. Revisit if Kaushal supplies an asset.
- React Bits as a package: it is a copy-paste component kit
  (MIT + Commons Clause), patterns already present; no new dependency.

Build: npm run build --workspace=@portfolio/web passes (441 modules;
pre-existing chunk-size warning only). No screenshot check possible in
this environment; Kaushal still needs to view the PR preview.
Resume PDF on this branch is still the old frontend PDF (binary push
unsupported), unchanged by this pass.

## Editorial Atelier rebuild, 27 December 2026

Kaushal's brief: rebuild from scratch, classy/elegant, recruiters + freelance
clients, include audio introduction. "From scratch" = new design layered on
the full preserved inventory (routes, case studies, timeline, awards, kind
words, blogs, builds, education, contact, terminal/inspector, command
palette, voice features, all assets). Nothing deleted.

- Palette/type: warm ivory, ink, brass; Fraunces serif display + Inter body;
  light default, warm-charcoal dark retained; legacy token names remapped so
  preserved sections inherit the look. No neon, no purple gradient.
- Hero: editorial headline, dual CTAs (work/résumé/project), headshot,
  metrics as ruled strip, audio introduction (/greeting.mp3) with accessible
  play/pause + progress, no autoplay. No transcript in repo.
- New Services section: GenAI builds, full-stack builds, forward-deployed
  engineering; process; email/LinkedIn CTA. Proof lines reuse verified
  outcomes only; no invented testimonials/logos/pricing/metrics.
- Nav: Overview, Work, Services, Craft, Stack, Experience, Blog, Contact.
- Notice-period specifics removed from public content.
- Résumé PDF still the older frontend PDF pending a byte-safe binary route.

## Entire UI v2 "The Monograph" + codebase analysis, 27 December 2026

Kaushal rejected PR #31 ("not appreciated — change the entire UI"); note PR #31
had already been merged by Kaushal (merge 51fbb2f), so this work is a new branch
`rebuild-entire-ui-2026` from that main, draft PR, not merged. V1's defect was
remapping legacy tokens; v2 rewrites the presentation layer: new composition and
chapter order, asymmetric oversized-serif hero with portrait + audio intro as a
designed ink panel, slim numbered top bar + xl section-index rail, Marriott/Citi/
Colina as large numbered editorial index rows, services as full-bleed ink chapter
with numbered rows, stack/experience/blog/builds/education as ruled typographic
indexes, kind words as serif pull-quotes, contact as ink finale, editorial
case-study/blog/404 pages, discipline ticker, scroll reveals, reduced-motion
support. Palette: gallery paper / ink / burgundy / gold; Fraunces + Inter.
Telemetry jargon (PROD_OK, Execute Ping, arsenal/matrix) removed from UI copy.
All content inventory preserved: content/*, public assets and API untouched in
the diff; routes /, /blog, /blog/:slug, /work/:slug, 404 unchanged; audio intro
/greeting.mp3 featured, no autoplay, no transcript in repo. Résumé PDF still the
older frontend PDF (binary route pending).

### Codebase analysis (drove the change)
- Architecture: pnpm monorepo (112 tracked files). apps/web = React 19 + Vite 6 +
  TS + Tailwind 3 SPA (~20k LOC src); apps/api = NestJS contact/health API with
  Jest specs; api/index.ts + vercel.json serverless rewrites; scripts/ = one-off
  Python content builders. Root deps carry Nest/GenAI/Resend for API + dev proxy
  in vite.config.ts (Gemini live/transcribe/contact mocks).
- Routes/content: 5 routes above; content is code, not CMS — site.ts (714 lines:
  identity, case studies, timeline, skills, awards, certs, kind words, education),
  telemetry.ts (metrics/impact/stack shaping), blogs.ts (1,157) plus large blog
  datasets jsQuestionsData (4,637), hiringAgenciesData (2,181),
  javascriptInterviewDataset (1,322), ccdvfExamData (768), imported only by
  BlogPostPage. Root also holds source dumps (all_notion_blocks.json 1.1MB,
  rendered_notion_a2z.md) — repo weight, not shipped.
- Styling: CSS-variable tokens + Tailwind aliases (legacy telemetry names);
  three design generations layered (Obsidian Telemetry → Editorial Atelier →
  Monograph). V2 keeps variable names for preserved widgets but composition is new.
- Dead/legacy (kept, inventory rule — flagging, not deleting): MtrustDeskDemo
  (359 lines, commented out in HomePage), HudFrame, OperatorIdentityArt (232),
  LiveVoiceUplink (454) and VoiceRecorder (647) unreferenced by routes,
  duplicate public/greeting.mp3 at repo root (932KB) vs apps/web/public copy,
  unused ui primitives (Magnetic/TextLoop/ProgressiveBlur/SlidingNumber/BorderBeam
  partially used). Recommend a separate cleanup PR with Kaushal's OK.
- Performance: no route code-splitting before v2 — blog datasets shipped in the
  home bundle. V2 lazy-loads BlogList/BlogPost/CaseStudy/404: build now emits
  BlogPostPage 472KB (gzip 136KB) as its own chunk; main index 656KB (gzip
  223KB, framer-motion/gsap/lenis + blogs via command palette/featured).
  sourcemap:true in prod build inflates deploy (2.4MB map) — consider disabling.
  greeting.mp3 is 952KB, preload=metadata only; headshot 71KB fine.
- Accessibility: skip link, aria labels (~80 aria attrs), focus-visible ring,
  reduced-motion CSS + framer useReducedMotion; 11/12 imgs have alt. Watch:
  burgundy-on-paper contrast for small text, ticker pause on hover, eq bars
  aria-hidden. No transcript for audio intro (none in repo).
- SEO: strong static head (title/description/OG/Twitter/JSON-LD Person+ProfilePage,
  canonical, robots, sitemap 14 URLs, verification file); SPA caveat — blog/case
  pages set document.title only, no per-route meta/SSR, so crawlers see home meta.
- Assets/build: Vercel build = root npm run build (api + web + copy script),
  output dist, SPA rewrite + /api function. Deps current-ish (React 19, Vite 6,
  Tailwind 3.4, framer-motion 11, gsap, lenis, auto-animate, hairline);
  packageManager pnpm@9.15.4 but scripts call npm workspaces — pick one.
- Build verified locally 27 Dec: tsc clean, vite build passes (chunk-size
  warning only). No screenshot in this environment; Vercel preview is the check.

- React 19 upgrade (27 Dec 2026, Kaushal approved, PR #32 branch):
  react/react-dom ^18.3.1 -> ^19.0.0 (resolved 19.3.0), @types/react
  ^18.3.18 -> ^19.0.0 (19.3.4), @types/react-dom ^18.3.5 -> ^19.0.0
  (19.3.0). No peer upgrades needed: framer-motion 11.18.2, react-router-dom
  6.30.6, @vercel/analytics 2.0.1, lenis 1.3.26, @lucasmarkes/hairline 0.5.1,
  @formkit/auto-animate, gsap, @vitejs/plugin-react 4.7/Vite 6.4 and
  Tailwind 3.4 all declare React 19-compatible peers. No code changes were
  required (createRoot already used; no legacy context/defaultProps/
  ReactDOM.render; all useRef calls pass an initial arg). NestJS API
  untouched. Verified: tsc clean, root npm run build passes (pre-existing
  chunk-size warning only), greeting.mp3 present in dist. This also unblocks
  React-19-only packages (e.g. Astryx) noted above.
- Short-scan landing (27 Dec 2026, Kaushal: scroll too long, tons of data):
  home is now hero (audio intro + dual CTA) -> ticker -> selected work
  (3 case studies, compact) -> services -> Kind Words (manager
  appreciations + Deloitte Spot Award letter, kept prominent on landing
  per Kaushal) -> proof strip -> explore index -> contact. Detail moved,
  not deleted: /profile (experience, stack, further outcomes, awards,
  kind words, builds, education, featured blogs) and /craft (workspace
  inspector + terminal), both lazy routes; nav updated (Profile/Craft),
  sitemap extended. Landing main chunk dropped ~731KB -> ~536KB
  (gzip 245KB -> 172KB) as profile/craft split out.
- Avatar portrait (27 Dec 2026): Kaushal's updated black-polo avatar
  (fairer/enhanced reference sheet) cropped to the left portrait panel,
  640x800 JPEG, prepared as replacement for apps/web/public/
  kaushal-headshot.png (same filename, so hero/about/blog/OG/Twitter/
  JSON-LD references all pick it up with no code change). Binary upload
  pending: GitHub connector push is UTF-8 text only and SSH is blocked in
  this environment, so the file must be uploaded byte-safe via GitHub web
  UI on branch react-19-upgrade (replace apps/web/public/
  kaushal-headshot.png) before merge; until then the live preview still
  shows the old photo. Prepared file: workspace/your_files/
  kaushal-avatar-portrait.jpg. Same pending-binary caveat as resume PDF.

## SEO / metadata — 2027-ready (27 Dec 2026, PR #34)
- Title/description/keywords/canonical/OG/Twitter rewritten around natural target queries (software engineer Bengaluru/Bangalore, frontend/backend/full-stack developer, GenAI/AI engineer, React TypeScript, Python FastAPI, forward deployed engineer India, freelance full-stack/GenAI, enterprise experience). No keyword stuffing, no hidden text, no ranking guarantee.
- Experience corrected to 4 years (since Jan 2023; HashedIn by Deloitte since Jul 2024) across meta, JSON-LD, site data and Experience lede — stale "3.5+" removed from those surfaces.
- JSON-LD: Person + WebSite + ProfilePage, jobTitle, hasOccupation (Bengaluru), knowsAbout, Bengaluru address, sameAs LinkedIn/GitHub/Instagram (personal + @kaushalll.ai)/YouTube. Phone and postal code removed from structured data.
- Per-route meta via `src/lib/seo.ts` `usePageSeo` on /, /profile, /craft, /blog, /work/:slug (blog posts already set their own). Static index.html defaults remain for non-JS crawlers.
- Sitemap: /profile and /craft entries formatted with priority/changefreq, all lastmod 2026-12-27; robots.txt already allows all + sitemap reference.
- Honest caveat: ranking depends on Google indexing, backlinks, competition and content freshness; after merge, resubmit sitemap in Google Search Console and request indexing for /.

## Mobile friendliness pass (27 Dec 2026, PR #34)
Audited layout primitives/components for 360/390/430px (no screenshot tool in this environment; CSS-level audit): smaller display type and chapter padding on phones, 18px shell gutters, hero CTAs stack full-width with 48px targets, résumé link 44px, nav/theme buttons 44px, mobile menu rows 52px, footer links 44px, contact copy buttons 44px, form inputs 16px (no iOS auto-zoom), portrait gold frame kept inside viewport, audio player compact with fewer EQ bars, metrics tighter 2-col, pre/table scroll inside their box, headshot preloaded + fetchPriority high for mobile LCP, audio preload=metadata only (930KB mp3 not forced). No horizontal scroll: body overflow-x hidden plus frame/ticker containment.

## Production fixes, 2 January 2027

- Vercel Toolbar: not in this codebase; Vercel injects it. CSS hides any
  injected toolbar UI, but the durable off switch is in the Vercel
  dashboard: Project Settings > General > Vercel Toolbar, set Production
  (and Pre-Production if unwanted) to Off, then redeploy.
- Resume PDF: `apps/web/public/Kaushal_Kumar_Resume.pdf` is still the old
  frontend-only resume (verified by text extraction 2 Jan 2027). The
  current one-page Full-Stack GenAI resume cannot be pushed through the
  text-only GitHub connector without corrupting the binary; replace the
  file via GitHub web upload on the PR branch or locally with git.
