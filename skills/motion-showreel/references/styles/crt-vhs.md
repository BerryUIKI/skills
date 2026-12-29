# Retro TV / VHS (crt-vhs)

> CRT curvature, scanlines, phosphor dots, and halos; videotape tracking noise, color bleed, and jitter. The picture looks as if it is playing off an old television set.
> References (learn the grammar only): 1980s–90s TV station logos, videotape opening sequences, analog signal distortion. Do not copy specific station logos or program footage.

## Essence / What It Is Not
- Essence: the content (any style) is drawn first, then passed through a **physical model of an analog signal**: curvature distortion, scanlines, RGB phosphor dots, chromatic aberration, highlight bloom, occasional tracking bars, and signal jitter.
- Not: laying a scanline image flat over the picture; nor a heavy "cyber" glitch filter applied to every frame.

## Recognition Signals: Pick 2–3 per Piece
| Signal | What It Looks Like | Suited Themes |
|---|---|---|
| Scanlines and phosphor dots | Rows of scanlines, resolving into RGB phosphor dots up close | Screen feel, texture |
| Curvature distortion | Corners of the picture bend inward, edges darken | Old TV |
| Chromatic aberration and bleed | Red and blue channels offset, colors spill past edges | Analog signal |
| Tracking noise band | A horizontal interference bar slowly rolls across | Videotape, instability |
| On-screen OSD text | PLAY ▶, REC ●, timecode, channel number | Recording, archive |
| Channel-change snow | Snow noise locks onto a new picture after a few frames | Section switch |
| Power on/off line | The picture collapses to one bright line, then shrinks to a dot | Opening, ending |
| Fast-forward tear | Picture speeds up, tearing apart in horizontal slashes | Time passing |
| Test card and color bars | Color bars, test pattern, station corner bug | TV station, program |
| Physical videotape | Cassette case, handwritten label, inserted into VCR | Memories, home video |
| Fading and wear | Low saturation, shifted contrast, occasional dropped frames | Period feel, suspense |

Rules:
- Pick 2–3 per piece, at least one of which does not appear in the "most cliché version" below.
- Select signals from the theme; do not use them all in order.
- The signal layer is texture, the content is the protagonist: however many signals you use, the content must read clearly at a glance.

## The Most Cliché Version of This Style
- Visuals: heavy glitch throughout, magenta and cyan aberration, a "PLAY ▶" in the corner, color bars at the opening, collapsing to a dot on power-off at the end.
- Sound: synthwave with tape wobble, a TV hum on each cut.
- In the brief's style field, state which clichés this piece breaks down, or why it deliberately keeps them (e.g., the user explicitly wants the classic version). When keeping them, spend the effort on composition, camera, pacing, or one unexpected memorable detail.

## Fit
- Uses: opening titles, nostalgia-themed promos, vintage segments in a portfolio, Logo interpretation.
- Content: game history, media history, retro brands, music, suspense.

## Technical Approach
Draw content on Canvas → WebGL post-processing (add VHS effects to the template in section 12 of recipes.md). Implement post-processing in the shader: curvature, scanlines, phosphor dot grid, chromatic aberration, bloom (highlight blur then overlay), tracking noise (a horizontal noise band moving with t), color bleed (horizontal chroma blur). Render one frame first to confirm the shader works. Do not use `--grain` (grain is generated in the shader with a fixed per-frame seed).

## Material and Rendering
- Curvature: push `uv` outward by the square of the distance from center; corners darken, rounded black frame.
- Scanlines: modulate brightness with `sin(uv.y * rowCount * π)`, rowCount ≈ 1/2–1/3 of the picture height.
- Phosphor dots: alternately strengthen R/G/B by pixel column (very weak).
- VHS: horizontally blur chroma signal by 3–6px and shift it right 1–2px; a tracking noise band appears occasionally at top or bottom; overall horizontal jitter ±1px (low-frequency noise).
- On impact or cut: briefly strengthen aberration, drop frames, and roll the picture up or down once.

## Color Palette
The values below are examples; follow the idea, do not copy them verbatim.
- The content's own colors plus CRT characteristics: black is not pure black (`#0B0D0B`), white leans warm or cool.
- TV station style: Deep blue `#0A1A6B` / Bright yellow `#FFD400` / White / Magenta `#FF2E88`
- Horror / suspense: Gray-green `#1A2A22` / Pale `#C9D6C9` / Blood red `#B3001B`
- Derivation: the content's own colors go through CRT processing: black is not pure black, white leans warm or cool, saturation rises slightly and spills. TV station style, faded warm tones of home video, and gray-green surveillance footage all work; magenta plus cyan is the most common combination.

## Typography
Monospace or pixel fonts for OSD (on-screen display, e.g. PLAY ▶, timecode): VT323, Share Tech Mono; titles may use a bold 1980s slanted face (Righteous, Monoton, use sparingly).

## Motion
- Content moves in its own style; signal-layer effects are triggered by events (channel change, impact) or drift slowly.
- Channel-change transition: black screen → snow noise for 2–4 frames → new picture expands from a single bright line in the center (CRT power-on).

## How the Picture Comes Alive
- A rolling interference band creeps upward; the picture has a 1px sync jitter every few seconds; the REC dot or timecode blinks.
- Leave grain to `--grain`; do not draw noise dots frame by frame in the page.

## Camera Grammar
| Camera Movement | Expresses | Suited Content |
|---|---|---|
| Push in toward the screen, phosphor dots become visible | Entering the world inside the TV | Opening, transition |
| Pull back to reveal the TV casing (drawn in code) | "This is a recording" | Memory, ending |
| Channel change | Switching topic | Section switch |

## Sound Palette
Lo-fi: signal floor noise (`ambience({ kind: 'tape' })`, very light), channel-change `glitch` and click sounds, synth pad (with a little pitch wobble). Tier 1 synthesis suffices; you can add `lowpass: 6000` to the whole music bus to mimic tape frequency response.

Groove and harmony (examples, not exhaustive): straight-ahead 1980s–90s TV beat, or beatless signal drift; minor key, Dorian, chromatic descent; the whole piece can change key on channel change. The medium feel comes from `wow: 0.3–0.6` on the music bus + `lowpass: 6000`.

## Native Techniques
- CRT power on / off (bright line expanding / contracting to a dot): suits opening and ending.
- Channel change: suits multiple sections, era switches.
- Fast-forward videotape (picture speeding up + horizontal tear): suits time passing.

## Variation Space
- Structure: one TV cycling through 6 channels; a videotape from start to finish; the opening sequence of one program.
- Opening: snowy screen → signal lock; a "PLAY ▶" on a black screen.
- Ending: power-off contracting to a light point; the picture rests on a paused video frame with the OSD blinking.

## Pitfalls
- Effects too heavy to read the content: the signal layer is texture, not the protagonist.
- Per-frame random noise turning into a muddy mess after encoding: use a fixed per-frame seed for noise, and noise bands must have structure.
- Shaders are very slow under software rendering: measure per-frame cost first.
