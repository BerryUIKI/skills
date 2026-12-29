# Mixed-Style Multi-Panel Collage Template

This file generates "multiple panels in one image, each panel in a different style but with a unified theme":

- 5-cell / 6-cell mixed-style collage
- Cross-style IP visual poster
- "Same subject in different times and spaces" collage
- "One-line evolution history" collage
- Self-media fun poster

Characteristics:

- Multiple panels of different styles coexisting
- Each panel's style completely different (realistic + anime + pixel + oil painting)
- Theme or subject kept consistent
- Strong visual impact, playful
- Usually with small in-panel labels

## Applicable scope

- Cross-style art collage
- Multiple style interpretations of one character / theme
- Viral poster
- IP history / timeline collage

## When to use

- The user mentions "multi-style / cross-style / mixed styles / multiple art styles"
- The user wants visual impact + fun
- The user wants different style interpretations of the same theme

Do not use:

- Unified-style banner kit (use `banner-grid-2x2.md`)
- Unified-style lookbook (use `lookbook-grid.md`)
- Unified-style 4-panel comic (use `storyboards-and-sequences/four-panel-comic.md`)

## Priority order for asking about missing information

1. Theme / subject (must be clear, as it anchors the styles)
2. Cell count (4 / 5 / 6)
3. Style per cell (realistic / anime / oil painting / pixel / 3D / crayon / ...)
4. Whether to include style labels
5. Aspect ratio

## Main template: 5-cell mixed-style collage (same subject, different styles)

📖 Description

One whole image: 5 cells of different shapes, each in a completely different style but with the same subject, and a small style label at the bottom of each cell.

📝 Prompt

```json
{
  "type": "5-cell mixed-style collage",
  "goal": "Generate a multi-style collage image with a consistent subject, the 5 cells interpreted in different art styles",
  "subject": {
    "description": "{argument name=\"subject description\" default=\"an orange cat wearing sunglasses\"}",
    "consistency_rule": "the same subject across the 5 cells; only the art style changes"
  },
  "layout": {
    "format": "{argument name=\"layout\" default=\"large center cell + four small corner cells\"}",
    "panel_count": 5,
    "label_position": "bottom of each cell",
    "label_design": "thin black text on white"
  },
  "panels": [
    {
      "position": "center",
      "style": "{argument name=\"panel 1 style\" default=\"high-resolution realistic photography\"}",
      "label": "{argument name=\"panel 1 label\" default=\"PHOTO\"}"
    },
    {
      "position": "top-left",
      "style": "{argument name=\"panel 2 style\" default=\"Japanese anime thick paint\"}",
      "label": "{argument name=\"panel 2 label\" default=\"ANIME\"}"
    },
    {
      "position": "top-right",
      "style": "{argument name=\"panel 3 style\" default=\"classical oil painting + gilded frame feel\"}",
      "label": "{argument name=\"panel 3 label\" default=\"OIL\"}"
    },
    {
      "position": "bottom-left",
      "style": "{argument name=\"panel 4 style\" default=\"16-bit pixel\"}",
      "label": "{argument name=\"panel 4 label\" default=\"PIXEL\"}"
    },
    {
      "position": "bottom-right",
      "style": "{argument name=\"panel 5 style\" default=\"cute chibi 3D Pixar style\"}",
      "label": "{argument name=\"panel 5 label\" default=\"3D\"}"
    }
  ],
  "global_constraints": {
    "background": "{argument name=\"background\" default=\"beige paper texture\"}",
    "spacing": "12px white divider"
  },
  "constraints": {
    "must_keep": [
      "subject size consistent across the 5 cells (recognizable at a glance as the same cat / person)",
      "clear style difference per cell",
      "unified label font",
      "balanced overall layout"
    ],
    "avoid": [
      "the subject looking like a different species / different person across cells",
      "labels covering the subject",
      "different backgrounds breaking the collage apart",
      "cell sizes with no regularity"
    ]
  }
}
```

### Parameter strategy

- Ask-first: subject, 5 styles
- Defaultable: layout, labels, background
- Randomizable: per-cell details

### Auto-fill strategy

- When the user gives a subject: automatically choose 5 contrasting styles (realistic + anime + oil painting + pixel + 3D is the classic combo)
- Default large center cell + four small corner cells
- Default small label at the bottom of each cell

## Variant 1: 6-cell "evolution history" collage

📝 Prompt

```json
{
  "type": "6-cell evolution history collage",
  "subject": {
    "description": "{argument name=\"subject\" default=\"a car\"}",
    "common_theme": "6 era evolutions of the same theme"
  },
  "panels": [
    {"label": "1900s", "style": "vintage black-and-white film"},
    {"label": "1950s", "style": "vintage color poster"},
    {"label": "1980s", "style": "neo-vaporwave"},
    {"label": "2000s", "style": "digital photography"},
    {"label": "2020s", "style": "modern realism"},
    {"label": "2050s", "style": "cyberpunk concept art"}
  ],
  "constraints": {
    "must_feel": "sense of time + sense of evolution"
  }
}
```

## Variant 2: 4-cell "what if born in another country"

📝 Prompt

```json
{
  "type": "4-cell exotic imagination collage",
  "subject": {
    "description": "{argument name=\"subject\" default=\"a coffee shop owner\"}",
    "common_theme": "visual expression of the same identity in different national cultures"
  },
  "panels": [
    {"label": "JAPAN", "style": "Japanese kissaten + warm wood"},
    {"label": "ITALY", "style": "Italian corner cafe + parquet floor"},
    {"label": "ETHIOPIA", "style": "traditional coffee ceremony + red fabric"},
    {"label": "USA", "style": "industrial-style cafe + black metal"}
  ],
  "constraints": {
    "must_feel": "cultural feel + same identity"
  }
}
```

## Variant 3: auto-fill mode

📝 Prompt

```json
{
  "type": "Mixed-style collage auto-fill",
  "mode": "auto-fill",
  "rule": "Given the subject + collage axis (style / era / culture), decide the 5 panels automatically",
  "constraints": {
    "must_feel": "viral-level fun"
  }
}
```

## Things to avoid

- More than 6 panels (visual fragmentation)
- Losing subject recognizability across cells
- Style contrast too weak (looking like the same cell repeated)
- Conflicting background colors (unify one base-color anchor)
- More than 1 row of labels
