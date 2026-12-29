# Product Exploded View Poster Template

This file is used to generate premium product posters that "stack and expand a complete product vertically into internal components + callout annotations + top promotional copy + bottom brand zone".

Representative cases:

- VR headset exploded view
- Phone internal structure exploded view
- Smart speaker teardown diagram
- Wireless earbuds exploded view
- Premium home appliance teardown diagram
- Camera / lens component expansion diagram
- Outdoor gear teardown diagram

## Applicable Scenarios

- Premium product launch main visual
- Detail-page "technical highlights" single image
- Engineering aesthetics showcase
- Internal structure educational diagram
- Media-grade technical poster

## When to Use

- The user mentions "exploded view / teardown diagram / internal structure / exploded view"
- The product's engineering structure / modular design / technical details need to be shown
- The visual should lean toward "hardcore engineering feel + commercial poster"

Do not use:

- The user only wants a white-background product image (use `white-background-product.md`)
- The user only wants a scene-based product image (use `lifestyle-product-scene.md`)
- The user wants a packaging showcase (use `packaging-showcase.md`)

## Priority Order for Asking for Missing Information

1. What the product is (specific model or category)
2. How many components to highlight (typically 6-9)
3. Brand name / main slogan / subtitle
4. Color tone (soft gradient / pure black / aurora / deep space)
5. Whether bilingual callouts are needed (Chinese + English)
6. Annotation layout: distributed on left and right sides / top and bottom / single side

## Main Template: Vertical Exploded View + Dual-Side Callouts

📖 Description

The subject is vertically stacked and expanded in the center into multiple layers; callout labels are distributed on the left and right; the top holds the product name + main slogan; the bottom holds the closing copy + brand logo.

📝 Prompt

```json
{
  "type": "Product exploded view poster",
  "goal": "Generate a high-tech, engineering-aesthetic product poster with the product's vertical exploded view as the subject, technical callouts on both sides, usable as a launch main visual or detail-page technical highlight image",
  "subject": "{argument name=\"product\" default=\"VR headset\"}",
  "style": {
    "rendering": "{argument name=\"render style\" default=\"clean high-tech 3D render, studio lighting, glowing accents\"}",
    "background_color": "{argument name=\"background color\" default=\"soft purple-blue gradient\"}",
    "lighting": "{argument name=\"lighting\" default=\"studio top light + faint edge light, a faint glowing atmosphere between components\"}"
  },
  "header": {
    "logo": "{argument name=\"product brand mark\" default=\"∞ Meta Quest 3\"}",
    "subtitle": "{argument name=\"main catchphrase\" default=\"A brand-new structure, reshaping a brand-new reality.\"}"
  },
  "layout": {
    "centerpiece": "{argument name=\"centerpiece description\" default=\"vertical stacked exploded view of the VR headset, showing 9 internal component layers from bottom to top: shell, camera sensors, motherboard with chip, Pancake lenses, internal frame, battery pack, side strap, top head strap, and facial interface padding\"}",
    "callout_layout": "{argument name=\"callout layout\" default=\"evenly distributed on left and right sides\"}",
    "callout_labels": {
      "count": "{argument name=\"callout count\" default=\"8\"}",
      "left_side": [
        "{argument name=\"left callout 1\" default=\"Snapdragon® XR2 Gen 2\\nOutstanding processing power for a real-time immersive experience.\"}",
        "{argument name=\"left callout 2\" default=\"Adjustable IPD mechanism\\nProvides a comfortable fit for a wide range of users.\"}",
        "{argument name=\"left callout 3\" default=\"Precision-designed head strap\\nEngineering design for comfort and stability.\"}"
      ],
      "right_side": [
        "{argument name=\"right callout 1\" default=\"Front panel\\nRefined design and optimized weight balance.\"}",
        "{argument name=\"right callout 2\" default=\"Tracking cameras\\nHigh-precision position tracking and environment awareness.\"}",
        "{argument name=\"right callout 3\" default=\"Pancake lenses\\nLightweight design with a wide field of view and clear image quality.\"}",
        "{argument name=\"right callout 4\" default=\"High-performance battery\\nOptimized power design for long-lasting endurance.\"}",
        "{argument name=\"right callout 5\" default=\"Soft facial interface\\nEnsures comfort even during extended wear.\"}"
      ]
    },
    "footer": {
      "left_text_block": {
        "headline": "{argument name=\"bottom headline\" default=\"Experience, born from the evolution of structure.\"}",
        "body": "{argument name=\"bottom body\" default=\"Every part carries the frontier technology and craftsmanship that support the immersive experience. Meta Quest 3 builds the future from within, bringing you an experience beyond imagination.\"}"
      },
      "right_logo": "{argument name=\"footer brand logo\" default=\"∞ Meta\"}"
    }
  },
  "constraints": {
    "must_keep": [
      "Component layers clear, with proper spacing between layers",
      "Callout leader lines point to the correct component",
      "Top logo and bottom brand zone must not overlap the components",
      "Overall look of a premium launch poster"
    ],
    "avoid": [
      "Components expanded too densely to see clearly",
      "Callout text too long with messy line breaks",
      "Inconsistent lighting direction",
      "Components clipping or intersecting each other"
    ]
  }
}
```

