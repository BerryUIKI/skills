# Editorial hairline (editorial-hairline)

> Warm paper ground, hairlines, black text; only the focal uses one accent color in the whole figure. Looks like a magazine inside-page diagram.
> Reference (grammar only): infographics in editorial design; the idea of writing taste as checkable rules.

## What it is / what it is not

- Essence: cut first, then draw. Nodes are hairline frames on paper color; categories are distinguished by shape and a very light backing; the accent appears only in one or two places.
- Not minimal to the point of no hierarchy. The title uses serif, groups get a horizontal rule with a small uppercase title, notes are italic; hierarchy comes from the lettering.

## Recognition signals

| Signal | What it looks like |
|---|---|
| Paper ground | Warm white, not pure white |
| Hairlines | Both outlines and edges are very thin |
| One accent | Brick red, only on focal nodes and notes |
| Rule group | No box around groups; only a line across the top, with a small uppercase title under it |
| Serif title | Figure title in serif; notes in serif italic |
| Small radius | Node corners very small; edge corners rounded |
| No shadow | No element has shadow or gradient |

## Tasteless version

Use the accent on five or six "all important" nodes, so none feels important.

## Fit

- Destinations: docs, READMEs, slides, font-agnostic venues like `paper.neurips`, WeChat articles.
- Content: a figure with one clear conclusion: system overview, flow, classification.
- Not a good fit when many categories must be told apart by color; there is almost no color here. It relies on whitespace and looks best within twelve nodes; beyond that consider splitting or switching style.

## Rules

- Keep density around four-tenths. Above nine nodes, first consider splitting.
- Accent only for `focal` nodes and notes. States use badges, no color change.
- `data` is a right-angle square slightly deeper than the paper, `store` a cylinder, `external` a dashed frame.

## What you may change

- Accent `color.focal` to a brand color; this is the most common customization, one key is enough.
- Paper color `color.paper`. When going pure white, also lighten the category backings in `color.override`.
- If you want a box around groups, set `group.stroke` to `dashed`.

## Pitfalls

- A group has only one horizontal rule; nested two levels, readers cannot tell which rule reaches where. Do not nest groups in this style.
- Hairlines wash out on a projector. For large-screen talks, bump up `pen.width` and `edge.width` one step.
