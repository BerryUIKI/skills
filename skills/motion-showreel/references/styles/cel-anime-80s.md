# 80s Cel Anime (cel-anime-80s)

> Hand-painted backgrounds carry hard-edged color-block characters; a few key poses, local motion, and camera-table shots jointly deliver the performance.
> References (learn the grammar only): 1980s cel animation coloring and compositing, limited animation, hand-drawn backgrounds, multilayer photography. Don't copy specific characters, mecha, signature shots, or soundtrack.

## Essence / What it is not

- Essence: **character color layers, background painting, and camera motion each do their job**. Character uses clear outlines and a few hard-edge shadows for volume; background holds finer color variation; performance rests on weighty key poses.
- Not: `comic-pop` panels and onomatopoeia, nor modern smooth animation with grain and VHS overlaid. Old compositing texture may exist lightly; what defines the style is still the painting layers and motion choices.

## Identifying signals: pick 2–3 per piece

| Signal | What it looks like | Suitable topics |
|---|---|---|
| Hard-edge shadows | Character modeled with a few clear light/dark planes | person, mecha, power |
| Hand-painted background | Environment has brushwork and color layers, richer detail than character | world, mood, place |
| Held key pose | A pose holds; eyes or hem change locally | emotion, resolve, dialogue |
| Multilayer photography | Foreground, midground, background move at different speeds | journey, space, reveal |
| Ultra-short impact frame | Action peak shows a high-contrast simplified pose | collision, turning point, burst |
| Smear and trail frame | Deformed outline connects key poses in fast motion | speed, jump, turn |
| Camera-table push/pull | Push in or pan across a larger painted frame | environment, observation, mood |
| Mechanical highlight switch | Hard surface shifts to new light/dark blocks as it turns | device, vehicle, precision |
| Optical glow | A few bright sources soften-edge diffusion, shadows stay clear | night scene, energy, atmosphere |
| Limited effect frames | Smoke, fire, or water rotate among a few clear shapes | environment, action, aftermath |

Rules:

- Pick 2–3 per piece, at least one not in "the most cliché version" below; choose signals from the topic.
- Era feel doesn't mean every shot needs mecha, speed lines, and film dirt. Settle character line, color layers, and motion density, keeping consistent across shots.

## The most cliché version of this style

- Picture: red sky, giant mecha, wind-blown long hair, camera pushes into the eye, white flash then the title appears.
- Sound: electric guitar melody over dense drums, every turn has an exaggerated whoosh.
- The brief's style field states which were dropped, or why the classic version is kept. Everyday spaces, still life, transit, and light comedy can also use cel language.

## Fit

- Purpose: animated product concept piece, game trailer, story intro, character promo, music-driven work.
- Content: clear action, emotional turning points, spatial atmosphere; also suits treating objects and machines as heroes.
- Not suitable: realistic people performance, complex close-up hands, or low-budget long continuous full-body action. If code ability is limited, simplify character and action, preserve key poses.

## Technical route

- **Layered compositing**: Canvas or PixiJS can organize background painting, character color layers, effects, and foreground; character may use self-drawn vectors or authorized sprite sheets; background and character use different detail density.
- **Motion**: explore key-pose switching, local joint motion, and hand-drawn in-between frames; SVG handles simple deformation. Don't default to smooth tweening every pose; the hold of drawn frames is itself rhythm.
- **Mecha and complex space**: Three.js toon material and outlines can be an auxiliary direction, but shadow partitioning, line width, and perspective need calibration; default 3D rendering can't be used directly as hand-drawn final.
- At a given moment, independently select poses and effect frames; background displacement continuously restorable; texture fixed seed. Keep `--subframes` light or off for held frames to avoid synthesizing multiple ghosts; `--dpr` preserves outlines, `--grain` adds only a little photographic texture.

These are implementation directions; character engine, drawing frame rate, and per-shot action are not prescribed.

## Material and rendering

- Craft basis: outline and color are painted on cels, placed over the background and shot. Character surface color is flat; background may keep paint and paper variation; the two needn't use the same filter.
- Lines follow the form; folds, foreground/background occlusion, and features have clear choices; outer outline may be heavier, internal lines mustn't all look like black wire.
- Shadow is a designed color block following character volume and light direction; simply dividing a photo into three light/dark levels rarely yields a clear face and hands.
- Background brushwork stays fixed to the environment; cels may have very slight inter-layer difference, but don't drift randomly every frame, breaking picture stability.
- Optical glow surrounds only bright sources; shadows and outlines keep color. Subject, vehicle, and character all go through the same color-layer treatment, avoiding a fine 3D object suddenly mixing in.

