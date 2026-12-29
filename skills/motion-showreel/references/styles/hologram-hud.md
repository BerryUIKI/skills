# Holographic Spatial Interface (hologram-hud)

> An object with spatial relationships hangs in the dark; wireframe, cross-sections, and annotations unfold around it, and the information always points back to the object.
> References (learn the grammar only): sci-fi spatial interfaces, wireframe visualization, volumetric scan graphics. Do not copy film interfaces, military insignia, or specific product screens.

## Essence / What It Is Not

- Essence: **make the glowing information attach to a comprehensible three-dimensional space**. Objects have front and back, annotations have anchor points, sections and scans explain internal relationships; after the audience moves the viewpoint, they still know where they are looking.
- Not: the dark glowing version of `minimal-ui`, nor the decorative neon of `synthwave-neon`. The lines, rings, and values here must explain the object; you cannot fake technology with full-screen orbiting loops and garble.

## Recognition Signals: Pick 2–3 per Piece

| Signal | What It Looks Like | Suited Themes |
|---|---|---|
| Deep wireframe | Front and back edges differ in brightness, structure stays clear after rotation | Product, system, space |
| Anchored annotation | One end of the leader line attaches to the object, the other connects to a readable label | Function, composition, location |
| Scan slice | A section plane passes through the object, showing information where it cuts | Inspection, interior, discovery |
| Partial solidification | Part of the object turns from wireframe into a more solid face, perspective kept around it | Focus, state, selection |
| Depth layering | Foreground ticks, central object, distant reference each at distinct distances | Hierarchy, complex system |
| Spatial ruler | Length, bearing, or range attached to the object's coordinates | Scale, direction, boundary |
| Layered exploded separation | Different structural layers split apart in parallel, leader lines maintain correspondence | Architecture, modules, principle |
| Fading afterimage | A short, gradually fading outline left after the scan passes | Detection, path, change |
| Projection reference plane | A weak grid or range plane below the object helps judge position | Navigation, deployment, layout |
| Partial state color change | One structure or connection changes color, the rest unchanged | Diagnosis, progress, difference |

Rules:

- Pick 2–3 per piece, at least one of which does not appear in the "most cliché version" below; select signals from the theme.
- Each interface layer should answer one concrete question. Qualitative states and schematic structures are fine; real telemetry, medical, or performance data must have a source.

## The Most Cliché Version of This Style

- Visuals: a rotating globe in the center, cyan concentric circles around it, random percentages constantly jumping, one last scan flashing white.
- Sound: sustained low-frequency hum, each panel opening paired with a beep and metal impact.
- In the brief's style field, state which clichés are broken, or why the classic version is kept. Optional: a single local exploded layer, warm projection, or a few fixed annotations.

## Fit

- Uses: tech concept films, product structure walkthroughs, system schematics, sci-fi opening titles, data status displays.
- Content: spatial relationships, detection, connections, layered understanding of complex objects.
- Not suited: tutorials reproducing a real operation interface, long passages of text reading, or content that must give professional diagnostic conclusions without basis.

## Technical Approach

- **Spatial object**: Three.js can serve as the starting point for wireframe, sections, and depth relationships. Explore simplified meshes, edge lines, and partially transparent faces; first ensure the structure reads in monochrome.
- **Label layer**: SVG, Canvas, or DOM may carry text and leader lines; label positions are projected from spatial anchors, then occlusion and avoidance are handled. When needed, fix a reading area and let the leader line connect to the object.
- **Glow and scan**: explore WebGL local brightness, depth attenuation, and post-processing bloom; PixiJS suits flatter HUD layers. Do not use one full-screen blur that smears both text and object.
- All scan progress, afterimage history, and object pose are restored from a specified moment, not dependent on the previous frame's accumulation. Noise uses a fixed seed; `--dpr` protects text and thin lines first, `--subframes` stays light, `--grain` is not a default effect.

These are candidate tools; no projection algorithm, shader, or ready-made HUD component is prescribed.

## Material and Rendering

- Visual basis: what is simulated here is a sci-fi projected image, not a claim to reproduce real holographic optics. Build the rules with thin glowing faces, wireframe, and depth attenuation, and keep the whole piece to the same rules.
- Edge lines have a clear bright core and limited halo; foreground edges, back edges, and auxiliary lines differ in brightness, avoiding transparent objects turning into an indistinguishable knot of lines.
- Decide whether back structures are occluded, dimmed, or shown as dashed lines, handled uniformly by object hierarchy. Transparency cannot substitute for occlusion design.
- The scan affects the local area it passes through; section-object intersections align accurately; annotations stay stable when readable, and must not flicker with the sweep.
- Glow may lightly reach the reference plane, with range varying with object position. Spatial attribution of subject, connecting lines, and labels is clear; auxiliary legends in screen corners stay two-dimensional.

