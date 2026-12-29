# Theme system

Every presentation runs **one theme** from start to finish. We **do not** flip
light/dark between chapters — that breaks the video's visual coherence and
looks like a hard edit in the recording. If you want a "darker mood" passage,
lower contrast and gather the spotlight **within the same palette** rather
than flipping the surface color.

A theme = a set of CSS design tokens + one `theme.json` metadata file.

**Chapters consume tokens at two layers**:

1. **Must use tokens** (the baseline for surviving theme swaps) — color + font family
2. **Free per chapter** (designed by content) — font size / spacing / animation
   duration / easing / border width / general radius / letter spacing etc. can
   all be hardcoded

The theme **doesn't only manage** color and font, but other dimensions (hero
numbers, dividers, cards, stage decoration) connect automatically through
**primitive classes** (`.hero-num` / `.rule` / `.card` / `.stage-frame`); the
chapter uses the class, no manual `var()` needed.

Dimensions the theme manages:

| Dimension | How the theme manages it |
| -------------------------- | ----------------------------------------------------------------- |
| **Palette**                | shell / surface staircase, text staircase, accent + transparency derivatives |
| **Typeface**               | Chinese / English / body / monospace families + OpenType feature set |
| **Stage padding density**  | `--stage-pad-x/y` — refined themes 140x100, dense themes 80x60 |
| **Radius character**       | `--r-card` — sharp (0) / refined (4) / soft (16) / keynote (32) |
| **Divider character**      | `--rule-w` + `--rule-style` — thin/thick x solid/dashed |
| **Hero number style**      | `--hero-num-*` — editorial italic / terminal mono / heavy black / handwritten |
| **Stage / card shadow**    | `--shadow-stage` / `--card-shadow` — paper lift / offset solid / inner shadow |
| **Decoration layer**       | `--surface-pattern*` / `--surface-vignette` / `--text-shadow`     |
| **Motion baseline**        | `mood` in `theme.json` — cinematic slow / spring / crisp / quiet |

> **`mood` does not state duration values.** The concrete ms / easing is decided
> by the chapter agent looking at `mood` (just: a slow theme shouldn't get a
> 200ms fast animation).

Each theme has about 25~35 tokens. Full contract below.

---

## Built-in themes

23 themes, each with an **independent design DNA** — not simple recolors. Pick
one that matches your topic mood, or use it as the starting point for your own
theme.

### Dark themes

| id                | Character                                                                                                                                                                                                            |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `midnight-press`  | Cinematic editorial dark. Warm espresso (not pure black) + hot orange. Instrument Serif italic English vs Noto Serif SC Chinese. Hero numbers: italic serif. Slow cinematic pacing (1.6s reveal). 140x100 padding. Vignette only, no grain.            |
| `chalk-garden`    | Dark slate chalkboard. Patrick Hand handwritten throughout, chalk-yellow accent. **2px dashed rule** is the signature. Film grain (overlay) + vignette. Serif with chalk text-shadow. Hand-drawn rhythm.                                                                |
| `terminal-green`  | 80s phosphor terminal. Pure black + JetBrains Mono only + 0px right angles. **CRT scanlines** pasted on the stage. Text with phosphor text-shadow. Crisp linear motion (180/400/650ms). Hero numbers: mono with glow.                                                  |
| `blueprint`       | Engineering blueprint. Deep navy + drafting cyan + IBM Plex Mono. **2px dashed cyan rule + 60px drafting grid** is the signature. Hero numbers: mono cyan. Mono pairing creates the technical / blueprint feel.                                                                       |
| `dark-botanical`  | Premium editorial dark — fashion magazine / museum catalog. Near-black + warm terracotta / blush / gold layers. Cormorant italic + IBM Plex Sans. **Soft blurred light pool as signature**. Slow cinematic pacing (1.7s). 140x100 padding.              |
| `neon-cyber`      | Cyberpunk futurist. Deep navy base + electric cyan + magenta dual neon. Clash Display + Satoshi. **Cyan glowing grid + dual-tone neon outline (cyan + magenta text-shadow)** is the signature. Snappy pacing (380/650ms).                                       |
| `bold-signal`     | Hero pitch-deck dark base. Archivo Black + Space Grotesk. Large orange focal color card + tabular section numbers. **Diagonal dark gradient + oversized slogan** is the signature. Punchy pacing (420/680ms).                                                                |
| `creative-voltage`| Retro-punk creative studio. Saturated electric blue base + neon yellow accent. Syne + Space Mono. **Halftone dots + offset neon-yellow shadow** is the signature. Punchy + energetic pacing (450/720ms).                                                                       |

