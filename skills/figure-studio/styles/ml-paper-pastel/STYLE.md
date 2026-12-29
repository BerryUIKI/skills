# ML paper pastel (ml-paper-pastel)

> Rounded modules in pale sections; color groups and marks states, it does not decorate.
> Reference (grammar only): the common drawing approach in recent NeurIPS/ICML method figures; the style guide PaperBanana derived from NeurIPS 2025 papers.

## What it is / what it is not

- Essence: the reader first sees two or three pale stages, then the modules inside them, and only notices the lines last. Saturated color is reserved for states and focal nodes.
- Not PowerPoint's default blue-orange with bold black borders, nor a rainbow figure with one color per box.

## Recognition signals

| Signal | What it looks like |
|---|---|
| Pale section | Groups are very pale backing with a dashed edge, title in a dark bold step of the same hue |
| Rounded for process, right-angle for data | `module` rounded, `data` near right-angle |
| Warm trainable, cold frozen | Trainable nodes lean warm with a flame badge; frozen lean cold with a snowflake badge |
| 3D only for tensors | Cubes, feature maps and such parts are 3D; everything else flat |
| Cylinder only for storage | `store` drawn as a cylinder |
| Dark gray right-angle lines | Edges right-angled with slightly rounded corners, solid small arrows; skip and return edges dashed |
| One accent | Focal node stroke boldened and switched to crimson |

## Tasteless version

One high-saturation color per module, thick black arrows, Times New Roman labels, sections in saturated yellow or blue. All of these make the figure look dated.

## Fit

- Destinations: `paper.neurips`, `paper.icml.*`, `paper.cvpr.*`, `paper.acl.*`, slides, docs. Nature/Science work too, but `journal-plain` matches their layout better.
- Content: model structure, training flow, system overview. Shows best with states and parts.
- Not for destinations requiring separable grayscale: pale categories print nearly the same gray in black and white. The receipt then reminds you to switch to `print-grayscale`.

## Rules

- Fonts: sans-serif (Arial, Helvetica, and metric-compatible faces); Chinese uses the system sans. Group titles bold.
- Colors: category hues from the Paul Tol pastel board, fill lightness fixed around 0.93, stroke around 0.56. State colors from Okabe-Ito.
- Prefer no more than four colors in one figure. Overusing `kind` triggers `color/too-many-hues`.
- No hard node limit; when the column cannot fit, the receipt reports `medium/physical-capacity`, split or go full width as suggested.

## What you may change

- Accent (`color.focal`) to your group's or product's main color, minding contrast.
- Section hue order (`color.groups`).
- If you do not want states to change color, set `color.stateRecolor` to `false`, keeping badges only.

## Pitfalls

- Do not mix flat boxes and 3D parts carelessly. Use parts for all data, or boxes for all.
- The same line style must not carry both data flow and gradient. Use `feedback` for returns.
- Beyond four sections, backings start repeating; readers cannot tell which belong together.
