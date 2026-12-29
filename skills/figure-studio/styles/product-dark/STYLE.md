# Product dark (product-dark)

> The dark twin of `product-light`: deep blue-gray ground, dark cards, one step brighter colored outlines; the main line stays indigo.
> Reference (grammar only): developer-platform dark mode docs.

## What it is / what it is not

- Essence: same meanings and layout as `product-light`, only the light/dark switches. When the reader's system is dark, the viewer switches to it directly, with no position moved.
- Not neon. The outline is a colored hairline at lightness ~0.74, no glow, no gradient.

## Recognition signals

| Signal | What it looks like |
|---|---|
| Deep blue-gray ground | Background `#0f172a` |
| Dark cards | Cards slightly lighter than the ground, color only on outlines and icons |
| Main line | Saturated indigo, deeper and more vivid than node outlines, clearly apart from the storage and data categories |
| Otherwise | Same as `product-light`: category icons, capsule labels, groups colored by boundary type, automatic legend |

## Tasteless version

Black ground with neon outlines and outer glow. A wash of bright lines in the dark, and the main line drowns in it.

## Fit

- Destinations: dark pages of `web.interactive`, `doc.canvas`.
- Not for any printable destination; the engine raises `medium/dark-paper`.

## Rules

- Shares the `style.json` structure with `product-light` (`"extends": "product-light"`), overriding colors only. Changing `product-light` layout changes it too.
- The main line color is deliberately one step darker and more saturated than node outlines, to avoid mixing with the light-purple storage category.

## Pitfalls

- Embedded in a light page, a dark rectangle surrounds the figure; use `product-light` for light pages.