### Light themes

| id                   | Character                                                                                                                                                                                                            |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `paper-press`        | Midnight-press's daytime twin. Warm cream + paper texture (multiply blend). Hot orange. Hero numbers: italic editorial serif. Slow cinematic pacing. 140x100 padding.                                                                              |
| `warm-keynote`       | Modern SaaS keynote. Cream + brown-ink + teal + Inter. **Large-radius (32px) glass slab** with backdrop blur. **Heavy black font-black hero numbers**. 40px warm grid on the stage. Springy motion.                                                  |
| `newsroom`           | Newspaper cream + ink-black serif + banner red. Playfair Display + Noto Serif SC. **0 radius** (newspapers don't round corners). Hero numbers: oversized italic display serif. Quiet print rhythm. Faint paper texture.                                                        |
| `bauhaus-bold`       | Modernist manifesto. Off-white + ink black + primary blue. Archivo Black + Inter. **0 radius + 4px solid thick border + 4px black frame wrapping the stage + offset solid shadow**. Hero numbers: font-weight 900 oversized type. Crisp fast motion. No decoration.                              |
| `sunset-zine`        | Indie risograph zine. Warm peach + riso magenta + Fraunces. **Dashed crop line + offset peach shadow**. Hero numbers: italic Fraunces. Coarse riso paper texture. Spring overshoot motion.                                                                  |
| `monochrome-print`   | Quiet refined print magazine — Monocle / Wallpaper / MIT Press. Off-white + ink-black serif + ink-blue accent. Source Serif. **Only 1px solid hairline, 4px refined radius**. Hero numbers: italic tabular figures. **No decoration** — minimal and pure. Ultra-quiet pacing (1.7s reveal). |
| `vintage-editorial`  | Playful editorial cream base. Fraunces italic + Work Sans + warm terracotta accent. **Thin geometric overlay (circle + line + dot)** is the signature. Characterful, talkative, like a columnist. Medium pace with slight overshoot.                                                            |
| `pastel-dream`       | Friendly soft light. Soft pink-blue-gray base + cream card + sage green. Plus Jakarta Sans. **Large radius (20px) + multi-color pill ribbon on the right** is the signature. Soft springy (520/820ms).                                                                          |
| `split-canvas`       | Split canvas — peach + lavender 50/50 hard split. Outfit + magenta accent. **The screen itself is the two-tone base**; chapters freely place content on either side. Playful medium pace (480/780ms).                                                                       |
| `electric-studio`    | Corporate electric blue. Clean white base + single electric blue + Manrope. **Bottom-pinned 4px electric-blue bar** as the signature; clear and confident for B2B / roadshow / earnings scenarios. Punchy pacing (420/700ms).                                                                              |
| `indigo-porcelain`   | Indigo porcelain — **indigo as ink** (not an accent, the text color itself) + porcelain white. Playfair Display italic + Noto Serif SC + IBM Plex Sans body. Academic / research feel, like a contemporary thought journal. No decoration — pure. Slow (1.55s).                       |
| `forest-ink`         | Forest ink — **forest green as ink** + ivory warm paper. Source Serif body + Playfair Display. Old National Geographic feel, steady, documentary. Faint warm grain. Slow (1.65s).                                                                  |
| `kraft-paper`        | Kraft paper — **deep brown as ink** + kraft beige. Fraunces + Source Serif + copper accent. Old notebook / old envelope feel. **Coarse warm paper texture** is the signature. Slow tactile (1.55s).                                                                       |
| `dune`               | Dune — **charcoal brown as ink** + sand base + almost no accent (muted clay). Inter display + Source Serif body. **No decoration + ultra-wide padding (140x100)** is the signature. Architecture handbook / gallery feel. Slowest pacing (1.75s).                                |
| `swiss-ikb`          | Swiss International Style. **Ultra-thin 200 weight Inter / Helvetica** + clean warm-white base + IKB Klein Blue + **1px hairline grid (64px)**. `r-card: 0` right angles. Massimo Vignelli / Helvetica Forever energy. Punchy + linear (400/650ms).           |


List available themes anytime:

```bash
bash <path-to-web-video-presentation>/scripts/scaffold.sh --list-themes
```

---

## Pick a theme at scaffold time

```bash
# Default (midnight-press)
bash scripts/scaffold.sh ./presentation

# Explicitly specify
bash scripts/scaffold.sh ./talk --theme=newsroom
```

The scaffold copies the selected theme's `tokens.css` to
`<project>/src/styles/tokens.css` and writes the theme id to `<project>/.theme`,
so you can see which theme the project started from later.

---

## Switching themes afterward

Switching = one file overwrite:

```bash
cp <path-to-web-video-presentation>/themes/newsroom/tokens.css \
   presentation/src/styles/tokens.css
```

Refresh the dev server. Done. Not one line of chapter code changed.

If a chapter looks off after switching, that chapter hardcoded a color / font /
size somewhere instead of using semantic tokens. Go find it — the bug is in the
chapter, not the theme.

---

## Full token contract

`base.css` **ships reasonable defaults for all character tokens**. The theme's
`tokens.css` only needs to override these four groups: **palette + fonts +
character knobs + decoration**.

> **The font size / spacing / duration scales in base.css are only for the
> primitive classes themselves** (`.label-mono` / `.kicker` / `.scene-pad`
> etc.). They are **not** a contract chapters must consume — whether the chapter
> layer uses `var(--t-h1)` or writes `font-size: 96px` directly is entirely free.

### Required (the theme must define)

#### Surface colors (4)

| token         | Purpose                                                |
| ------------- | --------------------------------------------------- |
| `--shell`     | Letterbox / page background outside the stage                        |
| `--surface`   | Stage main background                                          |
| `--surface-2` | Raised — cards, code blocks, embedded panels                      |
| `--surface-3` | Innermost — used when embedding another layer inside surface-2                  |

#### Text (4)

| token          | Purpose                                  |
| -------------- | ------------------------------------- |
| `--text`       | Main                                    |
| `--text-2`     | Secondary (subtitle, body)                    |
| `--text-mute`  | Muted — tags / metadata                 |
| `--text-faint` | Tertiary — hint / disabled                   |

#### Line (1)

| token    | Purpose              |
| -------- | ----------------- |
| `--rule` | Hairline divider color    |

#### Accent (3)

| token           | Purpose                                          |
| --------------- | --------------------------------------------- |
| `--accent`      | Accent itself (one strong brand color)                   |
| `--accent-soft` | Low-opacity layer — pill background, hover glow            |
| `--accent-glow` | Medium-opacity layer — text shadow, dot glow          |

#### Font families (4)

| token               | Purpose                                       |
| ------------------- | ------------------------------------------ |
| `--font-display-cn` | Chinese display family                               |
| `--font-display-en` | Latin display family (italic emphasis voice)               |
| `--font-body`       | Body / paragraph family                            |
| `--font-mono`       | Monospace family (terminal, mono caps, badge)          |

### Optional character overrides (the theme should define to express its personality)

These have base defaults; the theme redefines them to express character.

| token              | base default           | Purpose                                                  |
| ------------------ | ------------------- | ----------------------------------------------------- |
| `--font-features`  | `"tnum","ss01"`     | OpenType feature stack on body                             |
| `--r-card`         | `--r-md`            | Default card radius (sharp / refined / keynote)              |
| `--r-stage`        | `0`                 | Radius applied directly to the stage itself                                 |
| `--rule-w`         | `1px`               | Rule thickness (1=hairline, 2=medium, 4=heavy)                    |
| `--rule-style`     | `solid`             | Rule style (`solid` / `dashed` / `dotted`)             |
| `--hero-num-font`  | `--font-display-en` | Font for `.hero-num` (theme decides character)                 |
| `--hero-num-style` | `italic`            | `italic` / `normal`                                   |
| `--hero-num-weight`| `400`               | 400 (editorial) / 500 (mono) / 900 (heavy black)                |
| `--hero-num-track` | `--track-tight`     | Hero number letter spacing                                       |
| `--stage-pad-x`    | `96px`              | Stage horizontal padding (density knob)                            |
| `--stage-pad-y`    | `80px`              | Stage vertical padding                                        |
| `--card-shadow`    | none                | `.card` box-shadow                                 |
| `--card-glass-bg`  | `rgba(255,255,255,0.06)` | `.card-glass` background                            |
| `--card-glass-border` | `rgba(255,255,255,0.12)` | `.card-glass` border                            |
| `--shadow-stage`   | dark drop           | Stage box-shadow                                     |
| `--stage-border`   | `none`              | Optional stage border (Bauhaus uses `4px solid black`)         |

### Optional decoration layer (the theme may opt in; adds a signature to the texture)

These default to no-op; the theme selectively enables them. Decoration lives
**on the stage** (pattern uses `stage-frame::after`, vignette uses
`stage-frame::before`), so it is captured by the screen recorder.

| token                        | Purpose                                                                                                       |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `--surface-pattern`          | `background-image` layered on the stage. SVG noise / grid / scanlines.                                                |
| `--surface-pattern-size`     | Matching `background-size`. Required for tileable gradients.                                                                  |
| `--surface-pattern-blend`    | `mix-blend-mode` of the pattern layer (`normal` / `multiply` / `overlay`).                                       |
| `--surface-pattern-opacity`  | Overall opacity multiplier of the pattern layer.                                                                                |
| `--surface-vignette`         | `background` of the vignette overlay (chalkboard / cinematic corner radial gradient).                                              |
| `--text-shadow`              | Applied on `.serif-cn` / `.serif-it` / `.display-en`. Such as chalk bleed / phosphor glow.                                    |

If the decoration you need has no slot, you've crossed the "theme contract"
boundary into "chapter custom CSS" territory — solve it there, don't extend the
theme contract.

---

## Create a new theme

### 1. Copy the closest one as a starting point

Pick the one **closest** to your target character:

| Target mood                                | Starting point                  |
| --------------------------------------- | --------------------- |
| Brooding, cinematic, editorial                    | `midnight-press`      |
| Editorial - light                           | `paper-press`         |
| Modern keynote / SaaS                     | `warm-keynote`        |
| Classroom / explainer                             | `chalk-garden`        |
| Terminal / hacker / vintage CRT                  | `terminal-green`      |
| Documentary / serious / news                    | `newsroom`            |
| Engineering / blueprint / technical                      | `blueprint`           |
| Modernist / brutalist / manifesto          | `bauhaus-bold`        |
| Indie / playful / zine                      | `sunset-zine`         |
| Refined / quiet / print                      | `monochrome-print`    |
| Premium dark base / fashion / museum catalog          | `dark-botanical`      |
| Cyberpunk / futurist / AI / web3           | `neon-cyber`          |
| Playful editorial / voiced blogger / cultural essay      | `vintage-editorial`   |
| Soft pink / friendly / onboarding / feminine       | `pastel-dream`        |
| Two-tone split / contrast / debate                  | `split-canvas`        |
| Pitch deck / oversized manifesto / focal color card         | `bold-signal`         |
| B2B / enterprise / investor roadshow                 | `electric-studio`     |
| Retro-punk / creative studio / design week          | `creative-voltage`    |
| Academic / research / contemporary Chinese culture    | `indigo-porcelain`    |
| Nature / sustainable / outdoor / documentary             | `forest-ink`          |
| Literary / nostalgic / book review / handcraft             | `kraft-paper`         |
| Architecture / art exhibition / high-end gallery              | `dune`                |
| Swiss International / Helvetica / information-driven design | `swiss-ikb`           |

```bash
cd <path-to-web-video-presentation>/themes
cp -r monochrome-print my-theme
```

### 2. Edit `my-theme/tokens.css`

Go through the contract top to bottom: palette -> fonts -> character knobs
(`--r-card` / `--rule-*` / `--hero-num-*` / `--stage-pad-*`) -> shadow ->
decoration. **Don't touch** font size / spacing / duration scales — those are
internal defaults base.css ships for the primitive classes, not part of the theme
contract.

**A few less-obvious rules:**

- In dark themes `--shell` is **deeper / more saturated than `--surface`**; in
  light themes `--shell` is **slightly grayer than `--surface`** — this way the
  stage reads as the "subject" and the surroundings recede.
- Keep `--text` and `--surface` at **at least 4.5:1 contrast**. 96px+ headings
  may relax to 3:1; body / cue must be >= 4.5:1.
- `--accent` is the **only** saturated color. A second saturated color fights
  the first.
- `--accent-glow` and `--accent-soft` are **same-hue transparency layers** of
  `--accent`; never use another hue.
- `--text-faint` must **still be legible** at 13px uppercase on `--surface`.
- Pick **one design signature** and push it hard: dashed rule, heavy black
  border, scanlines, paper texture, glass slab. Don't stack three at once.

### 3. Edit `my-theme/theme.json`

```json
{
  "id": "my-theme",
  "name": "My Theme",
  "nameZh": "My Theme",
  "description": "One English line describing its character.",
  "descriptionZh": "One Chinese line describing its character.",
  "mood": ["dark", "moody", "futuristic"],
  "bestFor": ["<matching scenario 1>", "<matching scenario 2>"],
  "preview": {
    "shell": "#080808",
    "surface": "#101010",
    "text": "#f0f0f0",
    "accent": "#ffd54a"
  }
}
```

`id` must equal the directory name.

### Theme metadata field reference

| Field | Required | Type | Decides |
|---|---|---|---|
| `id` / `name` / `nameZh` | ✓ | String | Theme identifier |
| `description` / `descriptionZh` | ✓ | One line | Blurb when listing themes at Checkpoint Plan |
| `mood` | ✓ | Tag array | Fuzzy matching |
| `bestFor` | ✓ | Scenario array | Match point for smart recommendations at Checkpoint Plan |
| `preview` | ✓ | 4-color object | Visual preview when listing themes at Checkpoint Plan |

> **The theme no longer constrains animation choice / duration / font size /
> emoji.** Visual style is decided by the color / font / size tokens in
> `tokens.css`; animation / pacing / visual demos are entirely left to the
> chapter agent's free design per chapter implementation, so theme fields don't
> prematurely limit creativity.
>
> Style aesthetic constraints (no purple-pink gradients, no emoji decoration,
> no fake data, etc.) are set uniformly by
> [`CHAPTER-CRAFT.md`](CHAPTER-CRAFT.md), independent of any specific theme.

### 4. Test with all demo chapters

```bash
bash scripts/scaffold.sh /tmp/test-theme --theme=my-theme
cd /tmp/test-theme
npm run dev
```

Click through every demo step. Check:

- The heading serif is clear on the stage.
- The accent dot glows but doesn't blow out.
- Italic emphasis has a readable background.
- The progress bar (hover bottom edge) is visible, in the accent color.
- The masthead row (`.masthead`) reads as editorial chrome, not a navbar.
- Hero numbers (`.hero-num`) feel **same-source with the overall typeface**, not
  pasted on.
- Cards (`.card`) feel like the right material (paper / glass / cell).
- Decoration **is noticed once then forgotten** — never intrusive.

Whatever's off, edit `tokens.css` and refresh. No rebuild needed.

### 5. Add it to the docs

Append a row to the "Built-in themes" table at the top of this file.

---

## Anti-patterns

- **Chapter CSS hardcoding hex colors / font names** — whatever color / font
  semantic is missing, add one to the contract and provide it for all themes
  (note: hardcoding **font size / spacing / duration** is not an anti-pattern;
  chapters design freely by content)
- **Switching themes mid-demo** — pick one and stay consistent
- **A second accent color** — only one. Build hierarchy with scale + weight
- **Overriding theme tokens at the component layer** (color / font / character
  signature) — only override in `:root`. A one-off color need = propose a
  derived token and let all themes provide their own value
- **Theme-dependent TSX conditionals** — chapters must be theme-agnostic. Layout
  depending on light vs dark = fragile layout; fix the layout
- **One theme stacking three design signatures** — pick ONE (dashed rule /
  scanline / glass slab / paper texture / heavy border); three fight each other
