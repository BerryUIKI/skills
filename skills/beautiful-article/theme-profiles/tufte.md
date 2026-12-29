# Theme Profile · tufte (Data-Ink)

> This is an authoring profile to be read **while writing with AI**, not CSS. The CSS
> tokens are held by the component library's runtime theme (`data-theme="tufte"`). This
> file describes "how to choose and use this theme". The detailed version is in the
> component library canonical md: `src/theme/themes/tufte/tufte.md` (read it before
> writing code / formulas / media / Raw).

- **runtime theme id**: `tufte` (`<ThemeProvider theme="tufte">`)
- **character**: Edward Tufte data-ink ratio. Every drop of ink on the page carries
  information. Remove cards, fill, shadows, rounded corners, decorative color. Leave text,
  hairline reference rules, generous margins, meaning carried by typography.

## Suitable / unsuitable article types

- **Suitable**: `longform`, `full-report`, `explainer`, `review` (technical / data type),
  `tutorial`. Longform reading centered on arguments and evidence.
- **Unsuitable**: slides meant to be viewed from ten meters away (body text deliberately
  small); mobile-first scenarios needing extensive margin notes.

## Typographic character

- Body text and headings use an old-style serif (et-book → Palatino / Georgia / SimSun),
  weight 400.
- Labels / notes / table headers use a humanist sans, small size.
- Body deliberately small (~16px), line-height 1.6; heading hierarchy restrained
  (h1≈2.5rem, h2≈1.7rem).
- Emphasis via weight / color / spacing, not italics (italics forbidden at the protocol
  level), not thick grotesque bold.

## Raw style

Like a small chart hand-drawn by the author for the current paragraph, not a marketing
component.

- What is constrained is the **character** (restrained, line-based, data-dense, low
  ornamentation), not the **medium** — any HTML / CSS / React allowed, SVG / canvas only
  as needed.
- Typical: thin-line line / scatter / slopegraph, small axes, draggable threshold lines,
  local highlights, marginal text notes, tiny sparklines, lightweight adjustable-parameter
  controls, compact comparison layouts.
- Composition: little fill, many lines; information density may be high, but every line /
  element must have a meaning.
- Motion: none by default; when interaction is required, only immediate response or very
  light transitions, no bounce / float / looping decoration.
- Colors / fonts / spacing must come from `--ra-*`; no self-made palette.

## Media (image / video / audio) style

- Suitable: real data charts, paper / report screenshots, table screenshots, product UI
  close-ups, low-saturation photography, black-and-white or warm-paper line art, maps /
  timelines / thin-line schematics.
- Composition with ample whitespace, clear subject, clean edges; clear caption / source /
  alt required.
- Screenshots crop out browser chrome first.

## Code / formula style

- `CodeBlock` like a precise specimen in the body: light surface on paper + hairline rules,
  no dark editor shell / glowing border / colored title bar. Line numbers visible but
  receding.
- Prism token colors derive from the theme: structure / tags use blue-gray accent, keywords
  / warnings use warm red risk, strings use low-saturation green.
- `Formula` like a mathematical annotation in the body; block-level formulas carried only by
  hairlines and whitespace.

## Prohibitions

- Cards, panels, filled color blocks, drop shadows, rounded corners; grid lines darker than
  `#D8D2C2`.
- Emoji / icons as decoration; color used for anything other than "carrying meaning".
- Stock hero images, 3D illustrations, gradient backgrounds, decorative light spots,
  strongly saturated tech blue-purple, cartoon characters.
- Writing decorative components in Raw that contradict Data-Ink (dashboard big screens,
  particle backgrounds, glassmorphism).

## Performance guidance at different information densities (suggestions, not constraints)

- `100% longform / full-report`: restrained longform primary, Raw highlights key concepts,
  data evidence first.
- `60-80% explainer / review`: keep core evidence + diagrams, body still the main mass.
- `40% visual-essay`: still viable, but Raw should lean toward diagrams / evidence, low
  ornamentation, shorter text.
