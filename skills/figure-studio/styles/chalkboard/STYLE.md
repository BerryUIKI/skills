# Chalkboard (chalkboard)

> Dark-green chalkboard, chalk lines, colored chalk strokes. Looks like a teacher drawing along while lecturing in class.
> Reference (grammar only): classroom board writing, Khan Academy-style explainer videos.

## What it is / what it is not

- Essence: a dark-green board as ground, with grainy, broken chalk strokes. Boxes are not filled; each category gets a colored chalk outline, and the lettering is a white-chalk handwritten style. The focal node uses yellow chalk.
- Not the inverted colors of `whiteboard`. A whiteboard uses continuous thick marker lines and almost no color; a chalkboard uses grainy chalk strokes, one soft chalk color per category.

## Recognition signals

| Signal | What it looks like |
|---|---|
| Dark-green ground | Background `#26392f` |
| Chalk grain | Main strokes are broken, grainy marks with a faint layer of dust on top |
| Colored outline | Node borders drawn in six chalk colors: blue, yellow, green, pink, orange, purple |
| White lettering | Labels are white-chalk handwritten marks |
| Curved arrows | Edges are hand-drawn arcs with open arrows |
| Yellow focal | Focal node outlined in bright yellow chalk |

## Tasteless version

Chalkboard wallpaper with a wooden frame, chalk eraser, apple, and "Back to School" lettering. The chalkboard feel comes from the lines, not the props.

## Fit

- Destinations: course slides, explainer videos, `social.xhs`, `social.wechat`, dark slides.
- Content: concept walkthroughs, derivation steps, knowledge organization, classroom flow.
- Not printable, and not for journals: dark ground, and the lettering is an outline.

## Rules

- Pen: `chalk`, seeded; the same input draws the same figure every time. The grain is a fixed dashed rhythm that does not pull the line off its skeleton.
- Displacement capped at 3 units.
- Colors: node stroke picks a chalk color by `kind`; states such as trainable and frozen also change the stroke color.

## What you may change

- Board color (`color.paper`); `#2b2f33` gives a dark gray slate.
- Chalk color for each `kind` lives in `color.roles`.
- Focal color (`color.focal`).

## Pitfalls

- Chalk colors are all fairly light; colorblind readers cannot separate some pairs, and the receipt raises a `color/cvd-collision` reminder. Rely on shape and labels to distinguish them.
- With many nodes, colored outlines look busy; it works best within four `kind` values.
