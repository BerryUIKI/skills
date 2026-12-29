# Pencil draft (pencil-draft)

> Cream paper, graphite pencil lines, gray hatching, focal circled in red pencil. Looks like a designer's sketchbook.
> Reference (grammar only): architects' and industrial designers' sketches, drafts from solution discussions.

## What it is / what it is not

- Essence: graphite gray only. Lines are thin pencil layered three passes, with overshoot at corners, like rough guide lines. Data and storage use diagonal gray hatching; modules left white. The only color is red pencil, reserved for the focal.
- Not `notebook`: no grid paper, no highlighter, the fill is hatching not coloring. Not `sketch-marker`: no color, no thick marker.

## Recognition signals

| Signal | What it looks like |
|---|---|
| Cream paper | Background `#faf8f2`, no grid |
| Graphite lines | Three thin passes build depth, 3-unit overshoot at corners |
| Gray hatching | Data, storage and such carry diagonal gray hatching, depth varying by category |
| Module white | `module` and `external` unfilled |
| Red pencil | Focal node red outline with red hatching |
| Hand lettering | Labels are handwritten |

## Tasteless version

A pencil-sketch filter over a paper-texture image, coffee stains, paper clips. Draft charm comes from the lines themselves, not decals.

## Fit

- Destinations: docs, blogs, `social.xhs`, `social.wechat`, solution-review slides.
- Content: idea generation, early architecture sketches, discussion drafts, designs "not yet settled".
- Not for journals (lettering is an outline), and not for figures needing many categories distinguished by color.

## Rules

- Pen: `pencil`, three passes, displacement capped at 3 units.
- Colors: grayscale plus one red; at most two hues per figure.
- Hatch angle -50°, spacing 4.2 units.

## What you may change

- Red pencil color (`color.focal`); switching to a blue pencil gives a different annotation feel.
- Grayscale for each `kind` lives in `color.roles`; set to `none` to skip hatching.
- Corner overshoot length (`pen.overshoot`).

## Pitfalls

- Gray hatching pairs are close under color-blind simulation; the receipt reminds you, and categories rely mainly on shape.
- When the figure is small, three thin passes blur into one thick line; switch to `sketch-marker` for small destinations.
