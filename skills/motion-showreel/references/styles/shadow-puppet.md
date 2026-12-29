# Translucent shadow puppet (shadow-puppet)

> Dyed leather and pierced patterns show figures against a backlit screen; joints and control rods let the characters perform in clear side silhouettes.
> Reference (study grammar only): carving, dyeing, and manipulation of Chinese shadow puppetry, backlit screen stage, articulated puppet performance. Do not copy an entire troupe's figures, traditional play designs, or sung passages.

## What it is / What it is not

- What it is: **performance built from translucent material, articulated movement, and projection on the screen**. Leather color layers filter the backlight; pierced openings show the screen color, overlapping parts turn darker; the figure's turns happen at shoulder, elbow, hip, and other connections.
- What it is not: the paper-layer thickness and projection of `paper-cut`, nor pure black-silhouette animation. Here the emphasis is dyed translucent leather, joint manipulation, and screen distance; paper fiber and pop-up pages don't carry the core expression.

## Telltale signals: pick 2–3 per film

| Signal | What it looks like | Suited themes |
|---|---|---|
| Translucent dye | Leather glows warm colors; thick parts and overlaps are darker | Culture, character, craft |
| Pierced openwork | Small holes, slits, and patterns show the bright screen | Material, identity, detail |
| Side profile | Face and sideways action form a clear silhouette | Dialogue, marching, performance |
| Articulated joints | Limbs rotate around dots; segment shapes stay rigid | Action, cooperation, objects |
| Control rod | A thin rod connects hand or body, carrying action direction | Backstage, making, control |
| Overlapping darkening | Arm darkens as it passes in front of or behind the body | Layering, contact, performance |
| Defocus off-screen | Segments far from the screen soften; clear when near | Entry, exit, mood |
| Screen weave | Faint fiber and imperfectly even backlight | Stage, handmade, space |
| Horizontal stage blocking | Figures enter from either side, action unfolds on the same stage | Encounter, dialogue, journey |
| Scene flat pieces | Trees, doors, buildings slide to change location | Story, chapter, space |

Rules:

- Pick 2–3 per film, at least one not in "The most clichéd version" below; choose signals from the theme.
- Control rods may show or hide depending on viewing angle; the joint logic always holds. Modern figures and objects can be made into puppets too; traditional opera characters aren't the default.

## The most clichéd version of this style

- Frame: yellowed screen, red-and-black generals, opera border, two figures crossing blades, ending on a red seal.
- Sound: gongs and drums nonstop, a gong strike on every hand raise, unidentified opera singing underneath.
- In the brief's style field, state which clichés are broken, or why the classic version is kept. Start from an everyday encounter, object cooperation, or the making of one puppet.

## Fit

- Uses: culture and craft promotion, story-led brand films, principle explainers, logo interpretation, stage-like loops.
- Content: relationships between people, heritage, control and collaboration, and plots suited to sideways action.
- Not suited to: freely orbiting 3D action, fine facial acting, dense UI operations, or long chart explanations.

## Technical approach

- **Segments and piercings**: SVG and Canvas both suit closed outlines and holes; Paper.js assists pattern intersection and trimming. Each moving limb is an independent rigid segment with explicit connection points.
- **Translucency compositing**: Canvas or PixiJS can explore color-piece translucency, darkening overlaps, and screen texture. Validate the compositing method on a two-piece sample first; don't just blend straight to white.
- **Distance and projection**: a fixed stage may approximate with layered blur and scale; when showing the position of lamp, puppet, and screen, explore Three.js plane geometry and projection. Even approximations must follow a consistent light source relationship.
- Joints, rod endpoints, off-screen distance, and backlight are restored independently by time; leather and screen grain use fixed seeds. `--dpr` first preserves pierced holes and thin rods; start `--subframes` light; `--grain` mustn't layer over the patterns.

These are candidate routes; they don't prescribe skeleton structure, translucency shading, or projection implementation.

## Material and rendering

- Craft basis: leather thinned, pierced, dyed, then connected in segments, taking shape on the screen via backlight. Handle thickness, holes, and joints first, then add age traces.
- Pierced areas show the screen's native color; dyed pieces keep translucency; thicker outlines, joints, and multilayer overlaps are darker, not all at the same opacity.
- Hole and narrow bridge widths must survive the final size; don't carve the whole subject into unreadable noise. Patterns follow clothing and object structure.
- Limb segments stay rigid; joint rotation may carry slight manipulation pauses. Bending and waving are expressed by segments and connections, not stretched like rubber hose.
- Make the relative position of lamp, puppet, and screen explicit. Size and softness changes caused by off-screen distance should occur together; screen grain stays on the screen, leather grain moves with the puppet.

