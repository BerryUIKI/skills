# Marker sketch (sketch-marker)

> Jittery double-line outlines, colored hatching, hand lettering. Looks like someone explaining it to you on paper with a marker.
> Reference (grammar only): Excalidraw's visual language.

## What it is / what it is not

- Essence: lines drawn one by one, slight overshoot at corners, each line outlined twice. Fill is diagonal hatching, not a color block.
- Not a jitter filter over a tidy figure. Spacing, box size, and arrow paths are re-laid out for handwritten type and thick lines.

## Recognition signals

| Signal | What it looks like |
|---|---|
| Double line | Each outline drawn twice, two passes slightly apart |
| Overshoot | Right-angle box edges extend a little past the corner |
| Hatch fill | Diagonal colored thin lines inside the box |
| Hand lettering | Latin letters in Patrick Hand; Chinese in Xiaolai font if installed |
| Curved arrows | Edges are arcs, arrows are two-stroke open arrows |
| Label above line | Edge labels sit beside the line, not on it |
| Dashed circle group | Groups are gray hand-drawn dashed frames |

## Tasteless version

One color per box, heavy jitter, cartoon font. Hand-drawn feel comes from restrained irregularity; too much jitter just looks messy.

## Fit

- Destinations: `social.xhs`, `social.wechat`, slides, docs, course slides.
- Content: explaining a flow or concept to students or a general audience.
- Not for journal submission: lettering is an outline and fails "editable text". The engine blocks it.
- Best within fourteen nodes. For line-heavy figures use a right-angle-line style instead.

## Rules

- Stroke is seed-driven; same input draws the same figure every time. Each element's seed comes from its id; change one node and the other lines stay unchanged.
- Stroke stays within 3 units of its skeleton (scaled by font size); arrow tip within 2.2 of the target. So a layout-checked figure draws with no arrow poking into a box or floating mid-air.
- Colors use Excalidraw's light set, near-black ink; focal node switches to red hatching.
- On export to PPTX, draw.io, what carries over is clean shapes plus the handwritten font; Excalidraw redraws it itself.

## What you may change

- Jitter `pen.roughness`, overshoot length `pen.overshoot`. Do not exceed `limits.maxDisplacement`.
- Hatch density `fill.gap` and angle `fill.angle`; for cross-hatching set `fill.mode` to `cross-hatch`.
- To change the whole stroke set, modify `--seed`.

## Pitfalls

- Without a Chinese handwritten font, Chinese falls back to system Kai, which does not match the hand-drawn lines. Before producing for Chinese readers, ask whether to install the Xiaolai font.
- Hand lettering takes more space than print type when labels are long, and wraps easily. Keep labels shorter than in other styles.
