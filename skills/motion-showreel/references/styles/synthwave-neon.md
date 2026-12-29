# Synthwave neon (synthwave-neon)

> The future as imagined in the 80s: night, neon, chrome, and synthesizers.
> Reference (study grammar only): synthwave / outrun / retrowave visuals, chrome lettering in 80s film posters and title sequences, neon sign photography, TV packaging from the VHS era. Do not copy specific works, film logos, or album covers.

## What it is / What it is not

- What it is: **the future viewed from the 80s**. Dark ground; all light comes from sourced emitters (neon tubes, screens, headlights, sun); deep purple or blue base with one or two neon colors; surfaces either reflective chrome or analog tape/CRT texture.
- What it is not: the AI default purple-pink gradient glowing everywhere, a frame with no light source and no period feel. Nor must you haul up the whole "grid + sunset + chrome type" set; that's only the most common image of the genre.

## Telltale signals: pick 2–3 per film

Viewers recognize synthwave from two or three signals; stacking all of them makes it look like an asset pack.

| Signal | What it looks like | Suited themes |
|---|---|---|
| Perspective grid floor | Glowing grid converging to the horizon, rolling toward the camera | Speed, advance, game |
| Layered sunset | Half-circle gradient, horizontal cut stripes | Ending, mood |
| Chrome headline | Vertical multi-stop gradient + bright edge + starburst highlight | Title, logo |
| Neon tube sign | Tubes with bends, joints, brackets; lettering lighting stroke by stroke | Brand, shop, nightlife |
| Night skyline | Silhouette towers, window lights turning on one by one | City, tech, urban mood |
| Headlights and light trails | Red taillights trailing long-exposure lines, street lamps passing one by one | Driving, journey, speed |
| Palm and coast | Palm silhouettes, low buildings under a pink-blue sky | Vacation, summer, lifestyle |
| Lasers and scan beams | Fan lasers in a club sweeping with the beat | Music, show, party |
| 80s electronic screen | Vector wireframes, amber or green characters, arcade UI | Game, developer, hardware |
| Rainy night reflection | Neon reflections shattered by raindrops on wet ground | Narrative, suspense, opening |
| VHS texture | Tracking noise, color bleed, OSD text in screen corners | Memory, nostalgia, archive |

Rules:

- At least one signal is neither grid nor sunset.
- Choose from the theme: music may use club lasers, games an arcade screen, cities a rainy-night sign.
- Only when the user explicitly asks for the classic outrun, or the reference supplied is already that image, bring up the grid, sunset, and chrome type together.

## The most clichéd version of this style

- Frame: grid floor rolling start to finish + striped sunset centered + chrome type rising from the horizon + purple-pink gradient sky.
- Sound: four-on-the-floor plus gated snare, eighth-note saw bass, ♭VI – ♭VII – i loop.
- In the brief's style field, state which clichés this film breaks, or why it deliberately keeps them (e.g., the user asked for the classic version). When keeping them, spend the effort elsewhere: composition, camera, rhythm, or a memory point no one has done before.

## Fit

- Uses: title cards, music shorts, retro-themed promotion, a segment of a portfolio.
- Content: music, games, retro brands, nightlife, cars, city.
- Not suited to: themes unrelated to the 80s or night, and not requested by the user; it isn't a generic "tech feel."

## Technical approach

Canvas 2D draws grid, skyline, tubes, light trails (perspective grid computed with projection formulas); scenes needing spatial travel (driving, ground-skimming flight) use Three.js. WebGL post for bloom and light scanlines; VHS texture is mixed in per the `crt-vhs.md` post, using only one or two elements. Rainy reflection = scene flipped vertically + blur + ripple displacement varying with t, then darkened.

## Material and rendering

Only the chosen signals are built; here is how each:

- Neon tube: the bright core a near-white thin line, wrapped in several layers of wider, fainter same-color lines (or bloom). Tube has thickness, elbows, and metal brackets; an unlit tube is a dark-gray glass tube, not vanishing into thin air.
- Perspective grid: horizontal line spacing shrinks exponentially with distance, rolling toward the camera over time (`offset = (t * speed) % gap`).
- Sunset: half-circle + vertical gradient + horizontal cut stripes (spacing widening top to bottom).
- Chrome type: vertical multi-stop gradient (sky blue → white → deep blue → orange) + bright edge + one starburst highlight.
- Skyline: silhouette towers, lit windows distributed with a fixed seed; distant towers bluer and fainter, a fog layer on top.
- Light trail: long line along the path, head bright tail dark, like a long-exposure photo.
- Star field: fixed-seed dots, occasional flicker.

