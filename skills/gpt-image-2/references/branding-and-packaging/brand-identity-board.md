# Brand Identity System Board Template

This file generates visuals that "show a brand's complete identity system in one image":

- Brand logo + fonts + color palette + application scenarios
- VI summary single page
- Brand proposal board
- Brand guideline cover
- Designer case study single page

Characteristics:

- One large image split into multiple blocks
- Logo applications + color swatches + type spec + physical mockups
- Emphasizes "system feel + professionalism"
- Usually includes grid + labels
- Restrained, not over-decorated

## Applicable scope

- Brand identity system board (VI summary)
- Brand proposal board
- Designer portfolio single page

## When to use

- The user mentions "VI / brand identity / brand system / brand board / brand guideline cover"
- The user wants one image to show the full brand set

Do not use:

- Mascot brand kit (use `mascot-brand-kit.md`)
- Single poster (use `poster-and-campaigns/brand-poster.md`)
- Packaging mockup single image (use `cosmetic-packaging.md`)

## Priority order for asking about missing information

1. Brand name + one-line positioning
2. Industry / audience
3. Primary logo form (wordmark / graphic / combination)
4. 1-2 primary colors
5. Font preference (serif / sans-serif / handwriting)
6. Whether packaging / business card / poster mockups are needed

## Main template: brand identity system board

📖 Description

One large image overall, split into logo region + color region + typography region + application mockup region.

📝 Prompt

```json
{
  "type": "Brand identity system board",
  "goal": "Generate a brand identity system single page usable as a VI summary / brand board",
  "brand": {
    "name": "{argument name=\"brand name\" default=\"AURORA\"}",
    "tagline": "{argument name=\"tagline\" default=\"Light makes life soft\"}",
    "industry": "{argument name=\"industry\" default=\"home lighting\"}",
    "personality": "{argument name=\"personality\" default=\"gentle, modern, restrained\"}"
  },
  "regions": {
    "logo": {
      "position": "{argument name=\"logo position\" default=\"large top-left area\"}",
      "primary_logo": "{argument name=\"primary logo\" default=\"AURORA wordmark + circular halo graphic\"}",
      "secondary_logos": ["black-and-white monochrome version", "graphic version (no text)", "vertical layout"],
      "background_test": "shown once on dark background and once on light background"
    },
    "color_palette": {
      "position": "{argument name=\"color position\" default=\"top-right\"}",
      "primary": [
        "{argument name=\"primary color 1\" default=\"#0F4C81 navy blue\"}",
        "{argument name=\"primary color 2\" default=\"#FFD166 warm gold\"}"
      ],
      "secondary": [
        "{argument name=\"secondary color 1\" default=\"#F4F1EA off-white\"}",
        "{argument name=\"secondary color 2\" default=\"#222 dark gray\"}"
      ],
      "swatch_design": "color block + HEX + color name"
    },
    "typography": {
      "position": "{argument name=\"type position\" default=\"bottom-left\"}",
      "headline_font": "{argument name=\"headline font\" default=\"modern serif (e.g. Playfair Display)\"}",
      "body_font": "{argument name=\"body font\" default=\"Chinese rounded sans + English sans\"}",
      "demo_block": "Aa Bb Cc 1234 + one Chinese sentence + one English sentence"
    },
    "applications": {
      "position": "{argument name=\"app position\" default=\"bottom-right\"}",
      "mockups": [
        "{argument name=\"mockup 1\" default=\"business card front and back\"}",
        "{argument name=\"mockup 2\" default=\"product packaging box\"}",
        "{argument name=\"mockup 3\" default=\"app icon + splash screen\"}"
      ]
    }
  },
  "style": {
    "art_style": "{argument name=\"art style\" default=\"modern minimalist brand board, beige background + subtle paper texture\"}",
    "grid": "thin gray auxiliary lines"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"3:4\"}",
  "constraints": {
    "must_keep": [
      "clear boundaries between the 4 regions",
      "logo region always first",
      "palette ≤ 6 colors + readable HEX",
      "unified mockup style"
    ],
    "avoid": [
      "too many elements leaving each region with no breathing room",
      "more than 2 font families",
      "more than 6 colors",
      "missing HEX codes"
    ]
  }
}
```

### Parameter strategy

- Ask-first: brand name, industry, primary colors, positioning
- Defaultable: layout, font recommendation, application mockups
- Randomizable: mockup physical details

### Auto-fill strategy

- When the user gives brand name + industry + one personality keyword: automatically expand logo + palette + fonts + 3 mockups
- Default "modern minimalist" style
- Default portrait 3:4

## Variant 1: ultra-minimal brand board (logo + colors only)

📝 Prompt

```json
{
  "type": "Minimal brand board",
  "regions": {
    "logo": {"primary_logo": "wordmark + minimal graphic", "background_test": "white background + pure black background"},
    "color_palette": {"primary": ["#000", "#FFF", "#FFD166"]},
    "typography": {"demo_block": "Aa Bb"},
    "applications": null
  },
  "constraints": {
    "must_feel": "Swiss graphic design / Japanese minimal"
  }
}
```

## Variant 2: high-density brand board (with tone of voice, icon system)

📝 Prompt

```json
{
  "type": "High-density brand board",
  "regions": {
    "logo": {"primary_logo": "..."},
    "color_palette": {"primary": ["..."], "secondary": ["..."]},
    "typography": {"demo_block": "..."},
    "applications": {"mockups": ["business card", "packaging", "poster", "app icon", "website hero"]}
  },
  "extras": {
    "icon_system": "12 unified-style icon grid",
    "tone_of_voice": "3 brand tone-of-voice examples"
  },
  "constraints": {
    "must_feel": "complete printable brand book cover"
  }
}
```

## Variant 3: auto-fill mode

📝 Prompt

```json
{
  "type": "Brand board auto-fill",
  "mode": "auto-fill",
  "rule": "Given brand name + industry + one personality description, decide logo / palette / fonts / application mockups automatically",
  "constraints": {
    "must_feel": "usable as a client proposal opening page"
  }
}
```

## Things to avoid

- Compressing the logo region into something inconspicuous
- Palette > 6 colors
- More than 2 font families
- Mockups too flashy, undermining professionalism
- Missing HEX annotations
- Strong textures in the background
