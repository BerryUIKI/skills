# Illuminated Manuscript (illuminated-manuscript)

> Ink writing, mineral pigments, gilding or gold leaf resting on parchment; initials and marginal ornaments slowly come alive with the story.
> References (learn the grammar only): European illuminated manuscripts, Gothic decorated initials, marginal miniatures.

## Essence / What It Is Not

- Essence: taking the page as the compositional unit, organizing text, illustration, and precious gold ornament into one handmade work. The gold's material variation and the page's quietness together form the texture.
- Gilded brushwork and applied gold leaf have different surfaces; treat them per the chosen craft. Do not paint all gold as a mirror surface. Stained glass relies on transmitted light; this relies on reflection of pigments and metal on paper.

## Recognition Signals: Pick 2–3 per Piece

| Signal | What It Looks Like | Suited Themes |
|---|---|---|
| Decorated initial | Large letter nested with plants or a miniature | Literature, opening, brand initial |
| Relief gold ground | Gold ornament with fine grain, seams, or embossing | Craft, treasure |
| Local reflection | As light passes, only metal areas brighten noticeably | Discovery, awakening |
| Parchment page | Warm fiber, edge color variation, light creases | Book, memory |
| Red and blue mineral color | Thick flat pigment, fine ink lines | History, fable |
| Margin vine | Stems and leaves surround the text block, not covering the body | Growth, time |
| Rubric | Short title or first sentence marked in red for hierarchy | Chapter, naming |
| Margin creatures | Birds and beasts give limited performances at the page edge | Light fable, culture |
| Two-column or tidy writing rows | Stable text line spacing, illustration breaking local order | Reading, archive |
| Hand embossing | Dots and engraved lines on the gold ground reveal and hide with the light | Detail, material |

Rules: pick 2–3 per piece, at least one outside the clichés. Specific region, era, and script must have basis; fantasy work must be clearly marked as contemporary interpretation.

## The Most Cliché Version of This Style

- Visuals: yellowed paper, blackletter Gothic, full-screen gold gradient, symmetric vines, floating starlight.
- Sound: solemn choir plus bells, a magic chime every time the gold shines.
- The brief states which classic signals are kept and how the page is rearranged from the theme. It may be small and humorous, or serious; no preset religious story.

## Fit

- Uses: culture and art opening titles, book promotion, literary themes, collectible craft, short fables.
- Content: writing worth slow reading, actions happening within the page, subjects where ornament and meaning interrelate.
- Precise reproduction must note era and source; details without historical basis are fantasy design, not claimed as replica of a relic.

## Technical Approach

- Canvas or SVG separating paper, pigment, ink lines, gold ornament, and animated illustration. Static complex ornament may be cached; only light and action update over time.
- Build separate geometric masks and material layers for gold ornament; do not mistakenly select paper and skin by yellow threshold on the image. WebGL can handle fine normals, roughness, and directional light reflection; Canvas may approximate with a fixed texture plus controlled light band.
- When there are page turns or obvious side views, consider Three.js thin-page mesh, double-sided material, and local bending. A front-facing page need not force 3D for technical complexity.
- SVG paths suit vine unfolding and limited joint animation; Paper.js may assist curve cleanup. Illustration still requires manual inspection of structure and occlusion.
- `--subframes 1–2` suits slow motion; fine ornament may raise `--dpr`. Texture stays fixed in paper coordinates, not per-frame full-screen noise.

## Material and Rendering

- Craft basis: the page reserves text block and illustration positions first, then ink lines are drawn and pigment filled, with gold applied locally and polished or embossed. Let each material occupy a different reflection range.
- Parchment is composed of low-contrast fiber, local color variation, and edge darkening. Stains must not cover the letters; after texture shrinks it should still read as one sheet of paper.
- Mineral color is mainly full flat fill, slight unevenness from pigment thickness; handle subject, leaves, and initial together, avoiding a smooth character pasted onto old paper.
- Applied gold may have fine creases, tiny overlaps, and abrupt light-dark changes; brushed gilding is finer, duller, and more uniform. Embossed dark and light edges follow the same incident direction.
- Metal highlights arise from changes in light source or viewing direction, confined to the gold ornament mask. Wide light bands carry the material feel; a few fine bright dots are accents only, stars cannot replace metal.

## Color Palette

Examples follow the idea only; do not copy verbatim.

