# Bento Grid / Modular Infographic Template

This file is used to generate "bento grid / Bento grid / high-density modular" infographics:

- Xiaohongshu-style "high-density information images" (pitfall-avoidance guides / complete guides / multi-dimensional reviews)
- WeChat Official Account / Notion-style knowledge cards
- Product feature overview graphics
- Multi-dimensional reviews / multi-SKU comparison in a single image
- Dashboards for year-end summaries / quarterly reviews

Characteristics:

- Made of 6-9 rectangular modules of varying sizes (laid out like Apple iOS widgets)
- Each module independently carries one information unit (a dataset / a screenshot / a key point)
- Large modules serve as visual anchors; small modules supply details
- Consistent rounded corners inside modules, restrained whitespace, high information density
- Unified overall palette; color blocks distinguish module functions

## Applicable Scenarios

- High-density knowledge / takeaway / guide graphics
- Multi-module product introduction graphics
- Multi-dimensional review graphics
- Annual / quarterly review graphics
- Notion / dashboard-style visuals

## When to Use

- The user mentions "bento / bento grid / widget / modular / high-density information image / single-image summary / takeaway graphic / Notion style"
- The user wants "one image to explain multiple dimensions clearly"
- The user wants a visual like an Apple Newsroom / iOS widget / Notion dashboard

Do not use:

- The user wants a single-subject infographic (use `infographics/legend-heavy-infographic.md`)
- The user wants a hand-drawn / notebook style (use `infographics/hand-drawn-infographic.md`)
- The user wants a step-by-step process (use `infographics/step-by-step-infographic.md`)
- The user wants a technical architecture diagram (use `technical-diagrams/system-architecture.md`)

## Priority Order for Asking for Missing Information

1. Topic (something clear in one sentence, e.g., "8 Domestic Cameras Worth Buying in 2026")
2. Module count (6 / 8 / 9; 8 recommended)
3. Main title + subtitle
4. Palette tone (minimal black and white / Morandi / Apple light gray / dark tech / warm)
5. Aspect ratio (Xiaohongshu 3:4 / Official Account 16:9 / 1:1)
6. Whether a specially emphasized large module for the "top recommendation / TOP 1" is needed

## Main Template: Bento Grid High-Density Infographic

📖 Description

One image divided into 6-9 rounded rectangular modules of varying sizes, arranged like an iOS widget screen; each module carries an independent information unit.

📝 Prompt

