# Layered paper cut (paper-cut)

> Layers of cut colored card, staggered front to back, casting soft shadows; the frame looks like a paper sculpture light box, or an open pop-up book.
> Reference (study grammar only): paper sculpture illustration, paper cutting, pop-up book mechanisms, paper sculpture light boxes. Do not copy specific works.

## What it is / What it is not

- What it is: **layers** (4–8 flat planes, each a cut sheet of paper), **inter-layer projection** (soft, consistent direction), and **paper texture** (fine grain, cut edges); motion is the rising, folding, opening, and sliding of layers.
- What it is not: flat vector illustration; nor photorealistic 3D.

## Telltale signals: pick 2–3 per film

| Signal | What it looks like | Suited themes |
|---|---|---|
| Layered paper sculpture | 4–8 paper sheets staggered front to back with shadows between | Scene, depth |
| Pop-up mechanism | Opening a page raises a scene upright | Opening, story |
| Window-paper cut | A monochrome cut-out pattern of pierced openings | Festivals, tradition |
| Light box | Light glows through behind the paper layers | Night, warmth |
| Origami | Paper folds along creases into a shape | Change, ingenuity |
| Curled paper strips | Strips rolled like quilling | Decoration, detail |
| Pull-tab mechanism | Pulling a strip makes things in the scene move | Interaction, reveal |
| Paper grain and cut edge | Fiber texture, the white edge of the cut | Texture |
| Pierced through-view | The world of a back layer shows through a hole in the front | Passage, transition |
| Falling paper scraps | Cut scraps drift like fallen leaves | Season, ending |

Rules:

- Pick 2–3 per film, at least one not in "The most clichéd version" below.
- Choose signals from the theme; don't deploy all of them in order.

## The most clichéd version of this style

- Frame: teal-green waves or dusk mountains stacked layer by layer, a pop-up book opens, the book closes at the end.
- Sound: glockenspiel, pizzicato, page-turning sounds.
- In the brief's style field, state which clichés this film breaks, or why it deliberately keeps them (e.g., the user asked for the classic version). When keeping them, spend the effort on composition, camera, rhythm, or one unexpected memory point.

## Fit

- Uses: promo shorts, holiday greetings, explainer shorts, logo interpretation.
- Content: lifestyle, festivals, education, travel, environmentalism, warm brands.

## Technical approach

- 2.5D: Canvas 2D, one Path2D per layer; draw the projection (blurred, offset dark copy) per layer before the paper surface; parallax panning gives the layers depth.
- Pop-up / folding: Three.js; each layer a plane mesh rotating around the fold line; paper surface with a textured `MeshStandardMaterial`, soft directional light plus shadows.
- Paper grain is a code-generated noise texture laid over each paper surface (very faint).

## Material and rendering

- Layer spacing determines projection size and blur: distant layers cast a large, soft shadow; near layers a small, crisp one.
- Cut edge: a thin bright rim along the edge (paper thickness) is allowed.
- Shapes: cut-out contours (clouds, mountains, trees, window patterns) with smooth curves or deliberate creases.
- Light: comes from one direction, consistent across the whole frame; a "light box" effect (light through the back, glowing layer edges) is an option.

## Color palette

The values below are examples; follow the idea, don't copy them verbatim.

- Lightness gradient from far to near: far layers light, near layers dark (or the reverse).
  - Sea: `#E8F3F1` `#BFE3DE` `#7CC6C0` `#3F9A9A` `#1F5F6B`
  - Dusk: `#FFE3C2` `#F7B48A` `#E07A5F` `#8C4B5A` `#3D2C4D`
  - Window cut: red `#C8102E` monochrome cut on off-white `#F6EFE2`
- Rule: one hue's lightness ladder within a scene, plus one accent color.
- Derivation: one hue's lightness ladder per scene (far light / near dark, or reverse), plus one accent color. The hue comes from the theme; sea blue-green and dusk orange-purple are the two most common. A monochrome red window cut, black-and-white silhouette, or a brand-color ladder all work.

## Typography

Rounded or cut-out-feeling type: Fraunces Soft, a Recoleta-style alternative (Young Serif), Nunito; for Chinese, Source Han Serif Heavy or ZCOOL QingKe HuangYou. The lettering itself may be a cut-out layer.

## Motion

- Layers "stand up" from below or behind: spring `{2.2, 0.8}`, staggered 60–100 ms, far to near or near to far.
- Opening: rotate 90° around the fold line, `inOutCubic`, 0.6–0.9 s.
- Stepping (12 fps) may give a stop-motion feel, but the camera stays smooth.

## How the frame stays alive

- The shadow between paper layers sways slowly under an unseen lamp; a pinned scrap of paper tilts gently around its pin in the wind; one page in the pop-up book quivers slightly.
- Small actions may be stepped at 12 fps like stop motion; the camera stays smooth.

## Camera grammar

| Camera move | What it expresses | Suited content |
|---|---|---|
| Parallax pan | Depth, journey | Scene travel |
| Push through a layer (into the next layer's world) | Going deeper | Transition |
| Top-down of the open book | Beginning a story | Opening |

## Sound palette

Paper foley (page turns, folds: band-passed noise `swipe`, light `click`), xylophone / marimba / kalimba (`mallet`), warm keys, soft bed. Tier 2 piano samples fit.

Groove and harmony (examples only, not exhaustive): 3/4, 6/8, or light swing; major, Mixolydian, sixth chords; sound-image isomorphism (each page turn or fold gets one note). Small room, no sidechain.

## Native moves

- A pop-up book opens and the scene rises from its pages: suited to openings (classic).
- Pull a paper strip and the mechanism in the scene activates: suited to "one action brings change."
- The camera passes through a hole in the front layer into the world behind: suited to transitions.
- Layers gather into a logo shape: suited to endings.

## Room to vary

- Structure: four pages of a pop-up book; four seasons changing in one window; layers rising from ground to sky.
- Opening: a flat sheet slowly stands up; a scissors silhouette cuts the paper.
- Ending: the book closes, its cover the logo; the light box lamp goes out.

## Pitfalls

- Inconsistent projection direction, and the layering falls apart.
- Too many layers and colors make the frame busy: 4–8 layers, one hue's lightness ladder.
- Cut shapes too finely detailed to read on mobile.
