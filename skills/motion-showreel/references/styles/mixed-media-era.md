# Mixed-Media Era (mixed-media-era)

> Each era and each stage switches to a different medium to draw: pixels, vector, shader, 3D, hand-drawn... then one thread strings them together into one piece.
> References (learn the grammar only): publicly circulated code-version "history of video games" short film (Canvas pixels + CRT shader + Three.js 3D + scored music), documentary opening titles on media history. Do not copy specific works.

## Essence / What It Is Not
- Essence: **the medium itself is the content**: whichever era the piece is about, use that era's visual technology; the switch between segments is a "medium upgrade"; **there is one thread running through the whole piece** (the same protagonist, the same transition, the development of the same score).
- Not: a template collection randomly mixing several styles. Without that thread it falls apart.

## Recognition Signals: Pick 2–3 per Piece
| Signal | What It Looks Like | Suited Themes |
|---|---|---|
| Cave painting, mural | Ochre handprints, line engraving, peeling wall | Origin, antiquity |
| Print | Movable type, newspaper halftone, stencil color separation | Publishing, information, 19th–20th century |
| Film | Grain, scratches, flicker, black-and-white or faded color | Cinema, memory |
| Hand-drawn cel | 12fps line art and flat fills | Animation, childhood |
| CRT and videotape | Scanlines, tracking noise, OSD text | 1980s–90s, TV |
| Pixels | Small canvas, fixed palette, stepping | Games, early computers |
| Terminal characters | Monospace characters, green or amber screen | Computers, early internet |
| Flat vector | Clean geometry and flat fills | Mobile internet, modern |
| 3D render | Light, material, spatial camera | Recent years, future |
| Shader / generative | Noise field, particles, liquid | Algorithm, AI, future |
| Paper craft and physical objects | Paper cut, clay, handmade texture | Handmade, personal history |

Rules:
- Pick 2–3 per piece, at least one of which does not appear in the "most cliché version" below.
- Select signals from the theme; do not use them all in order.
- Choose media from the theme's real history: publishing history may go from movable type to screen; music may go from record sleeve to streaming interface; a person may go from childhood doodles to the screen at work.
- Choose a thread to run through, at least one: the same protagonist, the same composition skeleton, the same transition grammar, the same score whose instrumentation upgrades segment by segment.

## The Most Cliché Version of This Style
- Visuals: game-history route: pixels → 16-bit → low-poly 3D → modern render, strictly chronological, at the end all era frames assemble into a wall then retract into a logo.
- Sound: chiptune → synthesizer → orchestra, upgrading segment by segment.
- In the brief's style field, state which clichés this piece breaks down, or why it deliberately keeps them (e.g., the user explicitly wants the classic version). When keeping them, spend the effort on composition, camera, pacing, or one unexpected memorable detail.

## Fit
- Uses: historical retrospectives, portfolio, product evolution history, brand anniversaries. Runtime often fairly long (60 seconds–2 minutes); beyond 60 seconds, produce and check segment by segment.
- Content: game history, internet history, technology evolution, brand history, personal growth.

## Technical Approach
One page, multiple segment renderers (one function per segment, each using Canvas / WebGL / Three.js), scheduled by segment timings in `timeline.js`; share one camera abstraction and one set of transition functions. Slow segments (3D, shader) are tested and re-rendered separately with `--start --duration`. Technical points for each segment refer to the corresponding style file (`pixel-game.md`, `crt-vhs.md`, `glass-material.md`, etc.), but color and typography must serve the piece's main thread.

## Material and Rendering
- Each segment respects the real limits of that era's medium (pixel segment truly uses only 16 colors, CRT segment truly has scanlines); this is where credibility comes from.
- The main-thread element (e.g., a protagonist symbol, a light point, a title glyph) is redrawn in each medium in that medium's own way: pixel version, vector version, 3D version... the audience instantly knows "it's still the same one". **The main-thread element must also go through that medium's material treatment** (pixelation, scanlines, paper texture, brush strokes); if only the background switches to a new medium and the protagonist stays the original vector graphic, it looks pasted on.
- **Composition skeleton fixed**: positions of protagonist, horizon line, title, counter align to the same set of coordinates in every segment (written as one constant in code, each segment reads from it). The skeleton stays still, so the audience can clearly see what changes is the medium; transitions may also grow out of these fixed objects. Segments that change composition are deliberate exceptions, written into the storyboard.
- Year / label title cards use a unified layout (consistent across the piece), this is another thread.

