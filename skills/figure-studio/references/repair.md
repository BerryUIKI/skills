# Fixing per the receipt

Each diagnosis in the receipt carries a rule code, measured value, and optional fix. Fixes change content only, not position. Find the section for the rule code, edit `fig.json`, and rerun the same `finalize`.

`errors` must all be fixed before delivery. `warnings` do not block delivery; handle them as appropriate, and tell the user truthfully which were left at delivery.

Fix at most two rounds. If it still does not pass after two, the figure likely carries too much; suggest splitting it or switching destination.

## Contents

- [It does not fit: type/below-floor, medium/overflow](#it-does-not-fit)
- [Too dense: struct/too-dense, struct/too-many-edges](#too-dense)
- [Edges: geom/crossings, geom/edge-through-node, geom/parallel-overlap, geom/too-many-bends, geom/short-segment, geom/edge-unrouted](#edges)
- [Labels and notes: geom/label-clearance, geom/label-ownership, geom/note-clearance](#labels-and-notes)
- [Text: type/long-label, type/ragged-wrap, type/overflow, type/hierarchy-flat](#text)
- [Fonts: type/font-not-allowed, type/outlined-text, type/font-fallback](#fonts)
- [Color: color/text-contrast, color/graphic-contrast, color/cvd-collision, color/gray-collision, color/too-many-hues](#color)
- [Destinations: medium/dark-paper, medium/hairline, medium/underfill, screen/first-screen-legibility, screen/first-screen-measured](#destinations)
- [Structure: the rest of struct/*](#structure)
- [Style and set: style/*, set/*](#style-and-set)

Actions in a fix:

| `op` | What it does |
|---|---|
| `shorten` | Shorten the label within `maxUnits`. One CJK character counts as one unit; one English word about two. |
| `move-to-note` | Move the explanation from the label to the node's `note` |
| `move-to-caption` | Remove this text from the figure and write it in the caption. Tell the user what to add to the caption. |
| `split-figure` | Split into two figures: one overview, one detail |
| `merge-nodes` | Merge two nodes that always appear together |
| `remove-edge` `remove-label` `remove-node` | Remove the edge obvious from position, the extra label, or nodes that do not belong to this conclusion |
| `reorder` | Adjust `nodes` order to match the main-path direction |
| `set-side` | Use `side` to place a branch on a chosen side |
| `set-kind` | Switch a `kind` so two classes of node have different shapes |
| `flow` `medium` `style` | Change the main-axis direction, destination, or style. Changing destination or style requires asking the user first. |
| `layout-intent` | Write a layout intent instead of deleting content: `"layout": { "wrap": 2 }` to wrap, `"near": "<id>"` to place beside, `"side": "below"` to place on a side (architecture), timeline `"axis": { "breaks": "auto" }` to cut idle stretches |
| `add-views` | Add `views`: one overview plus one view per region |
| `add-element` | Add the element the user required but the figure missed |
| `add-brand` | Run `fig brands add <name>` from `command` to fetch the brand mark into `fig-brands.json` |

## It does not fit

**`type/below-floor`**: to fit the figure into this destination, the text must shrink below the minimum size the spec allows. `evidence.finalSize` is how small it must get to fit; `floor` is the lower limit; `tried` lists what the engine already tried (tighten, each size tier, wrap, turn).

**`medium/overflow`**: the produced figure is wider or taller than the destination allows.

These two often appear together. Try in this order:

1. Shorten the longest few labels. Node width follows the longest label; changing one or two often suffices.
2. Move `note` and edge labels to the caption. Edge labels widen the spacing between nodes.
3. Give the group an `arrange` and `cols`, or switch `flow`, so the figure's aspect ratio matches the destination.
4. Switch to a wider destination: single column to full width. Ask the user first.
5. Split the figure.

When `finalSize` is close to `floor` (within ten percent), steps 1 and 2 usually resolve it. A wider gap points straight at steps 4 and 5.

## Too dense

**`struct/too-dense`**: the node count exceeds this style's limit. Style limits run 12 to 16; hand-drawn styles are lower because strokes take room.

- Split into overview and detail figures. In the overview, one stage is one node; the detail figure expands it.
- Merge nodes that always appear in pairs.
- Nodes not belonging to this figure's conclusion move to the caption or body.

Do not switch to a higher-limit style just to pass this check.

**`struct/too-many-edges`** (warning): edges outnumber nodes by more than twice. Adjacent, same-group relations are obvious from position; those edges can be removed.

## Edges

**`geom/crossings`** (warning): edges cross more times than the budget.

- Reorder `nodes` in the order the main path passes through them, and write `mainPath`. Crossings mostly come from node entry order disagreeing with edge direction.
- Use `side` to move a branch to the other side.
- Remove one less important edge.
- If the figure is a mesh by nature, crossings are unavoidable; split it.

**`geom/edge-through-node`**: an edge passes through an unrelated node. The engine already tried routing around. Move the passed node elsewhere in `nodes` so it is not between the edge's two endpoints, or shift it with `side`.

**`geom/parallel-overlap`**: two edges lie on top of each other. If the two mean the same thing, merge into one; otherwise remove the secondary one.

**`geom/too-many-bends`** (warning): an edge bends more than four times. Use `side` to move one endpoint to a nearer side, or adjust node order.

**`geom/short-segment`** (warning): the edge has one very short kink. Usually disappears after reordering; does not block delivery.

**`geom/edge-unrouted`**: no clean route was found and it drew as a straight line. Remove the edge, adjust order, or split the figure.

## Labels and notes

**`geom/label-clearance`**: an edge label touches something else; `evidence.touching` lists what it touches.

- Shorten the label within four units.
- If the edge is obvious at a glance, remove the label.
- Write the label content in the caption.

**`geom/label-ownership`** (warning): an edge label sits about equally close to another edge and its own, so the reader cannot tell which it describes. `evidence` holds the label, its own edge, the nearby edge, and the two distances. Edges sharing one bus with the same label do not count.

- First pull the two edges apart with layout intent: `near`, `side`, `layout.wrap`, or adjust `mainPath`.
- Shorten the label so it can hug its own edge.
- If the edge is obvious at a glance, remove the label, or write the content in the caption.

**`geom/note-clearance`** (warning): the note finds no fully empty spot. Shorten it, or write it in the caption.

## Text

**`type/long-label`** (warning): the label wraps to three rows. A label should be a name. Move the explanation to `note`; longer still goes to the caption.

**`type/ragged-wrap`** (warning): after wrapping, the last row is too short. Add or remove a character so the two rows are about even, or shorten to one row.

**`type/overflow`**: text is wider than its box. Common when a group title is wider than the group itself; shorten `label`.

**`type/hierarchy-flat`** (warning): the secondary label has been raised to the destination's minimum size, same as the main label; hierarchy is lost. Move the `note` content to the caption, or switch to a wider destination so the main label can be one size larger.

## Fonts

**`type/font-not-allowed`**: this destination does not accept this kind of font. Most often a hand-drawn style on a journal. Switch to a style listed in the receipt's `fixes`. If the user really wants a hand-drawn feel, explain that journals require editable text and hand-drawn-style text is outlined and cannot pass review.

**`type/outlined-text`**: the destination requires editable text, but this style outlined the glyphs. Same as above: switch style.

**`type/font-fallback`** (warning): no Chinese handwriting font is installed, so Chinese uses a system kai-style font. The figure works, just with a weaker handwritten feel. To install, ask the user first:

```bash
node scripts/fig.mjs fonts install xiaolai --yes
```

## Color

**`color/text-contrast`**: text-to-background contrast is below 4.5:1 (3:1 for large text). This is a style problem; switch style. If a derived style in this project reports it, edit its `style.json`.

**`color/graphic-contrast`**: line or outline contrast against the background is below 3:1. Same as above. Group borders warn only.

**`color/cvd-collision`**: two classes of node cannot be separated by a colorblind reader. `evidence.pairs` lists which pairs; `colourOnly` is how many of them are distinguished by color alone.

- When `colourOnly` is 0 it is a warning: shape or badge still separates them; ignore it.
- Otherwise give one class a differently shaped `kind`, or switch to `journal-plain` or `print-grayscale`.

**`color/gray-collision`**: two classes of node print as the same gray in black and white. Destinations such as theses and grant applications require grayscale separability; distinguishing by color alone is an error. Switching to `print-grayscale` is the easiest fix.

**`color/too-many-hues`** (warning): too many color classes are used. Merge `kind`s that do not need to be distinguished.

## Destinations

**`medium/dark-paper`**: a dark-background style is used on a destination that prints. Switch style.

**`medium/hairline`**: an edge is thinner than the destination's required minimum width. Should not occur normally; if it does, the derived style's line width is set too small.

**`medium/underfill`** (warning): on a fixed canvas (XHS, public-account cover), the figure occupies only a small block. Switch `flow` so the figure's direction matches the canvas, or, if the content is genuinely sparse, add a `title` and `subtitle`.

**`screen/first-screen-legibility`** (warning, screen destinations only): once the whole figure fits one screen (about 1500×800), labels are under 11 px. The viewer first zooms to a readable size and stops at the main-path start, and the reader presses `0` to see the whole figure, so it does not block delivery. To make it readable on first paint:

1. When the main chain is a long chain, write `"layout": { "wrap": 2 }` to wrap into two rows.
2. When a box sits far from its partner, write `"near": "<partner id>"` for it.
3. When the timeline has a long idle stretch, write `"axis": { "breaks": "auto" }`.
4. When the content is genuinely many: add `views` (one overview, one view per region), or split the figure.

Do not delete an element the user required just to clear this warning.

**`screen/first-screen-measured`** (warning, screen destinations only): `finalize` opens the page in local Chrome at 1600×1000 for real and measures the actual pixels of node text on first paint. This fires when text is under 11 px, or less than half the figure is visible on first paint. `evidence` holds the measured size and the visible ratio. Fixes are the same as the check above. The receipt's `firstScreen` records the measured numbers; without Chrome installed, or with `--no-browser-check` (env var `FIG_NO_BROWSER_CHECK=1`), it writes `skipped` and the reason, and only the estimate-based check above applies.

## Structure

These fire before layout; fix the `fig.json` form.

| Code | Cause | Fix |
|---|---|---|
| `struct/presentational-field` | Appearance field such as `x`, `color`, `fontSize` written | Remove it. Appearance is decided by style and destination. |
| `struct/dangling-edge` | Edge points at a nonexistent id | Correct the id or delete the edge |
| `struct/multi-group` | A node sits in two groups at once | Keep one only. A box can have one parent container. |
| `struct/too-many-focal` | More than two emphasized nodes | Keep the one or two most important |
| `struct/isolated-node` (warning) | The node has no edges | Add the relation or move it to the caption |
| `struct/main-path-gap` (warning) | Two adjacent nodes on `mainPath` have no edge between them | Add an edge or change `mainPath` |
| `struct/duplicate-id` `struct/node-id` | Repeated or illegal id | Ids start with a letter and use only letters, digits, `_`, `-`, `.` |
| `struct/node-kind` `struct/node-state` `struct/node-glyph` `struct/edge-kind` | Value outside the allowed range | `evidence.allowed` lists the allowed values |
| `struct/pattern` | The layout does not exist or is not implemented yet | Use one of the five existing layouts. Sequence and swimlane figures are not supported yet; tell the user directly. |
| `struct/hint` | Bad `break` or `side` form | `"break": "after:<id>"`, `"side": { "<id>": "below:<id>" }` |
| `struct/empty-label` `struct/empty-group` `struct/no-nodes` | Missing content | Add it |
| `struct/unknown-field` (warning) | Unrecognized field | Check the spelling. It will be ignored. |
| `struct/panels` (warning) | `panels` used | Multipanel is not implemented yet; draw each panel separately |
| `struct/unknown-near` (warning) | `near` points at a nonexistent id | Correct the id; otherwise treat as omitted |
| `struct/unknown-side` (warning) | `side` is not `left` `right` `above` `below` | Change to one of the four; otherwise treat as omitted |
| `struct/dropped-requirement` (warning) | A `requirements` item has no element drawing it, or the `by` id is not in the figure | Add the element; if it does not fit, first try layout intent (see `layout-intent` above); if it must be removed, write `"dropped": "reason"` |
| `struct/requirement-dropped` (note) | A requirement writes `dropped` | No fix. Tell the user the reason at delivery; without a reason it escalates to a warning. |
| `brand/not-found` (warning) | The `brand` name has no matching mark; this box shows the role icon first | When `suggestions` exist, switch to one; if it is genuinely another product, run `fig brands add <name>` (use `--brands-from` offline); for marks absent from Simple Icons too, add one yourself in `fig-brands.json`; see `references/brands.md` |
| `brand/invalid-mark` (warning) | A mark in `fig-brands.json` or `brandMarks` is malformed | `path` writes one path string only; `hex` writes a six-digit color |
| `struct/requirements-shape` (warning) | `requirements` is not an array | Write it as `[{ "need": "...", "by": ["<id>"] }]` |

## Style and set

**`style/displacement`**, **`style/tip-gap`**: hand-drawn strokes drift too far from the skeleton, or the arrow does not land on the target. Built-in styles do not produce these; for a derived style, lower its `pen.roughness` and `pen.overshoot`.

**`style/lock-drift`**: this figure disagrees with what `style.lock.json` locks — for example the style changed, or a handwriting font was installed when locked but is not now. Either follow the lock file, or re-`lock` after confirming with the user.

**`style/lock-size`** (warning): this figure does not fit and the size is smaller than locked. Shorten labels so it fits at the locked size, or split the figure.

**`set/label-size`**: a set of figures uses different sizes. Re-`lock` with the smallest-size figure; the others follow the same size.

**`set/kind-mismatch`** (warning): the same thing uses a different `kind` in two figures, so shape or color changes. Unify to one.

**`set/no-lock`**: there is no lock file yet. First pick one finalized figure and run `lock`.
