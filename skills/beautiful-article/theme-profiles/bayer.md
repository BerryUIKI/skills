# Theme Profile · bayer (Bauhaus / Primary-Color Geometry)

> This is an authoring profile to be read **while writing with AI**, not CSS. The CSS
> tokens are held by the component library's runtime theme (`data-theme="bayer"`). This
> file describes "how to choose and use this theme". The detailed version is in the
> component library canonical md: `src/theme/themes/bayer/bayer.md` (read it before writing
> code / formulas / media / Raw).

- **runtime theme id**: `bayer` (`<ThemeProvider theme="bayer">`)
- **character**: Bauhaus / Constructivism. Warm paper, near-black ink, the three primary
  colors (red / blue / yellow) as **structural colors** rather than decoration.
  Recognizability comes from geometry: chapter numerals in a solid blue circle, a
  red-yellow-blue three-color masthead bar, lowercase sans lead, hard-edged squares.
  Geometric sans (Josefin / Poppins). Loud but disciplined.

## Suitable / unsuitable article types

- **Suitable**: teaching / popular-science explanation, product introductions, manifestos,
  brand narrative; "professional yet characterful, colorful but not gaudy", suited to
  geometric infographics / flowcharts / Constructivist illustrations.
- **Unsuitable**: academic papers (`knuth`), black-and-white broadsheet (`bodoni`), dark
  engineering (`shannon` / `fuller`), soft and soothing (`andy`), ultra-neutral specs
  (`vignelli`), slides.

## Typographic character

- Headings / labels use Josefin Sans (geometric), body text uses Poppins (geometric
  humanist).
- Body ~17px, line-height 1.65; display weight 700; emphasis without italics (forbidden at
  the protocol level).
- **Blue is structure, red is risk, yellow is fill**: links / chapter circles use blue,
  warnings use red, yellow only as color blocks (never as text color).
- Lead / kicker goes lowercase (Bauhaus single alphabet; applies to Latin letters only).

## Raw style

Like a Constructivist infographic page.

- What is constrained is the **character** (red-blue-yellow palette, strong grid, hard
  edges, circular highlights), not the **medium**.
- Typical: geometric flowcharts, circle / square / triangle compositions, primary-color bar
  / proportion charts, grid schematics, steps with blue circular numbers.
- Composition: strong grid, hard edges, three colors + black and white; no rounded-rectangle
  cards.
- Motion: crisp displacement / show-hide, no bounce, no looping decoration.

## Media (image / video / audio) style

- Suitable: geometric composition illustrations, primary-color posters, strong-contrast
  black-and-white / primary-color photography, grid / circle-square-triangle schematics.
- Composition with strong grid, decisive whitespace, primary-color blocks; concise
  captions; alt required.
- Colors red / blue / yellow + black and white; no purple-pink cool gradients introduced.

## Code / formula style

- `CodeBlock` looks like a Constructivist document's code block: warm light surface +
  hairline rules, no rounded corners, no dark window.
- Prism tokens: tags / functions use blue accent, keywords use red risk, strings use green;
  **yellow is not used as a syntax color**.
- `Formula` centered and restrained, with a very faint surface allowed.

## Prohibitions

- Using Bauhaus yellow as text / link / syntax color (insufficient contrast).
- Rounded-rectangle cards + stacked drop shadows; purple-pink gradients, neon, Tailwind
  default look, emoji as decoration. Using italics for emphasis (forbidden at the protocol
  level).

## Performance guidance at different information densities (suggestions, not constraints)

- `100% explainer / teaching`: longform + blue circular numbers + geometric infographics +
  yellow-background principle blocks, body as the main mass.
- `60-80% content`: keep key steps + composition schematics, three-color bar as highlight.
- `40% briefing`: Raw leans toward geometric diagrams / proportion charts, shorter text,
  still a Constructivist form.
