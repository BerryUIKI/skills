# Article Cover — design guide

## What this is

Above the TOC + body, every Beautiful Article has a book-cover-like cover image occupying the top. It is the opening of the HTML article's "publication feel" — akin to a book jacket / magazine cover / record sleeve: it conveys at a glance "**what this piece is about + what character it has**", deciding whether the reader keeps scrolling.

The cover is **not** the Hero:

| Role | Hero | Cover |
|---|---|---|
| Position | Inside `<Article>`, beside the TOC | **Outside** `<Article>`, **above** the TOC |
| Form | Title + subtitle + meta (text column) | 3:4 image-and-text composition (image + type) |
| Responsibility | Frame the topic + reader takeaway | Visual hook + style setting |
| Information | Text led | **Image led, text secondary** |

The two are **complementary**: the cover attracts, the Hero anchors. **Do not make them the same thing.**

---

## Dimensions · screen 3:4 fully visible in one viewport / occupies the first PDF page

- **Screen**: `aspect-ratio: 3 / 4`, with width constrained by **two upper limits** (take the smaller), so the complete 3:4 cover is **visible in one viewport, no scrolling**:
  1. `48rem` (768px) — hard upper limit; any larger looks like a billboard rather than a book cover;
  2. `calc((100vh - 8rem) * 3 / 4)` — width derived back from viewport height, leaving 8rem (128px) for top bar / container margins / top-bottom breathing room.

  i.e. `max-width: min(100%, 48rem, calc((100vh - 8rem) * 3 / 4))`. On short screens the cover shrinks automatically (still 3:4); on tall screens above 1024px it stays 768×1024.
- **PDF**: `@media print` keeps the screen 3:4 composition by default and paginates after the cover, so the cover occupies the first PDF page. Do not rely on a generic `height: 100vh` to stretch the cover to a full page; Chromium print's cropping behavior for complex internal cover layouts is not stable enough.

Why 3:4 rather than the A4 ratio (1:√2 ≈ 0.707):

| Ratio | Value | Feel |
|---|---|---|
| 16:9 | 1.78 | Too wide, like a banner / billboard |
| A4 (1:√2) | 0.707 | Too slim, like a report inner page |
| **3:4** | **0.75** | **Like a book cover · midway between A4 and Letter** |
| 2:3 | 0.667 | Like a novel cover · too narrow |

3:4 leaves about 4% white margin above and below in an A4 PDF, and about 3% in a Letter PDF. These ratio differences are kept by default in exchange for stable PDF output.

**Implication for the designer**: the default PDF does not change the cover ratio, but the internal layout should still adapt: use percentages / `aspect-ratio` / `inset: 0` / `grid` / `flex` to support elements; **do not write any element's position in absolute pixels**, otherwise it may still misplace across viewports and print scaling.

---

## Hard constraints (5 · non-negotiable)

1. **3:4 on screen + first PDF page (do not touch the shell).** Do not change `Cover.tsx`'s `aspectRatio: "3 / 4"` or max-width / margin / border — the C section of `pdf-print-overrides.css` only handles pagination after the cover. **Internal elements all use percentages / relative units**, no absolute px height.
2. **Combines text and image.** A pure-text cover is **forbidden**. It must have both:
   - **Visual subject** (any technique works, see below);
   - **Text layer**: at least one title, optionally a subtitle line and a small label (type / date / kicker).
3. **Faithful to theme · only `--ra-*` tokens.** Color / font size / weight / border / corner radius / spacing all take values via `var(--ra-color-fg)`, `var(--ra-color-accent)`, `var(--ra-text-3xl)`, etc. **Forbidden**: hardcoded hex colors, hardcoded font names, hardcoded pixel sizes — the cover breaks on theme switch.
4. **Faithful to content.** The cover's visual subject echoes the **body gist** (not generic decoration). After reading the cover, the reader should guess the field / kind of judgment the article covers. Examples:
   - Article on "prompt caching is everything" → cover may be a **cache-hit-rate curve / highlighted band of repeated tokens**;
   - Article on "the Codex agent loop" → cover may be a **cycle diagram with arrows (USER → MODEL → TOOL)**;
   - Article on "color clash" → cover may be a **geometric collage of two complementary color blocks**.
