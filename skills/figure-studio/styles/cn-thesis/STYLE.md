# Chinese thesis (cn-thesis)

> Body in Song serif, headings in Hei bold, pure black and white; categories are distinguished by grayscale and texture. Drawn to the layout conventions of domestic thesis and grant proposals.
> Reference (grammar only): figure requirements in Chinese university thesis writing standards, and the technical roadmap diagrams in NSFC proposals.

## What it is / what it is not

- Essence: the reader holds a black-and-white printed draft. Labels use Song (small 5 to size 5), group titles use bold Hei, like subsection headings in a paper. Modules are light gray, stores are grid texture, data are white; categories stay separable after photocopying.
- Not `print-grayscale` with a different font. `print-grayscale` is all serif, right-angled, with dashed groups; here boxes have small radii, groups are solid frames with Hei titles, and modules use a light gray dot-texture backing.

## Recognition signals

| Signal | What it looks like |
|---|---|
| Song/Hei pairing | Labels and notes in Song; group and figure titles in bold Hei |
| Pure black and white | Only black, white, and two gray steps |
| Texture by category | `module` light gray, `store` grid, `actor` dots, `artifact` diagonal, `event` a darker gray step |
| Small radius | Node radius 4 units; groups right-angled |
| Solid group | Groups are black solid frames |
| Bold focal | Focal node gets a thick black border, no color |

## Tasteless version

Color SmartArt screenshots, 3D arrows, and fancy title lettering. Printed, they all turn to gray blocks reviewers cannot read.

## Fit

- Destinations: `thesis.cn`, `grant.nsfc`, and any material that must print in black and white. Also passes journal single-column and full-width layouts.
- Content: technical roadmap, research framework, system structure, experiment flow.
- Not for on-screen explainers or social platforms; too plain.

## Rules

- Fonts: Song (SimSun, Songti SC) with Times New Roman; Hei (SimHei, Heiti SC) with Arial. Both are real text, editable directly in Word and PPT.
- Colors: grayscale must be separable; texture stands in for color.
- Line width no less than 0.5 pt, solid arrows.

## What you may change

- Texture per `kind` lives in `color.patterns`: `none` `tone-1` `tone-2` `dots` `diag` `anti` `grid`.
- If the school template requires all Song, set the `font` of `type.group` and `type.title` to `song`.

## Pitfalls

- Putting long labels in densely textured boxes makes the text sit on the texture. There is a white backing under the label, but keep it short anyway.
- School templates vary in text-body width; the `thesis.cn` width is estimated. The receipt reminds you; check against the template before delivery.
