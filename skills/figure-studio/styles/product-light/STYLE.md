# Product light (product-light)

> White ground, pale tinted cards, colored hairline outlines, a small icon per category, one indigo main line. Looks like a figure in a carefully made product technical doc.
> Reference (grammar only): architecture diagrams in cloud and developer-platform docs; the restrained palettes of Linear, Vercel product docs.

## What it is / what it is not

- Essence: read at a glance on screen. Colors classify by meaning (gateway/security, service, storage, messaging, frontend, cloud facility, external, AI), one hue and one icon per category, and the legend is listed automatically. The main line is bold indigo and numbered 1, 2, 3; other lines step back a notch.
- Not a rainbow. Card fills are very pale; color sits mainly on outlines and icons; indigo is reserved for the main line and focal node, and no category node uses it.

## Recognition signals

| Signal | What it looks like |
|---|---|
| Pale card | Rounded pale-tint cards on white, outline one step deeper than the fill |
| Category icon | A small icon to the left of the card label (gateway shield, service `<>`, storage cylinder, ...) |
| Main line | Indigo, bold, edge labels carry 1, 2, 3; other lines are a paler gray |
| Focal | Keeps its category color with an indigo ring around it |
| Edge label | A bordered small capsule, readable as belonging to which line |
| Group | Light gray backing, title in a top-left small tag; VPC, cluster, and trust zone are colored by boundary type, cluster and trust zone dashed |
| Legend | One row under the figure, listing only the categories and line styles used, with counts |

## Tasteless version

One saturated color block per box, gradients and shadows, a dozen meaningless colors. Lively to look at, but the reader cannot tell what each color says.

## Fit

- Destinations: `web.interactive` (default), `doc.canvas`.
- Content: system architecture, request chains, data flow, timeline, call waterfall, state machine.
- It has a dark twin `product-dark`: the viewer switches automatically by the reader's light/dark system setting, no re-layout needed.
- Not for journals or black-and-white print: categories rely on color and icons and weaken in grayscale. Use `journal-plain` or `print-grayscale` for submission.

## Rules

- Category colors come from the role (`role`): do not hand-pick colors for looks; set the right `role`.
- One main line per figure (`mainPath`); other edges step back automatically, no need to fade them by hand.
- Inferred, completed elements are marked `"assumed": true`, drawn as a dashed frame with a question mark, and listed in the legend as "to confirm".

## What you may change

- Main-line and focal colors live in `color.accent`, `color.focal`. When changing, keep them apart from category hues (the test requires ΔE ≥ 12).
- Category hues in `color.classes`; boundary-type colors in `color.boundaries`.

## Pitfalls

- With many categories (more than seven or eight), the legend grows; consider merging roles.
- Icons appear only when there is a matching category; a custom `role` has no icon.
