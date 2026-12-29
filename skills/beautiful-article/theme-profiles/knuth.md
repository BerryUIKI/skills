# Theme Profile · knuth (Academic Preprint)

> This is an authoring profile to be read **while writing with AI**, not CSS. The CSS
> tokens are held by the component library's runtime theme (`data-theme="knuth"`). This
> file describes "how to choose and use this theme". The detailed version is in the
> component library canonical md: `src/theme/themes/knuth/knuth.md` (read it before
> writing code / formulas / media / Raw).

- **runtime theme id**: `knuth` (`<ThemeProvider theme="knuth">`)
- **character**: Academic / scientific typography. Dresses a report in the garb of a
  journal / arXiv preprint: Computer Modern serif, numbered sections, figure / table /
  formula numbering, justified body, citation-dense, formulas first. Fully inherits data-ink
  discipline. Clearly distinct from `tufte`'s essay-style margin notes: `knuth` is
  "reading a formal paper".

## Suitable / unsuitable article types

- **Suitable**: `paper` / `preprint`, `research` / scientific investigation,
  `literature-review` / literature review, technical whitepapers, formal analysis,
  formula / theorem / citation-dense `explainer` / `full-report`.
- **Unsuitable**: warm narrative (`press`); neutral product documentation (`vignelli`);
  dark engineering site (`shannon`); slides.

## Typographic character

- Body text and headings use Computer Modern / Latin Modern serif (falling back to Source
  Serif 4 / Georgia / SimSun).
- Labels / captions / table headers use a small CMU Sans-family size; math uses KaTeX
  (`Formula`).
- Body ~16.5px, line-height 1.58; headings use bold serif (weight 700) to carry the weight
  of a paper title. Emphasis without italics (forbidden at the protocol level).
- **Tends toward justification**, producing the even block shapes of a printed paper.

## Raw style

Like a Figure hand-set by the author in a paper.

- What is constrained is the **character** (formal, restrained, formulas / numbering
  first, verifiable), not the **medium**.
- Typical: inline SVG charts, axes / function curves / derivation schematics, interactive
  parameter demos, theorem / proof structure diagrams, plates with "Figure N." captions.
- Composition: restrained whitespace, clear axes and annotations, academic blue as
  structural cue; every line has a meaning. Colors only from `--ra-*`.
- Motion: none by default; when interaction is required, only immediate-response light
  transitions, no looping decoration.

## Media (image / video / audio) style

- Suitable: data charts / experimental result figures, schematics / flowcharts /
  architecture diagrams, paper screenshots, tables, low-saturation photography, manuscripts
  / derivations.
- Each figure gets a "Figure N."-style caption / source / alt; ample whitespace, clear
  subject.
- Colors low-saturation, close to paper and ink; emphasis carried only by academic blue or
  warning red.

## Code / formula style

- `CodeBlock` like a code listing in a monograph: light-paper surface + hairline rules, no
  dark editor window. Line numbers recede, calm.
- Prism tokens derive from the theme: tags / functions use academic blue accent, keywords /
  risk use risk red, strings use green, comments use muted.
- `Formula` is the protagonist of this theme: block-level formulas with generous vertical
  whitespace, numbers on the right ((1)(2)(3)), inline flowing seamlessly with the body.

## Prohibitions

- Cards, panels, filled color blocks, drop shadows, rounded corners; grid lines darker than
  `#C7C6BB`.
- Using academic blue as decoration; a second red used for anything other than "warning";
  emoji / icons as decoration.
- Stock hero images, 3D illustrations, gradient backgrounds, decorative light spots, neon,
  high-contrast terminal black-background code.
- Raw / media turned into marketing material or SaaS homepage rather than a paper plate.

## Performance guidance at different information densities (suggestions, not constraints)

- `100% paper / full-report`: formal longform + numbered sections + formula / figure
  numbering, citation-dense.
- `60-80% research / review`: keep the core derivation + key figures, body as the main
  mass.
- `40% explainer`: Raw leans toward formulas / function diagrams, shorter text, still
  keeping the paper character.
