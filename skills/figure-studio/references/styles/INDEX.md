# Style directory

A style is one folder: `styles/<style>/`, containing the `STYLE.md` you read, the `style.json` and `metrics.json` the engine reads, and one standard sample `preview.svg`.

A style owns the geometry layer: how lines draw, what fills, the font, what shape each `kind` draws, whether edges are right-angle or curved, and spacing. Switching a style recomputes layout, so a handwritten style widens boxes under text, and in a straight-edge style arrows take the diagonal.

## Seventeen styles

| Group | Style | One line | Suited to | Not suited to |
|---|---|---|---|---|
| Research | `ml-paper-pastel` | Light zones, rounded modules; warm marks trainable, cool marks frozen | ML method figures, NeurIPS, ICML, CVPR, ACL | Settings that must print in black and white |
| Research | `journal-plain` | Black thin lines, colorblind-safe light fills, right-angle edges | Journals such as Nature, Science, Cell, IEEE | Lively explanatory figures |
| Research | `print-grayscale` | Pure black and white, separated by shape, line type, and fill pattern | Theses, grant applications, materials printed in black and white | Figures viewed on screen |
| Hand-drawn | `sketch-marker` | Jittered double-line outlines, colored hatching fill, handwriting | Public accounts, XHS, slides, explainers | Journal submission |
| Hand-drawn | `whiteboard` | Thick marker, no fill, one or two accent colors, straight arrows | Idea walkthroughs, whiteboard reasoning, slides | Figures with many nodes and dense relations |
| Hand-drawn | `notebook` | Grid paper, pencil lines, highlighter emphasis | Study notes, knowledge cards | Formal reports |
| Engineering | `console-dark` | Dark background, monospace, colored outlines | Developer docs, dark slides for tech talks | Any destination that prints |
| Engineering | `editorial-hairline` | Warm paper background, thin lines, accent only on emphasis; groups as a column rule, closed box when group ownership could be misread on screen | Restrained figures in docs, README, reports, papers | Figures needing many color-separated categories |
| Research | `textbook-line` | Navy monochrome line art, serif type, italic notes, vermilion annotation emphasis | Textbooks, lecture notes, journals, theses | Figures separating multiple classes by color |
| Research | `cn-thesis` | SimSun labels, SimHei titles, pure black and white, gray fill and texture categories | Theses, NSFC grant applications, black-and-white printed Chinese materials | Screen explainers, social platforms |
| Hand-drawn | `chalkboard` | Dark-green board, grainy chalk lines, one colored chalk outline per class | Slides, explainer videos, dark slides | Any destination that prints |
| Hand-drawn | `pencil-draft` | Cream paper, graphite pencil lines and gray hatching, red-pencil emphasis circles | Draft sketches, discussion drafts, blogs | Journals; figures separating many classes by color |
| Hand-drawn | `sticky-notes` | Solid sticky notes on a wall, steady marker lines | Workshop summaries, user journeys, kanban, XHS | Journals; figures with many edges |
| Engineering | `blueprint` | Blueprint blue background with grid, white thin-line boxes unfilled, monospace notes | Dark slides, tech talks, white papers, interactive reader | Any destination that prints |
| Engineering | `swiss-grid` | Pure white, thick black lines, bold type, one solid red block; groups are column rules (closed box when the group is not a full row on screen or another box sits outside) | Slides, README, reports, posters | Narrow-column journals; casual explainer settings |
| Engineering | `product-light` | White-background light cards, colored by meaning with category icons, indigo main chain marked ①②③, automatic legend | Interactive reader (default), product and technical docs, explainer pages | Journals and black-and-white print |
| Engineering | `product-dark` | Dark twin of `product-light`; the viewer switches automatically with the reader's system theme | Dark pages, dark slides, reader night mode | Any destination that prints |

`fig styles` lists every style (including derived ones in the project), with group, pen, and font.

## How to pick

**Start with the destination.** The destination rules out part of the styles:

