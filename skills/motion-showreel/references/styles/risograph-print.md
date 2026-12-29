# Risograph print (risograph-print)

> The texture of Risograph printing: limited spot colors, misregistration, halftone dots, grain and paper fiber, like an independent publication in motion.
> Reference (study grammar only): risograph printing in indie magazines and zines, work from Japanese and European riso studios, pop-art halftone dots. Do not copy specific works.

## What it is / What it is not

- What it is: **2–3 spot colors overprinted** (overlaps mixing a third color), **each color plate slightly misregistered**, shadows as halftone dots, edges with grain and uneven ink.
- What it is not: a clean flat vector illustration; nor a one-click noise filter.

## Telltale signals: pick 2–3 per film

| Signal | What it looks like | Suited themes |
|---|---|---|
| Overprint mixing | Where two spot colors overlap, a third color mixes through | Combination, cooperation, blend |
| Misregistration | Plates offset 1–3 px, another color showing at the edges | Handmade, independent |
| Halftone dots | Shadows become round dots on a rotated grid | Print feel, vintage |
| Uneven ink and grain | Uneven density within color blocks, rough edges | Texture, warmth |
| Fluorescent spot colors | Inks like fluorescent pink or orange that pop even on screen | Trendy, events |
| Duotone photo | A photo printed in only two spot colors | Portrait, product |
| Hand-drawn line illustration | Ink lines of uneven weight, like pen drawing | Story, publishing |
| Zine layout | Staples, page numbers, crop marks, handwritten contents | Publishing, indie brand |
| Printing marks | Registration crosses, color bars, bleed lines kept in frame | Making process, design |
| Missed print and ink blots | An occasional missed patch, a stray ink dot | Imperfection, real |

Rules:

- Pick 2–3 per film, at least one not in "The most clichéd version" below.
- Choose signals from the theme; don't deploy all of them in order.
- Overprint, misregistration, and dots are the physical constraints of this medium and stay present as material; the difference is which one is emphasized. The chosen 2–3 signals are amplified as the main characters; the rest are pressed very light, kept as ground.

## The most clichéd version of this style

- Frame: fluorescent pink plus blue, big dots across the screen, misregistration jittering throughout, a centered poster layout.
- Sound: lo-fi hip-hop drums with vinyl hiss.
- In the brief's style field, state which clichés this film breaks, or why it deliberately keeps them (e.g., the user asked for the classic version). When keeping them, spend the effort on composition, camera, rhythm, or one unexpected memory point.

## Fit

- Uses: promo shorts, logo interpretation, layout-on-beat cuts, event posters in motion.
- Content: culture, creative, indie brands, publishing, music, events.

## Technical approach

Canvas draws each color plate (grayscale mask) → WebGL post-composite: each plate overprinted in its spot color with multiply, plus misregistration, halftone, and grain. Canvas alone works too (`multiply` compositing + pre-generated dot texture), but WebGL is faster. Grain lives in the shader with a fixed seed per frame, or use `--grain`.

## Material and rendering

- Color plates: each element is assigned to a plate; plates offset 1–3 px (may drift slightly over time, but deterministically).
- Halftone: shader draws round dots on a rotated grid by brightness (different plates use different angles, e.g., 15° / 45° / 75°).
- Uneven ink: low-frequency noise modulates each plate's density; high-frequency noise roughens the edges.
- Paper: warm white ground, with a very faint fiber texture.

## Color palette

The values below are examples; follow the idea, don't copy them verbatim.

- Fluorescent pink `#FF48B0` + blue `#0078BF` + paper `#F6F1E7` (overlaps are purple)
- Yellow `#FFE800` + cyan `#00A95C` (Riso green) + paper `#F4EFE4`
- Red `#FF665E` + mid blue `#3255A4` + black `#2B2B2B` + paper `#F7F3EA`
- Rule: only spot colors and their overprint mixes, no other colors; no gradients; gradients all become dots.
- Derivation: pick 2–3 from real Riso inks (fluorescent pink, blue, yellow, Riso green, orange, purple, metallic gold...); overlaps arise naturally from multiply, don't add them separately. Fluorescent pink plus blue is the most common pairing.

## Typography

A characterful grotesque or wide serif: Space Grotesk, Syne, Bricolage Grotesque, or a serif other than Fraunces (e.g., Young Serif, DM Serif Display). The lettering also walks the color plates and may carry misregistration.

## Motion

- Moderate speed, spring `{2.4, 0.75}`; elements are "printed" on: one plate appears first, then the second (offset 2–4 frames).
- Stepping (12 fps) may add the handmade print feel, but the camera stays smooth.

## How the frame stays alive

- Registration error between two plates drifts gently over time (0.5–2 px, one cycle every few seconds); that is the riso machine's breathing.
- Dot size or screen angle of the halftone changes slowly; the paper grain stays fixed, the paper itself doesn't move.

## Camera grammar

| Camera move | What it expresses | Suited content |
|---|---|---|
| Track past a long spread | Flipping through | Lists, timeline |
| Push in to the dots | Texture, detail | Memory point, transition |
| Plates separate then close | Assembly | Logo, title |

## Sound palette

Lo-fi drums (shorter kick decay, hat with `lowpass`), warm keys, pluck; a very light vinyl hiss layer may be added (`ambience({ kind: 'vinyl' })`). Tier 1 synthesis is enough.

Groove and harmony (examples only, not exhaustive): lo-fi hip-hop swing (`S.swing(n, 0.3, 0.25)`), boom-bap; Dorian, m9 / maj7 soft seventh chords; drum bus `crush: 10–12` + `lowpass`, music `wow: 0.3`.

## Native moves

- Plate separation: one image splits into two or three offset spot-color layers, then closes into the next image. Suited to "assembly" and "putting together."
- Push in to the halftone dots, which become the next shot's particles or pattern. Suited to transitions and memory points.
- Misregistration jumps on the beat. Suited to beat-cutting.

## Room to vary

- Structure: flipping through a zine; a poster printing from one to three colors; the same graphic in three spot-color combinations.
- Opening: the first plate prints on the paper; push in to dots then pull back to reveal the whole.
- Ending: all plates align, misregistration returns to zero, becoming a clean poster.

## Pitfalls

- Misregistration too large looks like an error; 1–3 px is enough.
- Noise that re-randomizes every frame flickers: all noise uses a fixed seed, sampled by t or stepped frame.
- Dots too fine moiré after video encoding: dot diameter ≥ 6 px (1080p); check after rendering.
