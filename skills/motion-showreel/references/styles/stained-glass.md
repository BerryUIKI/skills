# Stained glass (stained-glass)

> Colored glass divided by dark metal cames; light from behind passes through the panes and casts the pattern into the surrounding space.
> Reference (study grammar only): leaded stained-glass windows, geometric glass screens, enamel painting on colored glass. Do not copy specific religious imagery, architectural windows, or modern artworks.

## What it is / What it is not

- What it is: **glass panes filter light, the metal skeleton organizes the image**. Panes have boundaries, thickness, and varying translucency; brightness comes from backlight, the cames stay dark and solid, and the colored light cast corresponds to pane position.
- What it is not: the transparent product showcase of `glass-material`, nor a flat illustration sliced into polygons. The former emphasizes refraction and reflection; here the emphasis is on the pattern formed by panes, seams, and translucency.

## Telltale signals: pick 2–3 per film

| Signal | What it looks like | Suited themes |
|---|---|---|
| Lead skeleton | Dark strips wrap each pane, with nodes at junctions | Connection, structure, craft |
| Translucent panes | Neighboring panes differ in brightness and translucency | Diversity, mood, brand |
| Water-ripple glass | Fixed fine ripples within a pane, slightly uneven light | Handmade, natural, texture |
| Colored light on floor | Window pattern stretched or softened into floor patches | Space, time, atmosphere |
| Geometric rose window | Circles, petals, or repeating units arranged around a structure | Convergence, cycle, ritual |
| Irregular panes | Shapes follow figures, plants, or abstract outlines | Narrative, life, change |
| Enamel dark linework | A few dark details and blocking strokes on the glass surface | Expression, local texture, culture |
| Side-lit metal edge | A narrow highlight revealing seam thickness | Craft, close-up |
| Single pane in place | The pane in a gap settles in, pattern and projection completing together | Repair, collaboration, completion |
| Backlight time change | Light source angle shifts slowly, pane brightness and floor light move together | Time, season, mood |

Rules:

- Pick 2–3 per film, at least one not in "The most clichéd version" below; choose signals from the theme.
- Panes follow the content structure; a main outline may be made of several panes. Rose windows, religious scenes, and gem tones are only options.

## The most clichéd version of this style

- Frame: church rose window centered, rainbow colors filling every pane, golden light shooting from behind, fragments rotating together into the logo.
- Sound: organ plus choir, a glass bell per pane assembled, long reverb at the end.
- In the brief's style field, state which clichés are broken, or why the classic version is kept. Use a horizontal screen, sparse plant pattern, or local repair, and let the theme decide the space.

## Fit

- Uses: culture and craft promotion, brand mood films, logo interpretation, title cards, ambient spatial loops.
- Content: light, time, repair, jointly forming a whole; also suited to modern geometric brands.
- Not suited to: dense charts, quick interface demos, or product display whose colors must be precise and independent of lighting.

## Technical approach

- **Flat window**: SVG, Canvas handle panes, seams, and translucency layers; Paper.js assists trimming and shared boundaries so adjacent panes don't leave uncontrolled gaps.
- **Spatial window**: when side-view thickness, backlight, and floor are needed, explore Three.js transmissive materials, lights, and shadows. Real colored transmission and caustics are costly; choose custom shading or a calibrated projection approximation per shot.
- **Light and texture**: PixiJS or WebGL suit in-pane ripples, local brightness, and masks. The pattern cast on the floor must derive from the same set of panes and light direction; don't paint a separate unrelated blob of colored light.
- Fix the glass texture seed; light source and pane position restore independently at any time. `--dpr` first keeps seams smooth; `--subframes` serves slow light and moving panes; keep `--grain` light or off.

These are implementation directions; no physical-grade caustics are required, and no material parameters or render-engine combination is prescribed.

## Material and rendering

- Craft basis: glass cut to pattern, edges set into metal channels, joints soldered, forming a light-transmitting face. Panes should have joinable boundaries; cames carry continuous support.
- Panes are rigid bodies. In-pane ripples follow the pane; shapes don't breathe like liquid; morphing transitions should clearly borrow cutting or reassembly graphic devices.
- Stronger backlight makes panes brighter, but enamel dark linework and metal still hold the light. Dark glass doesn't automatically turn neon under every light direction.
- Edges may carry slight thickness and reflection; metal seams are more solid and darker than glass; don't make each pane a bulging gem.
- Colored light changes position, stretch, and softness with light direction; areas blocked by cames leave darker separations. The subject is likewise made of panes and seams, not a pasted-on smooth logo.