## Color Palette
The values below are examples; follow the idea, do not copy them verbatim.
- Each segment uses that medium's typical palette, but one fixed accent color runs through the whole piece (e.g., the main-thread element is always the same color).
- Title card colors are unified across the piece.
- Derivation: each segment uses that medium's typical palette, one fixed accent runs through the whole piece (the main-thread element is always this color), from the brand; title card colors unified across the piece.

## Typography
- Title cards: one font throughout the piece (e.g., monospace for the year).
- Within segments: fonts of that era may be used (pixel font, 1980s bold slanted, modern sans).

## Motion
- Each segment follows its medium's motion rules (pixel segment stepping, 3D segment smooth, hand-drawn segment 12fps); this is the medium's "voice".
- **The thread runs on whole-piece time**: the protagonist's action and the counter (year) values are decided only by the piece-wide t, not restarted on segment change. This way poses match on both sides of the transition, and the audience sees the same instant in a new medium; if each segment replays the action from the start on its own segment time, what they see is the same action repeated five times. Only performance exclusive to a given segment uses segment-local time. When the counter crosses a transition, the old and new layers show the same rolling number, each in its own font, switching at the transition midpoint, not stacked together.
- Transition is the "upgrade": picture resolution suddenly increases; the 2D plane falls backward into a 3D ground; pixel blocks refine into vectors. What the transition looks like is decided by how the **next** medium appears (section 5 of craft.md), the reveal frame lands on the bar line; the piece's transition grammar must be unified.
- Rhythm may accelerate all the way: BPM unchanged, beats per segment decreasing, the last segment stretched long (section 2 "acceleration" of craft.md).

## How the Picture Comes Alive
- When each segment holds, the main-thread element makes one continuous action, plus 2–3 small loops native to that era's medium: pixel segment HUD blinking, question-mark block bouncing; CRT segment rolling interference bar; film segment scratches and flicker; 3D segment ambient light slowly turning.
- When there is no transition to borrow before the first segment, let the picture "draw itself": pixels lighting up row by row, vector lines traced stroke by stroke, color separations falling plate by plate.

## Camera Grammar
| Camera Movement | Expresses | Suited Content |
|---|---|---|
| Push in to a screen entering the next era | Crossing time | Section switch |
| 2D → 3D camera rising | Dimension upgrade | Major technology leap |
| Pull back to see all eras side by side | Retrospective | Ending |

## Sound Palette
**The score also upgrades with the era**: opening chiptune (square wave, noise), middle adding synth pad and drum machine, later adding sampled instruments and large reverb (Tier 2: piano, wide space); at the climax all elements come together. One piece runs through the whole film with instrumentation upgrading segment by segment; this is the strongest thread. BPM fixed or rising slowly throughout.

Groove and harmony (examples, not exhaustive): BPM fixed across the piece, groove changing with era (chiptune straight beat → 1980s gated snare → breakbeat → modern half-time); medium feel removed segment by segment via the bus's `crush` (chiptune) and `wow` (tape), the last segment clean and wide. A short three-to-four-note motif runs through the whole piece, each segment taking on that era's representative timbre and transposing with the chord; this reads more like "one film" than writing a new tune per segment. When the picture is decided first and segment lengths are irregular, fine-tune speed segment by segment so boundaries land on the first beat of the bar (section 8 of sound.md).

## Native Techniques
- Resolution jump: pixel art suddenly becomes HD, same composition. Suits technology progress.
- The same protagonist reborn in each medium: suits evolution, growth.
- At the end all era frames assemble into a wall, then retract into one logo: suits retrospective and ending.

## Variation Space
- Structure: chronological; reverse chronology (today back to the beginning); the same action once in each of 6 eras; the same room or street corner unmoving, only the medium changing; the protagonist walks left to right, switching era across a boundary (long handscroll).
- No lower limit on era count: 3 eras works too; what must hold is skeleton unchanged, medium changing.
- Opening: one pixel dot; an old machine powering on sound; the first picture drawing itself.
- Ending: leave a small gag or performance for the main-thread element; the earlier part is "watching", the last seconds make people smile or pause, then the end card.
- Ending: return to the original pixel dot (bookend); today's picture pulls back, revealing it was also just one frame in some future screen.

## Pitfalls
- No running thread, it becomes a style platter.
- Replaying actions on segment-local time: poses don't match across transitions, the audience can count how many times the protagonist did the same thing.
- Only the background switched, the main-thread element missing the new medium's material treatment, looking like a sticker.
- Signature transition too short: a complex shape can't be read in 0.3 seconds; give at least 0.45 seconds, check with `strip --at`.
- Every segment overstuffed, runtime and render time out of control: 8–20 seconds per segment, make a low-res rough cut first to confirm overall rhythm.
- Historical errors: verify years, names, originators; what is uncertain, do not write; list it for the user to confirm.
