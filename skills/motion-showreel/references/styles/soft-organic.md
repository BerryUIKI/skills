# Soft organic (soft-organic)

> Warm grainy gradients, slowly morphing organic shapes, elegant serif italics: the frame is like morning light, quiet, intimate, relaxing.
> Reference (study grammar only): lifestyle and wellness brand motion identities, grainy gradient posters, contemporary graphic design with organic forms, humanist editorial typography. Do not copy specific brands.

## What it is / What it is not

- What it is: **warmth and breath**. Colors transition softly like light, shapes morph slowly like living things, layout carries a humanist air; motion slow, soft, without edges, overall rhythm like breathing.
- What it is not: the AI default purple-pink gradient (no grain, no light source, oversaturated, glowing everywhere); nor the liquid metal and melting blobs of `liquid-shader` (strong reflection, strong structure).

## Telltale signals: pick 2–3 per film

| Signal | What it looks like | Suited themes |
|---|---|---|
| Grainy gradient | Two or three colors transitioning softly, surface with visible fine grain | Background, mood |
| Organic shape | Rounded irregular blobs slowly morphing | Life, growth |
| Serif italic | Elegant italic serif headline | Brand, manifesto |
| Diffused light spot | A soft pool of light in one corner, slowly moving | Dawn, hope |
| Paper and fabric | Faint paper grain, linen or cotton texture | Handmade, natural |
| Plant silhouette | Soft silhouette or shadow of leaves, branches | Nature, wellness |
| Thin-line illustration | Extremely thin single-line figures or objects | Humanist, life |
| Rounded card | Rounded card with soft shadow carrying information | Product, feature |
| Generous whitespace | One screen holds only one sentence and one shape | Restraint, premium |
| Breathing circle | One circle slowly enlarging and shrinking | Meditation, focus |
| Daypart color temperature | Color shifts over time cool to warm or warm to cool | A day, change |

Rules:

- Pick 2–3 per film, at least one not in "The most clichéd version" below.
- Choose signals from the theme; don't deploy all of them in order.
- Grain is the key to keeping this style from sliding into AI gradient: gradients must carry grain (`--grain`), and light needs direction and a source.

## The most clichéd version of this style

- Frame: big pink-orange-purple gradient background, a few blurred colored light balls drifting slowly, a thin white sentence in the center, logo fading in at the end.
- Sound: piano single notes over a large-reverb ambient bed.
- In the brief's style field, state which clichés this film breaks, or why it deliberately keeps them (e.g., the user asked for the classic version). When keeping them, spend the effort on composition, camera, rhythm, or one unexpected memory point.

## Fit

- Uses: brand mood films, lifestyle and wellness product promotion, app feature intro, holiday greetings, logo interpretation.
- Content: wellness, meditation, skincare, sleep, mental health, fintech peace of mind, women-oriented brands, humanist themes.
- Not suited to: themes needing energy and impact; hardcore tech, games.

## Technical approach

WebGL fragment shader for gradients and organic shapes: gradients stack several moving Gaussian lights (not linear gradients); organic shapes use SDF with low-frequency noise perturbing the boundary; or Canvas 2D stacking large-radius radial gradients with `filter: blur()` for softening (measure speed first). Text and cards layer on top via DOM or Canvas. Grain must be added: `--grain 4–8`.

## Material and rendering

- Gradient: 2–4 colors, interpolated in OKLab (won't gray or dirty in the middle); transitions broad and soft between colors.
- Light: one main light direction, light spot in one corner, the other slightly dimmer, like natural light by a window.
- Organic shapes: boundaries perturbed slowly by low-frequency noise (low frequency, small amplitude); morphing periods staggered between shapes.
- Grain: fine, even, monochrome (no colored noise), slightly visible in shadows.
- Cards: large rounded corners, very faint shadow, background color slightly lighter than the frame.

## Color palette

The values below are examples; follow the idea, don't copy them verbatim.

- Morning light: cream `#FFF4E6` / apricot `#F7C59F` / rose gray `#D8A7B1` / ink `#3A2E2A`
- Sage: off-white `#F4F1EA` / sage green `#A3B18A` / terracotta `#C97C5D` / deep green `#344E41`
- Dusk: mist blue `#C9D6DF` / lavender gray `#B8A9C9` / warm orange `#E8A87C` / deep blue `#22303C`
- Derivation: start from the brand color, lower saturation and raise lightness, then find two adjacent warm or cool colors in OKLab for the gradient; text in dark (not pure black). Every color's saturation is one notch lower than you'd expect. Pink-orange-purple is the most common grouping.

## Typography

- Titles: italic serif or elegant serif (Instrument Serif, Fraunces italic, Cormorant, Playfair Display); for Chinese, Source Han Serif or LXGW WenKai.
- Body and labels: humanist sans (Inter, DM Sans, Manrope).
- Large size contrast, light weight; tracking slightly open.

## Motion

- Slow: main elements enter over 0.8–1.5 s, using `glide` or spring `{1.2, 1.0}` (no rebound).
- Organic shape morph period 6–12 s; the gradient's light source moves even slower.
- Text entry: rising from slight blur and 10–20 px below, opacity and blur changing together.
- Almost no hard cuts; segments transition via flowing color or shape morphing.

## How the frame stays alive

- The gradient's light source moves slowly, color changing like skylight; organic shapes gently breathe and morph.
- Grain changes over time (time noise from `--grain`), giving flat areas life too.
- Text holds still after landing, left for viewers to read.

## Camera grammar

| Camera move | What it expresses | Suited content |
|---|---|---|
| Nearly still, shapes change on their own | Calm, focus | Meditation, brand |
| Extreme slow push-in | Intimacy, closeness | People, mood |
| Pan through foreground plant silhouettes | Natural, everyday | Lifestyle |
| Pull out from one shape | Reveal | Reveal |

## Sound palette

Warm soft timbres: `pad` (few voices, small cents, low lowpass), `mallet({ material: 'kalimba' })` or `'vibes'`, `pluck` (low bright); ambient `ambience({ kind: 'rain' })` or bird-song-like bed. Tier 2 piano samples fit well.

Groove and harmony (examples only, not exhaustive): no drums, or only very light hand drum and shaker; major sevenths, ninths, Lydian; slow lo-fi groove; or no beat at all, just bed and a few notes. Reverb large and soft, no sidechain.

## Native moves

- One shape slowly morphs into the logo: suited to brand debut.
- Color temperature flows cool to warm across the frame into the next segment: suited to transitions and "a day" structures.
- A breathing circle, text appearing with its rhythm: suited to meditation, focus, guidance.
- A light spot sweeps a line of text, the letters emerging from the light: suited to titles.
- Big pink-orange-purple gradient plus blurred light balls: classic, and the easiest to slide into the AI default taste.

## Room to vary

- Structure: a day from dawn to night; one breath (inhale → hold → exhale); a seed growing into a plant; three sentences, one color temperature each.
- Opening: a pool of light slowly brightens in a corner; a shape grows from one point.
- Ending: all shapes melt into the logo; light dims slowly, leaving one sentence.

## Pitfalls

- Sliding into the AI default purple-pink gradient: lower saturation, add grain, give light direction, warm neutral ground.
- Banding in gradients: OKLab interpolation + `--grain`; `--crf 14` if needed.
- Too slow and empty, information not landing: at least one clear information point every 3–4 s.
- Shader slow under software rendering: measure single-frame time first.
- Text too thin and light to read on mobile: check body size and contrast in mobile frame grabs.
