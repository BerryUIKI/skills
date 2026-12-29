# Tilt-shift miniature (tilt-shift-miniature)

> A shrunken world viewed from a slightly high angle; the in-focus zone falls on what is happening, surroundings gradually going out of focus.
> Reference (study grammar only): tilt-shift miniature photography, physical scale models, stop-motion and timelapse of miniature sets. Do not copy specific city models, photographic compositions, or model assets.

## What it is / What it is not

- What it is: **observation scale, selective focus, and action rhythm make a complete scene look tiny**. Proportions among buildings, people, and roads hold first; the miniature feel then comes from the high camera, limited focus zone, and observable local activity.
- What it is not: the rounded clay world of `soft-3d-toy`, nor the perspective-free diagram of `isometric-infographic`. Subjects may be realistic or simplified; you can't just add blur to the top and bottom of an arbitrary frame and call it done.

## Telltale signals: pick 2–3 per film

| Signal | What it looks like | Suited themes |
|---|---|---|
| High oblique view | A slightly high camera seeing both roofs and facades | City, campus, whole |
| Narrow focus zone | Current event clear, foreground and background softening | Attention, local story |
| Miniature activity | Tiny people, vehicles, or devices following purposeful routes | Service, traffic, everyday |
| Time compression | Larger actions slightly fast, forming legible round trips or rotations | Process, construction, a day |
| Model edge | Local view of base, cut edge, or set boundary | Showcase, proposal, reveal |
| Scale reference | Common-sense sizes of people, doors, cars calibrated against each other | Space, infrastructure |
| Focus relay | The focus zone moves from one event to the next | Multiple nodes, explanation, connection |
| Miniature surface | Simplified detail on walls, tree crowns, road surfaces | Scale model, brand micro-world |
| Low-altitude pass | Camera briefly nears tiny figures or objects, then returns high | Individual and system |
| Local lighting loop | Street lamps, window lights, signals change by real logic | Time, operation, city life |

Rules:

- Pick 2–3 per film, at least one not in "The most clichéd version" below; choose signals from the theme.
- Focus follows what is being explained, no forced horizontal focus band. Base and timelapse are optional devices; the miniature feel can't rest on defocus alone.

## The most clichéd version of this style

- Frame: top-down toy town, candy-colored little houses everywhere, cars circling like ants, top and bottom of the frame blurred into two bands.
- Sound: xylophone loop with a light whistle, a cute sound effect every time a car passes.
- In the brief's style field, state which clichés are broken, or why the classic version is kept. Night facilities, a local workbench, or a quiet natural scene are options.

## Fit

- Uses: service-process explainers, campus and city overviews, brand stories, product use scenarios, looping showcase.
- Content: how local actions form a whole, a day's change, spatial organization, small systems in operation.
- Not suited to: dense UI operations, fine text labels, or display requiring engineering-accurate proportions and sightlines.

## Technical approach

- **3D set**: Three.js can organize a low-complexity scene, camera, lights, and depth of field; modeling starts with scale references and activity routes, then adds detail.
- **Depth of field**: explore depth-based post-processing; when an actual tilted focal plane is wanted, study the corresponding shading scheme. Ordinary DOF with a high camera can form the miniature feel too; don't treat top/bottom blur masks as a full optical simulation.
- **Layered approximation**: a locked-off camera may use Canvas or PixiJS to split front, middle, and back, controlling sharpness separately. State the limits clearly: on large camera orbits, flat approximations show through easily.
- Vehicles, lights, and focus position restore independently by time; set distribution randomness fixed seed. `--dpr` first preserves detail in the focus zone; time-compressed motion uses `--subframes` moderately, stepped versions fewer; `--grain` usually off.

These are optional directions; no real lens model or physical traffic simulation is required.

## Material and rendering

- Visual basis: miniature photography gives scale cues and limited depth of field at once; physical models also simplify materials and detail. First decide whether you're shooting "a world that looks like a model" or "a model with an actual base."
- Keep people, doors, road width, and vehicle size consistent. Vegetation may simplify, but a tree mustn't accidentally be smaller than a floor, nor road texture like giant gravel.
- Contact shadow near the subject, facade shading on buildings; materials may be matte, but don't turn every object into the same soft plastic.
- DOF changes continuously with object distance; no hard band at the focus-zone edge; a tall object crossing the focal zone should show reasonable local sharpness change.
- The distance keeps big outlines; don't blur until spatial relationships vanish. Subtitles and legends, as off-screen explanation, stay clear and don't defocus along with the scene.

