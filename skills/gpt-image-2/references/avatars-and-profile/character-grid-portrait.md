# Character n×n Grid Portrait Template

This file generates "one image containing multiple versions of the same character (different expressions / professions / dynasties / outfits)":

- 2×2 / 3×3 / 4×4 same person, multiple professions / scenes
- Expression nine-grid (joy, anger, sorrow, happiness, etc.)
- Dynasty / mythology character series portraits
- Multiple styles displayed together
- Multi-character group portrait grid

Characteristics:

- One image split into multiple cells
- Each cell a different rendering of the same identity
- Grid lines / transparent separators
- Emphasizes the consistency of "same person / same character"

## Applicable scope

- One person, multiple professions grid
- Expression nine-grid
- Same character across different dynasties / cultures
- Collection of different outfits for the same character

## When to use

- The user wants one image to show multiple facets of one person
- The user wants a "grid image" directly rather than a single image
- The user wants multi-version comparison of the same identity

Do not use:

- Expression / costume design sheet (use `portraits-and-characters/character-sheet.md`)
- Single style transfer (use `style-transfer-selfie.md`)
- Collage of multiple different characters (use `grids-and-collages/mixed-style-multi-panel.md`)

## Priority order for asking about missing information

1. Subject identity (reference photo / text description)
2. Grid spec (2×2 / 3×3 / 4×4)
3. Differentiation dimension per cell (profession / expression / dynasty / style)
4. Specific content per cell (listed by the user or by me)
5. Style base (realistic / 3D cartoon / anime)
6. Aspect ratio

## Main template: 2×2 same-person multi-profession grid

📖 Description

A 2×2 four-cell grid; the subject is the same person, in a different profession / scene in each cell.

📝 Prompt

```json
{
  "type": "2x2 same-person multi-profession grid",
  "goal": "Generate a 2×2 grid image with the same person as subject, each cell presenting a different professional identity and scene; usable as a LinkedIn / self-introduction / creative avatar",
  "subject": {
    "description": "{argument name=\"subject description\" default=\"young East Asian man, short black hair, natural smile\"}",
    "consistency": "face shape, skin tone, and facial proportions must be strictly identical across the four cells"
  },
  "style": "{argument name=\"art style\" default=\"high-resolution realistic portrait photography + natural light\"}",
  "layout": {
    "format": "2x2 grid",
    "panel_count": 4,
    "gap": "thin white separator line",
    "panels": [
      {
        "position": "top-left",
        "scenario": "{argument name=\"panel 1\" default=\"business professional: dark navy suit + white shirt + blue tie, gray textured background\"}"
      },
      {
        "position": "top-right",
        "scenario": "{argument name=\"panel 2\" default=\"outdoor casual: dark navy T-shirt, blurred park background\"}"
      },
      {
        "position": "bottom-left",
        "scenario": "{argument name=\"panel 3\" default=\"construction worker: yellow hard hat + orange reflective vest, blurred workshop background\"}"
      },
      {
        "position": "bottom-right",
        "scenario": "{argument name=\"panel 4\" default=\"medical worker: white lab coat + light blue shirt, blurred laboratory background\"}"
      }
    ]
  },
  "constraints": {
    "must_keep": [
      "the same person in all four cells",
      "natural lighting and unified style in each cell",
      "clothing and scene closely matched",
      "clear thin separators"
    ],
    "avoid": [
      "the four cells looking like four different people",
      "obvious mismatch between clothing and scene",
      "grid lines too thick, breaking the visual",
      "style drift between cells"
    ]
  }
}
```

### Parameter strategy

- Ask-first: subject description, the 4 differentiation dimensions
- Defaultable: style base, grid separators
- Randomizable: background details per cell

### Auto-fill strategy

- When the user gives only the subject: automatically choose 4 contrasting professions / scenes (business + outdoor + blue-collar + medical is the classic combination)
- Default 2×2 grid
- Default realistic photography

## Variant 1: 3×3 expression nine-grid (same character)

📝 Prompt

```json
{
  "type": "3x3 same-character expression nine-grid",
  "subject": {
    "description": "{argument name=\"character\" default=\"3D animation style, round glasses, natural short hair\"}",
    "common_theme": "{argument name=\"framing concept\" default=\"peeking out through a torn hole in white paper\"}"
  },
  "style": "{argument name=\"art style\" default=\"3D Pixar animation style\"}",
  "layout": {
    "format": "3x3 grid",
    "panel_count": 9,
    "panels": [
      {"expression": "blink", "action": "adjusting glasses", "outfit": "green sweater"},
      {"expression": "mischievous grin", "action": "pulling down sunglasses", "outfit": "red leather jacket"},
      {"expression": "thinking", "action": "finger on chin", "outfit": "yellow hoodie"},
      {"expression": "hearty laugh", "action": "lying on the edge of the hole", "outfit": "black-and-white striped shirt"},
      {"expression": "smile", "action": "thumbs up", "outfit": "orange shirt"},
      {"expression": "calm", "action": "drinking bubble tea", "outfit": "blue sweater"},
      {"expression": "happy", "action": "waving", "outfit": "purple vest + white shirt"},
      {"expression": "laughing with eyes closed", "action": "arms crossed", "outfit": "pink cardigan"},
      {"expression": "goofy", "action": "poking cheek", "outfit": "teal sweater"}
    ]
  },
  "constraints": {
    "must_feel": "the nine cells are the same character; only expression / action / outfit change"
  }
}
```

## Variant 2: 3×3 historical dynasty portrait series

📝 Prompt

```json
{
  "type": "3x3 dynasty portrait series",
  "subject": {
    "description": "{argument name=\"subject\" default=\"East Asian man, 30s, composed bearing\"}",
    "common_theme": "the same person's image in different dynasties"
  },
  "style": "high-resolution ink-wash realism",
  "layout": {
    "format": "3x3 grid",
    "panel_count": 9,
    "items": [
      "Han dynasty / Tang dynasty / Song dynasty / Yuan dynasty / Ming dynasty / Qing dynasty / Republican era / early PRC / modern day"
    ]
  },
  "constraints": {
    "must_feel": "the nine cells are the same person; only attire, accessories, and background match the era"
  }
}
```

## Variant 3: 4×4 same-character style collection

📝 Prompt

```json
{
  "type": "4x4 same-character style collection",
  "subject": "{argument name=\"subject\" default=\"the person in the reference photo\"}",
  "layout": {
    "format": "4x4 grid",
    "panel_count": 16,
    "common_theme": "16 different styles of the same identity (cyberpunk / street / classical Chinese / Y2K / minimalist / oil painting / gothic / ...)"
  },
  "constraints": {
    "must_feel": "the 16 cells have strong style contrast but keep the identity consistent"
  }
}
```

## Variant 4: auto-fill mode

📝 Prompt

```json
{
  "type": "Character grid portrait auto-fill",
  "mode": "auto-fill",
  "rule": "Given subject + grid spec, decide per-cell content, style, and composition automatically",
  "constraints": {
    "must_feel": "directly usable as an avatar collection / emoji pack / self-introduction image"
  }
}
```

## Things to avoid

- People in different cells looking like different people (consistency is the core)
- Grid separators too thick
- Style drift between cells (the overall style should be unified)
- More than 4×4 (any more and each cell gets too small)
- Spreading the grid subject across totally unrelated themes (keep the consistency dimension)
