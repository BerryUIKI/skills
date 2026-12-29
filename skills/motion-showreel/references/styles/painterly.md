# Painterly brushwork (painterly)

> A painting that moves: every stroke has direction, thickness, and pigment grain; light flows across the canvas, and everything inside is gently alive.
> Reference (study grammar only): Impressionist and Post-Impressionist brush language, impasto, plein-air light and color, contemporary digital painting brush animation. Do not copy the composition of specific paintings or the imagery of famous works.

## What it is / What it is not

- What it is: **the image is painted stroke by stroke**. Shapes are built from brushstrokes whose direction follows the object's structure and the light; color is the juxtaposition of several hues within a region, not a flat fill plus noise; the painting is alive, but strokes don't jump erratically.
- What it is not: a photo with an oil-painting filter; nor regenerating strokes at random every frame (that flicker, not life).

## Telltale signals: pick 2–3 per film

| Signal | What it looks like | Suited themes |
|---|---|---|
| Direction-field strokes | Strokes align with the object's structure: sky swirls, ground follows perspective, wall goes vertical | Landscapes, space |
| Short color dabs | Warm and cool short strokes that blend into color only at a distance | Light, air, outdoors |
| Impasto | Strokes carry thickness and highlights, like piled-up pigment | Texture, strong emotion |
| Regional color groups | Each region interleaves 5–8 close colors | Everything |
| Visible canvas texture | The weave shows between strokes | Handmade, real |
| Painting process | The image is painted in stroke after stroke | Opening, creation |
| Flow of light | Light spots flicker on water and leaves | Time, mood |
| Bold outline | A thick dark line defines objects, and the line itself is a stroke | Expressive, strong |
| Palette-knife marks | Broad, flat knife sweeps | Modern, rugged |
| Unfinished edges | The edges keep the underdrawing and canvas unpainted | Process, sincerity |

Rules:

- Pick 2–3 per film, at least one not in "The most clichéd version" below.
- Choose signals from the theme; don't deploy all of them in order.
- Study the language of brushwork, not one famous painting: you can "handle light like the Impressionists," but don't replicate a masterpiece's composition.

## The most clichéd version of this style

- Frame: a swirling Starry-Night sky, sunflowers, yellow-blue contrast, everything whirling.
- Sound: classical piano or a string quartet.
- In the brief's style field, state which clichés this film breaks, or why it deliberately keeps them (e.g., the user asked for the classic version). When keeping them, spend the effort on composition, camera, rhythm, or one unexpected memory point.

## Fit

- Uses: brand mood films, title cards, culture and art promotion, festivals and commemorations, a segment of a portfolio.
- Content: art, culture, food, travel, seasons, nostalgia, premium handmade brands.
- Not suited to: product explainers conveying a lot of information clearly; text-heavy pieces (strokes fight small type); projects under tight render time (this style is slow).

## Technical approach

Two-step Canvas 2D: first paint a flat underpainting offscreen (sets composition and chiaroscuro), then repaint the whole image with a stroke renderer: scatter strokes on a grid (positions use a fixed seed, computed once), each stroke takes its color from the underpainting, offsets by the regional color group, and angles along the direction field, rendered as a bent short bar with a dark edge. Small objects and the subject get a separate layer with finer strokes, or they get shattered by big strokes. Cache static parts; repaint only the moving regions each frame. First measure single-frame time at 960×540; typically 50–150 ms.

## Material and rendering

- Direction field: written per region (sky follows cloud drift, water horizontal, wall vertical, ground follows perspective), swaying continuously over time, not re-randomized per frame.
- Regional color groups: fix 5–8 close colors per region; each stroke draws one from the group, then mixes 30–40% underpainting to preserve light and shadow. Mere color jitter becomes "noise of a single color."
- Strokes: length and width vary by region (short and fine far away, coarse and long up close); each stroke has a very thin dark edge, plus a highlight edge when impasto.
- Canvas: a layer of weave texture beneath, occasionally showing between strokes.
- Subject: separate layer, separate parameters, finally pulled off the background with a clear outline or highlight.

