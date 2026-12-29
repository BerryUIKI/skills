# Raw policy

Raw is Beautiful Article's key expressiveness, but it must be constrained by **theme** and **article quality**. Before writing Raw, read the Raw style in the selected theme's `theme-profiles/<id>.md`.

## Raw is a complete Web platform, not "drawing an SVG"

**Any HTML / CSS / JS / React component may be written in Raw — the whole Web platform is in your hands.** SVG is only **one** means among them, never the default or the only one. Don't think of Raw as "inline drawing"; that severely limits the imagination of the page. Choose freely by "which medium can explain this passage best", for example:

- **Interaction**: sliders / switches / collapses / steppers / calculators / small adjustable models / what-if simulations.
- **Layout and typography**: side-by-side comparisons, timelines, card grids, columns, large pull quotes, special heading rhythm (HTML + CSS).
- **Animation**: CSS transition / `@keyframes` / scroll reveal / state-switch animation.
- **Data visualization**: HTML/CSS bars and heat, `<canvas>`; `<svg>` lines / slopegraph only when needed.
- **Embedding and combining**: one-off small tools assembled from tables + controls + text, copyable snippets, comparison panels.

The judgment asks one question only: **which implementation best serves this passage's understanding / argument / rhythm?** Use that, rather than reflexively drawing an SVG.

## Core mindset

- **Hand-written for THIS article, not a widget library.** Each Raw block should be invented on the spot for the passage beside it: writing a token cost? Write a small slider on the spot; two competing options? Assemble a side-by-side comparison panel; writing volume trends? Only then consider an inline line chart. **Never** turn Raw into a set of fixed small components reused across articles (the same pipeline / the same palette appearing everywhere) — that degenerates the free layer back into another restricted component set.
- **Free but consistent: use tokens.** Inside Raw anything goes — arbitrary HTML / React components, `<style>` and `@keyframes`, inline styles, `<canvas>`, `<svg>` on demand, one-off small interactions — but color / font / spacing must come from theme variables (`var(--ra-color-accent)`, `var(--ra-font-body)`, `var(--ra-space-4)` …), so each block is unique yet follows theme switching.

## Allowed

- Any HTML / CSS / JS / React serving the passage: light interactive explanations, adjustable small tools, custom layout and typography, side-by-side comparisons, concept animations, visual pauses in the reading rhythm, and SVG / canvas diagrams on demand — all one-off implementations customized for the current passage.

## Forbidden

- Complex forms, drag-and-drop workbenches, full dashboards, product prototypes, animation unrelated to the article, colors independent of the theme, reused fixed small components masquerading as free expression.

## Raw by example (write each time; don't reuse a fixed widget)

> The following are just a few common means (SVG / CSS animation / React interaction), **not an exhaustive list or a priority order**. Layout, typography, comparison panels, `<canvas>`, embedded small tools all work the same — choose by "what explains this passage best".

```tsx
// 1) Draw an inline SVG for this data point only when a curve is needed (not the default means)
<Raw title="Build volume trend">
  <svg viewBox="0 0 300 80" width="100%">
    <polyline points={pts} fill="none" stroke="var(--ra-color-accent)" strokeWidth="2" />
  </svg>
</Raw>

// 2) HTML string with one-off CSS / @keyframes (inlined into the deliverable)
<Raw html={`
  <style>@keyframes ra-rise{from{height:0}to{height:var(--h)}}</style>
  <div style="display:flex;gap:8px;align-items:flex-end;height:80px">
    <i style="--h:60%;flex:1;background:var(--ra-color-accent);animation:ra-rise .6s ease"></i>
    <i style="--h:90%;flex:1;background:var(--ra-color-accent);animation:ra-rise .8s ease"></i>
  </div>
`} />

// 3) A small interactive component defined only for this article
function TokenScale() {
  const [n, setN] = useState(50);
  return (
    <div>
      <input type="range" value={n} onChange={(e) => setN(+e.target.value)} />
      <span style={{ color: "var(--ra-color-accent)" }}>{n}%</span>
    </div>
  );
}
<Raw title="Drag to feel the gap"><TokenScale /></Raw>
```

Vary these across the whole article — different media, layouts, interactions — so no two Raw blocks look the same. Variety is good; violating the theme character is not: a `tufte` Raw should not become a glowing marketing dashboard, and a `press` Raw should not become a cold neon terminal (unless the theme md explicitly allows it).

## Raw self-checks

- If this Raw block were cut, would understanding of the article worsen?
- Which passage / argument does it serve?
- Does it use `--ra-*` tokens? Does it match the theme md?
- Does it make the article feel more like an app? (If so, cut it or rein it in to an explanatory visual / layout serving reading.)
