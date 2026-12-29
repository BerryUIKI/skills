# Hand-Drawn Style Infographic Template

This file is used to generate infographics with a "hand-drawn / notebook / doodle / warm macaron / morandi misty" feel:

- Study notes / knowledge cards / concept diagrams
- WeChat Official Account / Xiaohongshu "hand-drawn recommendation" posts
- Teaching handouts / classroom doodles
- Travel journal / food journal / reading notes
- Event notices / warm-toned event posters

Characteristics:

- All lines have slight wobble / irregularity (hand-drawn wobble)
- Low-saturation, warm colors, like watercolor or colored pencils
- Plenty of "whitespace + doodle decorations" between elements
- Lettering has a handwritten feel (not a computer font)
- Color fills leave a margin, like hand coloring

> Design judgment: hand-drawn style is a "style language" with extremely high freedom; concrete elements differ greatly across topics (study / food / travel / mood). **Forcing JSON would instead restrict the freedom of the composition**, so this template uses a hybrid form of "**structured natural-language prompt + parameter table + element checklist**", which feels more natural than pure JSON.

## Applicable Scenarios

- Study notes / concept breakdowns / knowledge cards
- "Hand-drawn version" of step tutorials / how-tos / operational flows
- "Hand-drawn version" of lists / checklists / rankings
- Warm-toned content (emotions / healing / food / travel)
- Official Account / Xiaohongshu / social platform "journal style" visuals

## When to Use

- The user mentions "hand-drawn / journal / sketch notes / doodle / notes / class notes / macaron / morandi / warm / healing"
- The user wants a visual that is "friendly, easy to read, and does not look like a PPT"
- The user wants "the reader to feel it was drawn by a real person"

Do not use:

- The user wants a high-density explainer causal chain / anatomy diagram (use `infographics/legend-heavy-infographic.md`)
- The user wants a modular bento grid (use `infographics/bento-grid-infographic.md`)
- The user wants an engineering-precision flowchart / architecture diagram (use `technical-diagrams/`)
- The user wants a publication-grade chart (use `academic-figures/publication-chart.md`)
- The user wants a genuine healing-style scene illustration (use `scenes-and-illustrations/healing-scene.md`)

## Priority Order for Asking for Missing Information

1. Topic (what to convey? e.g., "5 Ways to Brew Coffee", "Pomodoro Technique", "Top 10 Shanghai City Walks")
2. Number of items (3-7 recommended)
3. Palette tone (macaron warm cream / morandi misty / kraft paper / chalkboard)
4. Whether there is a character / mascot (a cat / a stick-figure person / no character)
5. Aspect ratio (Xiaohongshu 3:4 portrait / Official Account 16:9 landscape / 1:1 square)
6. Whether to divide entries with color blocks or use a "free layout"

## Main Template: Hand-Drawn Style Infographic

📖 Description

The whole image is an infographic "as if hand-drawn in a notebook": warm background + large hand-lettered title + 3-7 hand-drawn cards / circles / bubbles + stick-figure icons + doodle decorations + hand-drawn connecting arrows.

📝 Prompt (structured natural-language template)

