# Particle field (particle-field)

> Thousands of points: gathering from chaos into a word, flowing along an unseen force field, bursting on the downbeat, then recombining.
> Reference (study grammar only): particle animation in data visualization, particles forming lettering in brand films, flow-field art. Do not copy specific works.

## What it is / What it is not

- What it is: **particles have purpose**: forming words, forming shapes, flowing along a field, following a subject; the whole behaves like a substance, not scattered bright dots.
- What it is not: a generic "particle explosion + lens flare" template; nor a structureless starfield background.

## Telltale signals: pick 2–3 per film

| Signal | What it looks like | Suited themes |
|---|---|---|
| Particles form lettering | Points in chaos gather into a word or logo | Drop, memory point |
| Flow field | Particles flow along an unseen force field | Flow, trend |
| Burst on the beat | One point bursts into particles on the downbeat | Impact, eruption |
| Trail | Particles trail after a subject | Speed, path |
| Dust and light motes | Slowly floating grains with depth of field | Atmosphere, calm |
| Sand and grains | Particles pile and collapse like sand | Time, erosion |
| Flocking | Particles gather and disperse like a bird or fish flock | Group, collaboration |
| Data particles | One particle represents one unit, clustering into a shape by data | Scale, quantity |
| Point cloud | Particles compose a three-dimensional object the camera orbits | Product, space |
| Ink and watercolor dots | Particles are irregular ink dots rather than light points | Handmade, Eastern |

Rules:

- Pick 2–3 per film, at least one not in "The most clichéd version" below.
- Choose signals from the theme; don't deploy all of them in order.
- Particles must have purpose: every movement should say where they are going.

## The most clichéd version of this style

- Frame: a glowing clump of particles exploding and rotating on a black ground, gathering into a logo, with a bit of lens flare around it.
- Sound: rising riser, bursting impact, shimmering sparkle.
- In the brief's style field, state which clichés this film breaks, or why it deliberately keeps them (e.g., the user asked for the classic version). When keeping them, spend the effort on composition, camera, rhythm, or one unexpected memory point.

## Fit

- Uses: signature moments, logo interpretation, title cards, the "gathering" moment in a promo.
- Content: AI, data, networks, communities, brand, cosmic and natural themes.

## Technical approach

- ≤ 5000 particles: Canvas 2D `fillRect`.
- 5000–100000: WebGL point sprites or Three.js `InstancedMesh` / `Points`; positions computed in the vertex shader from `t` and each particle's attributes (seed, target).
- **Stateless**: each particle's position is `f(index, t)` (sections 7 and 8 of recipes.md); don't integrate velocity frame by frame.
- Target shape: once the font loads, write the word or draw the logo on an offscreen canvas, then sample the grid for target points (one-off, deterministic).

## Material and rendering

- Particles are small (2–5 px), with some random size and brightness (fixed seed); 10–15% of particles use the accent color.
- Density determines shape legibility: sampling step 5–8 px (1080p).
- Optional trail: use time-recapture from section 13 of recipes.md, or motion blur `--subframes 4`.
- On a dark background, additive blending (`lighter`) makes particles brighter; use normal blending on a light background.

## Color palette

The values below are examples; follow the idea, don't copy them verbatim.

- Near black `#0B0B0D` / paper-colored particles `#EFEBE3` / accent `#16C172`
- White ground `#F7F6F2` / ink particles `#151515` / accent `#FF4A1C`
- Rule: at most two particle colors; the proportion of accent-colored particles is fixed.
- Derivation: at most two particle colors, with a fixed proportion of accent particles; light ground with dark particles or dark ground with light particles both work, taken from the brand. Glowing particles on black is the most common grouping.

## Typography

Use an extra-bold display face for formed lettering (the thicker the strokes, the clearer the particle lettering): Archivo Black, Anton, Unbounded Black.

## Motion

- Gathering: spring `{1.5, 0.82}`, each particle with random delay (0–0.9 s), some noise drift before gathering.
- Burst: `outExpo`, 0.4–0.8 s, directions outward from center with some randomness.
- Flow: particle position = start + analytic path along the flow field (e.g., along a set of sine curves), or periodic noise offset.
- Hold on a shape long enough to read (≥ 1.5 s) before becoming the next.

## How the frame stays alive

- After forming a shape, particles don't fully stop: each drifts slightly around its target point (2–4 px, noise sampled on a looped circle), so the whole looks like it is breathing.
- Now and then a few particles peel off the edge and drift away, hinting that the shape is gathered from particles.

## Camera grammar

| Camera move | What it expresses | Suited content |
|---|---|---|
| Hard push + screen shake (on burst) | Impact | Drop |
| Slow pull back, particles form a larger shape | Scale | Reveal |
| Passing through the particle cloud | Immersion | Transition |

## Sound palette

Burst uses `impact` + `crash`; gathering uses shimmer and a rising riser; flow uses bed and grainy high end. Leave one beat of silence before the drop. Tier 1 synthesis is enough.

Groove and harmony (examples only, not exhaustive): four-on-the-floor drive, or a polyrhythmic grain (triplet arpeggio over four beats); minor, Dorian, or one chord changed only by filtering; accumulation (particles gather more, layers stack thicker) and inhale → explosion both fit.

## Native moves

- One point bursts into particles that gather into a word: suited to drops and memory points.
- A word's particles flow and regroup into another word: suited to "A becomes B."
- Particles follow a subject in a trail: suited to speed and path.

## Room to vary

- Structure: chaos → order → chaos again; one word becomes three; particles converge to the center from the four corners.
- Opening: a single point; a floating clump of dust.
- Ending: particles hold still after forming the logo; particles disperse to leave one point (loop).

## Pitfalls

- Particles without purpose, just a template: every movement must answer "where are they going."
- Leave a "hole" in the center: the burst's start distance should distribute from 0.
- Shape held too short to read the lettering.
- Too many particles, frame time spikes: switch to WebGL above 5000.
