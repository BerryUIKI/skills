# Swiss grid (swiss-grid)

> White ground, bold black lines, bold sans-serif, one block of red. The directness of International Typographic Style.
> Reference (grammar only): Swiss International Style posters and layouts, German industrial product manuals.

## What it is / what it is not

- Essence: everything is a right-angle rectangle. Labels are bold sans-serif, line width 1.5, groups topped by a thick black rule like a column rule in layout. The whole figure is black, white, two gray steps, plus one solid red focal block.
- Not `editorial-hairline`: that has a warm paper ground, hairline rules, regular weight, and outline-only focal; here it is pure white, thick lines, bold type, and the focal is a solid red block.

## Recognition signals

| Signal | What it looks like |
|---|---|
| Pure white | Background `#ffffff` |
| Bold black lines | Nodes and edges 1.5 width, right-angle corners, solid arrows |
| Bold labels | Labels bold; group titles small uppercase with wide tracking |
| Column-rule group | Groups have only a 2.2-thick black rule on top |
| All rectangles | `data`, `actor`, `event`, `artifact` drawn as rectangles too; only storage and decision keep the cylinder and diamond |
| One red block | Focal node solid red background, white text |

## Tasteless version

Red-and-black with tilted big numerals, Helvetica bold everywhere, geometric color-block decoration. Swiss style's core is grid and whitespace, not red-black contrast.

## Fit

- Destinations: slides, docs, READMEs, reports, posters.
- Content: clear-structure, clear-focus flows and architectures; best within ten nodes.
- Not for figures needing many categories distinguished by color, nor for hand-drawn, relaxed explainers.

## Rules

- Fonts: sans-serif (Arial, Helvetica, metric-compatible); Chinese uses the system sans. Labels bold.
- One accent color only; at most one or two focal nodes.
- Grays: data light gray, storage a deeper gray step, the rest white.

## What you may change

- Accent (`color.focal`) to a brand color; keep white-text contrast ≥ 4.5:1.
- Line width (`pen.width`, `edge.width`).
- Group rule thickness (`group.width`).

## Pitfalls

- Thick lines and bold type take space; use `journal-plain` for narrow-column journals.
- More than two focal nodes and the red blocks scatter the eye; the receipt reports `struct/too-many-focal`.
