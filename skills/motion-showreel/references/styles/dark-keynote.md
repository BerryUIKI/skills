# Dark Keynote (dark-keynote)

> A dark stage, a single spotlight, huge numbers and one sentence, the product entering like a hero. The darkness here is designed, not the AI default.
> References (learn the grammar only): main visuals and videos of tech company launches, Apple-style product narrative films. Do not copy any brand's device forms, fonts, or color templates.

## Essence / What It Is Not
- Essence: **dark but layered** (near-black base + one slowly moving soft light source, not dead black); one screen says only one thing; big numbers, big short phrases; the product or interface slowly rotates out of the light; the pacing is "still → reveal → still".
- Not: dark + centered large type + purple-blue gradient + glowing everywhere, the AI default style. The difference: light has direction and a source; only one accent color; type has a designed layout position; reveals are rhythmic.

## Recognition Signals: Pick 2–3 per Piece
| Signal | What It Looks Like | Suited Themes |
|---|---|---|
| Moving soft light | A slowly moving glow on a near-black base, not dead black | Premium, emotional |
| Huge number | One parameter fills the frame, then shrinks back into a sentence | Performance, results |
| One sentence per screen | A large short phrase centered or left-aligned, with dark fields before and after | Slogan, promise |
| Light traces the outline | A light sweeps along the product edge, the outline appearing before the solid body | Product debut |
| Product hero shot | The product or interface slowly rotates out of the light | Hardware, App |
| Glass card | A translucent frosted card holding a screenshot or parameter | Feature intro |
| Countdown and reveal | The picture lights up after 3, 2, 1 | Launch, release |
| Spec table | A column of aligned spec numbers lighting up row by row | Comparison, specs |
| Reflective floor | A faint reflection beneath the product | Hardware, premium |
| Type rises from blur | Title goes from defocus to sharp with a very slight zoom | Title, chapter |

Rules:
- Pick 2–3 per piece, at least one of which does not appear in the "most cliché version" below.
- Select signals from the theme; do not use them all in order.

## The Most Cliché Version of This Style
- Visuals: black background + a blue light sweep + a huge centered number + the product slowly rotating + the logo freezing in the light at the end.
- Sound: low-frequency boom, rising riser, piano single notes with heavy reverb as a pad.
- In the brief's style field, state which clichés this piece breaks down, or why it deliberately keeps them (e.g., the user explicitly wants the classic version). When keeping them, spend the effort on composition, camera, pacing, or one unexpected memorable detail.

## Fit
- Uses: product promo shorts, data highlights, Logo end card, launch countdown.
- Content: hardware, AI products, platforms, major updates.

## Technical Approach
DOM / Canvas layout + one light layer: a radial gradient glow moves slowly with time; product images use real photos or screenshots provided by the user, or Three.js for a 3D presentation (see `glass-material.md`). `--dpr 2` keeps fine text clean; `--grain 2–3` removes banding on the dark background.

## Material and Rendering
- Background: `#050506`–`#0B0B0E`, layered with a large soft glow (`radial-gradient`, very low brightness) drifting slowly with the camera.
- Text highlight: a diagonal light sweeps across the large type (mask + gradient, 0.6–1 second).
- Device / screenshot: a lightly reflective bezel, a very faint reflection below; edge light only at key moments.
- Numbers: oversized size, tabular figures; on change use rolling or digit-by-digit flip.

## Color Palette
The values below are examples; follow the idea, do not copy them verbatim.
- Near-black `#07070A` / White `#F5F5F7` / Gray `#86868B` / Accent (one: ice blue `#5AC8FA` or brand color)
- Near-black `#0A0A0A` / Warm white `#F2EDE4` / Gold `#C9A96E`
- Rule: at most one accent color per screen; gradients can only be "light", never decorative color blocks.
- Derivation: near-black base (cool-leaning, warm-leaning, or brand-leaning all work) + white or warm-white type + one accent color. The accent comes from the brand or product material (metallic tone, product colorway); ice blue is the most common.

## Typography
Ultra-thin to medium weight sans-serif, with large-size, wide-tracked small headings: Inter Tight (200–600), Manrope, Space Grotesk; figures use tabular. For Chinese, use Source Han Sans Light / Medium.

## Motion
- Slow and precise: large headings use `{1.6, 0.95}`, reveals use `glide` (0.8–1.2 seconds); exits are faster than entrances.
- Reveal routine: dark field first → light traces the outline → subject fully lights up → type follows.
- Number rolling uses `outExpo`, with one very light scaling pulse on landing.

## How the Picture Comes Alive
- A highlight sweeps slowly across the subject's surface (2–4 seconds once); the background glow drifts extremely slowly; the camera keeps a very slow push-in, which itself is alive.
- Once type lands, it stays still for the audience to read.

## Camera Grammar
| Camera Movement | Expresses | Suited Content |
|---|---|---|
| Slow push-in through the dark field | Anticipation | Opening, before reveal |
| Orbit around subject | Completeness, refinement | Product debut |
| Frontal + slight push | Declaration | One number, one name |
| Pull back into large negative space | Reserve room for type | Slogan, ending |

## Sound Palette
Sub drone, soft kick, FM chime / glass timbre, wide pad, precise tick; leave a short stretch of complete silence before the reveal. At product debut, Tier 2 may be used (Tone.js convolution reverb, piano samples) for better spatial feel.

Groove and harmony (examples, not exhaustive): slow half-time, or just a heartbeat-like sub; Lydian (the "wonder" of a product debut), fourth-voice stacking, or one chord throughout the piece driven only by density changes. Arrangements commonly strip down (full instrumentation → one bell left alone); a drop is not required. Clean, wide, sidechain very light or none.

## Native Techniques
- Light traces the outline: suits product debut.
- One number fills the frame, then shrinks to a word in a sentence: suits data.
- An element in a screenshot "floats out" of the screenshot to become large type: suits feature points.

## Variation Space
- Structure: three numbers telling one product; one question → one answer; reveal after countdown 3, 2, 1.
- Opening: a light in total black; a sound appears before the picture.
- Ending: the logo freezes in the light; the light slowly dies, leaving only the name.

## Pitfalls
- Degenerating into the AI default style: gradients and glow on every screen, all elements fading in at once. Return to the three rules: light has a source, one accent color, rhythmic reveal.
- Background too black producing banding: add light grain.
- Fabricating parameters and numbers: use only what the user provides.
