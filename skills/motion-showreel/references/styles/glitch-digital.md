# Digital Glitch (glitch-digital)

> A digital signal has gone wrong: pixels stretched, data blocks offset, compression artifacts bleeding, text garbled and rearranged. The picture looks like a data stream crashing and being repaired at the same time.
> References (learn the grammar only): glitch art, databending and datamosh works, pixel sorting, deconstructivist graphic design, the visuals of electronic music. Do not copy specific works.

## Essence / What It Is Not
- Essence: **errors of the digital medium itself**. Glitch arises from the physical laws of digital signals: compression blocks, encoding misalignment, bit flips, memory read errors; the glitch has structure and rhythm, lands on the beat, and the error itself tells the content (being invaded, being rewritten, being upgraded).
- Not: analog TV scanlines and videotape noise (that is `crt-vhs`); nor a "cyber" filter randomly jittering every frame.

## Recognition Signals: Pick 2–3 per Piece
| Signal | What It Looks Like | Suited Themes |
|---|---|---|
| Block offset | Picture sliced into horizontal strips or squares, each shifted sideways | Impact, invasion |
| Pixel sorting | A region's pixels pulled into strips by brightness | Melting, flowing, artistic |
| Compression artifacts | 8×8 mosaic blocks, color-quantized bands | Low quality, data corruption |
| Datamosh | Previous shot's motion drags the next shot's picture along | Transition, memory lapse |
| RGB channel split | Three channels offset separately, hard edges, not blurred aberration | Impact, digital |
| Garbled rearranged text | Characters jump randomly, finally settling into the correct word | Decode, reveal, title |
| Bit pattern | 0s and 1s, hex, memory dump covering the background | Low level, code, hacker |
| Dead pixels | A few fixed bright dots or bad rows | Screen, imperfection |
| Bent data color | Unnatural high-saturation color blocks and inverted colors | Psychedelic, music |
| Deconstructed layout | Text cut, rotated, overprinted, grid deliberately broken | Rebellion, attitude |
| Loading and rebuild | Picture clears stepwise from low resolution, or rebuilds row by row | Repair, upgrade |

Rules:
- Pick 2–3 per piece, at least one of which does not appear in the "most cliché version" below.
- Select signals from the theme; do not use them all in order.
- Glitch is an event, not a background texture: the picture is clean most of the time; glitches appear only on downbeats, transitions, or keywords, lasting a few frames to half a second each time.

## The Most Cliché Version of This Style
- Visuals: black base, magenta-cyan aberration jittering throughout, random horizontal strip offsets, text constantly garbled, "ERROR" and hex everywhere.
- Sound: nonstop bitcrush noise and random electronic beeps.
- In the brief's style field, state which clichés this piece breaks down, or why it deliberately keeps them (e.g., the user explicitly wants the classic version). When keeping them, spend the effort on composition, camera, pacing, or one unexpected memorable detail.

## Fit
- Uses: opening titles, quote beat cuts, electronic music visuals, "rebuild / upgrade" segments in product launches, portfolio climaxes.
- Content: cybersecurity, AI, developer tools, electronic music, games, streetwear brands, "breaking the rules" themes.
- Not suited: themes needing trust or warmth; passages where text must be read for a long time (glitch interferes with reading).

## Technical Approach
Draw content first on Canvas 2D (the clean version), then glitch with WebGL post-processing: block offset picks a random offset by `floor(uv.y * rows)`; RGB split samples the three channels separately; pixel sorting sorts selected region by brightness on CPU (keep the region small, otherwise slow); compression artifacts use average color of 8×8 blocks plus quantization. All randomness uses `hash(blockIndex, floor(t * fps))`; glitch intensity is driven by timeline events, do not randomly toggle on and off per frame.

## Material and Rendering
- Block offset: strip heights vary (4–60px), offset changes with intensity, occasionally one strip is entirely replaced by content from the previous frame or next shot.
- RGB split: hard edges, whole-pixel offsets (2–12px), no blur.
- Pixel sorting: select pixels within a brightness range, sort by column or row, pull out strips.
- Garble: characters jump from a character set (A–Z, 0–9, symbols, block characters), jump frequency gradually decreasing, finally settling character by character into the correct word.
- Rebuild: picture starts as a 16×9 mosaic, clearing in 2× steps, or "decodes" row by row from top to bottom.

