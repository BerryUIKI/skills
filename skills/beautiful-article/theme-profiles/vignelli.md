# Theme Profile · vignelli (Swiss International Style Document)

> This is an authoring profile to be read **while writing with AI**, not CSS. The CSS
> tokens are held by the component library's runtime theme (`data-theme="vignelli"`). This
> file describes "how to choose and use this theme". The detailed version is in the
> component library canonical md: `src/theme/themes/vignelli/vignelli.md` (read it before
> writing code / formulas / media / Raw).

- **runtime theme id**: `vignelli` (`<ThemeProvider theme="vignelli">`)
- **character**: Swiss International Style typography. ReActicle's **only sans body + cool
  neutral** theme. Cool neutral paper, one grotesque family building hierarchy across sizes,
  hairline grid rules, a touch of Swiss red, monospace carries metadata. Fully inherits
  structural discipline (lines instead of boxes, junk tables removed, color carries
  meaning).

## Suitable / unsuitable article types

- **Suitable**: `docs` / product documentation, `spec` / technical specs, `changelog` /
  release notes, `reference` / SDK·API reference, AI tool / platform docs, `explainer`,
  `tutorial`. Strongly structured, scannable neutral content.
- **Unsuitable**: warm narrative (`press`); formal academic papers (`knuth`); dark
  engineering site (`shannon`); slides.

## Typographic character

- Body text and headings use a single grotesque family (Söhne → Aktiv Grotesk → Helvetica
  Neue → Arial), **building hierarchy through size and whitespace rather than piling on
  weight**.
- Labels / table headers use the same family at small size; metadata / code use monospace as
  metadata "chips" (rendered by lines and weight, never as colored pills or cards).
- Body ~17px, line-height 1.6; large headings carry negative letterspacing to stay tight.
  Emphasis without italics (forbidden at the protocol level).

## Raw style

Like a system document illustration designed strictly on a grid.

- What is constrained is the **character** (cool neutral, strong grid, systematic,
  scannable), not the **medium**.
- Typical: grid schematics, flow / state diagrams, spec comparison tables, keyboard /
  shortcut diagrams, toggleable parameter descriptions, SVGs with mono annotations.
- Composition: strong grid alignment, clear hierarchy, Swiss red as recognition cue; fill
  restrained, serving comprehension. Colors only from `--ra-*`.
- Motion: short, crisp one-time transitions allowed (~120ms); avoid infinite looping
  decoration.

## Media (image / video / audio) style

- Suitable: interface screenshots (chrome cropped clean), infographics / flowcharts / grid
  schematics, icon-system explanations, wireframes / spec diagrams, low-saturation neutral
  photography.
- Composition with strong grid alignment, restrained whitespace, clear subject; captions
  concisely explain source; alt required.
- Colors close to the cool neutral system; emphasis carried only by Swiss red.

## Code / formula style

- `CodeBlock` like a rigorously typeset technical spec: cool-paper light surface + hairline
  rules, no dark editor window. Line numbers restrained.
- Prism tokens derive from the theme: tags / functions use Swiss red accent (restrained),
  keywords / risk use risk dark red, strings use green, the rest fall back to ink / muted.
- `Formula` like a formula in a spec: restrained, aligned, carried by hairlines and
  whitespace.

## Prohibitions

- Cards, panels, filled color blocks, drop shadows, rounded corners, **colored left-border
  emphasis cards** (the named slop).
- Using Swiss red as decoration; a second red used for anything other than "warning";
  replacing size hierarchy with piled weight.
- Purple-pink SaaS hero, neon, Tailwind default look, emoji / icons as decoration, 3D
  rendered icons.
- Raw / media turned into marketing landing pages or dashboard big screens.

## Performance guidance at different information densities (suggestions, not constraints)

- `100% docs / reference`: systematic longform + spec tables + grid diagrams, body as the
  main mass.
- `60-80% spec / changelog`: keep key specs + flowcharts, mono metadata chips
  scannable-friendly.
- `40% briefing`: Raw leans toward grid diagrams, shorter text, still a document form.
