# Layout: width modes and TOC

Layout is an **independent decision decoupled from the theme** (the theme handles aesthetic character; width / TOC handle reading layout), just as information density is decoupled from the theme. It is confirmed by the user at the Plan Checkpoint (Phase 3) and recorded in the Brief section of `plan/plan.md`.

## Width modes (`Article`'s `width`, requires reacticle ≥ 0.2.0)

Width is controlled by `<Article width="...">`, **no longer decided by the theme**. Four common modes:

| Mode | Reading column width | Suited to |
|---|---|---|
| `narrow` | ~34rem | Focused short pieces, `essay`, `briefing`, articles with a strong punchline rhythm |
| `regular` (default) | ~46rem | Conventional longform reading such as `longform` / `explainer` |
| `wide` | ~58rem | Tables / code / data-dense (`full-report`, `review`, `tutorial`) |
| `full` | ~78rem | Image-and-text led, wide-format media (`visual-essay`) |

Any theme pairs with any width (decoupled). Example: `tufte + wide` suits many data tables; `press + narrow` suits a leisurely essay.

## TOC (`Article`'s `toc`)

`<Article toc>` renders a left-side TOC (auto-derived from `Section` / `Subsection`, up to three levels, with scroll highlighting).

- **This skill turns the TOC on by default** (a longform is easier to read with navigation), but **the user must confirm it at the Plan Checkpoint**.
- Very short articles (`briefing` / short `visual-essay`) may turn it off, so the TOC does not stand out more than the body.
- With the TOC on, the layout becomes a two-column "left TOC + body"; narrow viewports (<1000px) automatically fall back to a single column.

## Usage

```tsx
// Default: regular width + TOC on
<Article toc width="regular"> ... </Article>

// Data-dense report: wider + TOC
<Article toc width="wide"> ... </Article>

// Short essay: narrow column, no TOC
<Article width="narrow"> ... </Article>
```

## Self-checks

- Does the width match the content? (Many tables / code → at least `wide`; pure narrative → `regular` / `narrow`)
- Was the width chosen by content rather than dictated by the theme?
- Was the TOC on/off confirmed by the user? Does a short article mistakenly have a show-stealing TOC?
- On mobile, does the two-column layout fall back to a single column correctly?
