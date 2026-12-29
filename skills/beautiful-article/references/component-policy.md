# Component usage policy (reacticle protocol)

The article is written with the `reacticle` component protocol: **no hand-written bare `div` / `className` / inline `style` / CSS**. Structure uses semantic components, body text uses paragraphs, custom visuals use `Raw`. Import from the package entry:

```tsx
import { ThemeProvider, Article, Hero, Lead, Section, Aside, Table, Raw } from "reacticle";
```

## Core rules (always apply)

1. **Prose-first, components on demand, Raw free.**
   - **Body is the main body**: plain paragraphs are written as children of `Section` and should occupy most of the article.
   - **Semantic components are the finishing touch, used only when the content genuinely "is" that structure**: `Summary` / `Aside` / `Quote` / `Table` / `RiskList` / `Decision`, etc. Do not stack them as decoration — a card pile makes the article look contrived and fragmented. Litmus test: if a sentence / a list / a table / a Raw block reads better as such, use that.
   - **Raw is the opposite: encouraged to use more.** Interaction, animation, custom visualization, novel layout — what Markdown cannot do is exactly what turns the article from "readable" into "worth reading". Raw does not interrupt reading; it gives dense text rhythm and breathing room.
2. **Express semantics, not layout.** Say "this is an insight / risk / decision", not "blue card, 24px margin".
3. **Props are the protocol.** Fill required fields; leave blank when genuinely absent — the component renders an explicit `⚠ unspecified xxx` marker so gaps are visible. **Never fabricate to cover a gap.**
4. **Theme, not style.** The author only picks a theme through `ThemeProvider` and never writes component styles.
5. **Always wrap `<Article>` with `<ThemeProvider theme="...">`.**
6. **Layout is decoupled from theme.** The `Article`'s `width` (`narrow` / `regular` / `wide` / `full`, default `regular`) decides the reading column width, and `toc` (on by default in this skill) decides whether there is a left-side TOC — both chosen by content and confirmed at the Plan Checkpoint, **not decided by the theme**. See `references/layout.md` for details.
7. **One Section = one file.** Each Section must be a standalone component (`article/sections/NN-*.tsx`); **writing multiple Sections into one component is strictly forbidden**; `Article.tsx` only acts as assembler. This is the precondition for multi-agent parallel development; see `references/section-build.md` for details.

## Components in two layers: default core + domain specials

**Default core components (most articles use only these + body + Raw):**

- Structure: `Article`, `Hero`, `Lead`, `Section`, `Subsection`, `Conclusion`, `TOC`
- Insight: `Summary`, `Aside`, `Quote`
- Data: `Table`
- Technical: `CodeBlock` (use **only** it for code), `Formula`
- Media: `Image`
- Free layer: `Raw`

**Domain special components (used on demand only when the content "genuinely is" that structure; do not apply all just because the article belongs to a category):**

- Decision / review: `RiskList`, `Decision`, `ActionList`, `Checkpoint`, `Tradeoff`, `Incident`
- Code review: `DiffReview`
- Interaction shell: `Detail`, `Tabs`
- Rich media: `Video`, `Audio`

> **Do not expose to the author**: `HighlightedCode` is the internal lower layer of `CodeBlock`; always use `CodeBlock` for code, never use `HighlightedCode` directly.

Before choosing a component, pass the litmus test (rule 1): if the body / list / table / Raw reads better as such, do not use a component just for the sake of it. For every extra domain special component used, you must be able to answer "this block essentially is it".

The full component API (props, usage) is in the component library's own reference:
`skill/references/{structure,insight,structured,decision,technical}.md` (reacticle-authoring skill). Read on demand; do not read it all at once.

## Usage principles

- Body is the main body. Components are semantics, not decoration.
- Raw is the article's expressiveness, not an app-development entry point (boundaries in `raw-policy.md`).
- `Table` handles two-dimensional information; `Image` handles real or generated images; `Raw` is the free Web layer — arbitrary HTML / CSS / JS / React: interaction, custom layout and typography, animation, embedded small tools, and diagrams on demand (SVG / canvas); SVG is only one means among them, not the default.
- **`Raw` and `Image` are orthogonal, not an either/or**: `Raw` always exists by default and is used as usual; whether `Image` is used and from which source are decided by the image strategy at the Plan Checkpoint (see `references/asset-policy.md`). Choosing image mode `none` only means no external images; `Raw` is unaffected.

## Information density and component ratio

See `information-density.md`: at 100% a longform leads, Raw illuminates key concepts; the lower the density, the higher the visual-block ratio, but **it must still keep an article in form**.

## Minimal skeleton (note the ratio: lots of body + one finishing component + one Raw block)

```tsx
import { ThemeProvider, Article, Hero, Lead, Section, Aside, Raw } from "reacticle";

export function Article_() {
  return (
    <ThemeProvider theme="tufte">
      <Article>
        <Hero title="Title" subtitle="Subtitle" meta={[{ label: "Date", value: "2026-06-08" }]} />
        <Lead>Lede framing the topic.</Lead>
        <Section index="01" title="First Section">
          <p>Body paragraphs use children — this should be the main body of the article; write as much body text as possible.</p>
          <p>Another paragraph, explaining background, reasoning, and conclusion in words.</p>
          <Aside tone="principle" label="Core judgment">The core judgment in one sentence.</Aside>
          <Raw title="Inline SVG written for this passage">
            <svg viewBox="0 0 240 60" width="100%">
              <polyline points="0,50 40,42 80,46 120,20 160,28 200,8 240,14"
                fill="none" stroke="var(--ra-color-accent)" strokeWidth="2" />
            </svg>
          </Raw>
        </Section>
      </Article>
    </ThemeProvider>
  );
}
```