## Color palette

The values below are examples; follow the idea, don't copy them verbatim.

- Plein air: sky blue `#6FA8DC` / grass green `#93C47D` / warm yellow `#F6D365` / violet shadow `#8E7CC3` / canvas `#EFE6D2`
- Warm interior: ochre `#B5651D` / deep red `#7B2D26` / golden yellow `#E1B44C` / olive `#6B6B3A` / dark brown `#2B1D14`
- Cold night: deep blue `#1B2A49` / ultramarine `#3A5BA0` / moon yellow `#F2E2A0` / ink green `#1F3B2D`
- Derivation: fix the light first (outdoor, interior, night), then assign color groups to each region: lit faces warm, shadows cool (with a touch of complement); don't paint shadows in black. Strong yellow-blue contrast is the most common grouping.

## Typography

Keep text in painterly frames sparse: titles in a handwritten or classical serif (Cormorant Garamond, EB Garamond, Playfair Display), or drawn with a brush; for Chinese, Source Han Serif or LXGW WenKai. Place text in a quiet area of the frame, or on a flat color block.

## Motion

- Stroke positions stay fixed; motion comes from the continuous sway of the direction field, moving light spots, and a few subject actions.
- The opening can be "painted out": strokes appear one by one within 0.5–1.5 s in region order.
- Slow push and pan; stroke size is set by screen pixels (redraw when pushing in; strokes don't thicken along with the view).
- Subject action may be stepped (12 fps), matching the handcrafted feel of brushwork.

## How the frame stays alive

- The direction field sways slowly over time, like grass in wind; light spots flicker on water and leaves.
- One or two small subject actions: a wisp of smoke, a bird flying past, a curtain swelling in the wind.
- Only the direction field and light change continuously; don't reseed and repaint the whole frame (that reads as flicker).

## Camera grammar

| Camera move | What it expresses | Suited content |
|---|---|---|
| Extreme slow push in to one brushstroke | Walking into the painting | Memory points, detail |
| Pull from outside the frame into it | The painting comes alive | Opening |
| Tracking pan, like walking past a long painting in a gallery | Time, journey | Narrative |
| Locked-off camera, only light changes | A day, a season | Mood |

## Sound palette

Acoustic texture: Tier 2 piano samples, `pluck` for pizzicato, soft `pad` as string bed; ambient sound (wind, birds, water) fits well. Reverb medium to large.

Groove and harmony (examples only, not exhaustive): 3/4 waltz feel, slow broken chords, no drums; Impressionist harmonic colors (major sevenths, ninths, whole-tone, parallel chords); you can also flip it: pair a painterly frame with modern electronic music for contrast.

## Native moves

- The image is painted stroke by stroke: suited to openings and "creation" themes.
- One region's strokes rotate and regroup into the next shot: suited to transitions.
- Outside the frame is reality (or another style); the camera passes through the frame: suited to "stepping into the work."
- Light sweeps across one side, the frame shifting from cool to warm: suited to time passing.
- Swirling sky plus sunflowers: classic, and the first thing everyone reaches for.

## Room to vary

- Structure: the same scene painted from dawn to night; a blank canvas filled in; one object painted once in each of four seasons; the painter's viewpoint, painting the product stroke by stroke.
- Opening: the first stroke falls on a blank canvas; a frame holds the underdrawing first, color layered on layer.
- Ending: the camera pulls back to reveal a painting hanging on a wall, the label beside it the logo; the pigment dries, the frame holds still.

## Pitfalls

- Re-randomizing strokes every frame: the whole frame flickers. Fix stroke positions; let only the direction field change continuously.
- Only color jitter, no regional color groups: the image becomes "noise of a single color."
- Small objects and the subject shattered by big strokes: separate layer, separate parameters.
- Rendering too slow: cache static parts, measure single-frame time first, report the estimated render time before rendering.
- Text hard to read over busy strokes: place it on a flat region, or give it a quiet background.
- Replicating a masterpiece's composition: study only the language of brushwork and light.