## Color Palette
The values below are examples; follow the idea, do not copy them verbatim.
- Black and white plus one error color: Black `#0A0A0A` / White `#F2F2F2` / Error red `#FF2A2A`
- Data neon: Near-black `#0B0C10` / Neon green `#39FF14` / Magenta `#FF00A8` / Electric blue `#00B3FF`
- Light deconstructed: Paper white `#EDEDE8` / Ink `#111` / Neon orange `#FF6A00`
- Derivation: the clean state uses the brand or theme colors; the "error color" appears only during glitch (primary colors from channel split, inverted colors, high saturation). Magenta plus cyan aberration is the most common combination; a single error color or light-background black-text glitch is also powerful.

## Typography
Monospace for data and garble (JetBrains Mono, IBM Plex Mono, Space Mono); titles use bold grotesque or condensed (Archivo Black, Space Grotesk, Anton), may be cut, offset, and overprinted.

## Motion
- Glitch is instantaneous: a strong glitch for 2–8 frames on the downbeat, then quickly recovering to clean.
- Recovering to clean is itself an action: offset blocks return to place with `snap`, channels close with a very fast spring `{4, 0.9}`.
- Garbled text settles left to right, each character 30–60 ms.
- Occasionally use a "freeze + stuck frame": the picture rests on one frame repeated 3–4 times before continuing.

## How the Picture Comes Alive
- Mostly clean in normal state: leave only one or two dead pixels, one extremely thin offset line blinking occasionally.
- Background bit pattern or hex scrolls slowly, very low brightness.
- Reserve big glitches for downbeats; the less it moves normally, the more impactful the glitch.

## Camera Grammar
| Camera Movement | Expresses | Suited Content |
|---|---|---|
| Hard cut plus two frames of glitch | Impact, switch | Beat sync |
| Push in to mosaic blocks, the next shot lies inside them | Entering the data interior | Transition |
| Picture "stucks" then jumps to next shot | Interruption, accident | Reversal |
| Datamosh drag transition | Memory, chaos | Section switch |
| Pull out clearing step by step | Repair, reveal | End card |

## Sound Palette
`glitch`, `blip`, short `noise` bursts, synced to the frames of on-screen glitch; music uses the bus's `crush` (4–8 bit) suddenly intensifying during glitch, clean otherwise; `kick` and `snare` may add drive. Tier 1 synthesis suits well.

Groove and harmony (examples, not exhaustive): IDM breakbeats, breakcore, or a clean four-on-the-floor interrupted by glitch ("stuck tape" style repeated slices: the same short audio segment repeated 3–4 times); tone clusters, whole-tone scale, Phrygian; alternatively a whole piece of quiet ambience with harsh digital noise appearing only during glitch. Audio glitch and visual glitch must be on the same frame.

## Native Techniques
- Garbled rearrangement settling into a title: suits opening titles and end cards ("decoding").
- Picture collapsing into mosaic, rebuilding the next shot from the mosaic: suits "upgrade" and "rebuild".
- Datamosh: previous shot's motion dragging the next shot's pixels: suits transitions and memory lapses.
- Pixel sorting "melting" the picture into flowing strips: suits flowing away, dissolution.
- Nonstop aberration plus horizontal strip jitter: the classic, the most cliché kind.

## Variation Space
- Structure: a system invaded → crashes → repaired; one image compressed layer by layer beyond recognition then restored; one sentence swallowed by garble then rescued character by character.
- Opening: clean picture suddenly stuck for two frames; a line of garble settles into the first word on a black screen.
- Ending: all glitches gather, the picture turns unusually clean, logo freezes; one more glitch flashes on the last frame.

## Pitfalls
- Nonstop glitch tires the eyes and hides the content: glitch is an event, keep it clean otherwise.
- Per-frame randomness turning into a muddy mess and huge file after encoding: fix the seed by frame number, glitch regions must have structure.
- RGB split made into blurred aberration: digital glitch has hard edges and whole pixels.
- Photosensitivity: large-area high-frequency flashing (full-screen bright-dark alternation more than 3 times per second) may cause discomfort; avoid continuous full-screen white flashes.
- Text illegible during glitch: after the glitch, key text must stay clean long enough to read.
