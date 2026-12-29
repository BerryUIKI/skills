# Soft toy 3D (soft-3d-toy)

> Rounded matte geometry, clay and toy texture, soft shadows; things bounce, squash, and hop, making you want to reach out and squeeze them.
> Reference (study grammar only): clay animation, designer toys, rounded geometric style in brand 3D illustration. Do not copy specific characters or IPs.

## What it is / What it is not

- What it is: **all edges rounded**, **matte material** (high roughness, a hint of subsurface scattering feel), soft large-area light and contact shadows; motion exaggerated and springy (squash and stretch).
- What it is not: photorealistic rendering; nor a hard-edged low-poly style.

## Telltale signals: pick 2–3 per film

| Signal | What it looks like | Suited themes |
|---|---|---|
| Squash and stretch | Flatten on landing, elongate on bounce | Energy, lightness |
| Chain reaction | One object knocks over the next, passing along like dominoes | Process, causation |
| Clay fingerprints | Surface with hand-squeezed dents and fingerprints | Handmade, warmth |
| Designer-toy character | Round head, big body, two dots for eyes | Mascot, brand character |
| Building blocks and connectors | Cubes clip together by snaps | Assembly, construction |
| Inflatable and balloons | Swelling, leaking, floating away | Growth, celebration |
| Jelly and gummies | Translucent, wobbly soft bodies | Food, fun |
| Miniature scene | Desk-sized small rooms, little town | Scene, life |
| Molded into a new shape | One object squeezed and pulled into the next form | Transformation, morph |
| Poured into a container | Many small objects fill one shape | Convergence, ending |

Rules:

- Pick 2–3 per film, at least one not in "The most clichéd version" below.
- Choose signals from the theme; don't deploy all of them in order.

## The most clichéd version of this style

- Frame: coral, mint, and sky-blue balls and cubes on a cream ground; one ball drops and bounces twice, everything squeezing into the logo.
- Sound: marimba, pop, boing spring sounds, cheerful major key.
- In the brief's style field, state which clichés this film breaks, or why it deliberately keeps them (e.g., the user asked for the classic version). When keeping them, spend the effort on composition, camera, rhythm, or one unexpected memory point.

## Fit

- Uses: product promotion (friendly products), mascot debut, explainer shorts, logo interpretation.
- Content: consumer apps, education, children, food, community, gamified features.

## Technical approach

Three.js: `RoundedBoxGeometry` (addons), spheres, capsules, tori to build objects; `MeshStandardMaterial` / `MeshPhysicalMaterial`, roughness 0.6–0.9, sheen may add a velvety feel; one large soft light (`RectAreaLight` or a large directional light + soft shadow) plus ambient; ground uses `ShadowMaterial` to catch shadows. Post may add slight depth of field. `--dpr 2`.

## Material and rendering

- Saturated but not glaring pastels; adjacent colors for different parts of the same object.
- Contact shadow (a soft dark patch where the object lands) matters more than cast shadow.
- Surface may carry an extremely fine noise bump (clay fingerprint feel, used sparingly).
- Background is a solid color or very soft gradient, ground and background blending seamlessly.

## Color palette

The values below are examples; follow the idea, don't copy them verbatim.

- Cream `#FFF4E6` / coral `#FF8A73` / mint `#7ED9C3` / sky blue `#7CB7FF` / butter `#FFD66B`
- Lavender ground `#E9E4FF` / purple `#8B7CFF` / peach `#FFB59E` / ink `#2B2540` (eyes and text only)
- Rule: at most three colors per object; background lighter and lower saturation than the subject.
- Derivation: background lighter and less saturated than the subject, at most three colors per object. The main color derives from the brand, with soft lightness pulled in OKLab; cream plus candy colors is the most common grouping; earth-tone clay, monochrome, or small highly saturated objects on a dark background also work.

## Typography

Rounded bold: Fredoka, Baloo 2, Nunito Black, Rubik (OFL); for Chinese, ZCOOL Happy, Source Han Sans Heavy. The lettering may itself be squeezed into 3D rounded type.

## Motion

- Spring `{2.8, 0.45}`: noticeable rebound; squash on landing (y compressed 30%, xz spread), stretch on bounce.
- Anticipation exaggerated (crouch then jump); follow-through (ears, antennae settle later).
- Collisions between objects carry timing and squash.

## How the frame stays alive

- Objects breathe gently while idle (squash 2–3%); those with eyes blink once; small accessories like antennae and ears still have after-swing.
- Stagger small actions in time; don't let everything move on the same beat.

## Camera grammar

| Camera move | What it expresses | Suited content |
|---|---|---|
| 45° top-down platform view | A small world | Scene, process |
| Follow the hopping object up and down | Energy | Character debut |
| Push in to one object | Close-up | Product detail |
| Slow orbit around a turntable | Showcase | Product, mascot |

## Sound palette

Playful: `pop` (pitch varying with object size), soft `boom`, xylophone, marimba (`mallet`, material 'xylo' / 'marimba'), light claps and shaker. BPM 100–124.

Groove and harmony (examples only, not exhaustive): elastic straight beat or shuffle; major, Lydian, added ninth; sound-image isomorphism (one note per bounce, pitch following height) fits best; `cowbell`, `rim`, `shaker` as toy percussion. No sidechain, or very light.

## Native moves

- One object falls and bounces another, a chain reaction: suited to process and causation ("one action triggers a string of results").
- An object is molded into the next shape: suited to transformation, morph.
- Many small objects pour into a container and assemble the logo: suited to endings.

## Room to vary

- Structure: one domino-like chain reaction; one character's day; three features popping out of one box.
- Opening: a ball drops from above and bounces twice; a box wobbling.
- Ending: all objects squeeze into the logo shape, the last one bouncing up to settle.

## Pitfalls

- Over-bounce looking cheap: unify spring settings within a family, the main subject bouncing less than small props.
- Material too bright and slippery turns plastic: keep roughness high.
- Don't draw realistic facial features on characters: at most two dots for eyes.
