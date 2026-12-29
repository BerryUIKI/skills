# Liquid Shader (liquid-shader)

> A fluid computed pixel by pixel in a fragment shader: metaballs attracting and merging, liquid metal reflections, a slowly flowing noise field, one shape flowing into the next like a liquid.
> References (learn the grammar only): SDF and noise works on Shadertoy, liquid metal brand animations, lava lamps. Learn the techniques only; do not copy specific shader code.

## Essence / What It Is Not
- Essence: **shapes defined by signed distance fields (SDF)**, using smooth union (smooth min) to make them fuse like liquid; surface uses normals + environment reflection for metal or glass feel; or domain-warping noise to make a flowing color field.
- Not: casually layered gradient circles; nor a screensaver constantly swaying with no structure.

## Recognition Signals: Pick 2–3 per Piece
| Signal | What It Looks Like | Suited Themes |
|---|---|---|
| Metaballs | Balls approach, string out, fuse into one | Cooperation, merger |
| Liquid metal | Chrome-silver surface reflecting the environment, like mercury | Premium, tech |
| Lava lamp | Warm color blobs slowly rising and sinking | Relaxation, retro |
| Ink in water | Pigment curling and spreading in water | Art, origin |
| Domain-warp color field | Colors flowing slowly like oil paint | Emotion, background |
| Surface ripple | One point disturbed, ripples spreading | Influence, trigger |
| Droplet and splash | One drop falls, splashes up then falls back | Impact, beverage |
| Glass liquid | Transparent liquid refracting what lies behind | Fresh, pure |
| Solidifying shape | Flowing liquid finally settles into one shape | End card, forming |
| Contour lines | Liquid height drawn as rings of contour lines | Data, terrain |

Rules:
- Pick 2–3 per piece, at least one of which does not appear in the "most cliché version" below.
- Select signals from the theme; do not use them all in order.

## The Most Cliché Version of This Style
- Visuals: a chrome-silver metaball slowly rotating on near-black, reflecting a ring of rainbow, two drops fusing into a logo.
- Sound: low-frequency drone, water drops, heavily reverbed pad.
- In the brief's style field, state which clichés this piece breaks down, or why it deliberately keeps them (e.g., the user explicitly wants the classic version). When keeping them, spend the effort on composition, camera, pacing, or one unexpected memorable detail.

## Fit
- Uses: opening titles, transitions, Logo interpretation (logo solidifying out of liquid), portfolio signature moment.
- Content: AI, music, beauty, beverages, abstract concepts, brand mood films.

## Technical Approach
Full-screen WebGL2 fragment shader (the template in section 12 of recipes.md, replacing the content texture with pure computation). Uniforms pass `t`, resolution, beat pulse. Text or logo may first be drawn to a Canvas, generate an SDF texture (or directly use blurred alpha as an approximate distance field), and fuse with other shapes in the shader. Render one frame first to confirm it works; software rendering is slow.

## Material and Rendering
- Metaballs: `smin(a, b, k)` merges the SDFs of multiple circles or spheres; k controls "viscosity".
- 2D liquid metal: compute normals from the SDF (finite difference) → use normals to sample a code-generated "environment" gradient → add Fresnel edge highlight.
- Flow field: `fbm(p + fbm(p + t))` domain warping, mapped to a 3–4 color palette.
- Edge antialiasing: use `smoothstep(-px, px, d)`, px = the distance of one pixel.

## Color Palette
The values below are examples; follow the idea, do not copy them verbatim.
- Chrome silver `#E6E8EB` on near-black `#08090B`, using a single-hue environment reflection only (e.g., ice blue `#9FD8FF`)
- Lava: Deep red `#3A0A0A` → Orange `#FF5A1F` → Cream `#FFE7C2`
- Soft mist: Lavender `#CBB8FF` / Peach `#FFC9B5` / Cream white `#FFF7F0` (low contrast, matte)
- Rule: palette interpolated in OKLab, 3–4 color stops, no rainbow.
- Derivation: 3–4 color stops interpolated in OKLab, no rainbow. Derive from brand or theme: monochrome metal reflection, warm lava ramp, matte low-contrast soft colors, high-contrast two-color all work. Chrome silver with ice blue is the most common combination.

## Typography
The logo / title itself participates in the liquid deformation; static explanatory text uses a clean sans, placed outside the liquid.

## Motion
- Flow slow (cycle 4–12 seconds); on the beat, the k value or size pulses once.
- Shape transition: two SDFs interpolated with `mix(d1, d2, ease(p))`, paired with smooth min; "stringing" appears naturally during the process.
- Looping pieces use periodic functions (`sin(TAU * t / DUR)`), naturally seamless end to start.

## How the Picture Comes Alive
- This style is always flowing by nature; guard against over-adding: one highlight slowly traveling the liquid surface, fine ripples on the surface suffice.
- The beat pulse in k or size is already "alive"; no need to layer another loop.

## Camera Grammar
| Camera Movement | Expresses | Suited Content |
|---|---|---|
| Fixed, shapes changing on their own | The flow itself is the protagonist | Most scenes |
| Slow push in to the surface | Immersion | Memorable detail |
| Rotate the coordinate system | Vortex | Transition |

## Sound Palette
Fluid feel: slow-filter sweep pad (pad cutoff changing over time), grain shimmer, low sub, "water drop" on fusion (fast-falling `pop`). Tier 2 reverb and chorus effects will sound better.

Groove and harmony (examples, not exhaustive): slow half-time or beatless; Dorian, Lydian, fourth stacking, sustained drone; wave curves. `vox` makes a flowing vocal pad; add a little `wow` to the music bus so the pitch also feels liquid.

## Native Techniques
- Two drops approach, string out, fuse into a logo: suits brand entrance.
- The whole picture flowing into the next shot like liquid: suits transitions.
- The liquid metal surface reflecting the next scene: suits reveal.

## Variation Space
- Structure: one droplet's journey; three shapes fusing into one; from chaotic flow to solidifying shape.
- Opening: one drop falling and spreading on a plane; a breathing metaball in the center.
- Ending: liquid solidifies into the logo, one last reflection sweeping the surface.

## Pitfalls
- Per-pixel computation too heavy, rendering extremely slow: measure time at 960×540 first; raymarch steps must have an upper limit.
- Hard edges without antialiasing show obvious jaggedness after encoding: use smoothstep for pixel-level antialiasing, or `--dpr 2`.
- Too many, too saturated colors turning into a psychedelic screensaver: strictly control the palette.
