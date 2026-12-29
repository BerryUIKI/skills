# Crayon Storybook (crayon-storybook)

> Crayon, colored pencil, and watercolor marks on paper, changing only about a dozen frames per second, with slightly trembling lines, like a children's picture book that comes to life.
> References (learn the grammar only): hand-drawn picture-book illustration, colored-pencil animation shorts, the brush capabilities of p5.brush. Do not copy specific characters or scenes from any particular picture book.

## Essence / What It Is Not
- Essence: **strokes have direction, weight, grain, and paper texture**; color does not fully fill the outlines; the image steps at 12 fps, and every frame is subtly different (boiling line), while the camera still moves smoothly.
- Not: a flat vector illustration with a paper-texture filter layered on top; nor a realistic face drawn in SVG.

## Recognition Signals: Pick 2–3 per Piece
| Signal | What It Looks Like | Suited Themes |
|---|---|---|
| Boiling line | The line art trembles gently at 12 fps | Hand-drawn, childlike |
| Crayon coloring | Color does not fill the outline, leaving paper tone and stroke direction visible | Warm, innocent |
| Watercolor wash | Colors bleed across the paper with water marks at the edges | Soft, emotional |
| Colored-pencil hatching | Fine diagonal lines build up light and shade | Delicate, quiet |
| Cut paper pieces | Hand-drawn paper pieces are cut out and moved around | Playful, handmade |
| Small characters | Simple bean-shaped or stick-figure characters | Storytelling, mascot |
| Book pages | Margins, page numbers, page-turning motion | Narrative, chapters |
| Erase and redraw | An area is rubbed out with an eraser and redrawn | Revision, change |
| Handwritten lettering | Crooked hand-drawn titles and dialogue | Copy, dialogue |
| Brush enters frame | A brush reaches in from off-frame to paint the next shot | Creation, beginning |
| Notebook grid | Grid or lined paper as the base | Learning, notes |

Rules:
- Pick 2–3 per piece, at least one of which does not appear in the "most cliché version" below.
- Select signals from the theme; do not use them all in order.

## The Most Cliché Version of This Style
- Visuals: crayon figures in tomato red and sky blue on cream paper, a smiling sun in a corner, the book closing at the end with the logo on the cover.
- Sound: xylophone, ukulele, whistling, cheerful major key.
- In the brief's style field, state which clichés this piece breaks down, or why it deliberately keeps them (e.g., the user explicitly wants the classic version). When keeping them, spend the effort on composition, camera, pacing, or one unexpected memorable detail.

## Fit
- Uses: story-driven promotional shorts, explainer shorts, holiday greetings, brand mood films.
- Content: education, children, lifestyle, public good, personal stories, warm brands.

## Technical Approach
p5.js (instance mode + `noLoop()`, set the time in `render(t)` then call `redraw()`) + p5.brush (colored pencil, crayon, watercolor brushes), or write your own strokes on Canvas (many small, translucent, jittery segments along the path). **Brushes are slow**: first measure per-frame cost, then decide duration and frame rate (24 fps output, image stepping at 12 fps, so each frame can be reused every two frames). The paper texture is a pre-generated noise texture layered on top every frame.

## Material and Rendering
- Use `floor(t * 12)` for the stroke random seed: it changes 12 times per second, producing the hand-drawn "boiling" feel.
- Outline: dark colored pencil, slightly open; fill: crayon or watercolor, leaving edges of paper tone visible.
- Watercolor: layered translucent irregular shapes stacked on top of each other, edges darker (pigment buildup).
- Paper: warm white, with fiber texture and slight unevenness.

## Color Palette
The values below are examples; follow the idea, do not copy them verbatim.
- Paper `#F7F1E3` / Line `#3B2F2A` / Tomato `#E8664A` / Sky blue `#6FA8DC` / Grass green `#8CBF6B` / Goose yellow `#F4C95D`
- Night: Paper `#E9E4F2` / Deep blue `#2E3A66` / Moon yellow `#F2D77B` / Pink `#E89BB5`
- Rule: a limited pigment-like palette, leaving paper tone visible, never pure black.
- Derivation: a limited pigment-like palette, leaving paper tone visible, never pure black. The paper tone and pigments come from the theme: night, autumn, monochrome pencil, or just two crayons all work; cream paper with tomato red and sky blue is the most common combination.

## Typography
Handwritten or handcrafted fonts: Patrick Hand, Gaegu, Caveat; for Chinese, use ZCOOL KuaiLe or LXGW WenKai (OFL). Lettering can also be "written" stroke by stroke with a brush.

## Motion
- 12 fps stepping; exaggerated but slow action; characters use simple 2.5D rigs (torso, head, limbs) with easing between key poses.
- Transitions commonly use "redrawing": the new scene is painted stroke by stroke while the old one is erased.

## How the Picture Comes Alive
- Boiling line art: the line art reseeds and trembles gently at 8–12 fps. Apply this only to line art and small areas; a full-screen color block redrawn every few frames reads as flickering.
- Clouds, grass, leaves sway in 12 fps steps; characters blink and breathe.

## Camera Grammar
| Camera Movement | Expresses | Suited Content |
|---|---|---|
| Slow push-in | Entering the story | Opening, emotional beat |
| Layered parallax pan (foreground and background paper pieces) | Depth, journey | Scene movement |
| Page turn | Next chapter | Section switch |

## Sound Palette
Acoustic feel: plucked strings (`pluck`), celesta-like `bell`, soft `keys`; paper and pencil foley (band-pass noise). The Tier 2 piano sample (Salamander) suits this warm style well.

Groove and harmony (examples, not exhaustive): 3/4 or 6/8 sway, light swing; major key, Lydian, added-sixth / added-ninth chords. Picture-music isomorphism (one note per stroke) fits well; `mallet` (glock, marimba), `pluck`, and soft drawbar `organ` can all carry the lead. Small room, no sidechain.

## Native Techniques
- Paint the next shot in one stroke: suits "an idea becoming reality".
- A watercolor wash spreads across the frame and becomes the base color of the next shot: suits transitions.
- Erase and redraw: suits "change" and "correction".

## Variation Space
- Structure: one adventure of a small character; the four seasons turning on the same sheet of paper; a letter from being written to being delivered.
- Opening: a blank sheet, the first stroke lands; a brush reaches in from off-frame.
- Ending: the picture shrinks to a page in a book, the book closes, the cover shows the logo (classic ending; you may also stop on the last stroke, or have the paper lifted to reveal the desk).

## Pitfalls
- Reshuffling strokes randomly every frame (instead of a fixed 12 fps seed) makes the picture flicker violently.
- Brushes being slow causing render time to explode: measure first, then decide.
- Drawing realistic people or facial features: keep it minimal and stylized.
