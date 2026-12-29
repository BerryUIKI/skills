# Product TVC Commercial Storyboard Template

This file is used to generate photorealistic storyboards centered on a single product across 9-12 commercial ad shots; each panel is a visual mockup of a real filmed shot.

Typical uses:

- Pre-production storyboard proposals for ad / TVC agencies
- E-commerce detail page previews showing "we can make video this quality"
- Shot lists for video generation tools such as Seedance / Sora / Runway
- Visualizing the video script before client review
- Fast approval for e-commerce "main image → TVC" in one image

Characteristics (differences from existing storyboard templates):

| Template | Nature | Style |
|---|---|---|
| `four-panel-comic.md` (existing) | Comic 4-panel | Comic / gag / twist |
| `manga-spread-page.md` (existing) | Manga spread panels | Japanese manga / irregular panels |
| `recipe-process-flowchart.md` (existing) | Process diagram | Recipe / tutorial illustration |
| **This template** (new) | **Live-action storyboard** | **Commercial-grade photography** |

**Key difference**: every panel is a finished-frame "real photography / photoreal render", neither a comic panel nor a flowchart; it is the visual answer to "what will this 15-second ad look like?"

## Applicable Scope

- Pre-production commercial TVC storyboard
- E-commerce detail page video shoot preview
- Client review ("the final cut will look roughly like this")
- Shot list reference for video generation models (Sora / Seedance / Runway)
- 15-30s ad storyboards for car dealerships / beauty / food / consumer electronics

## When to Use

- The user mentions "TVC / ad storyboard / storyboard / video script visualization"
- The user already has a product and wants a visual proposal of "what the final cut looks like"
- The client wants to see "what the 9 / 12 shots each film"

Do not use:

- Comic / story four-panel → use `four-panel-comic.md`
- Spread irregular comic → use `manga-spread-page.md`
- Recipe / tutorial process → use `recipe-process-flowchart.md`
- Single hero image → use `product-visuals/premium-studio-product.md`
- One-image sales board for detail pages → use `product-visuals/ecommerce-marketing-board.md`

## Priority Order for Missing Information

1. Product (must have concrete product / packaging / color / shape)
2. Video duration (15s / 30s / 60s) + aspect ratio (9:16 vertical / 16:9 horizontal / 1:1)
3. Total shot count (9 / 12 / 6)
4. Style (**cinematic / minimal premium / warm lifestyle / cool tech / retro nostalgic**)
5. Whether "using hands / actors" appear
6. Must-show selling points (decide which shot is close-up and which is lifestyle)
7. Whether bilingual Chinese-English shot titles / timestamps are needed

## Main Template: 9-Panel Product TVC Commercial Storyboard

📖 Description

3×3 = 9 panels; each is a finished-frame visual mockup of one independent shot, with a header (main title + duration + ratio) + per-panel shot title + timestamp + shooting description.

📝 Prompt