## Color Palette

The values below are examples; follow the idea, do not copy them verbatim.

- Cyan projection: Base `#101B27` / Main line `#70D8DE` / State `#F0B66C`.
- Amber instrument: Base `#211D19` / Main line `#E7BD73` / Auxiliary `#A9C5B9`.
- Cold white and red: Base `#18242D` / Main line `#DCE7EA` / State `#D76A60`.
- Derivation: choose one main glow color, distinguish depth by lightness; the accent color is given to one state class only. When the brand color is too dark, brighten the line core; visibility cannot be increased only by enlarging the halo.

## Typography

English titles may use Space Grotesk; values and short labels use IBM Plex Mono; Chinese uses Source Han Sans, all self-hosted OFL fonts. Text gets no line-by-line scan or dispersion. Short titles are one step larger than labels; numbers reserve space for their true digit count; decorative ticks cannot impersonate body text.

## Motion

- Object rotation must be slow enough to recognize the structure; slow down or stop when examining a spot. Labels move with anchors but stay upright and readable; fade out occluded labels when necessary.
- Panels appear according to the structure they explain; do not let all ring elements keep rotating on their own. Highlight one scan, section, or state change at a time.
- On entrance, the solid outline may be established first, then information added; on exit, retract one level or let the projection extinguish in order. Elasticity suits light UI feedback only, not the whole spatial object.

## How the Picture Comes Alive

- One weak scan plane slowly passes through a local area; scanned objects stay stable, noise does not keep transforming.
- Projection edges may have a very slight brightness breathing; text and key states do not flicker with it.
- When real dynamic data exists, update the corresponding area to the data rhythm; without data, freeze the readings and maintain spatial feel with slight parallax.

## Camera Grammar

| Camera Movement | Expresses | Suited Content |
|---|---|---|
| Small-angle orbit then stop | Confirm spatial structure | Product, system, object intro |
| Push along the section plane | Entering from outside to inside | Principle, layer, inspection |
| Fixed camera, layers exploded apart | Distinguish composition and connections | Architecture, modules |
| Pull back from local to the full reference plane | Where the current object sits | Network, deployment, overall relationship |

## Sound Palette

Tier 1 may use soft FM tones, low pulses, short noise sweeps, and sparse cues. When a finer spatial sound field is needed, use Tier 2 Tone.js synthesis and effects; tracks can be rebuilt offline. The sweep sound follows the range the section passes; cues correspond only to valid state changes; under narration, lower the sustained hum and high-frequency beep.

Groove and harmony (examples, not exhaustive): electronic pulses with gaps, slowly shifting sustained harmony, or a light but not dense tech rhythm. Exploration, display, and glitch each have their own emotion; do not unify with warning music.

## Native Techniques

- Scanline passes, outline and local information appear: suits detection and first introduction (classic).
- Layers exploded outward, leader lines keeping original connections: suits layered architecture and internal structure.
- One local part turns solid from transparent wireframe, other structures darken back: suits locating focus and state explanation.
- Enter a 2D diagram from one section of the spatial object: suits moving from overview to detailed explanation.
- Expand one local anchor into the center of the next relationship diagram: suits continuous transitions between systems.

## Variation Space

- Structure: inspect around one object layer by layer; walk from node to system along connections; compare two states of the same object.
- Opening: only a problematic local part visible first; the reference plane lights up before the object appears; information layers gradually split off the complete object.
- Ending: auxiliary layers retract leaving the focus; rest on a clear cross-section summary; the projection shrinks into the anchor of the next object.

## Pitfalls

- Numbers look busy but meaningless: delete decorative readings; real data must have clear source and units.
- Labels rotating to the back with the object: labels face the audience, anchors hold spatial position, hidden or shifted on occlusion.
- All transparent edges equally bright: establish front-back hierarchy first, then consider bloom.
- Afterimages dependent on the previous frame causing inconsistent rendering order: rebuild afterimage segments by time.
- All objects, rings, and camera rotating at once: fix most references, move only the current focus.
- Bloom washing text into a white block: keep text clear separately, lower the halo.
- Implying real detection capability with schematic visuals: keep usage consistent with materials; clearly label concept scenes as schematic.
