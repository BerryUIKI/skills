# Console dark (console-dark)

> Near-black ground, monospace lettering, colored hairline strokes. Unobtrusive in developer docs and dark slides.
> Reference (grammar only): dark editor themes and the illustrations in developer documentation.

## What it is / what it is not

- Essence: boxes are a dark face slightly lighter than the ground, and color appears only on a one-pixel stroke. The lettering is monospace, like terminal output.
- Not a purple-blue gradient with glow. There is no gradient, no halo, no shadow here.

## Recognition signals

| Signal | What it looks like |
|---|---|
| Near-black ground | Background `#0d1117` |
| Monospace lettering | All text uses a monospace face |
| Colored outline | One stroke color per node category; the fill is a very dark step of the same hue |
| Uppercase title | Group titles are small uppercase with wide tracking |
| Right-angle lines | Gray hairlines, small-radius corners, solid arrows |
| Amber focal | Focal node fill and stroke are both brighter, in amber |

## Tasteless version

Neon strokes with outer glow, a grid laid over the ground, and gradient title lettering. It looks "tech" but makes no actual decision.

## Fit

- Destinations: `doc.readme`, `doc.inline`, dark-themed slides.
- Content: system structure, request chains, tool-call flow.
- Not for any printable destination; the engine raises `medium/dark-paper`. There is no hard node limit; when a fixed-size destination cannot fit, the receipt reports `medium/physical-capacity`.

## Rules

- Monospace is wider than sans-serif, so the same label makes a wider box. Keep labels short, preferring English terms or abbreviations.
- Stroke lightness is fixed around 0.74 to keep enough contrast on a dark ground.
- Chinese text uses the system sans, mixed with the monospace Western face.

## What you may change

- Ground color `color.paper`. If you lighten it, adjust both lightness steps in `color.node` at the same time, or contrast will fail.
- Hue for each category lives in `color.roles`.

## Pitfalls

- Embedded in a light page, a dark rectangle surrounds the figure. Use `editorial-hairline` for light pages.
- When exporting PPTX, the page background is dark as well; watch how it sits next to a light template.
