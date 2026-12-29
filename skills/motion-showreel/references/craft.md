# Standout techniques library

This file answers one question: **why do some code videos make people go "wow", while others merely "move"?**

> What follows are **default practices**, not rules every piece must obey. The chosen style (`styles/<slug>.md`) and content take priority: Swiss editorial doesn't use recoil springs, generative abstract can hold a fixed camera and steady rotation, and quiet pieces naturally change less. The only global bottom lines are those in SKILL.md. Content comes from teardowns of code videos circulated publicly after Opus 5.5 (motion reels, UI morphs, game-history shorts, product promos, pixel animation, etc.) plus common motion-design industry methods.

TOC:
1. Standout formula
2. Rhythm structure: duration templates
3. Change density and breathing
4. Motion quality
5. Transition grammar
6. Camera
7. Kinetic typography
8. Color
9. Texture layers
10. Signature moment menu
11. Forbidden list: AI default clichés and alternatives

---

## Continuous narrative: let content happen in the frame

Applies to explainers, product demos, and narrative pieces; Logo, kinetic typography, loops, and deliberately static styles follow their own grammar. The style library only decides the visual language, not each segment's story or layout.

Resolve the following in the storyboard before choosing transitions and effects:

- **Change**: what change should the audience understand in this segment? Present it through movement, morphing, combination, splitting, relationship, or count change of objects; text names and explains it, avoid only title-card page turns.
- **Continuity**: which subject, position, direction, or graphic relation does the next shot inherit from the previous? Keep object identity and spatial cues when the scene needs them; don't clear the stage and re-pose every sentence.
- **Motion**: the main action has cause, process, and result. Trajectories continuing across sentences or shots use unified time and do not restart animation; at seams check whether position, scale, direction, or speed jump unexpectedly. Where contact or release is involved, also check whether contact point, outline, and rotation connect. Natural pauses may settle; the whole film need not drift at a steady speed.
- **Sync**: a key change, its shot, and the SFX reference the same event. Voiceover segments are only anchors, not a shot list; word-level events need real word times or manual anchors, and when missing explicitly degrade to segment level.

Schematic data, physical analogies, or mechanism animations must stay faithful to the user's content; do not borrow themes, characters, copy, colors, or scenes from reference work. Where facts are involved, graphics must not imply conclusions the draft doesn't contain.

For projects centered on continuous action, deliver a 6–10 second action preview along with still frames when confirming style (for pieces shorter than 6 s, use the whole film); in production, preview with sound using the same `render(t)`, checking actual change, subject continuity, and rhythm. Frame sampling for composition, continuous sample for motion — both are viewed. Temporarily hiding subtitles to check whether the object's behavior is still understandable helps spot the text-page-turn problem; this is an explainer review method only, not forced on kinetic typography or static styles.

**Don't fill blank space with pseudo-motion**: background noise, particles, breathing glow, and aimless push-ins can't replace information development; adding blur or 60fps doesn't fix a static card carousel. Fix the storyboard and object states first, then tune easing, follow-through, motion blur, and frame rate.

## 1. The standout formula

**The ceiling comes from benchmarks, not rules.** Before writing, pick 1–2 benchmark works for this piece and write what to learn and what not to (SKILL.md step 2). The formulas and techniques below are tools to land the benchmark level in code.

The audience gives you 1 second in the feed. What keeps them is **unexpected but reasonable** motion. Broken down, it usually has four factors (weights vary by style; density can be low in quiet styles):

| Multiplier | Looks like 0 | Looks like 10 |
|---|---|---|
| Change density | One frame held 3 s, elements fading in slowly | Something morphs, enters, or switches every beat; the eye always has something to do |
| Motion quality | Steady pan, all elements appear at once | Spring settle, anticipation, overshoot, staggered follow-through, motion blur on fast moves |
| Signature moment | Every segment about the same intensity | One instant makes people rewind: "how was that done?" |
| Audio-picture sync | Music and picture going their own ways | Hits, cut points, downbeats, SFX all on the same frame |

**Unity is the hidden fifth factor**: however many techniques, as long as color, type, and motion character stay consistent, it reads as "one piece"; once inconsistent, it becomes a "template collection".

---

## 2. Rhythm structure: duration templates

For music-led pieces without voiceover, set BPM first, then place structure on bars. At 120 BPM 1 beat = 0.5 s, 1 bar = 2 s; at 128 BPM 1 bar = 1.875 s. With voiceover, semantic actions and real times come first, music supports the narration; the bar templates below don't constrain voiceover shots.

