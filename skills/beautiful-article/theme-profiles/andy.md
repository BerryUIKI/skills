# Theme Profile · andy (Headspace Serene / Gentle)

> This is an authoring profile to be read **while writing with AI**, not CSS. The CSS
> tokens are held by the component library's runtime theme (`data-theme="andy"`). This
> file describes "how to choose and use this theme". The detailed version is in the
> component library canonical md: `src/theme/themes/andy/andy.md` (read it before writing
> code / formulas / media / Raw).

- **runtime theme id**: `andy` (`<ThemeProvider theme="andy">`)
- **character**: Warm humanist (Headspace). Warm cream paper, friendly pumpkin orange,
  warm gray ink (not pure black), all-rounded sans (Quicksand + Nunito). **The only theme
  among the seven that combines large rounded corners with soft warm shadows**. Soft, calm,
  soothing, focused on putting readers at ease. Fully inherits the semantic component
  contract.

## Suitable / unsuitable article types

- **Suitable**: wellness / psychology / lifestyle, guided `tutorial`s, gentle onboarding
  and reassurance, product value narrative, `explainer`s needing a "soft UI" texture and
  approachability. For a general audience, reducing pressure.
- **Unsuitable**: academic papers (`knuth`); cool specs (`vignelli`); dark engineering
  (`shannon`); dense data reports (`tufte`); playful yellow-and-black (`freddie`); content
  needing a sharp, serious feel; slides.

## Typographic character

- Headings / labels use Quicksand (geometric rounded), body text uses Nunito (humanist
  rounded); echoing Headspace's smile curve.
- Body ~17px, line-height 1.7 (relaxed); heading `display: 700`, rounded bold is the most
  friendly. Emphasis does not use italics (forbidden at the protocol level).
- **Bright orange as fill, deepened orange as text**: circular chapter numbers / pills use
  bright pumpkin orange; links / structural elements use deepened burnt orange to keep
  readability.

## Raw style

Like a soft, rounded, relaxing illustration page.

- What is constrained is the **character** (warm orange palette, large rounded corners,
  soft shadows, generous whitespace, calm), not the **medium**.
- Typical: rounded step cards, soft progress / breathing animation, circular data charts,
  gentle Q&A, blob / imperfect-circle decorations.
- Composition: generous whitespace, large rounded corners, soft shadows; colors only from
  `--ra-*` (orange uses `--hs-orange`).
- Motion: gentle and smooth, with a soothing loop allowed (e.g. breathing guidance), but
  not noisy.

## Media (image / video / audio) style

- Suitable: rounded mascots / blob illustrations, warm-toned lifestyle photography, soft
  warm-orange gradient backgrounds, friendly rounded icons.
- Ample whitespace in composition, rounded cropping, calm subject; gentle captions; alt
  must be provided.
- Warm orange dominant, complemented by soft blue / soft green emotional colors,
  low-saturation and gentle.

## Code / formula style

- `CodeBlock` looks like a code card in a friendly app doc: warm peach surface + large
  rounded corners + optional very light shadow; no dark terminal.
- Prism tokens: tags / functions use deepened orange accent (restrained), keywords use
  risk red, strings use green, the rest fall back to warm ink / muted.
- `Formula` looks like a gentle annotation: restrained, aligned, with a rounded surface
  allowed.

## Prohibitions

- Pure black ink, hard right angles, cool colors — they immediately break the "soft and
  soothing" recognizability.
- Bright pumpkin orange as body / small text (insufficient contrast; use the deepened
  accent).
- Soft shadows + large rounded corners abused into gaudy stacked cards; purple-pink neon;
  Tailwind default look; using italics for emphasis.

## Performance guidance at different information densities (suggestions, not constraints)

- `100% explainer / tutorial`: soft longform + rounded step cards + pillow callouts,
  body as the main mass.
- `60-80% guided content`: keep key steps + gentle illustrations, circular chapter
  numbers as highlights.
- `40% briefing`: Raw leans toward soft diagrams / breathing animation, shorter text,
  still a soothing form.
