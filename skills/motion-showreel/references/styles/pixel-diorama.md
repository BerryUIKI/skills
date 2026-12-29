# Pixel diorama (pixel-diorama)

> Flat pixel characters step into a set with depth; lighting, occlusion, and camera give this small world distance.
> Reference (study grammar only): game visuals combining pixel sprites with 3D dioramas, HD-2D spatial organization, pixel stage sets. Do not copy specific game characters, maps, interfaces, soundtracks, or trademarks.

## What it is / What it is not

- What it is: **the trade-offs of pixel art and the lighting of three-dimensional space hold at the same time**. The character remains a flat sprite made of limited pixels; ground, foreground, and backdrop provide depth; the character can be occluded and casts a corresponding shadow underfoot.
- What it is not: the pure two-dimensional small canvas of `pixel-game`, nor an ordinary low-poly scene pixelated across the whole screen. Compared with `tilt-shift-miniature`, the key here is believable contact between pixel characters and the dimensional environment.

## Telltale signals: pick 2–3 per film

| Signal | What it looks like | Suited themes |
|---|---|---|
| Flat pixel character | A few pixel clusters summarize the body, swapping to the matching view when turning | Character, journey, game feel |
| Layered diorama set | Foreground occlusion, midground path, backdrop outlines with real distance | World, exploration, space |
| Foot contact shadow | A small shadow follows foot position and ground height changes | Walking, landing, presence |
| Pixel lighting | The character's brightness shifts with scene lighting while the outline stays clear | Time, light, state |
| Low-resolution ground | Texture expresses stone, wood, water through deliberately organized color blocks | Environment, material, scene |
| Flat sprite occlusion | The character is correctly blocked by pillars, trees, and doors | Depth, entry, path |
| Selective depth of field | The distance softens while the current character keeps its pixel structure | Attention, scale, mood |
| Pixel effect clusters | Fire, water splash, or light dots change in blocks, positioned relative to the scene | Magic, energy, feedback |
| Foreground lens pass | A nearby eave or branch sweeps past, revealing the next space | Passing through, discovery, transition |
| Stepped pose and smooth camera | The character animates in few frames; the camera moves slowly and continuously | Nostalgia and spatial depth together |

Rules:

- Pick 2–3 per film, at least one not in "The most clichéd version" below; choose signals from the theme.
- Fix pixel density and scene scale first, then arrange lighting effects. Characters, textures, and effects may run at different resolutions, but the difference must be justified, not left to chance with whatever assets come along.

## The most clichéd version of this style

- Frame: a small hero in the middle of a forest village, all torches blazing, fireflies everywhere, strong depth of field and bloom making everything dreamlike.
- Sound: nostalgic adventure score with 8-bit pickup chimes, a victory motif ringing each time a new map loads.
- In the brief's style field, state which clichés are broken, or why the classic version is kept. A modern station, indoor workshop, or dry daylight can also express this spatial language.

## Fit

- Uses: game concept trailers, story-led promotion, brand micro-worlds, exploratory title cards, ambient loops.
- Content: the relationship between character and environment, travel, discovery, pixelated retellings of familiar things.
- Not suited to: reproducing real product interfaces, dense figures, or shots that freely circle a finely detailed character up close.

## Technical approach

- **Set and sprites**: Three.js can organize terrain, simple buildings, and the planes carrying sprites. Start textures with nearest-neighbor sampling; the character's orientation relative to the camera needs separate design per shot.
- **Lighting and shadows**: explore lit materials, simplified normals, or layered shading; treat shadows from the sprite's opaque silhouette so transparent textures don't cast rectangular shadows. A locked-off camera may use hand-designed contact shadows as an approximation.
- **Pixel animation**: Canvas, licensed atlases exported from Aseprite, or self-drawn frame images can serve as assets; PixiJS fits the flat scene layers. The library handles display, but pixel clusters and poses still need design.
- Atlas frames, positions, lighting, and effects are determined independently by time; random particles use a fixed seed. Treat `--dpr` and internal pixel resolution separately; start `--subframes` low to avoid smearing stepped motion into ghosts; `--grain` is usually off.

These are candidate directions, not tied to a game engine or any commercial visual solution.

## Material and rendering

- Craft basis: draw pixel sprites and textures first, then place them in the diorama. Pixels are selective color blocks; the contour's stair steps, the dark clusters, and the reserved empty spots should all be readable.
- Align the character's feet with the ground contact point; rolling terrain adjusts height and shadow in step; the character must not hover above the surface like a sticker.
- Flat characters have a visible angle limit. When the camera circles too far, swap to direction frames, turn the sprite, or recompose, so it doesn't suddenly become a thin edge.
- Keep near pixels clear; distant textures must avoid flicker; don't preserve every far detail at a density that can't sample steadily just to keep nearest-neighbor sharpness.
- Lighting may shift the brightness of color groups, but must not wash out the character's identifying colors. Bloom goes mainly to real light sources and a few effects; body text and subject outlines stay crisp.