### 15 seconds (8 bars @ 128 BPM ≈ 15 s, or 8 bars @ 120 BPM = 16 s)

| Bar | Segment | What to do |
|---|---|---|
| 1 | **Hook** | Moving from frame 0. A strong graphic action (dots burst into lines, type slams into frame, shape morphs) |
| 2–3 | **Build** | Visual system debuts: palette, type, motion character. One change per beat |
| 4–5 | **Acceleration** | Cut points denser (per beat → per half beat), camera starts pushing in, elements multiply |
| End of 5 | **Inhale** | Last beat empty or slowed (riser rises, picture shrinks to a point or holds) |
| 6–7 | **Drop / signature moment** | Strongest hit of the film: inversion, impact, hard camera push, particles forming type, big morph |
| 8 | **Closing** | Hold on logo or a sentence, or seamless return to frame 0 |

### 6 seconds (Logo sting / social bumper)
Anticipation (0–1 s) → burst (1–2.5 s) → formation (2.5–4.5 s) → hold (4.5–6 s). One single idea for the whole piece.

### 30 seconds (16 bars @ 128 BPM)
Hook (1 bar) → first segment (4 bars) → mini-climax (1 bar) → second segment (different visual approach, 4 bars) → inhale (1 bar) → Drop (3 bars) → closing (2 bars). There must be **two different speeds**; one speed throughout 30 s tires the viewer.

### Acceleration: segments shorten, speed stays
To make the piece feel increasingly urgent, don't raise BPM. BPM fixed, each segment occupies fewer beats than the last, e.g. 6 → 4 → 4 → 3 → 2 → 1 → 1 (unit eighth note or beat), last segment lengthened to leave room for closing or punchline. Transition duration and counter roll length shrink too. Music stays one speed from start to end, yet the listening and viewing feel tighten throughout. Method: first list desired per-segment durations, round to the grid, then adjust overall into a regular descending sequence. Run `inspect.mjs grid` on a reference piece; the `segment lengths in steps` line in the output is its segment-length sequence.

### Loop (4–12 s)
No opening or ending; last frame = first frame (same position, speed, direction). Structure is "one full breath": gather → scatter → gather.

---

## 3. Change density and breathing

- **Fast-paced uses (reel, promo short)**: by default one visible change every 0.5–1 beat; strongly narrative or quiet styles can relax to every 1–2 bars. A segment over 1 s with no design intent and completely still is an "empty shot". `inspect.mjs motion` finds it.
- **Changes have sizes**: downbeats take big changes (cut, morph, inversion), beat points medium changes (element entry, displacement), eighth / sixteenth notes micro changes (flicker, small jitter, counter digit jump). Layer the three sizes so the picture has depth rather than being continuously "noisy".
- **Breathing is a deliberate designed exception**: the half-beat to one beat blank before the drop, a slow-mo after the signature moment, all make the next hit stronger. A piece without breathing sounds like maximum volume always on.
- **Highlight one thing at a time**: at most one main motion per instant; other elements are either still or following. Motion the eye can't follow equals no motion.
- **Still shots can still be alive**: keep necessary motion while the main process develops; add a small amount of material or state loop when style needs it, one amplitude notch below the main action. Loops must serve a purpose; don't add drifting, light spots, or noise to fill a motion metric. Each style file's "how the picture stays alive" is a reference; quiet styles allow stillness, declare intent in `HOLDS`.
- **Measure it**: `inspect.mjs motion` (also carried by `qa`) reports per shot the proportion of picture change, still frame-step ratio, and sudden jumps. Numbers are only clues: Swiss editorial closing is naturally still, pixel style naturally alternates moving/holding frames.

---

## 4. Motion quality

### 4.1 Springs and easing (default)
By default, size, position, and corner-radius changes use closed-form springs (`spring` / `springTo` in `motion.js`); once set, the params are this piece's "motion character":

| Use | Feel | `{ freq, damp }` |
|---|---|---|
| Button, switch, indicator leading edge | Fast, crisp | `{ 3.6, 0.8 }` |
| Card, container, shot | Default | `{ 2.4, 0.75 }` |
| Large type, 3D object, Logo lockup | Calm, almost no recoil | `{ 1.6, 0.95 }` |
| Mascot, sticker, playful element | Clear recoil | `{ 2.8, 0.45 }` |

