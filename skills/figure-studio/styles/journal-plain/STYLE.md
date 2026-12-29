# Journal plain (journal-plain)

> Black hairlines, black text, very light colorblind-safe fills. Unobtrusive in a journal layout, still legible shrunk to a single column.
> Reference (grammar only): Nature's figure guidelines; the Okabe and Ito colorblind-safe palette.

## What it is / what it is not

- Essence: nearly all the ink goes to content. Color only gives categories a very light backing; remove the color and the figure still holds.
- Not an un-designed default figure. Line widths, spacing, and font sizes are set for an 89 mm column and 5 to 7 pt type.

## Recognition signals

| Signal | What it looks like |
|---|---|
| Black lines, black text | Outlines, edges, and text are pure black; no colored text |
| Light backing | Fill is an extremely pale Okabe-Ito hue |
| Right angles | Small node radius; edge corners are right angles |
| Flowchart shapes | `data` parallelogram, `decision` diamond, `store` cylinder |
| Solid group | Groups are thin solid frames, unfilled, titles bold black |
| Compact | Padding and spacing are smaller than other styles, leaving room for narrow columns |
| Crimson outline | Focal node only changes and boldens its stroke color |

## Tasteless version

Fill each category with a saturated primary and match the text to the same color. Journal guidelines explicitly advise against colored text and red-green pairings.

## Fit

- Destinations: `paper.nature.*`, `paper.science.*`, `paper.cell.*`, `paper.ieee.*`, and any journal requiring Arial or Helvetica and editable text.
- Content: experiment flow, method overview, mechanism sketches.
- On slides it looks thin; use `ml-paper-pastel` or `editorial-hairline` there.

## Rules

- Sans-serif only; all text is real, editable text.
- Notes are black, no accent color. Colored text on small type fails contrast.
- Category hues follow Okabe-Ito and stay separable under color-blind simulation.
- No hard node limit; when the column cannot fit, the receipt reports `medium/physical-capacity`, split or switch to full width as suggested.

## What you may change

- For a light group backing, set `group.fill` to `tint`.
- If the target journal requires serif, swap the `font` of each text role to `serif`.

## Pitfalls

- A single column is only 89 mm. More than seven nodes in a row will wrap; decide up front whether to go full width.
- State badges are small. State the meaning of the flame and snowflake in the caption.
