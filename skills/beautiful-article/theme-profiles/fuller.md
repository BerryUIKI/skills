# Theme Profile · fuller (Blueprint / Engineering Drafting)

> This is an authoring profile to be read **while writing with AI**, not CSS. The CSS
> tokens are held by the component library's runtime theme (`data-theme="fuller"`). This
> file describes "how to choose and use this theme". The detailed version is in the
> component library canonical md: `src/theme/themes/fuller/fuller.md` (read it before
> writing code / formulas / media / Raw).

- **runtime theme id**: `fuller` (`<ThemeProvider theme="fuller">`)
- **character**: Engineering drafting / blueprint. Deep blueprint background + blue-white
  ink + a beam of drafting cyan, plus a faint square grid. Recognizability comes from the
  drawing board: a title-block Hero on grid paper, monospace dimension annotations,
  dashed-line section labels, cyan hairlines. It is the cool-color counterpart of
  `shannon` (warm amber terminal) — both dark-based, but its character is a drafting
  table rather than a command line.

## Suitable / unsuitable article types

- **Suitable**: technical specs, system / architecture design, protocol / interface docs,
  RFCs, hardware / mechanical descriptions; dark-based longform needing precision, calm,
  engineering texture, paired with schematics / annotations / topology diagrams.
- **Unsuitable**: documents that need printing (dark backgrounds waste ink), warm narrative
  (`press` / `freddie`), soft and soothing (`andy`), colorful and lively (`bayer` /
  `sottsass`), academic papers (`knuth`), black-and-white broadsheet (`bodoni`), slides.

## Typographic character

- Body text / headings use IBM Plex Sans, labels / dimensions / chapter numbers / metadata
  use IBM Plex Mono (monospace carries annotations).
- Body ~17px, line-height 1.62; display weight 600 (engineering restraint); emphasis
  without italics (forbidden at the protocol level).
- **Cyan is the only structural color; risk uses warm orange** for recognizability against a
  screen full of cyan; dark base, all soft surfaces are dark panels.

## Raw style

Like annotation schematics hand-drawn on a drawing.

- What is constrained is the **character** (cyan hairlines, monospace annotations, square
  grid, dark panels, no glow), not the **medium**.
- Typical: wireframe / topology / sequence diagrams, annotated dimension lines, grid-paper
  coordinates, monospace data tables, structural cross-sections.
- Composition: cyan hairlines + monospace annotations + stackable grid; no rounded
  corners, no glow.
- Motion: restrained displacement / stroke animation; no neon loop.

## Media (image / video / audio) style

- Suitable: wireframe / structural / topology diagrams, dimension annotation charts,
  blueprints, CAD / schematic screenshots, dark-based data visualizations.
- Composition led by lines, cyan strokes, stackable grid; monospace, calm captions; alt
  required.
- Colors blue-cyan dominant, risk highlighted in warm orange; low saturation.

## Code / formula style

- `CodeBlock` is a first-class citizen on dark but still an engineering document: dark
  panel + dark cyan hairlines + receding mono line numbers, no rounded corners, no glow.
- Prism tokens derive from cyan accent / risk orange / mint green; restrained, not rainbow.
- `Formula` like a formula in a spec: monospace annotations, aligned, restrained.

## Prohibitions

- Treating the dark base as "cyberpunk neon" — this theme is a calm blueprint, no glow, no
  glitch style.
- Rounded corners / shadows / light-background cards / warm life illustrations; using cyan
  for risk (risk is fixed warm orange). Using italics for emphasis (forbidden at the
  protocol level).

## Performance guidance at different information densities (suggestions, not constraints)

- `100% spec / system design`: title-block Hero + dashed sections + spec tables + topology
  schematics, text and visuals weighted equally.
- `60-80% documentation`: keep key annotation diagrams, monospace metadata as highlights.
- `40% briefing`: Raw leans toward wireframes / sequence diagrams, shorter text, still a
  blueprint form.