Same-type elements use the same tier. Exceptions: Swiss editorial uses `snap`, no recoil; pixel style steps; steady rotation in generative abstract and loops is correct. When one value changes target multiple times, use the `springTo` stacking form, don't restart the spring, so the action is continuous and any single frame can be computed on its own.

### 4.2 Easing curves
Where springs aren't used, don't use `linear` or `inOutCubic` everywhere. Three common: `snap` (hard start, long glide: layout jump, wipe), `glide` (≈ outExpo: arrival, camera settle), `whip` (whip pan, hard cut transition). **Exit faster than entry**: entry 0.4–0.6 s, exit 0.2–0.3 s.

### 4.3 Pick the four most useful of the twelve principles of animation
- **Anticipation**: before a big action, pull slightly the opposite way (shrink 5%, back a few pixels), about 1/4 the main action's duration.
- **Overshoot / settle**: leave to the spring.
- **Follow-through / overlap**: a group of elements starts staggered (`stagger`, one every 30–60 ms), from center outward or along reading direction.
- **Squash & stretch**: a fast-moving strip element uses two different springs for leading and trailing edge (leading fast, trailing slow); moving stretches it naturally (see "leading/trailing edge" in recipes.md). This is the most common technique in advanced UI motion.

### 4.4 Motion blur and trailing
Fast motion without blur looks "choppy", like slides. Two approaches:
- Render param `--subframes 4` (4 subframe blends per frame, 180° shutter), applies to all motion, cost render time × 4.
- Draw "trailing" only on fast-moving elements: copy 3–5 copies with decreasing opacity along velocity direction, or temporarily lengthen on morph. Low cost, more control.

### 4.5 Stepped animation (on twos)
Pixel, cel, stop-motion, hand-drawn styles: quantize character poses with `stepped(t, 12)` to 8–12 frames per second, **but keep camera and lighting smooth every frame**. If the camera also steps, it looks like dropped frames.

---

## 5. Transition grammar
Transitions are where reel videos show craft most. **Rule: the next picture should "grow out of" some element in the previous one.** Pick 2–3 transitions for the whole piece, unified into one grammar.

| Transition | How | Suited to |
|---|---|---|
| **Shape morph** (morph) | Same element changes size, corner radius, color into the next state (button → loader ring → checkmark → card) | UI motion, product feature chain, "one continuous shot" |
| **Match cut** | Previous circle = next sun / lens / period; previous line = next horizon | Narrative and metaphor |
| **Zoom-through** | Camera pushes hard into a letter's hole, a button, a pixel; inside is the next scene | High energy, good on the drop |
| **Shape wipe** | Use a scene shape (large type, color block, diagonal) as mask, sweep across to reveal the next shot | Typography, brand |
| **Whip pan** | Camera whips horizontally in 4–6 frames with directional motion blur, lands on the next shot | Fast pace, segment change |
| **Color flood** | Accent spreads from a point to fill the frame, then recedes to reveal the next shot | Inversion drop, tone switch |
| **Slice / blinds** | Picture cut into N strips, sliding off staggered | Editorial, magazine feel |
| **Type as window** | Inside the huge type is the next shot's picture; type enlarges out of frame | Opener, title |
| **Pixelate / dissolve** (shader dissolve) | Shader dissolves by noise threshold, or pixel blocks enlarge then shrink back | Retro, tech, glitch |
| **Infinite zoom** | A detail of each layer is the next layer's whole view | Signature moment |

Avoid crossfade as the default connective for every shot. Music beat-sync pieces can land hard cuts on downbeats; voiceover pieces decide cut points by semantics and attention shift; hard cuts needn't pair with a hit, don't force a transition after every period.

**The revealing frame lands on the beat.** If the transition starts on the beat, the new picture often appears several frames late, so the audience feels sound first, picture after. So arrange backwards: first see at what transition progress the new picture first appears (wipe almost 0, iris expand maybe 0.3); transition start = beat minus this time, computed with `revealOn(hit, dur, reveal)` in `timeline.js` (recipes.md section 14). The beat frame must have a visible whole-screen change. Camera impact (zoom 2–4% then bounce back) applies to the whole stage, old and new layers hit together; if only the new layer hits, the hit lands before it appears and is wasted.

**Give complex transitions enough duration.** The eased in/out ends show almost no change; a 0.3 s signature transition, the viewer only reads the middle 0.2 s and treats it as an ordinary wipe. More complex shape, longer duration (0.45–0.6 s); after render, confirm with continuous frames via `inspect.mjs strip --at`.

