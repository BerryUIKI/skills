# Whiteboard marker (whiteboard)

> One thick marker, no fill, only the focal changes color, edges straight. Looks like a figure sketched while working through ideas on a whiteboard.
> Reference (grammar only): step-by-step hand drawing in whiteboard explainer videos.

## What it is / what it is not

- Essence: thick lines, few shapes, one-stroke drawing. The whole figure is ink color plus one or two accent colors with fixed meanings.
- Difference from `sketch-marker`: no hatching fill, the line is drawn once, edges are straight. It is emptier and faster.

## Recognition signals

| Signal | What it looks like |
|---|---|
| Thick single line | Clearly wider than other styles, one pass |
| No fill | All boxes are hollow |
| Straight arrows | A direct line between two boxes, may run diagonally |
| Capsule data | `data` a capsule with round ends, `module` a large-radius box |
| One accent | Focal node line and text switch to orange-red |
| State line color | Trainable node outlined orange-red, frozen outlined teal |
| Warm white | Background a white with a slight warm gray |

## Tasteless version

Bulbs, gears, and hand icons crowding the board, one color per shape. Whiteboard persuasiveness comes from restraint.

## Fit

- Destinations: slides, `social.xhs`, course slides.
- Content: explaining one line of thought, one causal chain, a five-or-six-step flow.
- Best within twelve nodes. Do not use for tightly related graphs: straight lines cross other boxes, and the engine can only turn those edges into detouring curves; the style falls apart.

## Rules

- Only three colors: ink, orange-red, teal, each with fixed meaning; do not recolor per node.
- Notes in orange-red.
- Stroke displacement capped at 3 units.

## What you may change

- Accent `color.focal`, second accent `color.states.frozen`.
- Line thickness `pen.width` and `edge.width` must change together.

## Pitfalls

- With straight edges, edge labels sit on one side of the line. When two lines are close, labels run out of room; the receipt reports `geom/label-clearance`, drop one label.
- Group frame dashed lines are thick too. Beyond two groups, the figure fills up with frames.
