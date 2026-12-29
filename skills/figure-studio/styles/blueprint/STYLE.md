# Blueprint (blueprint)

> Deep-blue ground, light grid, white hairline frames, uppercase technical lettering. Looks like an engineering drawing on blueprint paper.
> Reference (grammar only): the blueprint-paper look of architectural and mechanical drawings, and cover illustrations of engineering white papers.

## What it is / what it is not

- Essence: a deep-blue ground with a slightly lighter grid laid over it. Boxes are not filled; only white hairline outlines, with the grid showing through. Notes and edge labels are monospace; group titles are uppercase with wide tracking.
- Not `console-dark` recolored blue. `console-dark` has a near-black ground, one colored stroke per category, and shaded faces on boxes; here every line is the same white, categories are distinguished by shape only, and the focal node uses amber.

## Recognition signals

| Signal | What it looks like |
|---|---|
| Blueprint blue | Background `#123c6e` |
| Grid paper | Light-blue grid, one cell per 20 units |
| White outline, unfilled | Nodes are only white hairline frames showing the grid |
| Technical lettering | Labels sans-serif; notes and edge labels monospace; group titles uppercase and wide-tracked |
| Right angles | Node, group, and edge corners are all right angles |
| Amber focal | Focal node stroke switches to amber |

## Tasteless version

Blue background with glowing lines, gear icons, and sci-fi HUD rings. Blueprint quality comes from restrained lines and the grid, not effects.

## Fit

- Destinations: dark slides, technical talks, product white papers, web headers, `web.interactive`.
- Content: system architecture, hardware or deployment topology, data pipelines.
- Not for print: a dark ground turns to a smudge on paper; journal and thesis destinations reject it outright (`medium/dark-paper`).

## Rules

- Fonts: sans-serif plus monospace.
- Colors: lines and text are near-white; states are distinguished by stroke color (orange = trainable, light blue = frozen). At most two hues in one figure.
- The grid is defined in `paper` and does not participate in layout.

## What you may change

- Ground and grid colors (`color.paper`, `paper.color`).
- Grid size (`paper.step`); set `paper.pattern` to `none` for a solid ground.
- Accent color (`color.focal`).

## Pitfalls

- Boxes are unfilled; when nodes are dense, the grid makes the figure look busy. Set `paper.pattern` to `none` in that case.
- A light projector renders deep blue as gray-purple; test-project before a formal session.
