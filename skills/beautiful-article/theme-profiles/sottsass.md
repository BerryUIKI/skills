# Theme Profile · sottsass (Memphis / 80s Clashing Colors)

> This is an authoring profile to be read **while writing with AI**, not CSS. The CSS
> tokens are held by the component library's runtime theme (`data-theme="sottsass"`). This
> file describes "how to choose and use this theme". The detailed version is in the
> component library canonical md: `src/theme/themes/sottsass/sottsass.md` (read it before
> writing code / formulas / media / Raw).

- **runtime theme id**: `sottsass` (`<ThemeProvider theme="sottsass">`)
- **character**: Postmodern / Memphis (Milan 1981). Warm cream paper, black ink,
  deliberately clashing Memphis pastels (hot pink / teal / sunny yellow / cobalt blue).
  Recognizability comes from the 80s game feel: hard shadows with no blur, slight rotation,
  rounded color pills, wavy underlines, geometric confetti. Loud and cheerful yet still
  readable.

## Suitable / unsuitable article types

- **Suitable**: playful popular-science / explanation, design / culture / trend writing,
  launch and event copy, light onboarding; content where "personality beats polish", daring
  clashing colors, not stuffy.
- **Unsuitable**: academic (`knuth`), black-and-white broadsheet (`bodoni`), cool specs
  (`vignelli`), dark engineering (`shannon` / `fuller`), serious restrained content, quiet
  and soothing (`andy` is softer), slides.

## Typographic character

- Headings / labels use Space Grotesk (playful geometric), body text uses Hanken Grotesk
  (clean grotesque).
- Body ~17px, line-height 1.65; display weight 700; emphasis without italics (forbidden at
  the protocol level), use color blocks / highlights instead.
- **Clashing color is expression, cobalt blue is structure**: links / numbers fixed cobalt
  blue (readable); pink / teal / yellow only as bold fill, never as small text.

## Raw style

Like a Memphis-poster-style diagram page.

- What is constrained is the **character** (clashing blocks, no-blur hard shadows, mixed
  rounded corners, light rotation, confetti / waves), not the **medium**.
- Typical: hard-shadow cards, clashing geometric figures, confetti / wave decorations,
  rotated labels, bright proportion / step diagrams.
- Composition: black outline + offset hard shadow + clashing colors + mixed rounded corners;
  may be slightly rotated.
- Motion: bouncy entrance / displacement with rebound; avoid infinite neon loops.

## Media (image / video / audio) style

- Suitable: geometric confetti illustrations, clashing posters, wave / terrazzo textures,
  hard-shadow collages, bright portraits / still lifes.
- Composition with bold clashing colors, rotatable / asymmetric, black outline + hard
  shadow; concise playful captions; alt required.
- Colors pink / teal / yellow / blue clashing + black and white; no soft-light gradients or
  neon.

## Code / formula style

- `CodeBlock` like a code card in a trend magazine: warm light surface + black border +
  moderate rounded corners, hard shadow allowed; no dark terminal.
- Prism tokens: tags / functions use cobalt blue, keywords use hot magenta risk, strings
  use teal success; clashing color lives in borders / highlights, not in a syntax rainbow.
- `Formula` may have a rounded surface and a touch of color, restrained and aligned.

## Prohibitions

- Using pink / teal / yellow as body / small text / link color (readable structure fixed
  cobalt blue).
- Soft blurred shadows (this theme uses no-blur hard shadows), cheap gradients, neon.
- "Clashing color + hard shadow" overdone to the point of being unreadable (body text must
  stay calmly readable). Using italics for emphasis (forbidden at the protocol level).

## Performance guidance at different information densities (suggestions, not constraints)

- `100% playful explainer`: clashing longform + rotated chapter blocks + hard-shadow
  callouts + confetti accents, body as the main mass.
- `60-80% content`: keep key hard-shadow cards + clashing diagrams, wavy underlines as
  highlights.
- `40% briefing`: Raw leans toward clashing proportion / step diagrams, shorter text, still a
  Memphis form.
