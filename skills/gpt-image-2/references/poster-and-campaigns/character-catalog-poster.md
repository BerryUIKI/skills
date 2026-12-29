# Character Catalog / Series Card Infographic Poster Template

This file is used to generate an infographic poster where "one base character / a base series of objects splits into N variants (zodiac signs / elements / dynasties / personalities / seasons), each with an independent panel + personalized copy + decorative theme".

Typical uses:

- 12 zodiac series card posters (3 per poster, 4 element posters in total)
- MBTI 16-personality visual poster
- Dynasty / mythology / ethnicity series portraits
- "Same model, different looks" series portrait promotional graphics
- Solar term / month / season series posters
- Character multi-perspective personality profile

Characteristics:

- **One base character** reused across all panels (unified appearance features)
- **N panels** share a unified border / layout / typeface system
- **Each panel** has an independent theme color, decorative motif, and 6-8 copy lines
- Overall looks like "one page of a character / concept dictionary"

How this differs from other templates:

| Template | Focus |
|---|---|
| `portraits-and-characters/character-sheet.md` (existing) | Single character three-view + expressions + costumes |
| `avatars-and-profile/cultural-portrait-series.md` (existing) | Dynasty / ethnicity / literature series portraits (focus on the portrait itself) |
| `avatars-and-profile/character-grid-portrait.md` (existing) | n×n grid portraits (multiple professions / expressions / dynasties) |
| **This template** (new) | **Multi-version cards for the same character, each with an independent theme + 6-8 personality lines + decorative motif** |

## Applicable Scenarios

- 12 zodiac / 4 elements / MBTI / solar term / dynasty / mythology series posters
- SNS sharing graphics of "same model, different looks + personality profile"
- IP character branch profiles
- Personality test / personality classification visual posters

## When to Use

- The user mentions "zodiac / MBTI / solar term / dynasty / personality classification poster"
- One character needs to be split into N versions for display
- Each version needs independent copy + decorative theme
- Output looks like "one page of a catalog" / "one chapter of a profile book"

Do not use:

- Single character multiple expressions → use `portraits-and-characters/character-sheet.md`
- Dynasty / mythology portraits without personality profiles → use `avatars-and-profile/cultural-portrait-series.md`
- n×n portrait collage (no copy) → use `avatars-and-profile/character-grid-portrait.md`

## Priority Order for Asking for Missing Information

1. Series theme (12 zodiac / MBTI / dynasty / season / custom)
2. Number of panels for this poster (3 / 4 / 9 / 12 / 16)
3. Base character description (**live-action / anime / realistic / idol style**) + whether it is the same person
4. Main language (Chinese / English / Japanese / bilingual)
5. Overall aesthetic (**soft cute / vintage archive / minimalist punk / classical gongbi / pastel editorial**)
6. Whether each panel needs an independent theme color
7. Ratio (3:4 portrait by default)

## Main Template: 3-Panel Same-Character Variant Card Poster (Suited to Splitting 12 Zodiac by Element / MBTI by 4 Dimensions)

📖 Description

Portrait poster: header (main title + subtitle) + 3 panels stacked vertically. Each panel splits into character on the left / copy on the right, with an independent theme color, symbol, constellation / motif.

📝 Prompt

