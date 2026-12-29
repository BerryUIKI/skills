# Print grayscale (print-grayscale)

> Only black, white, and two gray steps. Categories are distinguished by shape, line style, and fill pattern; they survive three photocopies without smudging.
> Reference (grammar only): GB/T 1526 flowchart symbols; the common diagrams in thesis and grant proposals.

## What it is / what it is not

- Essence: assume the figure will be printed on a black-and-white laser printer and then photocopied. It therefore does not rely on any color.
- Not a color figure converted to grayscale. After color-to-gray conversion, categories often collapse to the same gray.

## Recognition signals

| Signal | What it looks like |
|---|---|
| Serif lettering | Chinese Song, Western Times New Roman, matching the body text |
| Right-angle boxes | Nodes have no radius, lines have no radius |
| Standard symbols | `data` parallelogram, `decision` diamond, `event` rounded endpoint, `artifact` a document with a wavy bottom edge |
| Pattern fill | `store` diagonal lines, `artifact` anti-diagonal, `actor` dots, `data` light gray |
| White text pad | For patterned nodes, a white pad sits under the text |
| Thick-border focal | Focal node only thickens its border |
| Dashed group | Groups are black dashed frames |

## Tasteless version

Every box is the same white fill with a black border, and labels carry everything. The reader must read each word to tell categories apart.

## Fit

- Destinations: `thesis.cn`, `grant.nsfc`, and any setting that says "must be readable in black-and-white print". Also works in journals.
- Content: technical roadmap, flowcharts, system block diagrams.
- On screen it looks plain; that is not its purpose.

## Rules

- Colors are only black, white, `#ececec`, `#d4d4d4`.
- States are shown by corner badges only; the fill is unchanged.
- Notes are black.
- No hard node limit; when the text body cannot fit, the receipt reports `medium/physical-capacity`, and split the figure as suggested.

## What you may change

- If the school template requires Hei, swap the `font` of each text role to `sans`.
- Which pattern each `kind` uses lives in `color.patterns`: `none`, `tone-1`, `tone-2`, `diag`, `anti`, `dots`, `grid`.

## Pitfalls

- Patterns suit nodes that are not too small. On tiny nodes with short labels, diagonal lines compete with the text.
- Use no more than three patterns in one figure; more gets busy.
