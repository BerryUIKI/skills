# Magazine / Editorial Cover Template

This file is used to generate "magazine covers / editorial-style visuals / publication covers":

- Fashion magazine covers
- Industry journal covers
- Internal publication / report covers
- Self-media special issue covers
- Editorial feature main image

Characteristics:

- Strong "publication temperament"
- Main visual portrait / single object dominant
- Large title + small section teasers
- Mostly portrait 3:4 / 4:5
- Space reserved for masthead + issue number

## Applicable Scenarios

- Magazine / journal covers
- Industry report covers
- Self-media special issue covers
- Publication-style visual posters

## When to Use

- The user mentions "magazine / cover / journal / cover / publication style"
- The visual should be highly "editorial" rather than advertising-poster-like

Do not use:

- Generic brand poster (use `brand-poster.md`)
- Banner (use `banner-hero.md`)
- Campaign KV (use `campaign-kv.md`)

## Priority Order for Asking for Missing Information

1. Publication name / issue number / publisher
2. Main title (large cover type)
3. Main visual (person / object / concept)
4. Sub-section / inside-page teaser short lines (3-5)
5. Style: high fashion / culture / finance / tech / vintage
6. Ratio

## Main Template: Magazine Cover (Portrait)

📖 Description

Portrait cover; main visual is a portrait or single object, masthead + issue number in the top-left, main title in large type horizontal or vertical, small section teasers on the sides.

📝 Prompt

```json
{
  "type": "Magazine cover",
  "goal": "Generate an editorial cover visual ready for a fashion / culture / industry magazine",
  "publication": {
    "name": "{argument name=\"publication name\" default=\"NEUE\"}",
    "tagline": "{argument name=\"tagline\" default=\"Culture · Design · Future\"}",
    "issue": "{argument name=\"issue\" default=\"Issue 042 / 2026 April\"}"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"3:4\"}",
  "main_visual": {
    "type": "{argument name=\"main visual type\" default=\"portrait\"}",
    "description": "{argument name=\"main visual\" default=\"front portrait of a young East Asian woman, calm gaze, natural light\"}",
    "composition": "{argument name=\"composition\" default=\"fills the frame, head centered slightly right\"}"
  },
  "title_block": {
    "main_title": "{argument name=\"main title\" default=\"Between One Reboot and the Next\"}",
    "main_title_style": "{argument name=\"title style\" default=\"oversized bold serif, overlaid on the main visual\"}",
    "kicker": "{argument name=\"kicker\" default=\"Interview\"}"
  },
  "side_teasers": {
    "count": "{argument name=\"teaser count\" default=\"4\"}",
    "items": [
      "{argument name=\"teaser 1\" default=\"Writing in the AI era · Han Songluo vs ChatGPT\"}",
      "{argument name=\"teaser 2\" default=\"Architect's notes · slowly building a house in Hangzhou\"}",
      "{argument name=\"teaser 3\" default=\"Special feature · 30 under 30\"}",
      "{argument name=\"teaser 4\" default=\"Long read · a failed startup\"}"
    ],
    "position": "{argument name=\"teaser position\" default=\"bottom of frame + left vertical\"}"
  },
  "color_palette": "{argument name=\"color palette\" default=\"off-white + ink black + a touch of brand orange\"}",
  "barcode": {
    "enabled": "{argument name=\"barcode enabled\" default=\"true\"}",
    "position": "bottom-right"
  },
  "constraints": {
    "must_keep": [
      "Main visual as the absolute anchor",
      "Masthead clear and legible, unobscured",
      "Main title largest font size",
      "Section teasers not overpowering"
    ],
    "avoid": [
      "Main visual and text competing for the same area",
      "More than 3 typefaces",
      "Extra colors appearing in the palette",
      "Ad logos appearing"
    ]
  }
}
```

### Parameter Strategy

- Must ask: publication name, issue number, main title, main visual
- Can default: palette, section teasers, barcode
- Can randomize: small decorative elements

### Auto-Completion Strategy

- Style chosen automatically by publication type (fashion = high contrast + minimal, finance = blue-gray + serif, culture = warm beige + serif)
- Main title defaults to 6-12 characters
- Sections default to 3-4 teasers

## Variant 1: Single-Object Cover (Product / Item)

📝 Prompt

```json
{
  "type": "Single-object magazine cover",
  "main_visual": {
    "type": "object",
    "description": "{argument name=\"object\" default=\"a well-preserved vintage typewriter\"}"
  },
  "title_block": {
    "main_title": "{argument name=\"title\" default=\"The Soul of Tools\"}"
  },
  "constraints": {
    "must_feel": "Still life, restrained, literary"
  }
}
```

## Variant 2: Finance / Tech Journal Cover

📝 Prompt

```json
{
  "type": "Finance and tech journal cover",
  "main_visual": {
    "type": "concept",
    "description": "{argument name=\"concept\" default=\"abstract information-flow graphics + silhouetted main figure\"}"
  },
  "color_palette": "deep blue + silver + a touch of neon",
  "title_block": {
    "main_title": "{argument name=\"title\" default=\"AI Rewrites Business\"}"
  },
  "constraints": {
    "must_feel": "Cutting-edge, credible, industry flagship"
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "Magazine cover auto-completion template",
  "mode": "auto-fill",
  "rule": "The user gives publication type + theme; masthead, issue number, main title, section teasers, and style are generated automatically",
  "constraints": {
    "must_feel": "Ready to place on a newsstand"
  }
}
```

## Pitfalls to Avoid

- Do not let the masthead be covered by the main visual
- Do not let main title and main visual have too-low color contrast
- Do not exceed 5 section teasers
- Do not use more than 3 typefaces
- Do not let the barcode appear in the center of the main visual
