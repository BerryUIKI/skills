# Theme Profile · shannon (Dark Engineering Evidence)

> This is an authoring profile to be read **while writing with AI**, not CSS. The CSS
> tokens are held by the component library's runtime theme (`data-theme="shannon"`). This
> file describes "how to choose and use this theme". The detailed version is in the
> component library canonical md: `src/theme/themes/shannon/shannon.md` (read it before
> writing code / formulas / media / Raw).

- **runtime theme id**: `shannon` (`<ThemeProvider theme="shannon">`)
- **character**: The "nighttime engineering edition" of `tufte`. Warm graphite dark base,
  warm-white ink, a single beam of amber signal color. Fully inherits data-ink discipline
  (lines instead of boxes, inline notes, junk tables removed, color carries meaning), only
  moving the scene to a dark-based engineering site. **Not pure black, not a `#0D1117`
  cyber dark, no neon, no glow.**

## Suitable / unsuitable article types

- **Suitable**: `postmortem` / incident review, `system-design` / architecture decisions,
  `benchmark` / performance analysis, technical / AI / algorithm `explainer`, `review`,
  `tutorial`. Content dense with `CodeBlock` `DiffReview` `Incident` `RiskList` `Decision` is
  an especially good fit.
- **Unsuitable**: formal documents that need printing (dark backgrounds waste ink;
  printing is forced onto a white background); warm narrative / publishing essays
  (`press` / `knuth`); slides viewed from ten meters away.

## Typographic character

- Body text and headings use a technical humanist sans (IBM Plex Sans → Söhne →
  system-ui), weight 400, weight achieved by size.
- **The monospace is deliberately elevated** (IBM Plex Mono / Berkeley Mono): chapter
  numbers, timestamps, metrics, key-value pairs all mono, creating an engineering log feel.
- Body ~16px, line-height 1.6; emphasis via weight / color / spacing, no italics
  (forbidden at the protocol level), no thick grotesque bold.

## Raw style

Like a small instrument chart hand-drawn by the author for the current paragraph on a dark
base.

- What is constrained is the **character** (dark base, line-based, restrained signal,
  engineering evidence), not the **medium**.
- Typical: dark-base inline SVG, thin-line line / scatter / flame / timeline charts,
  draggable threshold lines, mono annotations, tiny sparklines, terminal-style status bars.
- Composition: little fill, many lines; every line has a meaning. Colors only from
  `--ra-*`, emphasis via amber accent or warning red.
- Motion: none by default; when interaction is required, only immediate response or very
  light transitions (≤120ms), no looping decoration.

## Media (image / video / audio) style

- Suitable: real monitoring charts / flame graphs / traces, terminal screenshots,
  architecture / timeline / topology thin-line diagrams, dark-based data visualizations,
  low-saturation product UI close-ups.
- Composition on dark base with ample whitespace, clear subject; clear caption / source /
  alt required; screenshots crop out irrelevant chrome.
- Colors close to dark paper; emphasis carried only by amber or warning red.

## Code / formula style

- `CodeBlock` is a first-class citizen on dark but still engineering evidence: light surface
  on dark paper + dark hairlines, no glowing border / colored title bar / glassmorphism.
  Line numbers visible but receding.
- Prism tokens derive from the theme: structure / tags / functions use amber accent,
  keywords / risk use risk red-orange, strings / success paths use low-saturation green.
- `Formula` like an instrument annotation; block-level carried only by hairlines and
  whitespace.

## Prohibitions

- Cards, panels, filled color blocks, drop shadows, rounded corners, glowing borders; grid
  lines brighter than `#45423A`.
- Pure black / `#0D1117` cyber dark, neon highlights, rainbow syntax, over-saturated tech
  blue-purple.
- Using the amber signal color as decoration; a second red used for anything other than
  "warning"; emoji / icons as decoration.
- Media / Raw turned into cyberpunk atmosphere visuals rather than engineering evidence
  (dashboard big-screen skeuomorphism, particle backgrounds, glassmorphism).

## Performance guidance at different information densities (suggestions, not constraints)

- `100% longform / postmortem`: restrained longform + engineering evidence, Raw highlights
  key signals / timelines.
- `60-80% system-design / explainer`: keep the core architecture diagram + code evidence,
  body still the main mass.
- `40% briefing`: Raw leans toward dark-base diagrams / metrics, shorter text, still an
  article form.