5. **Offline-first.** The **one hard-forbidden thing**: remote images (`<img src="https://...">`, Google Fonts dynamic loading, cross-origin CSS background-url, etc.) — they do not open offline. **base64 raster** is allowed only when the Plan Checkpoint "image mode" is `user-assets` / `ai-generated`, and must be inlined.

---

## Visual techniques · the model chooses, whatever works well

**Which technique the cover's visual subject uses is up to you (the model)** — SVG / CSS / Canvas / WebGL / type / emoji / complex React component / mask / clip-path / filter / multi-layer composition / any mix. There is no "preferred"; only "what suits this article + this theme best".

Optional techniques (not exhaustive; anything you can think of works):

- **Inline SVG**: grid / curve / node-edge graph / flow arrows / vector illustration / pattern fill / mask; advantage: sharp at any size, `currentColor` follows the theme automatically.
- **CSS geometry / gradient / clip-path / backdrop-filter**: split color blocks, glass feel, light feel, abstract typography; suits poster / graphic-design-feel covers.
- **`<canvas>` + JS**: particles / fluid / noise / procedural texture / character ASCII art; suits data / tech / generative-art character. Note: Canvas renders only its **initial frame** in the PDF, so animation pieces must ensure "the first frame itself is the good-looking final state".
- **Complex React component**: fully custom layout, e.g., a grid + conditional rendering making a "table-of-contents cover", or React rearranging title characters for typographic art.
- **Type / typography itself as the image**: oversized type, letter-spacing / line-height experiments, overlapping characters, emoji collage, Unicode geometric characters (`◐ ▲ ◆ ╳`), quotes / chapter numbers enlarged to fill the page.
- **Multi-layer composition**: background layer (gradient) + middle layer (SVG) + foreground layer (text) + decorative layer (icons / labels).
- **Mix**: any of the above stacked together. A cover is a one-off creation; no need to stick to a single tech stack.

**The only thing not allowed**: remote images (see hard constraint 5). Everything else **is open**.

**Judgment standard**: squint for 3 seconds (is the image OK? Is the character right? Will it break on theme switch? Will it misplace in print?). Pass these 4 gates, and any implementation works.

---

## Composition templates (pick one as a starting point)

| Template | Visual layout | Suited theme character |
|---|---|---|
| **A · Text top, image bottom** | Title area in the top 1/3, visual subject in the bottom 2/3 (the classic book cover "title + main image") | Teaching / report / most scenarios |
| **B · Large type over image** | Visual fills the whole 3:4; oversized title pressed over the middle or lower section | bodoni / press · print / narrative |
| **C · Top-bottom split** | Upper color block (with title) + lower visual subject; one divider in the middle | tufte / shannon · data / rigorous |
| **D · Full-bleed collage** | Visual is several color blocks / shapes / layers joined to fill the page, text embedded in one block | sottsass / bayer · contemporary / visual |
| **E · Minimal frame** | Large whitespace, thin-line frame, centered title, one tiny visual anchor (a circle / an icon / a curve) | Minimal themes / serious report / contemplative |

**Do not mix** — one template per article. The template is just a "starting point"; how it is actually implemented (SVG / CSS / Canvas / React or otherwise) is up to you.

---

## Theme tendencies (quick reference)

Read `theme-profiles/<id>.md` for the authoritative style guide; below are "cover starting point" hints (**the visual techniques are inspiration only, not rules** — you may use any technique to achieve the right character):

| Theme | Cover feel | Recommended template | Example visual technique |
|---|---|---|---|
| tufte | Academic / restrained / data | C or E | Hairline-thin grid + one small sparkline / data point; low-saturation color |
| press | Newspaper / narrative / weighty | B or E | Large title + horizontal divider + seal-style kicker; copper-engraving texture optional |
| shannon | Information theory / engineering / blues | A or C | Node-edge graph / Shannon-style channel diagram / probability distribution |
| bodoni | Classical / elegant / print | B | High-contrast serif large title + hairline decoration + whitespace |
| bayer | Bauhaus / geometric / typographic | D | Three-primary-color block collage + circle / square / triangle combination |
| sottsass | Postmodern / playful / bright | D | Clashing color blocks + decorative patterns + bold type |
| fuller | Geodesic / tech / structural | A or D | Triangle grid / isometric projection / engineering drawing |