## Color palette

The values below are examples; follow the idea, don't copy them verbatim.

- Warm screen and vermilion: screen `#EAD4A5` / leather `#A34A32` / secondary `#8D743D` / thick edge `#3E3027`.
- Ivory and teal: screen `#EDE3C9` / leather `#4D7B6A` / secondary `#BA794A` / thick edge `#303F38`.
- Dim stage amber: environment `#2C2926` / bright screen `#D7BB83` / leather `#874D3E` / accent `#B39348`.
- Derivation: fix the screen color and lamp color first, then pick leather color groups that stay distinguishable through the backlight. The brand color may go on main segments; overlaps darken naturally; avoid saturated glowing rims that turn leather into neon.

## Typography

For Chinese display, Source Han Serif; supporting text Source Han Sans; English may use Alegreya or Libre Baskerville, self-hosted OFL fonts. Titles may be an independent inscription panel or off-screen caption; long subtitles stay steady and clear. Pierced lettering suits only short words at large size; don't cut fine body text into patterns.

## Motion

- Fix the body's support and the object in hand first, then arrange joint angles. Action carries the manipulation feel of lift, offer, pause; joints mustn't swing freely all at once.
- Figures mostly move along the horizontal stage; turns may be done via face swap, occlusion, or briefly stepping behind the screen; don't force the side-profile plane into a 3D head.
- Entry may appear from the screen edge, a faint shadow, or behind a scene piece; exit follows the stage or off-screen direction. Strikes and contact are short; reading and reaction keep pauses.

## How the frame stays alive

- When held still, the hand or rod end may have a tiny after-swing; the main body pose is stable.
- Backlight allows slow, low-amplitude changes that don't affect subtitles or figure recognition; no full-screen strobing.
- A flag, branch, or tassel sways sparsely; other scenery stays quiet; screen texture doesn't roam.

## Camera grammar

| Camera move | What it expresses | Suited content |
|---|---|---|
| Locked frontal stage wide | Action and figure relationships | Encounter, collaboration, story |
| Light push to hand and joints | How it's manipulated, how contact happens | Craft, control, detail |
| Pan along the screen | Location and figures marching | Journey, chapter |
| Limited reveal turning from front to side of screen | Material and labor behind the performance | Making, heritage, backstage |

## Sound palette

Tier 1 may use hand drum, wooden taps, short plucks, and very light leather friction noise. When real gongs and drums, traditional instruments, or manipulation foley are needed, use Tier 2 Tone.js with licensed samples matching the subject. Singing is not a default decoration; with voiceover, keep only a little percussion at action landings and segment breaks.

Groove and harmony (examples only, not exhaustive): a call-and-response percussion rhythm with pauses, quiet pluck narrative, or simple modern ambient music. Intense action and everyday scenes may differ in density; avoid gonging throughout the whole film.

## Native moves

- A figure nears the screen, changing from faint shadow to a clear pierced color piece: suited to entry and first reveal (classic).
- Two pieces overlap and darken, then separate to show their patterns: suited to encounter, division of labor, and relationship change.
- The rod's action transmits to the object in hand, which drives another subject: suited to control, collaboration, and chain.
- Scene pieces slide in horizontally while the figure continues along the same stage: suited to journeys and chapter handoff.
- Camera turns to the screen's side to reveal segments and lamp, then back to the front for the complete figure: suited to craft and backstage explanation.

## Room to vary

- Structure: one encounter between two; follow one figure through scene changes; first watch the performance, then reveal the making layer by layer.
- Opening: only the faint shadow of a hand; the scene already on the screen, figure emerging from occlusion; an unconnected leather piece lifted.
- Ending: figures retreat to the screen edge leaving the set; action stops on a clear relationship pose; backlight fades, one readable contour kept last.

## Pitfalls

- Everything becomes pure black silhouette: check whether translucent color, holes, and overlaps are visible.
- Overlaps getting lighter: recalibrate transmission and blocking; don't replace backlight with brightening blend.
- Limbs stretching like soft rubber: keep segments rigid, action arising from joints.
- Rod end detaching from hand: the rod connection point is solved along with the joint.
- Piercings too fine, leaving only noise after compression: reduce pattern density, preserve the outline first.
- Off-screen only blurred, yet scale relationship contradicts: handle size and softness under one light-source position.
- Screen grain moving with the figures: treat screen, leather, and light separately.
- Traditional symbols unrelated to the story: design the subject from the current theme; don't substitute opera costume for character shaping.
