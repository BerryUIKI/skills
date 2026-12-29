# Theme Profile · press (Bookish / Editorial)

> This is an authoring profile to be read **while writing with AI**, not CSS. The CSS
> tokens are held by the component library's runtime theme (`data-theme="press"`). The
> detailed version is in the component library canonical md:
> `src/theme/themes/press/press.md` (read it before writing code / formulas / media / Raw).

- **runtime theme id**: `press` (`<ThemeProvider theme="press">`)
- **character**: Publication-grade long read (referencing Stripe Press). Same lineage as
  tufte, sharing Data-Ink's structural discipline (lines instead of boxes, inline notes,
  junk tables removed, no cards or drop shadows ever), but with a more outgoing
  personality: treating the report as a carefully designed book to typeset. tufte makes you
  "lean in to read"; press invites you to "read a book held at arm's length".

## Suitable / unsuitable article types

- **Suitable**: `essay`, `briefing`, `visual-essay`, `longform` (narrative / publishing
  type), `explainer` (humanist leaning). Longform, essays, whitepapers, product notes meant
  for calm reading.
- **Unsuitable**: extremely dense data-driven reports needing many margin notes (that is
  tufte's home ground); presentation slides.

## Typographic character

- Body text and headings use a contemporary transitional serif (Newsreader → Source Serif 4
  / Spectral / Georgia / SimSun), more modern and more "book-like" in character than tufte.
- Body larger (~17px), line-height 1.7; heading sizes spread out (h1≈3rem), weight achieved
  by scale rather than grotesque bold.
- One rich primary color (oxidized blood red) runs through the whole piece: chapter numbers,
  emphasis rules, Hero, TOC highlight. Italics prohibited.

## Raw style

May be more layout-driven than tufte, but still reads like a dedicated in-page illustration
designed for the article.

- First choice: publication-style column schematics, warm-toned infographics, small
  interactive scales, rhythm diagrams between chapters, SVGs with refined captions,
  controls that can expand / toggle slightly.
- Composition: more whitespace, stronger heading hierarchy, oxidized blood red as
  recognition cue; fill may be a bit more than tufte but restrained.
- Motion: short, soft, one-time transitions allowed; avoid infinite looping decorative
  animation.
- Custom CSS / SVG / React must still use `--ra-*` tokens; no new brand colors or cool
  gradients introduced.

## Media (image / video / audio) style

- Suitable: warm-toned real photography, book / paper / workbench details, product
  interface screenshots, low-saturation editorial illustrations, refined infographics,
  manuscripts / notes / layout sketches.
- Composition with clear subject, ample whitespace, warm color temperature; may preserve
  more product context than tufte, but crop out noise.
- Captions like publication captions: concise, explaining source and context, no marketing
  slogans.

## Code / formula style

- `CodeBlock` like a code page in a technical book: warm, clear, refined, but not turned
  into an IDE screenshot. Light code surface on cream paper + line borders, line numbers
  calmer than tufte.
- Prism token colors derive from press tokens: tags / functions use oxidized blood red
  accent, strings use low-saturation green, keywords / risk use a hotter risk red.
- `Formula` like a typeset formula in a book page; block formulas may have more generous
  whitespace, captions like publication captions.

## Prohibitions

- Cards, panels, filled color blocks, drop shadows, rounded corners.
- Abusing the primary color as decoration (it only carries structure and brand
  recognition); a second red used for anything other than "warning".
- Emoji / icons as decoration.
- Images or Raw turned into marketing landing pages / SaaS homepages / dashboard big
  screens rather than plates in a publication.
- Cool blue-purple SaaS stock images, 3D rendered icons, cheap gradient backgrounds,
  information-free hero atmosphere images.

## Performance guidance at different information densities (suggestions, not constraints)

- `100% longform`: deep publishing article; scale is the hierarchy, Raw as refined
  illustration.
- `40-60% briefing / visual-essay`: stronger editorial rhythm and image-text whitespace,
  higher visual-block proportion, still an article.
