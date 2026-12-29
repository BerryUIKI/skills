# Grid notebook (notebook)

> Grid paper, pencil lines, highlighter. Looks like careful class notes, with a highlighter stroke across the focal points.
> Reference (grammar only): journals and STEM class notes.

## What it is / what it is not

- Essence: lines are thin pencil strokes, layered a few passes, light and heavy. Color appears only as a highlighter: a wide, semi-transparent stroke behind the text.
- Not `sketch-marker` on a different texture. Here lines are thin, color pale, and unfilled boxes let the grid show through.

## Recognition signals

| Signal | What it looks like |
|---|---|
| Grid paper | Light-blue thin grid fills the canvas |
| Pencil lines | Three passes of thin line, varying depth |
| Highlighter | Fill is two or three horizontal semi-transparent wide strokes, uneven edges |
| Module unfilled | `module` has no fill, grid visible; `data`, `store` carry a faint highlighter color |
| Yellow focal | Focal node highlighted in yellow |
| Curved arrows | Pencil-drawn arcs, open arrows |

## Tasteless version

Every box filled with highlighter color, then stickers and tape decals. Notes look good because the focal points are few.

## Fit

- Destinations: `social.xhs`, `social.wechat`, docs, course slides.
- Content: knowledge cards, study notes, concept organization.
- Not for formal reports or papers. Above fourteen or fifteen nodes the grid gets messy; consider splitting.

## Rules

- Highlighter uses multiply blend, behind the grid and text. In software without blend modes it falls back to plain translucency.
- Stroke displacement capped at 2.5 units, smaller than marker because the line is thin.
- Ink color is dark gray-blue, not pure black.

## What you may change

- Grid size and color live in `paper`; set `paper.pattern` to `dots` for a dot notebook, `none` for plain paper.
- Highlighter color for each `kind` lives in `color.roles`; set to `none` to leave it unfilled.

## Pitfalls

- The grid turns to a gray wash when the figure is small. Do not use for small-size destinations like papers.
- Highlighter colors are very pale and vanish in black and white. This style is for screens only.
