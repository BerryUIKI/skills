# Theme Profile · bodoni (Newspaper / Didone High Contrast)

> This is an authoring profile to be read **while writing with AI**, not CSS. The CSS
> tokens are held by the component library's runtime theme (`data-theme="bodoni"`). This
> file describes "how to choose and use this theme". The detailed version is in the
> component library canonical md: `src/theme/themes/bodoni/bodoni.md` (read it before
> writing code / formulas / media / Raw).

- **runtime theme id**: `bodoni` (`<ThemeProvider theme="bodoni">`)
- **character**: Printing-cathedral school (Didone broadsheet / fashion masthead). Pure
  white paper, true black ink, hairline column rules; extreme thick-thin contrast Playfair
  Display masthead type set above a calm old-style serif body. Recognizability comes from
  print conventions — masthead double rules, drop cap, small-caps lead, column-rule
  sectioning — color is almost entirely reserved for risk.

## Suitable / unsuitable article types

- **Suitable**: manifestos, deep features, weighty essays and long reviews, culture /
  current-affairs / fashion reporting; openings and cover-style longform that need
  authority, drama, ritual gravity.
- **Unsuitable**: warm and approachable (`press` / `freddie`), soft and soothing (`andy`),
  cool specs (`vignelli`), dark engineering (`shannon` / `fuller`), academic papers
  (`knuth`), colorful and lively (`bayer` / `sottsass`), slides.

## Typographic character

- Headings / masthead use Playfair Display (Didone high contrast), body text uses Source
  Serif 4 / Newsreader (readable old-style serif).
- Body ~17px, line-height 1.62; display weight 900, huge size, creating the broadsheet
  contrast against hairline body text.
- Lead / table headers / TOC titles / closing labels uniformly use **small caps +
  letterspacing**; emphasis without italics (forbidden at the protocol level).
- **Hierarchy relies on size / weight / hairline rules, not color**; the whole piece is
  near black-and-white, red appears only at genuine risk points.

## Raw style

Like an art plate or pull quote hand-set in a broadsheet layout.

- What is constrained is the **character** (black and white, hairlines, large Didone
  type, print restraint), not the **medium**.
- Typical: black-and-white data / line charts, layout pull quotes, timelines, comparison
  columns, masthead-style title blocks, drop-cap openings.
- Composition: hairlines + black and white + large title type; minimal fill, red as
  highlight; no rounded corners, no shadows.
- Motion: restrained, near-static; avoid looping decoration and bounce.

## Media (image / video / audio) style

- Suitable: black-and-white / low-saturation photography, high-quality portraits / still
  lifes, documentary photos, monochrome infographics, printmaking texture.
- Composition with decisive whitespace, may be full-bleed / cropped; captions in small
  caps or small serif text; alt required.
- Colors mainly black, white and gray; a touch of editorial red used sparingly as
  highlight.

## Code / formula style

- `CodeBlock` looks like a restrained code listing on a book page: warm light surface +
  hairline rules, no rounded corners, no dark window.
- Prism tokens: ink / warm editorial red / low-saturation green; no rainbow.
- `Formula` centered and restrained, serif numerals.

## Prohibitions

- Introducing colors other than editorial red as decoration; rounded corners / shadows /
  cardification / gradients / neon.
- Treating Didone as long body text (body uses old-style serif). Using italics for emphasis
  (forbidden at the protocol level).

## Performance guidance at different information densities (suggestions, not constraints)

- `100% longform / feature`: drop-cap opening + rule-divided sections + centered leaded
  pull quotes, body as the main mass.
- `60-80% review`: keep key pull quotes and small-caps leads, black-and-white art plates as
  highlights.
- `40% briefing`: Raw leans toward black-and-white data charts / timelines, shorter text,
  still a broadsheet form.
