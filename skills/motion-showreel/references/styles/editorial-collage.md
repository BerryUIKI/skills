# Editorial Collage (editorial-collage)

> Cut-out photos and colored paper, torn edges, tape, stickers, handwritten annotations, layered one on another to assemble a moving magazine page.
> References (learn the grammar only): collage layouts in fashion and music magazines, Dada collage, the contemporary social-media scrapbook style. Do not copy specific works or copyrighted images.

## Essence / What It Is Not
- Essence: **every element looks like a piece of cut-out paper** (white border, torn edge, drop shadow), arranged deliberately off-grid; handwriting, circles, and arrows form a second layer; elements look as if placed down by a hand.
- Not: a tidy grid layout; nor a cheap sticker style plastered with memes.

## Recognition Signals: Pick 2–3 per Piece
| Signal | What It Looks Like | Suited Themes |
|---|---|---|
| Cut-out white border | Photos and colored paper carry a white border and light shadow | People, works |
| Torn edge | Paper edges are frayed tears | Reveal, breaking through |
| Tape | Semi-transparent tape with serrated ends holds things down | Handmade, record |
| Halftone photo | Photo turned into monochrome dots, then layered over a colored paper | Fashion, music |
| Handwritten annotation | Marker circles, arrows, underlines, asterisks | Highlight selling points |
| Ransom-note letters | Each letter cut from a different paper | Mystery, manifesto |
| Colored-paper geometric blocks | Cut circles, strips, irregular shapes | Abstract, rhythm |
| Stickers and tags | Price tags, dot stickers, numbered labels | Product, checklist |
| Staples and paper clips | Small metal fasteners pin paper pieces together | Archive, document |
| Magazine page elements | Page numbers, column names, masthead, barcode | Publishing, brand |
| Polaroid photo | Photo in a white frame with a wide bottom border | Memories, people |

Rules:
- Pick 2–3 per piece, at least one of which does not appear in the "most cliché version" below.
- Select signals from the theme; do not use them all in order.

## The Most Cliché Version of This Style
- Visuals: kraft paper base, tape, Polaroid, red handwritten circle, ransom-note title, every paper piece dropping down crookedly.
- Sound: paper foley plus a light plucked shuffle.
- In the brief's style field, state which clichés this piece breaks down, or why it deliberately keeps them (e.g., the user explicitly wants the classic version). When keeping them, spend the effort on composition, camera, pacing, or one unexpected memorable detail.

## Fit
- Uses: promo shorts, quote beat cuts, people or team introductions, event previews.
- Content: streetwear trends, lifestyle, creative teams, young brands, personal portfolios.

## Technical Approach
Canvas 2D. Assets come from user-provided photos or product images (cropped into irregular shapes), or code-drawn colored paper and graphics. Torn edges use a noise-generated polygon path as the clip; shadows use a very small `shadowBlur` and offset. Handwritten annotations are stroked with SVG paths or drawn segment by segment on Canvas.

## Material and Rendering
- Cut-out paper: irregular polygon clip + 2–4px white border + light shadow. Each piece has a fixed slight rotation (±6°, decided by the seed).
- Tape: semi-transparent rectangle with serrated ends, slightly rotated.
- Halftone photo: the photo may be made into monochrome halftone, then layered over a colored paper.
- Handwriting layer: marker-textured lines (round tip, slight jitter), circles, arrows, underlines, asterisks.

## Color Palette
The values below are examples; follow the idea, do not copy them verbatim.
- Kraft paper `#E8DCC6` / Ink `#1B1B1B` / Tomato red `#E8452C` / Cobalt blue `#2A4BD7`
- White `#FAFAF7` / Black `#111` / Neon green `#B6FF3B` / Pink `#FFB4D9`
- Rule: one base color, two to three paper-piece colors, handwritten annotations in only one color.
- Derivation: one base color (paper tone, white, or dark all work) + two to three paper pieces + one annotation color, drawn from the theme or brand; kraft paper plus tomato red is the most common.

## Typography
- Titles: bold serif or grotesque cut into paper pieces (DM Serif Display, Archivo Black, Rubik Mono One); may use one piece of paper per letter in a ransom-note style (use sparingly).
- Annotations: handwriting fonts (Caveat, Gochi Hand, ZCOOL KuaiLe).

## Motion
- "Being placed down": paper pieces fall from off-frame or from above, with a little rotation, landing with spring `{2.8, 0.55}`; the shadow shrinks on landing (close to the paper surface).
- Handwritten annotations draw in stroke order (`stroke-dashoffset`), at a speed like real writing.
- Stepping (12 fps) may be used to enhance the handmade feel.

## How the Picture Comes Alive
- A corner of tape peels up then presses back; a hand-drawn circle adds a stroke on a keyword; a photo fragment sinks slowly a little, its shadow shrinking along with it.
- These small motions step at 12 fps, consistent with the "hand-placed" texture.

## Camera Grammar
| Camera Movement | Expresses | Suited Content |
|---|---|---|
| Top-down pan across a large desk | Browsing, flipping through | Lists, work wall |
| Push in to one paper piece | Focus | Key information |
| A "hand" takes the piece away | Page turn | Section transition |

## Sound Palette
Paper foley (`swipe` + `highpass`, `click` for tape tearing), marker scribble sound (band-pass noise); music uses light drums, plucked strings, keys. Tier 1 synthesis suffices.

Groove and harmony (examples, not exhaustive): breakbeat, shuffle, or tresillo, with a little handmade looseness (`S.swing`, `S.humanize`); major key, Mixolydian, Dorian; `rim`, `shaker`, `cowbell` for handmade percussion. Small room, no sidechain.

## Native Techniques
- Tear a paper, the next shot lies behind it: suits transitions and reveals.
- Paper pieces layer on one by one, finally assembling a complete poster or logo: suits the ending.
- Handwritten circle around a key point: suits highlighting numbers and selling points.

## Variation Space
- Structure: one day's record in a notebook; a mood board gradually covered; a person's scrapbook.
- Opening: empty desk, the first piece falls; the sound and image of a roll of tape being torn open.
- Ending: all pieces assemble into a title; the camera pulls back, and the whole wall is one magazine cover.

## Pitfalls
- Too many elements turns it into noise: at most 5–7 paper pieces on screen at once.
- Using unauthorized photos and images: use only user-provided assets or code-drawn graphics.
- Shadows too heavy and blurry look like cheap PPT.
