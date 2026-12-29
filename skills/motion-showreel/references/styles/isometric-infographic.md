# Isometric Infographic (isometric-infographic)

> A small world in isometric view: blocks, pipes, little people, data towers, built layer by layer, explaining a complex matter clearly.
> References (learn the grammar only): isometric illustration, tech-company architecture diagrams, the viewpoint of city simulation games. Do not copy specific illustrators' works.

## Essence / What It Is Not
- Essence: **fixed isometric projection** (30° axes), no perspective distortion; elements are clean geometric bodies, three faces in three lightness levels; information is told through "building", "flow", and "lighting up".
- Not: arbitrary 3D perspective; nor a complex illustration piled with elements.

## Recognition Signals: Pick 2–3 per Piece
| Signal | What It Looks Like | Suited Themes |
|---|---|---|
| Building | Blocks fall from above, stacked layer by layer into a system | Zero to one, architecture |
| Pipes and data flow | Data points flow at constant speed along pipes | Process, causality, transmission |
| Lighting up | Modules light up in accent color in sequence | Activation, release |
| Cut-open block | One block opened to reveal internal structure | Principle, internal mechanism |
| Little people and carts | Residents of the small world walking along paths | Users, scene |
| Data tower | Columns rising from the ground show quantity | Scale, growth |
| Plots and roads | Blocks and streets marked on the isometric ground | City, ecosystem |
| Floating icons | Icons and labels hovering above modules | Feature explanation |
| Connection network | Lit connections between modules | Integration, network |
| Day-night change | The same small world's light going from day to night | Time, operation |

Rules:
- Pick 2–3 per piece, at least one of which does not appear in the "most cliché version" below.
- Select signals from the theme; do not use them all in order.
- Isometric projection itself is this style's constraint; the whole piece uses one projection only; signals choose what to tell and how.

## The Most Cliché Version of This Style
- Visuals: one patch of ground on a light gray base, blue blocks and orange data flow, server, cloud, and phone icons linked in a line, pulling back to a panorama at the end.
- Sound: light marimba plus soft electronic beat.
- In the brief's style field, state which clichés this piece breaks down, or why it deliberately keeps them (e.g., the user explicitly wants the classic version). When keeping them, spend the effort on composition, camera, pacing, or one unexpected memorable detail.

## Fit
- Uses: product promos (architecture, process, ecosystem), explainer shorts, data visualization.
- Content: SaaS architecture, logistics, energy, city, supply chain, development process.

## Technical Approach
Canvas 2D or SVG, write your own isometric projection function `iso(x, y, z) → [sx, sy]` (sx = (x − y)·cos30°, sy = (x + y)·sin30° − z). You may also use a Three.js orthographic camera, but 2D is more controllable and renders faster. Draw order sorted by depth (x + y + z ascending).

## Material and Rendering
- Each block has three faces: top brightest, left middle, right darkest (three lightness steps of the same hue).
- Thin outline optional (same color one shade darker); ground grid very faint.
- Little people and icons use the simplest geometry (cylinder + sphere), no facial features.
- Data flow: points or short line segments moving along the pipe, offset by time (`(t * speed + i * gap) % length`).

## Color Palette
The values below are examples; follow the idea, do not copy them verbatim.
- Base `#F3F1EC` / Blocks `#FFFFFF`·`#E4E1DA`·`#CFCAC0` / Accent `#2F6BFF` / Data flow `#FF7A1A`
- Base `#0F1626` / Blocks `#26324D`·`#1C2640`·`#141C30` / Accent `#3EE6B0`
- Rule: structure uses neutral colors; only "what is happening now" (flow, lighting up, addition) uses the accent color.
- Derivation: structure uses three neutral lightness steps (light or dark base both work); accent goes only to what is happening now; data flow may use a second color. The accent comes from the brand; blue plus orange is the most common combination.

## Typography
Labels use a clean sans (Manrope, DM Sans); type may also sit on an isometric plane (slanted with the isometric transform matrix `ctx.setTransform`).

## Motion
- Building: blocks fall from above, landing with spring `{2.4, 0.7}`, with a little squash; staggered by dependency.
- Lighting up: face color transitions to accent color, with one pulse.
- Flow: continuous constant-speed data points (constant speed is correct here; it expresses "continuous operation").

## How the Picture Comes Alive
- Data points flow at constant speed through pipes and connections; indicator lights on small machines and huts flash on the beat; little people or carts walk back and forth along paths like residents of this small world.
- What is alive must relate to information: the flow direction is the data direction.

## Camera Grammar
| Camera Movement | Expresses | Suited Content |
|---|---|---|
| Orthographic camera pan | Walking along the process | Steps, data flow |
| Slow zoom to one module | Focus on one stage | Feature detail |
| Pull back for panorama | Whole ecosystem | Summary, ending |
| 90° rotation around z axis (re-sort depth) | Another viewpoint | Comparison, turning point |

## Sound Palette
Crisp pluck, woody click (`rim`, `mallet({ material: 'wood' })`, or short `tom` + high-pass), light `boom` on block landing, gentle pad during flow. Tier 1 synthesis suffices.

Groove and harmony (examples, not exhaustive): straight beat or light swing, mechanical sixteenth notes; major key, Lydian; `mallet({ material: 'wood' | 'marimba' })` is the sound of wooden blocks. Cumulative curves (city growing block by block, voices entering one by one) suit well.

## Native Techniques
- A whole city (or whole system) growing step by step on one patch of ground: suits "zero to one".
- Data points flowing along pipes, lighting up the next module: suits process and causality.
- One block opened to reveal internal structure: suits explaining principles.

## Variation Space
- Structure: one request's journey; a small city changing within a day; three modules lighting up one by one then linking together.
- Opening: one block falling from the air; a data flow entering from off-frame.
- Ending: pull back to reveal the panorama, the system pulses once as a whole; all modules merge into one logo block.

## Pitfalls
- Wrong depth sort causing broken occlusion: sort strictly by x + y + z; large objects crossing cells must be split apart to draw.
- Mixing isometric and perspective: use one projection only throughout.
- Too many, too small elements: illegible on a phone; prefer fewer and larger.
