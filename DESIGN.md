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
