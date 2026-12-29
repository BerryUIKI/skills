# Sticky notes (sticky-notes)

> A beige-gray wall covered with square, colored sticky notes, written on and arrowed with a marker. Looks like the wall at the end of a workshop.
> Reference (grammar only): design sprints, user-journey workshops, kanban walls.

## What it is / what it is not

- Essence: each node is a solid sticky note: yellow, blue, green, pink, orange, purple, colored by `kind`. Notes are nearly right-angled, a bit taller than ordinary boxes, with a dark marker outline of the same hue around the edge. Edges are thin marker arcs.
- Not `sketch-marker`: that uses colored hatching and jittery double lines; here the paper is flat solid color and the lines are steady.

## Recognition signals

| Signal | What it looks like |
|---|---|
| Wall | Background `#f1ede4` |
| Solid notes | Nodes are flat, low-saturation sticky colors, no hatching |
| Square and tall | 1.5-unit radius; minimum height larger than other hand-drawn styles |
| Same-hue outline | Each note's border is a dark step of the same hue |
| Steady marker | Very little jitter, single pass |
| Orange-red focal | Focal node border switches to bold orange-red |

## Tasteless version

Sticky notes with drop shadows, curled corners, pins, and tape decals, each pasted at a tilt. A wall covered in decorations hides the content.

## Fit

- Destinations: `social.xhs`, `social.wechat`, docs, workshop summaries, slides.
- Content: brainstorm clustering, user journeys, kanban, process organization, side-by-side comparison.
- Not for journals (lettering is an outline), and not for figures with many lines.

## Rules

- Pen: `marker`, single pass, displacement capped at 2.5 units.
- Colors: nodes are flat, at most four hues; lettering is always dark ink.
- Notes are taller than ordinary nodes, so a vertical layout fits more easily.

## What you may change

- Sticky color for each `kind` lives in `color.roles`.
- Wall color (`color.paper`); white works too.
- For a more handwritten feel, set `pen.roughness` to 0.8.

## Pitfalls

- A few note colors are close under color-blind simulation; the receipt reminds you, and you distinguish by group and label.
- Notes are tall, so a node-heavy figure on a 16:9 slide easily exceeds the height; split into two pages.