- Journals and conferences: only the Research group (`journal-plain`, `ml-paper-pastel`, `print-grayscale`, `textbook-line`, `cn-thesis`); conferences such as `paper.neurips` also accept `editorial-hairline`. Hand-drawn style text is outlined and cannot pass the "editable text" requirement; dark backgrounds (`console-dark`, `blueprint`, `chalkboard`) cannot print.
- Theses, grant applications: prefer `print-grayscale` or `cn-thesis` (SimSun plus SimHei, closer to domestic templates). Color styles may fail to separate classes in grayscale.
- Screen (`web.interactive`, `doc.canvas`): default `product-light`; when the reader's system is dark, the viewer switches to `product-dark` automatically. Use `product-dark` directly only when the user says "dark" or "dark mode"; use `console-dark` only when they say "terminal" or "console".
- Slides, documents: light and dark both work; for dark rooms use `console-dark`, `blueprint`, `chalkboard`.
- Social: the Hand-drawn group (`sketch-marker`, `whiteboard`, `notebook`, `chalkboard`, `pencil-draft`, `sticky-notes`) fits best; `editorial-hairline` works too.

**Then the content**:

- With states such as trainable/frozen, or parts such as tensors and tokens → `ml-paper-pastel`.
- Separating five or six classes by color → `ml-paper-pastel` or `sketch-marker`.
- Emphasize only one or two points, everything else quiet → `editorial-hairline` or `whiteboard`.
- Want one strong, poster-like focus → `swiss-grid`.
- Teaching, textbooks, lecture notes → `textbook-line` (print) or `chalkboard` (screen).
- Still under discussion, want it to read as "draft" → `pencil-draft`.
- Categorization, brainstorming, user journey → `sticky-notes`.
- Dense relations, many edges → a right-angle-edge style (Research and Engineering groups). Hand-drawn curves get messy when edges are many.

**When the user does not specify**, `finalize` without a style tries the styles suited to the destination in order and ships the reader HTML with the first that passes. In the page's Adjust proof book, the user sees this figure's thumbnails under each style, previews on hover, and picks. Do not make this decision for the user. When the user cannot view HTML, use `--styles auto3` to produce a comparison of three styles (from different groups where possible).

## Three ways to use a style

1. **Use directly.** Read its `STYLE.md` to know what it suits and what it avoids.
2. **Adapt.** Create `styles/<new-name>/style.json` next to the structure file, inherit with `"extends": "<style>"`, and write only the keys to change. For example, swap the accent for a brand color:

   ```json
   { "id": "acme-hairline", "extends": "editorial-hairline", "color": { "focal": { "anchor": "#0b63f6", "fill": "#e8f0fe", "stroke": "#0b63f6", "text": "#0845ad" } } }
   ```

   An adapted style passes the same quality gates; insufficient contrast errors out.
3. **Derive from a reference figure.** See `references/style-extract.md`.

## One style per set

For the figures in one paper, application, or thread: once the first is decided, `fig lock` locks the style, destination, size, and stroke seed, and later figures follow automatically. `fig set check` verifies the whole set is consistent.

## Adding a style

Copy the closest style folder, edit `style.json`, write `STYLE.md`, then:

```bash
node scripts/tools/build-metrics.mjs     # rebuild the advance table when a new font is used
node scripts/tools/build-previews.mjs    # redraw samples and regression snapshots (7 schema-1 layouts + one per schema-2 kind)
node --test scripts/test/engine.test.mjs
```

The new style enters the schema 2 snapshots automatically: one sample per kind in `assets/examples/v2/`, and all must pass the quality gates under the new style. Snapshots are recorded in `scripts/test/snapshots-v2.json` by "kind/style" with SVG hash and size; when layout changes, the test lists which kind changed and from what size to what. If the change is intentional, rerun `build-previews.mjs`; otherwise investigate that kind. When adding a kind, drop a `<kind>.fig.json` in `assets/examples/v2/` (Latin letters only, consistent across machines); the test checks every kind has a sample.

A style can ship only when it meets two conditions at once: passes the quality gates on every layout; and in a comparison figure it reads clearly different from the others at a glance. When writing `STYLE.md`, ask yourself: swap in three completely different topics, do these rules still hold?
