# Ink Wash (ink-wash)

> Ink blooming on rice paper: thick and thin, dry and wet, flying white and blank space; one stroke lands, landscape appears on its own.
> References (learn the grammar only): the brush-and-ink language of Chinese ink painting (thickness, dryness, texture stroke, blank space), ink-wash animation's bleed transitions. Do not copy specific paintings.

## Essence / What It Is Not
- Essence: **ink diffusion** (wet edge, bleed, fading out), **flying white of the brushstroke** (dry-brush breaks), **large areas of blank space**; using only ink tones, with an occasional touch of vermilion (seal, dot accent).
- Not: grayscale-gradient vector graphics; nor an ordinary PPT with a calligraphy font added.

## Recognition Signals: Pick 2–3 per Piece
| Signal | What It Looks Like | Suited Themes |
|---|---|---|
| Ink bleed | Wet edge, spreading, fading out | Origin, emotion |
| Flying white | Dry-brush breaks | Strength, speed |
| Large blank space | Over half the picture is paper | Mood, restraint |
| Landscape handscroll | Distant mountains and near water unfolding horizontally | Journey, time |
| Calligraphy | Characters written stroke by stroke | Title, culture |
| Vermilion seal | Small square seal, irregular edge | Signature, approval |
| Gongbi line drawing | Fine even lines tracing outlines | Refined, artifact |
| Splash ink | Large masses of ink splashed, shape uncontrolled | Burst, freedom |
| Ink-wash animals | Shrimp, fish, horse, bird drawn in a few strokes | Life, liveliness |
| Mist and smoke | A pale-ink mist band crossing the frame | Space, mystery |
| Ink in water | A drop of ink curling in clear water | Modern, experimental |

Rules:
- Pick 2–3 per piece, at least one of which does not appear in the "most cliché version" below.
- Select signals from the theme; do not use them all in order.
- Ink behavior (diffusion, thickness, wet edge) is this medium's material and is always present; signals choose what to emphasize and what to paint.

## The Most Cliché Version of This Style
- Visuals: a drop of ink falling and bleeding into distant mountains, guqin music starts, a title written in one stroke, a vermilion seal stamped at the end.
- Sound: guqin plucks, xiao flute, water drops, heavy reverb.
- In the brief's style field, state which clichés this piece breaks down, or why it deliberately keeps them (e.g., the user explicitly wants the classic version). When keeping them, spend the effort on composition, camera, pacing, or one unexpected memorable detail.

## Fit
- Uses: opening titles, Logo interpretation, Eastern-themed promos, festivals, brand mood films.
- Content: culture, tea, poetry, traditional craft, Eastern-aesthetic brands, wuxia.

## Technical Approach
Canvas 2D self-written strokes + WebGL post-processing for diffusion and paper texture; or do it all in shaders (ink blot = SDF expanding over time + domain-warp noise for the rough edge, concentration attenuating with distance). Strokes: draw many circles with noise-radius along the path; fast areas show flying white (random skip), slow areas carry heavy ink. Bleeding uses t to control the spread radius; do not accumulate simulation frame by frame.

## Material and Rendering
- Rice paper: warm white, fiber texture, ink seeps faster along the fiber direction (perturb the edge with anisotropic noise).
- Ink: five tones (burnt, heavy, dense, light, clear), five lightness steps of the same hue. Wet edges darker.
- Flying white: dry-brush breaks; carve gaps out of the stroke with a noise threshold.
- Vermilion seal: small square, irregular edge, like truly stamped on.

## Color Palette
The values below are examples; follow the idea, do not copy them verbatim.
- Rice paper `#F3EEE2` / Burnt ink `#151412` / Light ink `#8A857B` / Clear ink `#C9C3B6` / Vermilion `#B8262A`
- Dark version: Deep ink `#16161A` base / White ink `#E8E2D4` (inverted, for night scenes)
- Rule: at most one vermilion spot per screen; blank space at least half the picture.
- Derivation: five ink tones (several lightness steps of one hue) plus paper color, at most one vermilion. You may also try the inverted dark version, pale color washes (indigo, ochre), or high contrast with burnt ink and paper only; rice paper plus vermilion seal is the most common combination.

## Typography
Calligraphy fonts (ZCOOL XiaoWei, LXGW WenKai, Source Han Serif for small text; confirm licensing for commercial calligraphy fonts); English uses an elegant serif (Cormorant, EB Garamond). Titles may be "written" with a stroke.

## Motion
- Slow: bleeding 1–3 seconds; one stroke 0.3–0.8 seconds; overall rhythm like breathing.
- The brush lifts and presses: heavy start, fast thin travel, returning tip on finish.
- Transition: ink drop falls and bleeds over the whole frame, then fades from the center to reveal the next shot.

## How the Picture Comes Alive
- The bleed edge still spreads extremely slowly; a wisp of smoke or mist band drifts across; a ripple on the water.
- Large blank space stays still throughout; what is alive occupies only a small part of the frame.

## Camera Grammar
| Camera Movement | Expresses | Suited Content |
|---|---|---|
| Handscroll pan | Time, journey (the way a handscroll is viewed) | Narrative, landscape |
| Slow push in to one stroke | Mood, detail | Memorable detail |
| Top-down view of an ink drop | Beginning | Opening |

## Sound Palette
Guqin, pipa, xiao flute timbres: `pluck` (bright low, damp high, close to guqin), slurred `lead` (sine, glide) mimicking the xiao; ethereal pad, water drops, wind (`ambience({ kind: 'wind' })`). Much blank space and silence. Reverb large (0.4–0.5).

Groove and harmony (examples, not exhaustive): beatless or very slow free rhythm; pentatonic modes (`scale(r, 'shang')`, `'zhi'`, `'yu'`, etc.), sustained drone; single line or sound effects lead. Water drops may use a high `mallet({ material: 'glock' })` or a fast-falling `pop`. No sidechain.

## Native Techniques
- A drop of ink falls and bleeds into mountains: suits opening and "origin" (classic, everyone thinks of it).
- Ink bleed transition: suits section switches.
- One stroke writing the logo / title, vermilion seal stamped at the end: suits the end card (classic).
- Splash ink bursting on the downbeat, the next picture appearing within the ink dots: suits the climax.
- Ink drop falling into clear water, curling ink forming characters: suits modern brands.

## Variation Space
- Structure: one handscroll viewed start to finish; one character completed stroke by stroke; four ink-tone changes across spring, summer, autumn, winter.
- Opening: a drop of ink on white paper; the shadow of a brush.
- Ending: seal falls; ink tone fades, leaving only blank space.

## Pitfalls
- Faking ink tone with a gray gradient: you need the "ink behaviors" of diffusion, wet edge, flying white.
- Too little blank space makes the picture full and cliché.
- Calligraphy font licensing: use only fonts confirmed commercially licensed.