Themes not listed → read their `theme-profiles/*.md` to decide the template.

---

## Anti-patterns (**forbidden**)

- **Pure-text cover** (only a centered title, no visual subject).
- **Using remote images** (`<img src="https://...">`, `background-image: url(https://…)`) — does not open offline.
- **Hardcoding color / font / pixel values** (`color: #ff0066` / `font: 24px Helvetica`) — breaks on theme switch.
- **Position hardcoded in absolute pixels for the 3:4** (`top: 384px`) — misplaces on another viewport or print scaling.
- **Copying Hero content onto the cover** (title, subtitle, date, author all piled onto the cover) — duplicates the Hero.
- **Piling too many elements** (title + subtitle + three small labels + meta + Lead + TOC preview + big illustration + QR code all in the cover) — information density explosion; looks like a dashboard, not a cover.
- **Internal elements overflowing the container** (letting absolute children run past the 3:4 boundary) — cropped in the PDF.
- **Cover carrying body content** (stuffing the first paragraph of substance into the cover) — the cover is a hook, not content.
- **Canvas animation whose content appears only over time** (PDF captures only the first frame, black screen) — ensure the first frame looks good on its own.

---

## Self-check (**must pass 5 items**)

After writing the cover, check against these 5; any fail → fix before delivery:

1. **Text and image combined**: remove the text layer, is a visual subject still left? Remove the visual layer, is text still left? Both must exist.
2. **Faithful to theme**: switch to another theme in `theme-profiles/index.json` (change one line in `main.tsx`); does the cover **automatically follow** with color / type changes without breaking? Hardcoded values do not count as passing.
3. **Faithful to content**: stare at the cover for 5 seconds — can you guess what the article is about? If only "a pretty graphic" shows with little relation to the body, it does not pass.
4. **Proportions adapt**: stretch the container from 3:4 (screen) to ~3:4.2 (A4) / ~3:3.9 (Letter); internal elements have no overflow / misplacement / large blank? (Use `position:absolute; inset:0` + `grid` / `flex` to support elements rather than hardcoded pixel positions, and this passes automatically.)
5. **Not duplicated with Hero**: cover text ≠ Hero text (one is the hook, one is the anchor).

---

## PDF behavior

The C section of `scripts/pdf-print-overrides.css` will:

- **Keep the cover's 3:4 shell unchanged** — avoiding Chromium print cropping the internal layout under strong stretching;
- **`break-after: always`** — the TOC starts on the second page.

Effect: PDF page 1 = 3:4 cover occupying the first page; from page 2 = TOC + body.

> **Want a full-page cover**: you may add a dedicated print adaptation for `.ra-cover` within a single article, but the PDF must be visually inspected after export. Do not make full-page stretching a generic default.

---

## When to turn off the cover (`--no-cover`)

It should be on in 99% of scenarios. Rare cases to turn off:

- **briefing** (decision summary / for busy readers): the user wants "substance on open"; the cover is friction instead.
- **dialogue** (conversation / interview): the content is a dialogue flow; the cover has little value; may be off.
- **User explicitly asks to turn it off**: respect the user.

How to turn off:
- Scaffold stage: `bash scripts/scaffold.sh <dir> --theme=<id> --no-cover`.
- Already scaffolded: remove the `<Cover />` import and render in `article/main.tsx`; you may delete `Cover.tsx` as well.

---

## Writing flow (position in the Skill)

| Phase | Cover-related work |
|---|---|
| Phase 2 Plan | Add a line in the Brief section of `plan/plan.md`: "Cover: on/off + one composition idea + theme template (A/B/C/D/E)" |
| Phase 3 Checkpoint 1 | Item 5 independently confirms "Cover · On / Off"; the AI recommendation is usually "On" |
| Phase 4 First Spread | **Replace `<CoverPlaceholder />` in `article/Cover.tsx`** with this article's own design; the cover must be reviewed at hero acceptance |
| Phase 4 First Spread Review | Reviewer checks against this document's 5 self-checks |
| Phase 6 Final Review | Visual Reviewer re-checks cover-theme consistency |
| Phase 8 Delivery | On PDF export the cover automatically occupies the first page (no extra operation) |