```json
{
  "type": "{argument name=\"theme type\" default=\"Zodiac-style character infographic poster\"}",
  "subject_overview": "{argument name=\"subject overview\" default=\"twelve zodiac character list, water signs edition\"}",
  "language": "{argument name=\"language\" default=\"English\"}",
  "format": "vertical poster",
  "style": {
    "overall": "{argument name=\"style overall\" default=\"elegant anime-inspired character catalog with editorial infographic layout\"}",
    "rendering": "{argument name=\"rendering\" default=\"soft polished digital illustration, pastel gradients, delicate sparkles, ornamental border design\"}",
    "mood": "{argument name=\"mood\" default=\"dreamy, celestial, refined, feminine, aquatic\"}"
  },
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect ratio\" default=\"2:3\"}",
    "background": "{argument name=\"background\" default=\"very light pearl white with pale blue-lavender tint, subtle texture, thin decorative frame with filigree corners and tiny stars\"}"
  },
  "header": {
    "title": "{argument name=\"headline text\" default=\"Twelve Zodiac Character Catalog | Water Signs\"}",
    "subtitle": "{argument name=\"subtitle text\" default=\"Feelings · Intuition · Resonance\"}",
    "icons": ["small stars", "{argument name=\"top right motif\" default=\"water droplet emblem in top right\"}", "curled cloud-like line art in top left"]
  },
  "layout": {
    "sections_count": 3,
    "sections": [
      {
        "title": "{argument name=\"section 1 title\" default=\"Cancer\"}",
        "position": "top panel",
        "theme_color": "{argument name=\"section 1 color\" default=\"powder blue\"}",
        "symbol": "{argument name=\"section 1 symbol\" default=\"Cancer glyph inside circle at left\"}",
        "constellation": "{argument name=\"section 1 constellation\" default=\"Cancer constellation at upper right\"}",
        "count": 6,
        "labels": [
          "{argument name=\"section 1 line 1\" default=\"Element: Water\"}",
          "{argument name=\"section 1 line 2\" default=\"Concept: emotional guardian, holds people close to heart\"}",
          "{argument name=\"section 1 line 3\" default=\"Personality: gentle, sensitive, family-oriented\"}",
          "{argument name=\"section 1 line 4\" default=\"Action principle: check feelings first, then protect those who matter\"}",
          "{argument name=\"section 1 line 5\" default=\"Love tendency: approaches slowly, clings closer as they get familiar\"}",
          "{argument name=\"section 1 line 6\" default=\"Social quirk: says it's fine, but actually remembers for a long time\"}"
        ],
        "character": {
          "identity": "{argument name=\"base character\" default=\"young woman model reimagined as zodiac character\"}",
          "pose": "{argument name=\"section 1 pose\" default=\"half-body portrait, facing forward, arms gently wrapped around a large seashell pillow\"}",
          "outfit": "{argument name=\"section 1 outfit\" default=\"light blue celestial slip dress with lace trim and sheer cardigan embroidered with stars and moons\"}",
          "background": "{argument name=\"section 1 bg\" default=\"soft blue night sky with crescent moon, seashell, sparkling stars, stylized ocean wave and tiny water droplets\"}"
        }
      },
      {
        "title": "{argument name=\"section 2 title\" default=\"Scorpio\"}",
        "position": "middle panel",
        "theme_color": "{argument name=\"section 2 color\" default=\"deep violet\"}",
        "symbol": "Scorpio glyph inside circle at left",
        "constellation": "Scorpio constellation at upper right",
        "count": 6,
        "labels": [
          "Element: Water",
          "{argument name=\"section 2 line 2\" default=\"Concept: deep-sea scout, emotions run deep\"}",
          "{argument name=\"section 2 line 3\" default=\"Personality: focused, mysterious, strong-willed\"}",
          "{argument name=\"section 2 line 4\" default=\"Action principle: observe first, then strike with precision\"}",
          "{argument name=\"section 2 line 5\" default=\"Love tendency: loves deeply, values loyalty and possessiveness\"}",
          "{argument name=\"section 2 line 6\" default=\"Social quirk: the more it matters, the less they say; secretly probes\"}"
        ],
        "character": {
          "identity": "{argument name=\"base character\" default=\"young woman model reimagined as zodiac character\"}",
          "pose": "half-body portrait, one hand near chin in a composed enigmatic gesture",
          "outfit": "black semi-sheer dress with gothic details and a dark plum off-shoulder shawl",
          "background": "dark purple celestial sea scene with crescent moon, bubbles, stars, and curling misty water shapes"
        }
      },
      {
        "title": "{argument name=\"section 3 title\" default=\"Pisces\"}",
        "position": "bottom panel",
        "theme_color": "{argument name=\"section 3 color\" default=\"lavender\"}",
        "symbol": "Pisces glyph inside circle at left",
        "constellation": "Pisces constellation at upper right",
        "count": 6,
        "labels": [
          "Element: Water",
          "{argument name=\"section 3 line 2\" default=\"Concept: dream empath, navigated by intuition\"}",
          "{argument name=\"section 3 line 3\" default=\"Personality: romantic, soft, imaginative\"}",
          "{argument name=\"section 3 line 4\" default=\"Action principle: feel first, then drift downstream for answers\"}",
          "{argument name=\"section 3 line 5\" default=\"Love tendency: easily smitten, longs for soul companionship\"}",
          "{argument name=\"section 3 line 6\" default=\"Social quirk: often absorbs other people's emotions too\"}"
        ],
        "character": {
          "identity": "{argument name=\"base character\" default=\"young woman model reimagined as zodiac character\"}",
          "pose": "half-body portrait, one hand lifted as if balancing floating bubbles, other hand resting at chest",
          "outfit": "translucent lavender fantasy dress with soft draped sleeves and shimmering fabric",
          "background": "pale lilac underwater-celestial blend with bubbles, sparkles, and flowing translucent wave forms"
        }
      }
    ],
    "dividers": "three horizontal framed panels with thin ornamental borders"
  },
  "footer": {
    "center_icon": "{argument name=\"footer icon\" default=\"small blue seashell emblem\"}",
    "decorations": ["tiny stars", "fine scrollwork"]
  },
  "constraints": {
    "must_keep": [
      "The 3 panels must use the same base character (unified face / body type / hairstyle base)",
      "Each panel distinguished through costume / props / background motif",
      "Text content clear and aligned (6 personality-profile lines per panel)",
      "Unified overall color theme (e.g., blue-violet palette for all water signs)",
      "Consistent border style dividing panels"
    ],
    "avoid": [
      "Drawing the base character as 3 completely different people",
      "Decorative motifs drifting in style between panels (one realistic, one cartoon)",
      "Personality-profile text taking up more than half the panel area",
      "Drawing in the other 9 zodiac signs / content outside the theme",
      "Too many typefaces (main title + personality list + English zodiac names are enough)"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: theme type (series theme), 3 section titles, base character description
- **Can default**: language (recommended by theme), aspect ratio, decorative motif
- **Can randomize**: concrete copy of the 6 personality-profile lines (generated automatically by character personality)

### Auto-Completion Strategy

- User gives "water signs" → automatically fill Cancer / Scorpio / Pisces + blue-violet tones + ocean motif
- User gives "fire signs" → automatically fill Aries / Leo / Sagittarius + red-orange-gold + flame motif
- User gives "MBTI analyst group" → automatically fill INTJ / INTP / ENTJ / ENTP + purple + geometric motif

## Variant 1: 4-Panel Horizontal Bento Layout (Suited to Splitting a 16-Panel Set Into 4)

📝 Prompt

```json
{
  "type": "4-panel character catalog poster, horizontal bento layout",
  "format_override": "horizontal poster, 16:9 or 4:3",
  "layout_override": {
    "structure": "2x2 grid, 4 equal panels",
    "use_case": "MBTI 4 dimensions (NT / NF / SJ / SP), one representative character per panel in one image"
  },
  "section_count": 4,
  "must_keep": ["4 panels share the same base character", "diagonal / grid balance"]
}
```

### When to Choose This Variant

- Splitting MBTI 16 types into 4 dimensions
- 12 zodiac signs split into 4 elements; rather than 3 per poster, one poster with 4 element representatives
- Landscape sharing channel (Twitter / Moments)

## Variant 2: 12-Panel Full Collection (Not Recommended for a Single Image, If Required)

📝 Prompt

```json
{
  "type": "12-panel full series character catalog poster",
  "section_count": 12,
  "layout_override": {
    "format": "very tall vertical poster, 1:2 or longer",
    "structure": "3 columns x 4 rows OR 4 columns x 3 rows",
    "panel_internal_layout": "much smaller per-panel: 1 character thumb + 3 short labels (not 6)"
  },
  "warning": "The more panels, the more per-cell detail collapses; split into 4 element posters rather than one 12-panel poster"
}
```

### When to Choose This Variant

- One image must cover all 12 zodiac signs / 12 solar terms
- The client accepts sacrificing per-panel detail
- Used as a series overview (not a detail-read graphic)

## Variant 3: Dynasty / Mythology Series Portraits (No Zodiac Symbols, Cultural Motifs Added)

📝 Prompt

```json
{
  "type": "dynastic / mythological character catalog poster",
  "section_count": 3,
  "section_examples": ["Tang / Song / Ming / Qing / Republican era"],
  "style_override": {
    "overall": "elegant editorial portrait series with classical Chinese motifs",
    "palette": "warm beige, antique gold, ink black, vermilion red",
    "decoration_per_panel": "patterns / attire / architecture / vessels corresponding to the dynasty"
  },
  "labels_per_panel_count": 5,
  "labels_examples": ["Era", "Costume features", "Representative vessels", "Personality keyword", "Seal / signature"]
}
```

### When to Choose This Variant

- Cultural-creative / publishing / education history categories
- A "same model in different dynasties" portrait series
- No need for modern classifications like zodiac / MBTI

## Pitfalls to Avoid

- ❌ Drawing the base character as multiple different people → fatal; immediately breaks the core of "multiple versions of the same character"
- ❌ Decorative motifs drifting in style between panels (one realistic, one chibi)
- ❌ Forcing 12 zodiac signs into a 3-panel poster → illegible
- ❌ Personality-profile text covering the face / taking up > 50% of the area
- ❌ Panel borders / typefaces inconsistent → looks like a collage of 3 different posters
- ❌ Forcing extra elements outside the theme (flames in a "water signs" poster)
- ❌ 5+ main colors → loses the series feel
- ❌ One panel 6 lines, another 8 lines, another 4 lines → counts must be equal