## Palette

The values below are examples; read the idea, don't copy verbatim.

- Afternoon street: background `#B9C8C7` / character `#C97954` / shadow `#665C76` / highlight `#EBD8A8`.
- Night device: background `#263A56` / subject `#899AA7` / shadow `#34455F` / bright source `#DF9B69`.
- Summer interior: background `#E0D6B4` / subject `#6D9990` / shadow `#527274` / accent `#B6564D`.
- Derivation: set background by scene light color first, then assign separable color groups to the subject. Shadow may lean cool or warm; don't just press the primary color black uniformly; control the number of bright sources and accents.

## Type

Latin display: Barlow Condensed, Archivo Black; auxiliary IBM Plex Sans; CJK Source Han Sans or Source Han Serif, self-hosted OFL. Title type chosen by mood; slanted bold isn't mandatory. Long subtitles stay stable, placed in an area with enough contrast, no complex outline and glow overlaid.

## Motion

- Design prep, exertion, and stop poses first, then decide how many drawn in-between frames are needed. Fast action may use few frames; emotional turning points leave enough pause.
- While the character holds, camera, background, or one local part may still move; different layers needn't share the same stepped rhythm.
- Impact and smear frames are used only at action peaks; avoid continuous high-contrast flashing. Exit may finish by the character passing the camera, environmental occlusion, or color-block switch.

## How the picture stays alive

- In a held pose, occasional blink, slight breathing, or hem sway; the body main outline doesn't deform continuously.
- Curtains, steam, or lights in the background use a few state changes; their period needn't match the character exactly.
- A driving scene: background pans, body shakes slightly, person can stay mostly still; keep gaze and support relationships.

## Shot grammar

| Camera movement | What it expresses | Suitable content |
|---|---|---|
| Slow push on held pose | Emotion clarifying gradually | person, resolve, discovery |
| Multilayer lateral track | Environment and travel | travel, city, vehicle |
| Fixed camera waits for action to enter | Action's direction and weight | entrance, collision, comedy |
| Pull from environment detail to wide shot | Place and atmosphere | world intro, transition |

## Sound palette

Tier 1 can use FM bass, synth-string pad, drums, and short-noise action sounds; need electric guitar, real drums, or orchestra: tier 2 Tone.js with licensed samples. Action sounds emphasize prep and landing; don't voice every in-between frame. With voiceover or dialogue, melody and whooshes give way.

Groove and harmony (examples, not limited to): driving pop rhythm, warm everyday harmony, or sparse bass-supported suspense atmosphere. Era feel can come from timbre; no need to borrow familiar works' melodies.

## Native techniques

- Hold one strong pose, letting only local parts and camera continue moving: suited to emotion and character establishment (classic).
- Fast action compressed into one smear frame, then lands on a clear result pose: suited to speed and power.
- Foreground photo layer sweeps past, cutting to the next background painting: suited to travel and space transition.
- Light switch drives the character's hard-edge shadow reshaping as a whole: suited to state change and dramatic turning point.
- Effect shapes leave the next shot's main outline as they dissipate: suited to energy, aftermath, intro connection.

## Variation space

- Structure: build cause and result around one action; wait for a change in the environment; string the journey along several held poses.
- Opening: character already in action prep; first look at an unusual background detail; start from a still life's light change.
- Ending: stop on a lingering pose; after action completes, return to a quiet background; character leaves, leaving a space that has changed.

## Pitfalls

- Grain very old but motion looks like smooth web tween: rearrange key poses and holds.
- Character and background equally dense: lower character color-layer complexity, let background carry environment information.
- Only a whole character sprite translated: at least design changes in center of gravity, orientation, and contact points.
- Shadow jumps to an unrelated position every frame: design blocks from volume and light direction.
- Held frames become double ghosts after motion blur: reduce sub-frames; clarify which layers need stepping.
- Impact frames flash white too often: reduce frequency and brightness change; let the action itself carry the impact.
- Default to familiar characters and scenes: repaint subject and environment; borrow only the medium's grammar.