```json
{
  "type": "Bento grid / high-density modular infographic",
  "goal": "Generate a multi-module infographic that looks like an Apple Newsroom / iOS widget / Notion dashboard, explaining multiple dimensions in one image",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"3:4 portrait\"}",
    "background": "{argument name=\"background\" default=\"warm off-white #F5F2EC\"}",
    "global_corner_radius": "{argument name=\"global_corner_radius\" default=\"24px\"}",
    "module_gap": "{argument name=\"module_gap\" default=\"16px\"}"
  },
  "header": {
    "main_title": "{argument name=\"main_title\" default=\"8 Domestic Cameras Worth Buying in 2026\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"Full-frame / APS-C / video-oriented / vintage cameras, one-stop selection\"}",
    "title_position": "top-left, large bold sans-serif"
  },
  "palette": {
    "primary": "{argument name=\"primary\" default=\"deep ink #1A1A1A\"}",
    "accent": "{argument name=\"accent\" default=\"vermilion #E94B3C\"}",
    "module_tints": [
      "soft sand #EBE3D5",
      "muted sage #C7D3C0",
      "dusty blue #B4C5D6",
      "warm peach #F2D4C4"
    ],
    "rule": "module backgrounds rotate among the tints; primary used for text; accent used at most twice"
  },
  "layout": {
    "style": "{argument name=\"layout_style\" default=\"asymmetric bento\"}",
    "module_count": "{argument name=\"module_count\" default=\"8\"}",
    "grid": "irregular: 1 hero module (large, 2x2 footprint) + 4-7 supporting modules of mixed 1x1 / 1x2 / 2x1 sizes",
    "alignment": "all modules share the same corner radius and gap; module edges align to an invisible grid"
  },
  "modules": [
    {
      "id": "M1-hero",
      "size": "large (2x2)",
      "role": "TOP 1 / main recommendation",
      "content": "Cover-level showcase: large image + recommendation reason + ★★★★★ rating + brief specs"
    },
    {
      "id": "M2",
      "size": "medium (1x2)",
      "role": "Comparison dimension 1",
      "content": "e.g., \"weight comparison\": bar chart + numeric labels + the winner highlighted"
    },
    {
      "id": "M3",
      "size": "small (1x1)",
      "role": "Key figure",
      "content": "One oversized number + short caption, e.g., \"8 units\", \"from ¥4,999\""
    },
    {
      "id": "M4",
      "size": "small (1x1)",
      "role": "Icon explanation",
      "content": "A group of 4-6 simple icons + very short labels (e.g., \"use cases\")"
    },
    {
      "id": "M5",
      "size": "medium (2x1)",
      "role": "Ranking / list",
      "content": "TOP 3 text list, prefixed with large 1/2/3 number badges"
    },
    {
      "id": "M6",
      "size": "small (1x1)",
      "role": "Quote / selling point",
      "content": "One golden quote / KOL testimonial + quotation-mark decoration"
    },
    {
      "id": "M7",
      "size": "medium (1x2)",
      "role": "Detail showcase",
      "content": "Product close-up crop + 1-2 callout labels"
    },
    {
      "id": "M8",
      "size": "small (1x1)",
      "role": "Footer / note",
      "content": "\"Swipe to the next page →\" / QR code / source attribution"
    }
  ],
  "module_internal_style": {
    "padding": "16-24px inside each module",
    "typography": "sans-serif (Inter / Helvetica Neue / Source Han Sans); module title in bold, body smaller",
    "rule": "each module is self-contained and could stand alone",
    "imagery": "small product photos / icons / micro-charts; never let a module become pure text"
  },
  "constraints": {
    "must_keep": [
      "Uniform rounded corners across all modules",
      "Fixed gaps between modules",
      "Each module has its own micro-title",
      "At least one module contains visualized data (chart / large number)",
      "No more than 5 main colors across the whole image"
    ],
    "avoid": [
      "All modules exactly the same size (becomes a grid table)",
      "Modules packed tight with no whitespace",
      "Information density too low inside modules (becomes an empty widget)",
      "Module borders using thick outlines (>2px)",
      "Gradients / glassmorphism blur diluting the bento minimalism"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: `main_title`, `module_count`
- **Can default**: `aspect_ratio` (3:4), `palette` (warm off-white + vermilion accent), `global_corner_radius`, `module_gap`
- **Can randomize**: the specific order of `module_tints`, the specific content of each module (inferred automatically from the topic if unspecified)

### Auto-Completion Strategy

- When the user only gives a topic: automatically decide 8 modules and infer module roles (TOP 1 / key figure / icons / ranking / selling point / detail / footer)
- User says "Xiaohongshu style" → palette uses warm off-white + warm accent, aspect 3:4
- User says "tech / digital style" → palette uses dark gray + neon accent, aspect 1:1 or 3:4
- User says "finance / serious" → palette uses mono + a single dark accent, aspect 16:9

## Variant 1: iOS Widget Screen Style

```json
{
  "modify": {
    "background": "iOS system wallpaper gradient (deep blue-purple → black)",
    "module_backgrounds": "frosted glass + light outline",
    "module_corner_radius": "32px (rounder)",
    "typography": "SF Pro Display + SF Symbols-style icons",
    "vibe": "like a screenshot of an iPhone home screen where every widget is packed with information"
  }
}
```

Suitable for: digital products / app recommendations / product introductions.

## Variant 2: Notion Dashboard Style

```json
{
  "modify": {
    "background": "pure white #FFFFFF",
    "module_backgrounds": "very light gray #F7F6F3 + 1px light gray border",
    "module_corner_radius": "8px (squared)",
    "module_padding": "larger",
    "typography": "Inter / Söhne, mainly very light weights",
    "vibe": "minimalist, low-key, like a Notion page screenshot"
  }
}
```

Suitable for: knowledge management, productivity, SaaS tool introductions.

## Variant 3: High-Density Xiaohongshu "Pitfall Guide" Style

```json
{
  "modify": {
    "module_count": "9-12",
    "background": "warm cream + grainy paper texture",
    "module_tints": ["mint", "peach", "lavender", "lemon"],
    "accent": "tomato red used for \"⚠️ pitfall\" labels",
    "typography": "slightly rounder type / handwritten lettering for a friendlier feel",
    "vibe": "information packed in, bolder colors, with emojis / tags"
  }
}
```

Suitable for: Xiaohongshu pitfall guides, beginner guides, must-see checklists.

## Pitfalls to Avoid

- All modules the same size → becomes a grid table, losing the bento sense of "weight and priority"
- Modules without micro-titles → loses the "independent information unit" semantics
- The whole image made of text modules → loses visual impact
- No whitespace between modules, or inconsistent whitespace → visually noisy
- More than 5 main colors → the overall feel falls apart
- Forcing a hero module in as decoration with empty content → wastes visual weight
- Module borders >2px → looks like a spreadsheet, not a bento
