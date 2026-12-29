# Flat Vector Illustration (flat-vector)

> An infinitely scalable world drawn in borderless color blocks: little people, machines, and planets are all simple geometry; the camera travels between scales, turning a complex matter into a story.
> References (learn the grammar only): flat-style explainer animation channels, contemporary flat commercial illustration, the illustration system of the Material era. Do not copy specific channels' characters, color systems, or imagery.

## Essence / What It Is Not
- Essence: **draw a concept as a small world you can walk into**. Shapes are simple enough for a child to draw, but light, layer, and proportion are carefully designed; information is made clear through "scaling", "disassembly", and "morphing", and the picture is always gently moving.
- Not: a PPT piled with icons; nor an isometric engineering architecture diagram (that is `isometric-infographic`).

## Recognition Signals: Pick 2–3 per Piece
| Signal | What It Looks Like | Suited Themes |
|---|---|---|
| Borderless color blocks | Shapes are separated only by color blocks, no black outline | Everything |
| Same-hue shadow | Shadow is the base hue one shade darker, not gray | Volume, warmth |
| Bean people | Round head, no features or two dots, limbs as rounded bars | Users, crowd, character |
| Scale traversal | Camera pushes from cell to city, from planet to person | Scale, principle |
| Cross-section | A thing cut open, layers inside visible | Internal mechanism |
| Glowing dots | A few glowing small things in a dark background | Energy, data, night scene |
| Layered parallax | Foreground, middle, and background move at different speeds | Space, journey |
| Rounded geometric machines | Cute machines made of gears, pipes, buttons | Process, system |
| Arc motion paths | Objects fly along circular arcs, not straight lines | Transmission, flow |
| One color per concept | Each concept fixed to one color, unchanged throughout | Explanation, comparison |
| Paper grain | An extremely light grain layered over flat fills | Warmth, handmade feel |

Rules:
- Pick 2–3 per piece, at least one of which does not appear in the "most cliché version" below.
- Select signals from the theme; do not use them all in order.
- Color is semantics: one color represents one concept and does not change throughout; beyond 4 semantic colors the audience can no longer keep track.

## The Most Cliché Version of This Style
- Visuals: deep blue-purple space background, glowing planets and asteroids, bean people waving on Earth, camera pushing from the cosmos to Earth.
- Sound: celesta plus strings pad, gentle explainer tone.
- In the brief's style field, state which clichés this piece breaks down, or why it deliberately keeps them (e.g., the user explicitly wants the classic version). When keeping them, spend the effort on composition, camera, pacing, or one unexpected memorable detail.

## Fit
- Uses: product explainers for principles, feature walkthroughs, brand stories, the story behind data, Logo interpretation.
- Content: tech principles, health, finance concepts, environmentalism, education, "how it works".
- Not suited: pieces that need to show a real product interface (use `minimal-ui`, with real screenshots); pieces needing credible data charts (use `data-motion`).

## Technical Approach
Canvas 2D or SVG. Build the whole scene in a world coordinate system far larger than the frame; the camera is the viewport (center, zoom, rotation); zoom uses logarithmic interpolation (same magnification each frame); on push-in all shapes are redrawn as vectors, staying sharp even at 50×. Shapes use rounded rectangles, circles, Bézier curves; shadows are the same shape offset and clipped inside the body in a one-shade-darker color. Grain uses `--grain 2–3`.

## Material and Rendering
- Shapes: rounded by default, avoid sharp angles; objects of the same kind are assembled from the same set of geometric parts.
- Light and shadow: one fixed light direction; lit faces one shade lighter, shaded faces one shade darker, all same hue, no gray.
- Glow: give only a few "energy" elements, using 2–3 layers of same-color circles growing larger and fainter.
- Layering: distant background has low saturation and contrast, foreground high; the very front may have one blurred large shape as a frame.
- Little people: bean-shaped body, round head, no mouth or just one arc; emotion expressed through pose and motion, not facial expression.

## Color Palette
The values below are examples; follow the idea, do not copy them verbatim.
- Night: Base `#14213D` / Midground `#2A3B6B` / Warm light `#FCA311` / Cyan `#4CC9F0` / Skin `#F4A261`
- Bright: Base `#FDF6EC` / Green `#2A9D8F` / Yellow `#E9C46A` / Coral `#E76F51` / Deep blue `#264653`
- Monochrome: 5 lightness steps of one hue + one contrasting color for the protagonist only
- Derivation: first decide whether the background is dark or bright, then assign one color to each concept (starting from the brand color, deriving neighbors in OKLab); shadows are always the base hue one shade darker. Deep blue-purple space plus warm yellow glow is the most common combination.

## Typography
Rounded sans: Nunito, Poppins, Baloo 2, Quicksand (OFL); for Chinese, use Source Han Sans Bold or ZCOOL KuaiLe. Labels are small and few; the picture carries the story, type only supplements.

## Motion
- Main easing is symmetric ease-in-out (a `bezier(0.75, 0, 0.25, 1)` class); use it for the camera and large objects.
- Objects move along arcs; on appearance they pop from 0 (spring `{2.6, 0.6}`), and shrink faster when disappearing.
- Little people move pose-to-pose: fast transition between key poses, then hold.
- The picture is never fully still: something is always slowly floating, rotating, or blinking.

## How the Picture Comes Alive
- Distant small things float slowly (cycle 3–6 seconds); glowing dots breathe gently; little people blink or sway.
- Machine gears and balls inside pipes keep slowly turning and flowing.
- Float amplitude is one notch below the main motion, so it does not steal focus.

## Camera Grammar
| Camera Movement | Expresses | Suited Content |
|---|---|---|
| Logarithmic push-in through scales | Macro to micro | Principle, scale |
| Pull back to reveal the whole | It was part of something bigger | Turning point, ending |
| Pan following a little person | Journey | Process, story |
| Slice an object, camera drills in | Interior | Mechanism |
| Push into a circular object, inside is the next shot | Entering | Transition |

## Sound Palette
Gentle `mallet({ material: 'glock' })`, `pluck`, `pad` underneath; `pop` when an object appears, light `whoosh` on movement. Tier 1 suffices; use Tier 2 with piano samples when a more documentary spatial feel is needed.

Groove and harmony (examples, not exhaustive): no drums or only a very light shaker, driven by pad and melody; alternatively a light plucked string with a 4/4 snare for a livelier version; major key, Lydian (curiosity, wonder), Dorian (slight melancholy). Cumulative curves (one more voice per added concept) suit well.

## Native Techniques
- Push into a circular object (a cell, a button, a planet), the next scene lies inside: suits layer-by-layer depth.
- An object sliced open to reveal gears turning inside: suits explaining principles.
- The same shape morphing into the next concept (circle to coin to Earth): suits metaphor and transition.
- Countless little people gathering into one shape or number: suits "users" and "crowd".
- Push from the cosmos to Earth: the classic, everyone thinks of it.

## Variation Space
- Structure: one concept told from the smallest unit to the largest; a "what if" thought experiment; one little person walking through a process; three metaphors morphing in sequence.
- Opening: a dot enlarges into a world; a little person looks up and sees a question.
- Ending: pull back, all scenes were inside one logo shape; the little person places the last piece.

## Pitfalls
- Too many colors, muddled semantics: one concept one color, unchanged throughout.
- Adding black outlines turns it into another style (comic or cartoon).
- The picture keeps moving with no focus: only one main motion at a time.
- Linear scaling: push-in starts slow then surges, the last frame jumps; use logarithmic interpolation.
- Copying famous explainer channels' color and characters: learn the grammar only.