## Color palette

- Examples (follow the idea, don't copy verbatim): deep purple `#140A2E` / magenta `#FF2E97` / cyan `#00E5FF`; deep blue `#0B1033` / amber `#FFB300` / cyan `#3FE0D0`; near black `#0A0A12` / taillight red `#FF3B30` / streetlamp white `#F2F2F2`.
- Derivation: pick one base between deep purple and deep blue (very dark); at most two neon colors from the theme; use the brand color as neon if it works. Magenta plus cyan is only one option; amber plus cyan (electronic screen), red plus white (car and street lamps), a single pink (one sign) all work.
- Glow goes only to sourced things; the background stays dark.

## Typography

80s display faces: Monoton, Audiowide, Michroma, Orbitron (sparingly), bold italic (Russo One); neon handwritten may use Pacifico / Mr Dafoe type (OFL); electronic-screen signals use a monospace pixel face.

## Motion

- The sense of advance picks one signal: grid rolling, light trails pulling back, skyline parallax, street lamps passing one by one. Constant speed is correct here; it expresses always being on the road.
- Headline pushed in or raised with spring `{1.6, 0.9}`.
- Neon lighting: flash twice first (bright/dark 1–2 frames each), then hold steady; the sign powers on in stroke order.
- Beat: neon brightness pulses once on the downbeat.

## How the frame stays alive

- One tube has a bad contact, flickering once or twice at intervals (two or three times across the film); skyline windows light and go out one by one; reflections on wet ground shattered by raindrops.
- When grid and sunset are used: the grid keeps rolling forward, sunset stripes creeping slowly upward.
- Distant stars and scanlines flicker faintly, below the main subject in brightness.

## Camera grammar

| Camera move | What it expresses | Suited content |
|---|---|---|
| Ground-skimming forward flight (grid, highway) | Speed, advance | Opening, transition |
| In-car or rear-view mirror view | Midnight drive, looking back | Narrative |
| Low angle up at a neon sign | Grandeur, emblem | Title, logo |
| Street-level track past signs | Cruise | Segment |
| Push in to a screen, entering its world | Entry, crossing | Transition |
| Top-down of a rainy intersection | City, loneliness | Opening |

## Sound palette

Pick two or three synthwave sound signals too: gated large-reverb snare (`snare` + reverb 0.5), eighth-note saw bass (`bass` with glide), wide saw pad (`pad` voices 7, cents 20), warbling saw lead, FM electric piano, arpeggiator, a little `wow` on the music bus (like music on tape). BPM 80–118. Tier 1 synthesis fits well.

Groove and harmony (examples only, not exhaustive): four-on-the-floor plus gated snare is the most common; think of others first: half-time darksynth, shuffled italo, opening with arpeggiator and no drums, overall slowed and pitch-dropped vaporwave feel. Harmony from minor or Dorian; beyond ♭VI – ♭VII – i, try i – ♭VII – ♭VI – V, or stay on one chord for the whole segment, advancing through timbre change.

## Native moves

- A neon sign powers on stroke by stroke, one with a bad contact, lighting up only at the end: suited to logos and titles.
- The lettering appears first in the wet-ground reflection; the camera rises to reveal the real sign: suited to openings, with a touch of suspense.
- Light trails write a shape or logo in long exposure: suited to end cards.
- Push into an electronic screen, its wireframe world becoming the next shot: suited to transitions.
- Pass through a neon frame into the next shot: suited to transitions.
- Type rising from the horizon and lighting up neon, sun stripes opening and closing on the beat: the classic outrun move, used when the user wants the classic version.

## Room to vary

- Structure: one midnight drive; one street's signs lighting up one by one; one arcade run to the final level; club lasers sweeping denser with the beat; the same corner from dusk to late night.
- Opening: a tube flickering twice in the dark; a patch of reflection on rainy ground; headlights growing closer in the mirror.
- Ending: the whole street's signs go out, only the logo lit; the car drives off, leaving two taillights; screen powers off, the frame collapsing to one bright line.

## Pitfalls

- Made into the AI default purple-pink gradient: the frame needs light sources and period signals; hold it up with the signals table, not the gradient.
- The whole set brought up at once with no reason: viewers see an asset pack and can't remember the film. Swap in theme-related signals.
- Too much glow, the frame a mush: bloom only on highlights (threshold > 0.8).
- Banding after encoding: add light grain (`--grain 3`).
- Unlit tubes vanishing outright: a real tube stays on after switch-off, a dark-gray glass tube.