## Color palette

The values below are examples; follow the idea, don't copy them verbatim.

- Deep blue and amber: environment `#18262D` / glass `#326E9C`, `#D99A43` / cames `#252629`.
- Plant screen: environment `#E9E1CC` / glass `#6B8A69`, `#B9634F` / cames `#393B35`.
- Smoky pink and cool white: environment `#262C37` / glass `#BC8796`, `#B8D3DC` / cames `#25252D`.
- Derivation: take two or three glass color groups from the theme, opening up lightness after transmission rather than changing hue per pane. Ground color carries the interior environment; metal keeps depth; accent panes are restrained in both count and area.

## Typography

English may use Cormorant Garamond, Marcellus; Jost for modern geometric themes; for Chinese, Source Han Serif or Source Han Sans, self-hosted OFL fonts. Place titles in a relatively complete dark or light area; auxiliary type shouldn't cross panes with large light-dark contrast. Complex glyphs aren't forced into mosaic panes.

## Motion

- Glass panes keep a hard weight when moving, flipping around an explicit edge or settling along a channel, decelerating slightly before stopping; no soft spring squash.
- In shots driven by light change, keep the window stable; brightness and projection move together slowly. Avoid glass that glows on its own while the floor gives no response.
- Entry may be completed by removing blocking, filling a missing pane, or leveling the viewpoint; exit may turn to the projection, close the light source, or move to an adjacent pane.

## How the frame stays alive

- In front of a fixed window, colored light creeps slowly across the floor, moving just enough to make the audience sense a change in light direction.
- In-pane texture doesn't roam; soft shadows in the environment may pass behind, causing local brightness change.
- In craft close-ups, a metal seam shows a narrow reflection as the viewing angle shifts; the end card stays mostly still.

## Camera grammar

| Camera move | What it expresses | Suited content |
|---|---|---|
| Locked frontal, backlight changing | Pattern and time | Brand, atmosphere, loop |
| Small angle side-shift to frontal | Thickness and translucency | Craft, material |
| Move from window face to floor colored light | Effect on space | Architecture, mood, time |
| Pull back from a local seam | How panes become a whole | Collaboration, repair, logo |

## Sound palette

Tier 1 may use a soft organ bed, a few glockenspiel or kalimba notes, low-density taps. When real glass contact, room reverb, or strings are needed, use Tier 2 Tone.js with licensed samples. Glass joints get only light, short hard sounds; don't make every movement a shatter; with voiceover, trim the reverb tail.

Groove and harmony (examples only, not exhaustive): a sustained slow harmony, gentle broken figuration, or a clean light geometric rhythm. Sacred feel suits some themes; modern spaces may be clean, bright, and secular.

## Native moves

- Panes join along seams, the complete pattern letting light through: suited to jointly forming a whole (classic).
- A missing pane settles in, window face and floor projection completing together: suited to repair, collaboration, and completion.
- The camera lands on the colored light, its outline becoming the next segment's graphic: suited to transitions between space and theme.
- Keep the metal skeleton, replace only one group of glass colors: suited to season, version, and state comparison.
- Backlight sweeps enamel details, lines previously hidden in shadow appear: suited to discovery, culture, local reveal.

## Room to vary

- Structure: follow one beam of light across the same window; tell the repair around a missing pane; unfold a few related themes by pane.
- Opening: see the floor colored light first; a close look at one metal joint; the complete window gradually glowing in the dark.
- Ending: stop on a readable whole pattern; leave only one meaningful pane lit; the projection extends out of frame into the next chapter.

## Pitfalls

- Glass like gummy candy: reduce bulging and elasticity; keep planar and rigid boundaries first.
- Linework only overlaid on polygons: build shared seams and nodes, avoiding double lines and breaks.
- Glowing throughout with no backlight direction: fix the light source position so window and environment respond together.
- Projection and panes not corresponding: share the pattern and motion source; check missing panes, occlusion, and light-direction changes.
- Rainbow and high saturation filling the whole screen: limit color groups, keep dark panes and quiet areas.
- Religious motifs unrelated to content: design pane shapes from the theme; a church isn't a mandatory background.
- Small type crossing high-contrast seams: keep a separate inscription area, or lower the detail behind body text.
- Cames deviating from panes at sharp corners: straight cut edges can't be unified into curves; glass outline, seams, and blocking projection edge should follow the same boundary.
- Colored light like a hard illustration pasted on the floor: keep the pane correspondence, then control soft edge and brightness by projection distance; pull frames before and after backlight opens to confirm the light change truly reaches the floor.