**Transitions that switch style or medium borrow the next style's own material.** In era retrospectives and media-mixing pieces, the transition's look is best set by how the next style "appears": ink bleeds, paper sweeps in, pixels light up cell by cell, film burns at edges, neon tubes flash on twice. Method:
1. Find the physical process in the new style that appears, lights up, or spreads;
2. First use this process to erode the old picture (old image eaten by ink, darkened by scan lines, covered by paper edge);
3. The new picture emerges from this process's shape, starting on an object in the frame (main subject, a point, a letter);
4. The revealing frame syncs to the beat, add a brief highlight or overshoot.
This way one transition bids farewell to the old style and previews the new, which a generic wipe can't. The transitions written in each style file's "native techniques" are ready answers to this.

---

## 6. Camera
2D pictures have a camera too. Control uniformly with a virtual camera matrix (`camera` in `motion.js`: center, zoom, rotation); **all subject-following effects go through the same world-to-screen-coordinate function**, don't hand-write screen coordinates.

| Motion | Expresses | Wording points |
|---|---|---|
| Push in | Focus, rising tension | Zoom 1.0 → 1.08, held through the segment, `inOutSine` |
| Crash zoom | Impact, emphasis | ×1.5–3 zoom in 4–8 frames, with hit and screen shake |
| Pull out | Scale, whole view, "so that's how it is" | From detail to wide view, common at signature moments |
| Dutch / roll | Dynamism, imbalance | No more than ±8°, spring back to level |
| Parallax | Depth | Foreground, midground, background move at different factors (1.4 / 1.0 / 0.6) |
| Follow | Subject moving | Camera follows with a spring one notch slower than subject, slight lag |
| Shake | Hit | `shake(t, hits)`, decay 0.2–0.3 s, amplitude 8–20 px |
| Rack focus | Attention A to B | Blur non-focus layers (Canvas `filter: blur()` or WebGL) |

**In fast-paced uses, the subject usually occupies over 1/3 of frame height at key moments.** Without a camera instruction, Opus defaults to fixed camera and small subject, so the shot must be specified in the storyboard. Fixed camera can be a style choice (Swiss editorial, generative abstract), but it must be intentional.

---

## 7. Kinetic typography

- **Extreme size contrast**: huge type (20–40% of frame height) with tiny technical annotations (12–16 px monospace), far more high-end than all type medium-sized.
- **One sentence per screen**: at most 5–7 words (about 12 Chinese characters) at a time. Each text dwells at least: English letters ÷ 15 + 1.5 s, Chinese characters ÷ 4.5 + 1.5 s (timer starts after it is fully shown). Fast pace comes from **fewer words**, not compressed dwell time.
- **Character / word entry**: spring up from a mask below the baseline ("masked character entry" in recipes.md), staggered 30–50 ms. Chinese splits by character or word, not stroke.
- **Type is graphic**: type can be a mask, container, grid, sliced, stretched, turned into particles. Variable fonts can animate weight directly (`font-variation-settings`).
- **Left-align + grid**: centered large type is the No.1 mark of AI default style. Try left align, grid attachment, bleed (type clipped partly by frame edge).
- **Type needs its own territory**: when type shares a screen with busy picture (blocks, particles, arrays), first set an exclusion zone for the type so the subject gives way (stack.md section 4). Deliberate occlusion (type behind architecture) is fine, but occluded part must not exceed one letter, the word still readable at a glance.
- **Numbers jump**: counter rolls with easing, tick SFX, a spring slam onto the final value.
- **Fonts**: display fonts have character (Archivo, Space Grotesk, Syne, Unbounded, Instrument Serif, serifs other than Fraunces, JetBrains Mono for annotations); for Chinese use commercial fonts such as Source Han Sans / Source Han Serif / ZCOOL series, subset by used characters (see stack.md).

---

## 8. Color

- **2 + 1**: background color, main color, plus one accent only for the "hero". The hero is the only element with the accent, so the audience knows where to look when it appears.
- **Light backgrounds are severely underrated**: in a color study of over a thousand public Opus 5.5 videos, motion graphics / interface pieces are 57% dark neutral, 43% light neutral. Light isn't rare, and light (warm gray, off-white, paper) more easily reads editorial and high-end, and breaks out of the AI default "dark tech" look.
- **Inversion is a ready-made drop**: swap background and foreground for 1–2 beats on a downbeat, impact at almost no cost.
- **Color can be rhythm**: accent changes by segment (hue every 4 bars; adjacent hues transition with OKLab interpolation, i.e. `mix` in `motion.js`).
- **Brand colors first**. Given a brand color, use it; when more colors are needed, derive lightness/darkness in OKLab, don't invent new hues out of thin air.