## Color palette

The values below are examples; follow the idea, don't copy them verbatim.

- Sunlit block: environment `#DCE5DD` / building `#B97B59` / vegetation `#637C5D` / focus `#D7B44B`.
- Night facility: environment `#233843` / subject `#718C91` / light `#E4B96B`.
- Plain model: environment `#E7E1D4` / subject `#B9B6A8` / accent `#B95743`.
- Derivation: assign color groups to environment, building, and moving objects by scene first, then mark the current focus with the brand color. Avoid every small prop being highly saturated; lightness and focus should guide the eye before color.

## Typography

English may use Manrope, Public Sans; for Chinese, Source Han Sans, self-hosted OFL fonts. Main captions go in frame whitespace or a fixed subtitle area; in-scene signs keep only short words truly needing reading. Titles about two sizes larger than in-scene labels; don't stuff the whole explanation onto model placards.

## Motion

- Small objects have destinations, turns, and stops; rhythm may be slightly fast, but sliding cars don't pass through buildings, and people don't float over steps.
- Pick timelapse, normal speed, or stop-motion as the main rhythm. Keep focus and camera steady; avoid three speeds competing at once.
- Entry may pull back from local activity, or show the base before entering the scene; exit may move along the route to the next area, no need to rotate the whole town each time.

## How the frame stays alive

- One or two vehicles pass on different cycles, one stopping then departing; periods and routes differ, avoiding synchronized circling.
- Within a small range, doors open, lights turn on, or mechanisms repeat; action occupies only a small part of the scene.
- Natural subjects may let crowns sway slightly or fine water ripples pass; buildings, ground, and distant models stay stable.

## Camera grammar

| Camera move | What it expresses | Suited content |
|---|---|---|
| High locked-off, local activity | Observing a running system | City, service, loop |
| Slow pan, focus handing off with events | Continuous spatial process | Logistics, process, route |
| Pull from low to high oblique wide | Individual and whole relationship | Brand, facility, story |
| Same camera, focus changes | Connection between adjacent events | Comparison, causation, explanation |

## Sound palette

Tier 1 may use light percussion, soft bass, short plucks, and low-density ambient noise. When real vehicle, street, or workshop soundscapes are needed, use Tier 2 Tone.js with licensed samples; distant sound is lighter with less high end, near events stand out. Time compression needn't speed every foley into a squeak; under voiceover keep only the minimal positional sound.

Groove and harmony (examples only, not exhaustive): a brisk steady loop, sparse nighttime electronic beat, or everyday ambience with no obvious drum. Miniature may be rigorous, quiet, or busy; it doesn't have to stay cute.

## Native moves

- Pull back from a real-scale local to reveal the miniature whole: suited to scale reveal (classic).
- Focus relays along a route, turning clear only where it arrives: suited to process and spatial explanation.
- Camera passes the model edge, moving from inside the scene to the workbench: suited to proposals, making, and backstage.
- Same camera compresses time so lighting or activity completes one rotation: suited to a day, operation, and change.
- A local facility lifts to reveal the layer below, activity routes continuing to match: suited to infrastructure and service principles.

## Room to vary

- Structure: follow one delivery; observe one location at different times; hand off focus between several adjacent areas.
- Opening: one active object in the focus zone; a model cut edge first; start at a part near normal scale.
- Ending: return to the whole with a little activity left; focus rests on the final destination; the route loops back to the opening event.

## Pitfalls

- Only top and bottom blur, scene still like an ordinary game frame: check camera, scale reference, and motion rhythm.
- DOF blurring the subject being explained: focus serves the narrative first, photographic feel second.
- Model everywhere rounded into a soft toy: keep building hard edges and material distinctions.
- Tiny people and vehicles moving in sync: stagger starts, stops, and cycles, but keep determinism.
- Too fast a camera plus too narrow a focus zone makes viewers dizzy: reduce camera movement, leave time for focus handoff.
- Blur crossing foreground and background objects producing bright edges: check occlusion edges, layer if needed.
- In-scene labels too small to see: move necessary explanation to the off-screen reading area.