- Red-blue-gold: Paper `#EDE0BF` / Blue `#294A79` / Red `#A93F35` / Gold `#B58A39`.
- Botanical manuscript: Paper `#EAE3CA` / Green `#415F46` / Ink `#45372D` / Gold `#C3A458`.
- Dusk page: Paper `#DCCCAE` / Purple `#63516D` / Red `#9A414C` / Gold `#AA7D34`.

First fix paper, ink, main pigment, and metal; the metal's light areas may approach pale cream, dark areas keep brown-yellow; avoid making it an ordinary yellow fill. Body text uses dark ink for contrast.

## Typography

Latin short titles may use self-hosted OFL UnifrakturMaguntia, Cormorant Garamond; Chinese may use Source Han Serif. Blackletter Gothic is only for short readable content; long body text cannot be carried by a decorative font. Historical original text must be verified; contemporary work may use clearly readable Chinese, do not fabricate pseudo-Latin.

## Motion

- With the page as a stable stage, vines, birds, beasts, and letters make local actions by content; motion amplitude is constrained by illustration scale and margin space.
- Leaves unfold in stem order; the motion may be slightly staggered, but all ornament must not breathe together.
- Light movement is continuous and consistent in direction; after the camera stops, keep one slow reflection, then give a quiet end card.
- Handle front/back, shadows, and occlusion on page turns. Without a page-turn requirement, keep the page stable; do not use a universal book transition.

## How the Picture Comes Alive

- One leaf bends slightly where the action happens, distant leaves stay still.
- The gold ground shifts with a moving beam of light; paper and pigment stay matte.
- Margin creatures briefly turn back, lean out, or walk along an ink line, then return to a readable pose.

## Camera Grammar

| Camera Movement | Expresses | Suited Content |
|---|---|---|
| Macro pull back from gold ornament | Seeing the page from a craft detail | Treasure, opening |
| Slow move along the text block | Following text or border | Reading, journey |
| Fixed full-page local performance | A story happening inside ornament | Fable, character |
| Slight oblique angle or grazing light | Make embossing and metal visible | Material, craft |
| Well-grounded page turn | Time or chapter advancing | Literature, history |

## Sound Palette

Tier 1 may use sparse plucked strings, soft organ, low-intensity friction, and paper-turn synthesis. When a specific ancient instrument is wanted, use Tier 2 with licensable samples and label the source truthfully. Do not call a synthesized pluck a real lute recording.

Groove may choose free-time open fifths, gentle slow triple, fine plucked question-and-answer. Small luster changes need not trigger sound; large-room reverb must leave a close-up feel for paper foley.

## Native Techniques

- Foliage in the initial extending into the margin: suits a story unfolding from the text (classic).
- One grazing light revealing embossing formerly inconspicuous: suits discovery and treasure.
- A margin creature walking into the illustration, then returning beside the text: suits the relationship between the book's inner world and reading.
- Ink line leaves the shape first, pigment and gold ornament appear in layers: suits craft process.
- Paper bends lightly, gold ornament lights up while pigment stays unchanged: suits material contrast.

## Variation Space

- Structure: seeing the full page from a gold ornament detail; a small local story within the full page; completing layer by layer in writing and gilding order.
- Opening: an embossing not yet recognizable; an already opened page; an unusual activity beside the text block.
- Ending: return to a full page for quiet reading; one action hidden into the margin; leave a clear entry to the next page.

## Pitfalls

- Yellowed paper and gold swept bright together: use a dedicated gold ornament mask, check brightness changes in paper, pigment, and metal regions separately.
- Only gradient, no micro-structure: add fixed creases, overlaps, or embossing; do not mix gilding and applied gold leaf into one surface.
- Too many stars, whole page glowing: reduce flash points, explain material with reflection direction and roughness.
- Text too tightly enclosed by vines: reserve the text block first, then lay ornament. Recheck Chinese and short titles after pulling the camera back.
- Background old but subject looks like a vector sticker: share ink lines and pigment texture, keep edge treatment consistent.
- Whole-page ornament swaying continuously: move only where the story happens, leave other areas still for reading.
- Body text half-exposed at the frame edge in a close-up pull-back: body text appears only under a framing that reads fully, or adjust text block and camera in advance.
- Character start and end avoid the text but fly across the title midway: reserve a no-fly zone for the whole trajectory; check wings, tail feathers, and other parts beyond the center of gravity.