## Color palette

The values below are examples; follow the idea, don't copy them verbatim.

- Sunlit stone town: dark `#33485A` / stone `#B8B59A` / vegetation `#71845C` / focal `#CC754C`.
- Warm-lit workshop: environment `#293642` / wood `#88634C` / lamp `#E0B56E` / character `#97B6AE`.
- Winter platform: environment `#CBD9D9` / shadow `#687E94` / subject `#4E626A` / accent `#B65848`.
- Derivation: assign limited color groups to environment, character, and light source separately; separate the character from the background through lightness. The brand color may land on the character or destination; avoid one universal gradient shared by every material.

## Typography

For English short titles, Pixelify Sans; supporting text in IBM Plex Sans; for Chinese, prefer Source Han Sans, self-hosted OFL fonts. If Chinese pixel lettering is truly needed, use a font with clear licensing and sufficient glyph coverage. Display pixel type at a suitable multiple; keep long subtitles clear; a separate flat reading layer is allowed.

## Motion

- The character expresses weight and direction with a few key poses; foot contact matches displacement when walking; the whole texture mustn't just bounce up and down.
- The camera may be smooth, the character stepped, lighting may ease; each has its own rhythm; don't force the whole piece into the same frame stepping.
- Entry and exit rely on doors, paths, and occlusion; the movement path has footholds. Effects match the location of the action; they don't always burst from screen center.

## How the frame stays alive

- Now and then the character swaps a frame of weight or hem, with foot position essentially still; leave pauses between actions.
- Window light or flame shifts slightly, nearby surfaces light along, and the distance doesn't flicker along with it.
- Water, steam, or foliage use low-density loops, staggered in period, preserving pixel clusters rather than continuous blurred noise.

## Camera grammar

| Camera move | What it expresses | Suited content |
|---|---|---|
| Small pan with foreground parallax | The scene has depth | World introduction, exploration |
| Follow the character through occlusion | Being inside it | Journey, process, discovery |
| Slight raise from the ground | Relationship between current location and path | Map, whole, conclusion |
| Locked-off camera, light or character changes | Small events in an environment | Mood, loop, stay |

## Sound palette

Tier 1 may use FM, plucks, a soft bed, and a few chiptune timbres, keeping the pixel memory without being confined to 8-bit sound effects. When real piano, strings, or ambient samples are needed, use Tier 2 Tone.js with licensed assets. Footsteps appear at actual contact points; near and far sounds follow scene layers; drop frequent pickup prompts under voiceover.

Groove and harmony (examples only, not exhaustive): a slowly exploring broken chord, a brisk march rhythm, or sparse nighttime electronic ambience. Adventure, everyday, and industrial scenes may use different instrumentation; don't copy existing game melodies.

## Native moves

- A pixel character walks from shadow into light, its shadow changing along the ground: suited to first establishing character and world (classic).
- A foreground trunk or pillar sweeps past the camera, revealing a connected new space: suited to journeys and continuous transitions.
- A flat map stands up layer by layer, and the character drops onto the matching path: suited to entering a world and spatial explanation.
- Depth of field shifts from one character to a distant destination: suited to goals, anticipation, and narrative handoff.
- Pixel effects land and become concrete details in the scene: suited to energy, construction, and state change.

## Room to vary

- Structure: follow one character through several places; the same scene changes over time; assemble the whole from environmental details.
- Opening: hear or see a local action first; foreground occlusion moves aside; enter the diorama from a 2D pattern.
- Ending: after arrival, a quiet action remains; raise the view to see the way back; lighting or path returns to a loopable state.

## Pitfalls

- Full-screen mosaic replacing pixel design: check whether character outlines and color blocks hold at the original resolution.
- Sprite casting rectangular shadows: shadows follow the transparent outline, or switch to a deliberately designed contact shadow.
- Feet sliding or floating: align ground, displacement, and pose cycle.
- Camera revealing the sprite's side: limit the angle, or prepare direction frames.
- Near view crisp but far view flickering: reduce distant texture frequency; check motion sampling in the final video.
- Bloom and depth of field swallowing the pixels: preserve the current subject's edges, soften only secondary regions.
- Assets from multiple sources with inconsistent pixel size: unify unit scale and color groups before entering the scene.
