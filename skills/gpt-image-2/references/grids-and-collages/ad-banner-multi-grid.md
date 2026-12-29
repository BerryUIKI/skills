# Cross-Industry Mixed Ad Banner Grid Template

This file generates a collage visual of "N independent ad banners in one image, completely different in industry / theme / style."

Typical uses:

- Ad / design agency capability demo board (showing finished work from 4 different business directions at once)
- Official account / paid-traffic asset collection preview
- Self-demo of "what kinds of banners AI can make"
- Overseas Japanese / Korean SNS banner collage (mixed travel / beauty / dining / education)
- Template library / asset pack main image

Characteristics (how it differs from the existing `banner-grid-2x2.md`):

| Dimension | `banner-grid-2x2.md` (existing) | This template (new) |
|---|---|---|
| Theme unity | Same brand series, unified style | **Each cell has a completely different industry / theme / palette** |
| Visual consistency | Shared brand colors and logo | Only shared grid + whitespace rhythm |
| Use | Course / SNS four-piece placement set | Agency demo / collage asset pack / multi-scene illustration |

## Applicable scope

- 4 / 6 / 9-cell independent ad banner collage
- Multi-industry demo board (travel / beauty / dining / education / finance / digital ...)
- One-image preview of multi-platform paid-traffic assets
- Designer capability portfolio main image

## When to use

- The user mentions "four banners from different industries / multi-theme ad group / one per theme"
- The user wants "one image covering N banners with completely different themes"
- The user is preparing an agency proposal / template sample image

Do not use:

- 4 extension banners of the same brand -> use `grids-and-collages/banner-grid-2x2.md`
- One complete large banner -> use `poster-and-campaigns/banner-hero.md`
- Mixed-style renderings of the same subject -> use `grids-and-collages/mixed-style-multi-panel.md`
- Multi-day content for one business (lookbook / schedule) -> use `grids-and-collages/lookbook-grid.md`

## Priority order for asking about missing information

1. Grid spec (2×2 / 2×3 / 3×3)
2. Theme / industry per cell (does the user give a list or let you randomize)
3. Language (Japanese / Chinese / English / mixed)
4. Whether readable real prices / discounts / copy are needed
5. Whether each cell needs a "main character" or only product / text
6. Subject source: random generation / consistent model library / user-provided reference

If the user says "just write whatever": keep the language question; automatically generate 4 highly differentiated industries for the rest.

## Main template: N×M cross-industry ad banner demo board

📖 Description

Divide the canvas equally into N×M cells; each cell has a complete standalone composition, theme, and type hierarchy, like assembling 4 finished banners into one image.

📝 Prompt

```json
{
  "type": "{argument name=\"grid spec\" default=\"2x2\"} grid of independent advertisement banners",
  "goal": "Generate a high-density ad demo board where each cell is a standalone crop-ready finished banner, used to showcase visual treatment capability across industries",
  "language": "{argument name=\"language\" default=\"Japanese\"}",
  "layout": {
    "structure": "{argument name=\"panel count\" default=\"4\"} equal quadrants",
    "gutter": "{argument name=\"gutter\" default=\"6px white divider\"}",
    "overall_aspect_ratio": "{argument name=\"overall ratio\" default=\"1:1\"}",
    "panel_aspect_ratio": "{argument name=\"panel ratio\" default=\"1:1\"}",
    "quadrants": [
      {
        "position": "top-left",
        "theme": "{argument name=\"theme 1\" default=\"Travel\"}",
        "subject": "{argument name=\"subject 1\" default=\"A couple holding hands on a white sand beach with turquoise ocean and bright blue sky\"}",
        "elements": ["{argument name=\"deco 1\" default=\"red hibiscus flower in bottom-left corner\"}"],
        "text_labels": [
          "{argument name=\"text 1a\" default=\"This year, break free.\"}",
          "{argument name=\"text 1b\" default=\"Okinawa Trip\"}",
          "{argument name=\"text 1c\" default=\"3-day healing getaway\"}",
          "{argument name=\"text 1d\" default=\"Flight + Hotel\"}",
          "{argument name=\"price 1\" default=\"from JPY 39,800\"}",
          "{argument name=\"text 1e\" default=\"Scenery, gourmet, experiences - all come true!\"}"
        ],
        "icons": { "count": 3, "descriptions": ["airplane", "hotel building", "car"] },
        "color_palette": "{argument name=\"palette 1\" default=\"sky blue, turquoise, sand cream, accent red\"}"
      },
      {
        "position": "top-right",
        "theme": "{argument name=\"theme 2\" default=\"Skincare\"}",
        "subject": "{argument name=\"subject 2\" default=\"Close-up of a young woman with dewy glowing skin, eyes closed\"}",
        "elements": [
          "{argument name=\"deco 2a\" default=\"soft pink gradient background\"}",
          "{argument name=\"deco 2b\" default=\"dynamic water splash effects\"}",
          "{argument name=\"product 2\" default=\"pink cosmetic jar labeled 'LUMIÈRE Brightening Gel'\"}"
        ],
        "text_labels": [
          "Pores and dullness, graduated!",
          "Full of translucency",
          "Toward dewy skin",
          "A new sensation in skincare",
          "{argument name=\"discount 2\" default=\"First-time only 78% OFF\"}",
          "{argument name=\"price 2\" default=\"JPY 1,980\"}"
        ],
        "badges": { "count": 3, "style": "gold circular", "labels": ["Pore care", "Deep moisturizing", "Firmness and glow"] },
        "color_palette": "blush pink, ivory, soft gold accent"
      },
      {
        "position": "bottom-left",
        "theme": "{argument name=\"theme 3\" default=\"Gourmet Food\"}",
        "subject": "{argument name=\"subject 3\" default=\"Thick medium-rare steak sizzling on a dark grill plate\"}",
        "elements": ["garlic chips", "rosemary sprig", "dark background with smoke and glowing embers"],
        "text_labels": [
          "Melt-in-your-mouth flavor!",
          "{argument name=\"food 3\" default=\"Kuroge Wagyu\"}",
          "Luxury steak",
          "Limited time / special price",
          "{argument name=\"original price 3\" default=\"Regular price JPY 8,980\"}",
          "{argument name=\"sale price 3\" default=\"JPY 4,980\"}"
        ],
        "badges": { "count": 1, "style": "red circular", "labels": ["A4/A5 grade"] },
        "color_palette": "deep brown, charcoal black, amber, accent crimson"
      },
      {
        "position": "bottom-right",
        "theme": "{argument name=\"theme 4\" default=\"Online Education\"}",
        "subject": "{argument name=\"subject 4\" default=\"Young man in blue shirt studying at desk, writing in notebook beside open laptop\"}",
        "elements": ["bright indoor lighting", "minimal desk environment"],
        "text_labels": [
          "In your spare time",
          "{argument name=\"goal 4\" default=\"Pass in the shortest time!\"}",
          "Online certification course",
          "Complete on your smartphone",
          "Efficient learning sets you apart!",
          "{argument name=\"discount 4\" default=\"Only now! 20% off tuition\"}"
        ],
        "badges": { "count": 1, "style": "blue circular", "labels": ["Over 100,000 enrolled!"] },
        "icons": { "count": 2, "descriptions": ["smartphone", "open book"] },
        "color_palette": "sky blue, white, energetic yellow accent"
      }
    ]
  },
  "global_style": {
    "rendering": "real ad-grade composition per panel; each panel must look like a finished standalone banner",
    "typography": "bold sans-serif headline + smaller subhead per panel; multi-weight hierarchy",
    "layering": "subject photo + clear text overlay + small badge / icon ornaments",
    "lighting": "panel-appropriate (sunny travel, dewy beauty, smoky food, bright office)"
  },
  "constraints": {
    "must_keep": [
      "Each cell looks like an independent crop-ready finished banner (not a simple paste-up)",
      "Type hierarchy clear within each cell (headline ≫ subhead ≫ price/CTA)",
      "No overflow between cells"
    ],
    "avoid": [
      "Reusing the same palette / same model across all cells",
      "Blurry, unreadable text",
      "Unbalanced whitespace ratio per cell",
      "Force-writing all logos / brands as the same brand"
    ]
  }
}
```

