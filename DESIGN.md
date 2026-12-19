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