```json
{
  "type": "product TVC storyboard board",
  "goal": "Generate a 9-panel storyboard where each panel is a live-action shot mockup of the product's commercial ad, usable as pre-production storyboard / client review / video generation reference",
  "input_mode": "{argument name=\"input mode\" default=\"text-only\"}",
  "reference_image_note": "If the user provides a product reference image, keep the product appearance exactly identical (color / packaging / logo must not drift)",
  "header": {
    "title": "{argument name=\"header title\" default=\"Product TVC Storyboard Script\"}",
    "subtitle_meta": "{argument name=\"video duration\" default=\"15s\"} / {argument name=\"aspect ratio\" default=\"9:16 vertical\"} / 9-grid",
    "product_name_subtitle": "{argument name=\"product name\" default=\"Blue-and-white porcelain ashtray\"}"
  },
  "layout": {
    "format": "{argument name=\"board orientation\" default=\"vertical 3:4 storyboard sheet\"}",
    "background": "{argument name=\"board background\" default=\"dark elegant gradient with subtle paper texture\"}",
    "grid": {
      "rows": 3,
      "columns": 3,
      "panel_count": 9,
      "panel_aspect_ratio": "{argument name=\"panel ratio\" default=\"9:16 (vertical TVC)\"}",
      "panel_borders": "thin light divider, generous gutter",
      "panel_label_position": "top-left number badge + scene title; small timestamp top-right; small description below the image"
    }
  },
  "scenes": {
    "count": 9,
    "items": [
      { "id": 1, "title_zh": "{argument name=\"scene 1 title\" default=\"Environment Establishment\"}", "timestamp": "0-2s", "description": "environment-establishing wide shot with desk, books, window, and the product placed in context; soft morning light" },
      { "id": 2, "title_zh": "{argument name=\"scene 2 title\" default=\"Hero Reveal\"}", "timestamp": "2-3s", "description": "hero product medium shot on the table; warm rim light, shallow depth of field" },
      { "id": 3, "title_zh": "{argument name=\"scene 3 title\" default=\"Craft Close-up\"}", "timestamp": "3-5s", "description": "extreme close-up of the {argument name=\"signature detail\" default=\"blue floral craftsmanship pattern\"}" },
      { "id": 4, "title_zh": "{argument name=\"scene 4 title\" default=\"Use Scene\"}", "timestamp": "5-7s", "description": "use case showing {argument name=\"use action\" default=\"a hand placing a cigarette into the ashtray with visible smoke\"}" },
      { "id": 5, "title_zh": "{argument name=\"scene 5 title\" default=\"Function Showcase\"}", "timestamp": "7-8s", "description": "{argument name=\"function shot\" default=\"top-down capacity display showing multiple cigarette butts inside\"}" },
      { "id": 6, "title_zh": "{argument name=\"scene 6 title\" default=\"Cleaning & Care\"}", "timestamp": "8-10s", "description": "{argument name=\"care shot\" default=\"cleaning scene under running water in a sink with a hand holding the product\"}" },
      { "id": 7, "title_zh": "{argument name=\"scene 7 title\" default=\"Detail Quality\"}", "timestamp": "10-11s", "description": "{argument name=\"quality detail\" default=\"bottom-detail close-up showing the underside and anti-slip pads\"}" },
      { "id": 8, "title_zh": "{argument name=\"scene 8 title\" default=\"Lifestyle Mood\"}", "timestamp": "11-13s", "description": "{argument name=\"mood scene\" default=\"mood/lifestyle scene at night with the product on a desk, smoke rising, and ambient lamp light\"}" },
      { "id": 9, "title_zh": "{argument name=\"scene 9 title\" default=\"Brand Closing\"}", "timestamp": "13-15s", "description": "brand closing frame with the product as the hero plus marketing text '{argument name=\"closing tagline\" default=\"Craftsmanship Inherited, Life Savored\"}'" }
    ]
  },
  "global_style": {
    "rendering": "premium realistic commercial photography across all 9 panels",
    "consistency": "the product (color / shape / packaging / logo) stays IDENTICAL across all 9 panels",
    "lighting": "{argument name=\"lighting style\" default=\"warm premium lighting, shallow depth of field, refined lifestyle desktop environment\"}",
    "color_grading": "{argument name=\"color grading\" default=\"warm cinematic\"}",
    "panel_treatment": "each panel feels like a real ad still, not a sketch or wireframe"
  },
  "constraints": {
    "must_keep": [
      "9 shots clearly numbered, timestamps increasing without overlap (sum = video duration)",
      "product appearance identical across all 9 shots",
      "shot title + timestamp + description must exist for every panel",
      "overall looks like a professional ad storyboard board, not 9 random images"
    ],
    "avoid": [
      "all 9 shots the same angle (must mix close / medium / wide / high angle / low angle)",
      "shot description mismatched to product type (e.g., a 'pouring powder into cup' shot for a phone)",
      "product changing color or appearance across shots",
      "timestamp sum inconsistent with video duration",
      "missing a closing shot (last panel must be the brand closing)"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: product name, video duration + aspect ratio, product reference image (if any)
- **Can default**: board background, closing tagline, lighting style
- **Can randomize**: specific descriptions for scenes 1-9 (apply the template by product category)

### Auto-fill Strategy

- Given only "make a 9-panel TVC storyboard for my product" + reference image, auto-apply the 9-shot template by product category
- Shot content unspecified → use the standard structure "establish → reveal → craft → use → function → care → detail → mood → closing"
- Duration unspecified → default 15s, 9 panels

## Variant 1: 12-Panel 30s Long Version

📝 Prompt

```json
{
  "type": "12-panel 30s product TVC storyboard",
  "header": {
    "subtitle_meta": "30s / {argument name=\"aspect ratio\" default=\"16:9 horizontal\"} / 12-grid"
  },
  "layout": { "rows": 3, "columns": 4, "panel_count": 12 },
  "scenes_extension": [
    "10) user testimonial / endorsement shot",
    "11) data / comparison / certification shot",
    "12) second brand closing + CTA"
  ],
  "use_case": "30s TVC / detail page long video / full product story"
}
```

### When to Choose This Variant

- Video duration ≥ 30s
- Needs a fuller sales loop: "user testimonial + data comparison + CTA"
- Horizontal playback channels (YouTube / Bilibili / detail page banner video)

## Variant 2: 6-Panel Minimal Short Video Version (for Douyin 15s)

📝 Prompt

```json
{
  "type": "6-panel 15s vertical short video storyboard",
  "header": {
    "subtitle_meta": "15s / 9:16 vertical / 6-grid"
  },
  "layout": { "rows": 2, "columns": 3, "panel_count": 6 },
  "scenes": [
    "1 hook / pain-point opening",
    "2 product appears",
    "3 close-up of one core selling point",
    "4 moment of use",
    "5 result / comparison",
    "6 brand + CTA"
  ],
  "use_case": "Douyin / Kuaishou / TikTok / Reels 15s short video"
}
```

### When to Choose This Variant

- Platform limited to 15s
- Fast-paced short video following "hook + selling point + conversion"
- 6 shots = ~2.5s per shot, direct and easy to grasp

## Variant 3: Cinematic Narrative TVC (premium categories)

📝 Prompt

```json
{
  "type": "cinematic-narrative TVC storyboard",
  "header": {
    "subtitle_meta": "{argument name=\"video duration\" default=\"60s\"} / 16:9 widescreen / 9-grid"
  },
  "scenes_replacement": [
    "1 protagonist entrance / situation setup",
    "2 conflict / predicament",
    "3 turning point / product appears",
    "4 interaction / experience",
    "5 highlight moment",
    "6 emotional release",
    "7 ensemble / resonance",
    "8 brand philosophy statement",
    "9 logo + slogan static frame"
  ],
  "style_override": {
    "lighting": "film-grade lighting, strong contrast, rich atmosphere",
    "color_grading": "retro / Tiffany / desert orange / specific black-and-white tone",
    "talent": "real actors + emotional facial expressions"
  }
}
```

### When to Choose This Variant

- Cars / luxury / premium appliances / global brands
- Follows "story + emotion + philosophy" rather than "selling point + data"
- 60s+ long brand film

## Pitfalls to Avoid

- ❌ All 9 shots product close-ups → must have shot rhythm (wide / medium / close / extreme close / high angle / low angle)
- ❌ Product discoloring / deforming across shots → fatal error; must emphasize "identical product"
- ❌ Shot description mismatched to product category (e.g., a "washing under faucet" shot for lipstick)
- ❌ Timestamp sum not equal to total video duration → clients immediately spot unprofessionalism
- ❌ Missing the brand closing shot (last panel must be logo + slogan / CTA)
- ❌ Drawing the 9 panels as comic / illustration style → should be real-photography feel
- ❌ Board without a header (title + duration + ratio) → looks like 9 random images
- ❌ Writing the template's "argument" placeholders verbatim into the final prompt
