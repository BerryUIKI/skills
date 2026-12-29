# Glass Metal Material (glass-material)

> A subject made of glass, metal, and light floats in an infinitely extended dark field; strip lights sweep its outline, the camera moves slowly and precisely.
> References (learn the grammar only): dark-field strip-light photography in high-end product launch films, transparent hardware exploded views, macro focus shifts. Do not copy any real product's form, brand, or font.

## Essence / What It Is Not
- Essence: **material and light are the protagonists**: the outline of transparent glass, dispersion edges, metal light bands, internal parts showing through; everything slow, precise, on the beat.
- Not: white-background product photos; wireframe HUD; nor a code-built replica of a real branded product.

## Recognition Signals: Pick 2–3 per Piece
| Signal | What It Looks Like | Suited Themes |
|---|---|---|
| Strip light tracing outline | A long strip of light sweeps along the edge in the dark field | Product debut |
| Transparent shell | Parts inside visible through the shell | Principle, craft |
| Dispersion edge | A thin rainbow ring along thick glass edges | Optics, precision |
| Caustic ring | A halo spreading and rippling on the ground | Range, signal |
| Exploded view | Parts pulled apart along the axis, floating, then closing up | Structure, composition |
| Frosted to transparent | Roughness drops to 0, interior revealed | Privacy, candor |
| Inner light | Energy or data becoming light flowing inside | Battery, network, processor |
| Lens magnification | Thick glass enlarging what lies behind | Lens, filter |
| Metal light band | Highlight moving across brushed metal | Craft, texture |
| Macro focus shift | Focus moves between two details | Detail, contrast |
| Liquid or bubbles in glass | Slowly flowing liquid in a transparent vessel | Beverage, fragrance, chemistry |

Rules:
- Pick 2–3 per piece, at least one of which does not appear in the "most cliché version" below.
- Select signals from the theme; do not use them all in order.

## The Most Cliché Version of This Style
- Visuals: a glass sphere or cube slowly rotating on black, rainbow dispersion spread over the surface, blue-purple light, logo emerging at the end.
- Sound: low-frequency drone, a glass ding, rising riser.
- In the brief's style field, state which clichés this piece breaks down, or why it deliberately keeps them (e.g., the user explicitly wants the classic version). When keeping them, spend the effort on composition, camera, pacing, or one unexpected memorable detail.

## Fit
- Uses: product promo shorts, Logo interpretation (make the logo out of glass), tech-themed opening titles.
- Content: hardware, wearables, energy, premium brands, "materializing" abstract concepts.

## Technical Approach
Three.js (local install, importmap). `MeshPhysicalMaterial`: transparent glass uses transmission 1, roughness ≈ 0.02, ior ≈ 1.5, thickness controls refraction strength; frosted glass transmission ≈ 0.85, roughness ≈ 0.4, and place something bright inside or behind it, otherwise it turns into gray plastic in the dark field. Metal uses low roughness. Do not use studio HDRI for ambient light (windows and clutter will print on the glass); instead build a small strip-light scene from emissive planes in code, and bake it into an environment map with `PMREMGenerator.fromScene`. Post-processing: depth of field (shallow in macro), bloom only on parts with luminance > 1. Render `--dpr 2`, no grain.

## Material and Rendering
- Strip lights: tall, narrow emissive planes behind and beside the subject (to trace the outline), one very weak top light, one "sweep" plane that sweeps over time (real geometry, so highlights, refraction, and dispersion move physically; do not draw 2D highlights).
- Ground: black glossy floor, blurred reflection, radial fade, no horizon line.
- Internal parts: things inside the transparent shell must use opaque material (the transmission channel only sees opaque objects).
- Light flowing inside: an emissive pulse moving along the UV direction of the light guide (`onBeforeCompile` to modify the shader).

## Color Palette
The values below are examples; follow the idea, do not copy them verbatim.
- The world is neutral: black, gray, strip-light white, the metal's own tone.
- **One accent color family, given to light only** (glow, caustic ring, dispersion lines): ice blue → pale purple; amber → rose; green → cyan.
- The dispersion rainbow appears only on thick glass edges and in caustics, not on surfaces or text.
- Derivation: keep the world neutral (black, gray, strip-light white, metal's own tone), one accent color family given to light only. The accent comes from the brand or product material; ice blue to pale purple is the most common combination.

## Typography
Ultra-thin weight (200), wide-tracked sans for titles, placed in the upper third of the frame; a diagonal light sweeps across the type in sync with the sweep; small type uses wide-tracked uppercase.

## Motion
- Set all states in `render(t)`, do not use `THREE.Clock`.
- The camera keeps drifting (slow orbit or push-in), never locked off, nor handheld.
- Exploded view: parts pull apart along the axis (ease-out, about 2× the product size), float briefly, and close up on a downbeat with a very short ease-in.
- Light pulses and the sweep are events on the beat.

## How the Picture Comes Alive
- The environment map slowly rotates, reflections keep flowing on glass and metal; caustic patches drift slowly on the ground.
- The camera keeps drifting (already covered in motion rules); the object itself may be fully still.

## Camera Grammar
| Camera Movement | Expresses | Suited Content |
|---|---|---|
| Sweep passes the dark subject + slow push | Outline first, content after | Unknown thing, reveal |
| High 3/4 slow orbit | See it all at once | Mechanism unfold, multiple versions |
| Macro, focus shifting from shell to internal parts | Nothing hidden | Ingredients, sensors |
| Exploded view, axis at ~40° to sightline | Technical beauty, hovering | Structure, pause before turning |
| Low-angle upward shot | Monumental feel | Durability, flagship |
| Slow pull back into negative space | Reserve room for type | Slogan, ending |

## Sound Palette
Minimal electronic: glassy FM chime (`bell`, ratio 3.5), grain shimmer, precise tick grid, warm pad, sub drone, short soft kick; the sweep pairs with glass-friction band-pass noise, closing up with a cluster of clicks a few milliseconds apart plus a dissonant glass chord. Leave a stretch of complete silence before closing up. Use Tier 2 (Tone.js convolution reverb) when spatial requirements are high.

Groove and harmony (examples, not exhaustive): slow and precise, or beatless; Lydian, maj7#11, fourth stacking; `vox` (vowel 'o' / 'u') can make a transparent vocal pad. Arrangements commonly strip down. Bright, long space (`S.space({ room: 0.88, damp: 0.1 })`).

## Native Techniques
- Transparency: focus shifts from shell to the parts inside. Suits "seeing the principle clearly".
- Lens: thick glass enlarging what lies behind. Suits lens, filter, magnification features.
- Light flowing inside: energy, data, heat becoming visible light. Suits battery, network, processor.
- Caustic: internal pulse becoming a spreading halo on the ground. Suits range, signal, aroma.
- Frosted to transparent: roughness animates to 0, interior revealed. Suits privacy, transparency, candor.

## Variation Space
- Structure: three versions compared one by one for what glows inside; a single object's light from morning to night; layers of shell stripped down to the core.
- Opening: an internal part seen first, the shell forms around it; caustic on the ground seen first, then follow the light to the object.
- Ending: the object leaves, caustics still rippling; the light slowly dies, leaving only the outline.

## Pitfalls
- Frosted glass looks like black plastic on a black base: place something bright inside or behind it.
- AgX tone mapping washes the accent out to white: use Neutral tone mapping.
- Exploded view perpendicular to sightline leaves only a row of lines: axis at ~40° to sightline.
- Very slow under software rendering: when `check-env` reports software rendering, first lower resolution and measure time.
