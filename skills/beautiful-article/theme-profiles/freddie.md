# Theme Profile · freddie (Mailchimp Warm Yellow / Friendly)

> This is an authoring profile to be read **while writing with AI**, not CSS. The CSS
> tokens are held by the component library's runtime theme (`data-theme="freddie"`). This
> file describes "how to choose and use this theme". The detailed version is in the
> component library canonical md: `src/theme/themes/freddie/freddie.md` (read it before
> writing code / formulas / media / Raw).

- **runtime theme id**: `freddie` (`<ThemeProvider theme="freddie">`)
- **character**: Warm humanist (Mailchimp). Pure white paper, near-black Peppercorn ink,
  Cavendish bright yellow used only as **highlighter / color block** (never as text color).
  Playful soft serif headings (Fraunces) sit above a clean grotesque body (Hanken). Witty,
  approachable, human, yet still professional. Fully inherits structural discipline.

## Suitable / unsuitable article types

- **Suitable**: product introductions, `tutorial` / getting-started guides, changelog
  narrative, feature `explainer`s, FAQs, approachable marketing-flavored longform. Content
  for ordinary users that needs warmth and humor.
- **Unsuitable**: academic papers (`knuth`); cool system specs (`vignelli`); dark
  engineering site (`shannon`); extremely dense data reports (`tufte`); soft and soothing
  (`andy`); slides.

## Typographic character

- Headings use Fraunces (soft playful, echoing Cooper / Means), body text / labels use
  Hanken Grotesk (echoing Graphik).
- Body ~17px, line-height 1.65; headings rely on `display: 600` + soft axis, not
  ultra-bold. Emphasis without italics (forbidden at the protocol level).
- **Yellow is highlighter, not ink**: links = black text + yellow highlight (fills on
  hover); chapter numbers = black text + yellow sticker (slightly rotated).

## Raw style

Like a friendly, handcrafted product-illustration page.

- What is constrained is the **character** (black / white / yellow, moderate rounded
  corners, relaxed whitespace, a touch of humanity), not the **medium**.
- Typical: step / flowcharts, comparison schematics, annotations with yellow highlight,
  friendly small data charts, clickable FAQ.
- Composition: relaxed whitespace, yellow only for emphasis, moderate rounded corners;
  colors only from `--ra-*` (yellow uses `--mc-yellow`).
- Motion: short transitions with a touch of bounce allowed; avoid infinite looping
  decoration.

## Media (image / video / audio) style

- Suitable: polished product screenshots, warm photography, scruffy / hand-drawn
  illustrations, flow schematics, friendly imagery with people.
- Composition with relaxed whitespace, clear subject, a touch of irregular humanity
  allowed; concise captions; alt must be provided.
- Colors close to black / white / yellow, emphasis carried by yellow blocks; no
  purple-pink cool gradients introduced.

## Code / formula style

- `CodeBlock` looks like a friendly code snippet: warm light surface + hairline rules +
  moderate rounded corners, no dark editor window.
- Prism tokens: tags / functions use ink or warm red, keywords use risk red, strings use
  green; **yellow is not used as a syntax color**.
- `Formula` looks like a friendly annotation in the body: restrained, aligned, with a very
  faint rounded surface allowed.

## Prohibitions

- Using Cavendish yellow as text / link / syntax color (unreadable, breaks recognition).
- Purple-pink gradients, neon, Tailwind default look, using emoji / icons as decoration.
- Stacked cards with large rounded corners + large drop shadows (that is `andy`'s soft
  domain); using italics for emphasis.

## Performance guidance at different information densities (suggestions, not constraints)

- `100% explainer / tutorial`: friendly longform + step diagrams + yellow callouts, body
  as the main mass.
- `60-80% product intro`: keep key steps + screenshots, yellow emphasis as highlight.
- `40% briefing`: Raw leans toward friendly diagrams, shorter text, still an approachable
  product form.