### Parameter Strategy

- Must ask: product, component count, main slogan
- Can default: background color, lighting, callout template copy
- Can randomize: secondary technical description wording, bottom paragraph phrasing

### Auto-Completion Strategy

When the user only gives the "product name":

- Automatically infer 6-9 common components
- Callout copy uses the "technical name + one-sentence value description" pattern
- Main slogan uses a closing-feel statement such as "reshaping through..." or "born from the evolution of structure"
- Bottom brand zone defaults to match the top logo

## Variant 1: Phone / Tablet Exploded View

📝 Prompt

```json
{
  "type": "Smart device exploded view poster",
  "subject": "{argument name=\"product\" default=\"flagship smartphone\"}",
  "style": {
    "rendering": "deep-space black background + minimal metallic reflections",
    "background_color": "{argument name=\"background color\" default=\"near-black deep space gray\"}"
  },
  "header": {
    "logo": "{argument name=\"product mark\" default=\"NEX Pro\"}",
    "subtitle": "{argument name=\"catchphrase\" default=\"See every layer, understand every detail\"}"
  },
  "layout": {
    "centerpiece": "Phone internals vertically exploded from bottom to top in 8 layers: metal mid-frame, motherboard (with SoC), screen assembly, camera module, vibration unit, battery, speaker, glass back cover",
    "callout_labels": {
      "count": 8,
      "items_template": "component name + one-sentence technical highlight"
    }
  },
  "constraints": {
    "must_feel": "Engineering aesthetics + flagship launch feel"
  }
}
```

## Variant 2: Wearable / Audio Exploded View

📝 Prompt

```json
{
  "type": "Wearable product exploded view poster",
  "subject": "{argument name=\"product\" default=\"wireless noise-canceling headphones\"}",
  "style": {
    "rendering": "minimal white background + soft shadows + localized metallic reflections",
    "background_color": "{argument name=\"background color\" default=\"off-white gradient\"}"
  },
  "header": {
    "logo": "{argument name=\"product mark\" default=\"AURA Pro\"}",
    "subtitle": "{argument name=\"catchphrase\" default=\"Quiet from inside out\"}"
  },
  "layout": {
    "centerpiece": "Ear cup side exploded in 6 layers: shell, microphone array, noise-canceling chip board, driver unit, acoustic foam, memory-foam ear pad",
    "callout_labels": {
      "count": 6
    }
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "Exploded view poster auto-completion template",
  "mode": "auto-fill",
  "rule": "After the user gives the product name, layer count (6-9), callout count, main slogan, bottom paragraph, and brand logo are decided automatically, but four essentials are kept: components clear, callouts aligned to components, top headline, bottom brand",
  "constraints": {
    "must_feel": "Premium launch main visual"
  }
}
```

## Pitfalls to Avoid

- Do not have too many component layers (over 10 looks crowded)
- Do not let callout leader lines cross over other components
- Do not write callout text as marketing slogans; it should follow the three-part "component + technology + value"
- Do not let the top logo and bottom brand logo differ
- Do not add irrelevant decorative elements to the background (circles, patterns, brush strokes)
- Do not let lighting direction reverse (top light + inverted shadows will give the game away immediately)