### Parameter strategy

- **Ask-first**: grid spec, language, each theme (or confirm random)
- **Defaultable**: text_labels (auto-apply copy by theme), color_palette (recommended by theme)
- **Randomizable**: subject description, price numbers, badge copy

### Auto-fill strategy

- When the user only says "make 4 ads from different industries" -> default to the travel / beauty / dining / education combination (validated as effective in Case 90)
- The user gives an industry list but no copy -> write headline / price / badge automatically by industry semantics
- The user specifies a language -> all panels must use that language uniformly (unless "mixed language" is explicitly stated)

## Variant 1: 3×3 nine-cell cross-industry panorama demo board

📝 Prompt

```json
{
  "type": "3x3 grid of advertisement banners across 9 industries",
  "language": "{argument name=\"language\" default=\"Japanese\"}",
  "layout": {
    "structure": "9 equal cells",
    "industries": [
      "Travel", "Skincare", "Gourmet Food",
      "Online Education", "Fashion", "Finance",
      "Mobile Game", "Real Estate", "Healthcare"
    ]
  },
  "per_cell_required_elements": [
    "industry-appropriate hero subject",
    "1 large headline",
    "1 sub-line",
    "1 price or CTA strip",
    "1 small badge or icon row"
  ],
  "global_style": {
    "rendering": "uniform crisp print quality across all 9 cells",
    "color_diversity": "must use 9 visibly different palettes so cells don't blend",
    "negative_space": "each cell ~12% padding"
  }
}
```

### When to choose this variant

- The user says "produce 9 banners from completely different industries"
- Designer building a universal template demo page
- Want something directly usable as a Behance / Dribbble portfolio cover

## Variant 2: vertical 2×4 mobile paid-traffic asset set

📝 Prompt

```json
{
  "type": "2x4 vertical mobile ad placement preview",
  "panel_aspect_ratio": "9:16",
  "overall_aspect_ratio": "9:16 collage of 8 mini portrait banners",
  "use_case": "Pinterest / TikTok / Reels / Moments feed ad effect preview",
  "per_cell_required_elements": [
    "vertical hero photo or illustration",
    "top-aligned headline",
    "bottom-aligned CTA pill",
    "small brand watermark"
  ],
  "constraints": {
    "must_keep": [
      "portrait composition safe zone (leave 12% at top and bottom for platform UI)",
      "clear industry differentiation across the 8 panels"
    ]
  }
}
```

### When to choose this variant

- The user is making a paid-traffic asset demo
- Making a mobile ad effect preview image
- Showing the client "multiple industry angles for the same campaign"

## Things to avoid

- ❌ Force-drawing all 4 cells with the same model (turning it into a lookbook rather than a multi-industry demo)
- ❌ All panels sharing one palette -> losing the cross-industry visual tension
- ❌ Copy too long, collapsing the hierarchy inside the panel (headline should be readable within the top 1/3-1/2 of the frame)
- ❌ Writing the template's "argument" into the final prompt (do parameter substitution first or keep the default)
- ❌ In mixed-language mode, not specifying which panel uses which language -> the model will confuse everything
- ❌ More than 9 panels -> per-cell details collapse in one image; better to split into two
