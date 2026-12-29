# Kinetic Brutalist Typography (kinetic-brutalist)

> Type is the picture itself: oversized type bleeding off-frame, hard cuts, high contrast, hard-hitting rhythm, like a poster repeatedly torn off and reattached.
> References (learn the grammar only): editorial design from the Bloomberg Businessweek cover era, neo-brutalist web pages, big-type festival posters, strong-rhythm opening titles after Saul Bass. Do not copy specific covers or font files.

## Essence / What It Is Not
- Essence: **extreme size** (one word filling or even overflowing the frame), **extremely fast switching** (switch every half beat), **extremely high contrast** (black and white plus one glaring color); the layout is deliberately "uncomfortable", but every frame is designed.
- Not: chaotic random layout; nor a template lyric video bouncing everywhere.

## Recognition Signals: Pick 2–3 per Piece
| Signal | What It Looks Like | Suited Themes |
|---|---|---|
| Bleeding giant type | One word so large it is cropped by the frame edge | Slogan, attitude |
| Inverted overlay | Color inverts where the type sweeps past (difference) | Right/wrong, front/back, contrast |
| Outline and solid alternating | Same word hollow and solid swapping back and forth | Rhythm, repetition |
| Bold structural bars and frames | Black bars, thick underlines, thick borders slicing the frame | Editorial feel, emphasis |
| Type sliced and offset | One word cut in two, offset then closed | Breaking, reshaping |
| One-word-per-screen hard cut | One word per half beat, no transition | Fast beat sync |
| Repeat tiling | The same word filling a whole screen | Earworm, emphasis, group |
| Stretched type | Type widened horizontally or squashed into a bar | Tension, speed |
| Raw web elements | System font, link blue, cursor, unstyled buttons | Internet, developer, anti-design |
| Warning stripes and tape | Yellow-black diagonal stripes, packing tape across the frame | Warning, construction, prohibition |

Rules:
- Pick 2–3 per piece, at least one of which does not appear in the "most cliché version" below.
- Select signals from the theme; do not use them all in order.

## The Most Cliché Version of This Style
- Visuals: white type on black or neon yellow, Anton / Bebas all uppercase, one word per beat, inverted flash on every downbeat, a giant period at the end.
- Sound: one hit on each word landing, trap roll hi-hats.
- In the brief's style field, state which clichés this piece breaks down, or why it deliberately keeps them (e.g., the user explicitly wants the classic version). When keeping them, spend the effort on composition, camera, pacing, or one unexpected memorable detail.

## Fit
- Uses: quote beat cuts, portfolio, opening and climax of promos, event previews.
- Content: themes with a clear attitude needing energy; music, streetwear, slogans, contrast.

## Technical Approach
Canvas 2D (`fillText` + transforms + composite mode) or DOM. Motion is fast; 60fps recommended; hard cuts themselves need no motion blur; quick slides use `--subframes 2`.

## Material and Rendering
- Type pressed beyond the frame edge (bleed), line spacing compressed to 0.8–0.9, type may be cut in half by a color block.
- Use `globalCompositeOperation = 'difference'` for inverted overlay: color inverts where the type sweeps past.
- Structural elements like thick black bars, thick borders, and thick underlines may appear, but no decorative shadows.
- Occasionally alternate outline (hollow) and solid type.

## Color Palette
The values below are examples; follow the idea, do not copy them verbatim.
- White `#FFFFFF` / Black `#000000` / Neon yellow `#E8FF00`
- Black `#0A0A0A` / White `#F4F4F4` / Warning red `#FF2A1F`
- Pink `#FF4FD8` base / Black type / White type (inverted only at the drop)
- Rule: at most two colors per screen; inversion may serve as a beat, flipping once per downbeat.
- Derivation: beyond black and white, at most one glaring color, from the theme (use the brand color if it can glare); neon yellow is the most common. The whole piece may also use only two non-black-and-white colors.

## Typography
- Extra-bold or extra-condensed display fonts: Anton, Archivo Black, Bebas Neue, Big Shoulders Display, Unbounded (OFL); for Chinese, use Source Han Sans Heavy or ZCOOL QingHei.
- All uppercase, tracking tightened to −4%; one word per screen, or one word filling the whole screen.

## Motion
- Rhythm driven: words appear on hard cuts at beat points, at most a 2–4 frame anticipatory move (e.g., from 110% shrink to 100%).
- Large displacement uses `whip` easing, completed in 3–6 frames; on stop, add 1–2 frames of screen shake.
- Occasionally use one slow-motion or still for contrast, making the next hit harder.

## How the Picture Comes Alive
- Once the word lands, leave no dead space: variable-font weight or width micro-shakes to eighth notes; background color blocks rotate on the beat; the solid type behind the outline type aligns one or two frames late.
- When a deliberate hold is used as a contrast device, truly hold it, write it into `HOLDS`, and add no small motions.

## Camera Grammar
| Camera Movement | Expresses | Suited Content |
|---|---|---|
| Hard push in to one letter | Impact, entering | Section switch, drop |
| Whip pan to the next word | Speed | Continuous slogans |
| 90° / 180° hard turn | Flipping viewpoint | Contrast, rhetorical question |
| Fixed + inverted flash | Striking | Downbeat, emphasis |

## Sound Palette
Heavy drum kit (kick, clap, snare with increased drive), short glitch, hit, one per word landing. BPM 120–150. If the user provided a track, sync strictly to the beat.

Groove and harmony (examples, not exhaustive): breakbeat, half-time, trap roll, or an unstable 7/8; Phrygian, tone clusters, or root + fifth only; alternatively strip down for contrast (after a full-screen barrage, one word, one sound left). The drum bus may use `crush: 10` and raise `drive`.

## Native Techniques
- One word enlarged off-frame, its strokes containing the next word: suits consecutive slogans.
- Inverted erase: suits "right / wrong", "before / after".
- Type cut in two, offset, then closed: suits "breaking" and "reshaping" themes.

## Variation Space
- Structure: one sentence split into 16 half beats; a pair of antonyms colliding; the same word in 8 layouts.
- Opening: the first letter slams down on a black screen; one letter enlarges to fill the frame before the whole word appears.
- Ending: the last word holds 2 seconds, everything around cleared; the picture covered by a giant period.

## Pitfalls
- Type cut too fast to read: speed up the rhythm by cutting word count, each word stays at least 0.4–0.5 seconds, key sentences hold until readable.
- Every screen equally hard means nothing is hard: there must be a place to slow down.
- Chinese font not subsetted, rendering as boxes at display time.