```
A hand-drawn educational infographic in the style of a high-quality bullet journal page.

Topic: {argument name="topic" default="5 core steps of the Pomodoro Technique"}.

Aspect ratio: {argument name="aspect_ratio" default="3:4 portrait"}.

Background:
- Warm {argument name="background_color" default="cream / off-white"} paper texture with subtle grain.
- Optional washi-tape strips in the corners (diagonal stripes, muted tones).
- DO NOT use pure white or pure black background.

Color palette:
- {argument name="palette" default="macaron"} — describe colors:
  - macaron: warm cream #F5F0E8 background, muted blue #A8D8EA, lavender #D5C6E0, mint #B5E5CF, peach #F8D5C4, coral red #E8655A accent
  - morandi: dusty sage, terracotta, mustard, taupe, soft brick
  - kraft: kraft paper background, dark brown ink, tomato red accent, muted navy
  - chalkboard: dark slate background, white chalk, yellow / coral / mint chalk highlights
- Limit to 4-5 colors total. Use the accent color sparingly for emphasis.

Title:
- "{argument name="title" default="5 Steps of the Pomodoro Technique"}" in large hand-lettered calligraphy at the top.
- Title sits inside a hand-drawn frame: irregular oval, scalloped rectangle, or wavy banner.
- Optional subtitle below in smaller handwritten print.

Body:
- {argument name="item_count" default="5"} information items.
- Each item is presented as a hand-drawn card / rounded rectangle / cloud bubble / circle, with:
  - A number badge (1, 2, 3 ... in a circle, drawn by hand)
  - Item title in bold handwritten text
  - 1-2 lines of body text in neat handwritten print
  - A simple doodle icon (1-2 strokes, NOT realistic) representing the item
- Items can be arranged: vertical list / 2-column grid / circular wheel / winding path.

Doodle decorations (sprinkle naturally, not symmetrically):
- Tiny stars, sparkles, hearts, arrows-curvy, dotted lines, exclamation marks
- Hand-drawn underlines and circle-marks for emphasis on key words
- Smiley / frowny faces (😊 ☹) as quality indicators where relevant
- Optional: a single mascot character (a cat / a stick-figure person / a coffee cup with face) as the "narrator"

Style enforcement:
- ALL lines have visible hand-drawn wobble — never perfectly straight
- ALL color fills leave a tiny gap before the outline (hand-painted feel)
- All text is hand-lettered — NO computer fonts, NO Helvetica, NO Arial
- Slight imperfection is intentional — it should NOT look digitally precise
- The whole image feels like a single page from someone's notebook

Composition:
- Generous whitespace (~30-40% of the canvas)
- Information hierarchy: title > item titles > body > doodle decorations
- Items are large enough to be readable; do not cram

Language: {argument name="language" default="English (handwritten feel)"}; technical / proper nouns can stay in English.
```

### Parameter Strategy

- **Must ask**: `topic`, `item_count`, `aspect_ratio`
- **Can default**: `palette` (macaron by default), `background_color` (follows palette), `language` (English by default)
- **Can randomize**: whether a mascot appears and which mascot, the specific doodle shapes, card shape (rounded rectangle / cloud / circle)

### Auto-Completion Strategy

- When the user only gives `topic`:
  - Automatically decide 5 key points (unless the topic is clearly list-like, e.g., "7 habits", in which case use 7 items)
  - Automatically use the macaron palette
  - Automatically use 3:4 portrait (Xiaohongshu-friendly)
  - Omit the mascot (unless the topic suits one, e.g., a cat naturally appears for "5 Steps of Cat Care")
- User says "I want Xiaohongshu style" → palette automatically picks macaron or morandi, aspect 3:4
- User says "teaching / classroom" → palette automatically picks chalkboard or macaron
- User says "warm / food / healing" → palette automatically picks morandi or kraft

## Variant 1: Blackboard Chalk Hand-Drawn Infographic

Replace the palette in the prompt above with `chalkboard`:

```
Background: dark slate / chalkboard green (#2F4F4F) with faint chalk dust texture.
Lines and text: white chalk with visible pressure variation.
Highlights: yellow chalk for important keywords, coral / mint chalk for accents.
Decorations: hand-erased smudges in the background, chalk arrows, chalk underlines.
```

Suitable for: teaching handouts, class culture walls, knowledge explainers with a "classroom" feel.

## Variant 2: Kraft Paper Warm Hand-Drawn Infographic

Replace the background with `kraft paper`:

```
Background: warm kraft paper #C9A876 with visible paper fibers.
Lines and text: dark espresso brown #3E2723 with hand-drawn wobble.
Accents: tomato red #E63946, muted teal #457B9D.
Decorations: stamp marks, dotted borders, thread / yarn doodles, postal style elements.
```

Suitable for: vintage journals, coffee / baking / slow living, cultural merchandise.

## Variant 3: Monochrome Pencil / Minimal Hand-Drawn Infographic

```
Background: pure cream #FAF7F2.
Lines: single dark color (charcoal #2B2B2B or sepia #6B4423) only.
NO multi-color fills. Use varying line weight and cross-hatching for shading.
Decorations: minimal — just dotted lines and small symbols.
```

Suitable for: restrained / literary / serious content that still needs a hand-drawn feel (philosophy, reading notes).

## Pitfalls to Avoid

- Any element with a perfect geometric shape / straight line → loses the hand-drawn soul
- Using computer fonts such as Helvetica / Arial / Source Han Sans → instantly feels plastic
- Filling color to the edges with no margin → looks like a digital sticker, not hand-drawn
- Gradients / shadows / glassmorphism / metallic textures → completely off track
- 6 or more main colors in one image → loses the journal's restraint
- Too-tight line spacing / uniform font size → loses hierarchy
- Decorations overpowering the information → content becomes unreadable
- All information cards exactly the same shape (five identical rounded rectangles) → loses the hand-drawn organic feel
