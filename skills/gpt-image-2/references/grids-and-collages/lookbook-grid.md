# Lookbook / 9-Grid Infographic Template

This file generates "a list of themes arranged in N cells in one image":

- 7-day outfit lookbook
- 9-grid self-care checklist
- Weekly recipe lookbook
- Monthly plan 9-grid
- Themed list image (10 bests, 7-day habits)

Characteristics:

- Multi-cell list (7 / 9 / 12)
- Each cell independently readable
- Usually with number / date / label
- No strong narrative, emphasis on list display
- Top main title + bottom short summary

## Applicable scope

- Outfit lookbook
- Recipe weekly calendar
- Habit check-in cards
- TOP N list visual

## When to use

- The user mentions "7-day / 9-grid / monthly / lookbook / TOP N"
- The user wants one image that lists a whole checklist

Do not use:

- Marketing banner kit (use `banner-grid-2x2.md`)
- Relationship diagram (use `storyboards-and-sequences/character-relationship-diagram.md`)
- Expression 9-grid (use `avatars-and-profile/character-grid-portrait.md`)

## Priority order for asking about missing information

1. Theme (outfit / recipe / habit / TOP)
2. Cell count (7 / 9 / 12)
3. Content per cell
4. Whether to include number / date / label
5. Style: real photo / illustration / minimal
6. Aspect ratio

## Main template: 7-day outfit lookbook

📖 Description

One whole image: title at the top, 7 outfit cells as the main body, each a full-body outfit, with a short style summary at the bottom.

📝 Prompt

```json
{
  "type": "7-day outfit lookbook",
  "goal": "Generate a 7-day outfit infographic ready for posting on Xiaohongshu / Instagram",
  "title_block": {
    "main_title": "{argument name=\"main title\" default=\"What to wear this week\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"7 days · 7 outfits\"}",
    "position": "top center"
  },
  "subject": {
    "model": "{argument name=\"model description\" default=\"young East Asian woman, natural smile\"}",
    "consistency": "must be the same person across all 7 cells"
  },
  "layout": {
    "format": "{argument name=\"layout\" default=\"4 on top + 3 on bottom, offset layout\"}",
    "panel_count": 7,
    "panel_design": {
      "label_top": "{argument name=\"label format\" default=\"DAY 1 / MON\"}",
      "outfit_caption": "one-line style description"
    }
  },
  "outfits": [
    {"day": 1, "label": "MON", "style": "{argument name=\"day 1\" default=\"commute white shirt + beige trousers\"}"},
    {"day": 2, "label": "TUE", "style": "{argument name=\"day 2\" default=\"knit cardigan + jeans\"}"},
    {"day": 3, "label": "WED", "style": "{argument name=\"day 3\" default=\"dress + flats\"}"},
    {"day": 4, "label": "THU", "style": "{argument name=\"day 4\" default=\"sports sweatshirt + short skirt\"}"},
    {"day": 5, "label": "FRI", "style": "{argument name=\"day 5\" default=\"leather jacket + black straight-leg pants\"}"},
    {"day": 6, "label": "SAT", "style": "{argument name=\"day 6\" default=\"cotton-linen shirt + wide-leg pants\"}"},
    {"day": 7, "label": "SUN", "style": "{argument name=\"day 7\" default=\"hoodie + athletic shorts\"}"}
  ],
  "style": {
    "art_style": "{argument name=\"art style\" default=\"Japanese magazine fashion photography + beige background\"}",
    "color_palette": "{argument name=\"color palette\" default=\"beige + earth tones + black\"}"
  },
  "footer": {
    "summary": "{argument name=\"summary\" default=\"workday commute + relaxed weekends\"}"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"3:4\"}",
  "constraints": {
    "must_keep": [
      "the same person across the 7 cells",
      "outfit style fits the weekly rhythm",
      "strictly unified palette",
      "consistent label font"
    ],
    "avoid": [
      "looking like different people across the 7 cells",
      "high-saturation neon colors in the palette",
      "outfit style drifting into total mismatch",
      "more than 2 fonts"
    ]
  }
}
```

### Parameter strategy

- Ask-first: theme, model description, 7 outfits
- Defaultable: layout, style, palette
- Randomizable: background details

### Auto-fill strategy

- When the user gives "style keywords" (minimal / retro / street): automatically expand 7 outfits
- Default 7 cells + offset layout
- Default Japanese magazine photography style

## Variant 1: 9-grid self-care checklist

📝 Prompt

```json
{
  "type": "9-grid self-care checklist",
  "title_block": {
    "main_title": "{argument name=\"main title\" default=\"9 daily self-care rituals\"}"
  },
  "layout": {
    "format": "3x3 grid",
    "panel_count": 9
  },
  "outfits": [
    {"label": "1", "style": "8 glasses of water"},
    {"label": "2", "style": "10-minute stretch"},
    {"label": "3", "style": "15 minutes of sun"},
    {"label": "4", "style": "deep breathing"},
    {"label": "5", "style": "write down 3 things to be grateful for"},
    {"label": "6", "style": "listen to a favorite song"},
    {"label": "7", "style": "call family"},
    {"label": "8", "style": "10 pages of a book"},
    {"label": "9", "style": "sleep by 11"}
  ],
  "style": {
    "art_style": "minimal illustration + soft colors"
  },
  "constraints": {
    "must_feel": "usable as a check-in poster"
  }
}
```

## Variant 2: TOP 12 list image

📝 Prompt

```json
{
  "type": "TOP 12 list image",
  "title_block": {
    "main_title": "{argument name=\"main title\" default=\"The 12 most worthwhile books of 2026\"}"
  },
  "layout": {
    "format": "3x4 grid",
    "panel_count": 12
  },
  "constraints": {
    "must_feel": "recommendation feel + shareable"
  }
}
```

## Variant 3: auto-fill mode

📝 Prompt

```json
{
  "type": "Lookbook / checklist auto-fill",
  "mode": "auto-fill",
  "rule": "Given a theme, decide cell count, content, and style automatically",
  "constraints": {
    "must_feel": "ready to post on Xiaohongshu"
  }
}
```

## Things to avoid

- More than 16 cells
- Cell size difference > 2× (unless the main image rules are consistent)
- Background palette disconnected from the theme
- Multiple headline sizes / fonts
- Multiple different models in one lookbook (keep identity consistent)