---

## 9. Texture layers
Texture is the last 10% of "high-end", but wrong use reads cheap.

| Texture | Method | When to use | Cost |
|---|---|---|---|
| Film grain | `render.mjs --grain 4–8` (added in ffmpeg, not drawn on the page) | Editorial, cinematic, light background | Almost none |
| Motion blur | `--subframes 4` | Lots of fast motion | Render time × 4 |
| Supersampling | `--dpr 2` | Thin lines, small type, 3D edge aliasing | Render time about × 3 |
| CRT / scanlines / curved surface | WebGL post (recipes.md) | Retro game, terminal | Medium |
| Chromatic aberration | WebGL post, strengthened only the 2–4 hit frames | Impact, glitch | Medium |
| Halftone / dot / dither | WebGL post or Canvas pixel ops | Print feel, retro | Medium |
| Bloom | Three.js post or WebGL blur overlay | 3D, neon, **glow bodies only** | Medium to high |
| Depth of field | Three.js post or layered blur | 3D product, macro | High |

**Don't draw noise frame by frame on the page**: every frame is incompressible, encoding slow and blurry. Use `--grain`.

---

## 10. Signature moment menu
A short can concentrate one clear memory point at the emotional peak. Long films set understanding payoffs by content; avoid copying the same drop every chapter. Pick a technique describable in one sentence:

- **Particles forming type**: thousands of points gather from chaos into a logo or word, then burst apart ("particles forming type" in recipes.md, stateless approach).
- **One-shot morph chain**: one shape continuously morphs into 8–12 UI states, never cutting, each morph on the beat (twoclipping's UI morph template follows this idea).
- **Infinite zoom**: one detail of each layer is the next.
- **Zoom into a letter**: camera rushes into a title hole, inside is the next world.
- **Media switch**: same subject, pixel → vector → 3D → hand-drawn, switching each beat (game-history short technique).
- **3D text extrusion / exploded view**: flat text extrudes to 3D on the downbeat, orbits, then flattens.
- **Liquid / shader transition**: picture flows like liquid into the next shot.
- **Data punch**: a number rolls from 0 to final, whole screen inverts and shakes as the last digit settles.
- **Split-screen copy**: same action repeated offset in 2 → 4 → 16 grids.
- **Mirror / kaleidoscope**: picture symmetrically copies into a kaleidoscope within one beat.

---

## 11. Forbidden list: AI default clichés and alternatives
Each piece's brief must state specific forbidden items; pick applicable ones from this default list, plus this piece's own:

| Default cliché | Why cheap | Change to |
|---|---|---|
| Dark background + centered large type + gradient | Most likely Opus output with no constraints | Light or brand-color background; left-aligned grid; oversized type bleeding |
| All elements fade in and out together | No layers, no weight | Stagger + mask entry + spring; exit faster than entry |
| Purple → pink → blue gradient, glow everywhere | Training-set average of AI tech style | 2+1 palette; light only for truly glowing things |
| Generic particle explosion, lens flare | Template feel | Particles must have purpose (form type, follow, form) |
| Steady pan | Mechanical | Spring / glide |
| Unintended fixed camera, tiny subject | Empty picture, no energy | Make energy with camera motion or layout change; subject large enough |
| Corner HUD labels, thin borders, fake data | Decorative noise | Delete; annotations appear only when there's information |
| Full-screen small type, long sentences | Unreadable on phone | One sentence per screen, size ≥ 4% of frame height |
| Bounce easing everywhere | Cheap, toy-like | Spring damping ≥ 0.6, only for playful elements |
| Emoji as icons, SVG-drawn faces | Amateur | Abstract shapes; if a person is needed, use the green-screen approach |
| Inter / Roboto / Arial as display font | Looks like a demo page | A characterful display font |
| Loop seam jumps | Noticeable at a glance | Last frame = first frame, including speed |

Sound has its own default clichés (A minor four-on-the-floor, impact + crash on every downbeat, bell closing card…), see sound.md section 12.

**Exception**: when brand guidelines themselves use this (e.g. brand is dark + neon), or the user explicitly asks. Then it is the brand's signature, not AI flavor.
