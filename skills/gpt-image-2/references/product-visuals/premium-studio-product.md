# Premium Studio Product Image Template

This file is used to generate "top-tier studio-grade commercial product images":

- Magazine-ad quality
- Dramatic lighting
- Unified color tone
- Restrained props
- The product as the sole narrative protagonist

Suitable for:

- Perfume / high-end cosmetics
- Premium watches / jewelry
- Spirits / wine
- Luxury accessories
- High-end 3C / audiovisual equipment
- Michelin restaurant main image

How it differs from `white-background-product.md`:

- White-background image: e-commerce platform main image, emphasizing cleanliness and faithful rendering
- Studio image: ad-grade visual, emphasizing atmosphere, drama, brand tone

How it differs from `lifestyle-product-scene.md`:

- Studio image: pure product + pure atmosphere, no people, no life scene
- Lifestyle image: product in a real usage scene

## Applicable Scenarios

- High-end brand website first screen
- Magazine full-page ad
- Print campaign main visual
- Single-product launch main image

## When to Use

- The user mentions "studio / commercial ad / magazine / premium feel / feature-shoot feel / cinematic / studio"
- The product should look "expensive"
- The user wants to get off the white background but still avoid everyday scenes

Do not use:

- The user wants an e-commerce platform main image (use `white-background-product.md`)
- The product should appear in life (use `lifestyle-product-scene.md`)
- The user wants to show packaging structure / gift box (use `packaging-showcase.md`)

## Priority Order for Asking for Missing Information

1. What the product is + category
2. Brand positioning (high-end / minimal / vintage / dark / natural organic / futuristic)
3. Color tone + main color + secondary color
4. Lighting atmosphere (soft / dramatic / cold / warm light / top-light transmission)
5. Whether a few props are needed (same color tone)
6. Whether a main slogan / brand logo is needed

## Main Template: Single Product Premium Studio Visual

📖 Description

The product sits at the center or golden ratio position, against a dark or same-tone background, dramatic main light, minimal props; brand name + one slogan may be overlaid.

📝 Prompt

```json
{
  "type": "Premium studio commercial product image",
  "goal": "Generate a studio visual ready as an ad-grade single-page main image, with the product as the sole narrative center, unified atmosphere, restrained tone",
  "subject": {
    "product_name": "{argument name=\"product name\" default=\"premium perfume glass bottle\"}",
    "visual_description": "{argument name=\"product visual\" default=\"amber heavy glass bottle, gold metal cap, simple black brand name printed on the body\"}",
    "position": "{argument name=\"product position\" default=\"center, slightly right\"}",
    "scale": "{argument name=\"product scale\" default=\"occupies 45% of the frame\"}"
  },
  "background": {
    "type": "{argument name=\"background type\" default=\"dark brown velvet fabric + same-tone environment\"}",
    "texture": "{argument name=\"background texture\" default=\"fine velvet texture\"}",
    "color_tone": "{argument name=\"color tone\" default=\"warm brown + gold\"}"
  },
  "lighting": {
    "key_light": "{argument name=\"key light\" default=\"dramatic 45° top main light, crisp modeling\"}",
    "fill_light": "{argument name=\"fill light\" default=\"weak soft fill from the right\"}",
    "rim_light": "{argument name=\"rim light\" default=\"gold rim light from behind, outlining the bottle silhouette\"}",
    "mood": "{argument name=\"lighting mood\" default=\"warm, luxurious, near-dusk feeling\"}"
  },
  "props": {
    "enabled": "{argument name=\"props enabled\" default=\"true\"}",
    "items": [
      "{argument name=\"prop 1\" default=\"a few scattered dried rose petals\"}",
      "{argument name=\"prop 2\" default=\"localized gold metal reflection strip\"}"
    ],
    "rule": "No more than 2 props; colors must match the main color"
  },
  "text_overlay": {
    "enabled": "{argument name=\"text overlay enabled\" default=\"true\"}",
    "brand": "{argument name=\"brand name\" default=\"NUIT D'OR\"}",
    "headline": "{argument name=\"headline\" default=\"Night, another kind of light\"}",
    "position": "{argument name=\"text position\" default=\"upper left of the frame, generous whitespace\"}"
  },
  "style": {
    "rendering": "top commercial photography + high dynamic range + fine grain, looking like a magazine full-page ad",
    "depth": "shallow depth of field, background slightly blurred",
    "consistency": "Strictly unified palette, no extra vivid colors"
  },
  "constraints": {
    "must_keep": [
      "Product as the absolute protagonist",
      "Unified light direction",
      "Unified tone, uncluttered",
      "Copy does not cover the product itself"
    ],
    "avoid": [
      "Props overpowering the subject",
      "Lifestyle elements appearing (hands, tableware, models)",
      "Too many typeface families",
      "Background color too close to the product to read the silhouette"
    ]
  }
}
```

### Parameter Strategy

- Must ask: product, brand positioning, main color tone
- Can default: props, copy position, light direction
- Can randomize: specific prop items (generated reasonably within the main color range)

### Auto-Completion Strategy

- Perfume / spirits default: dark tone + top main light
- Cosmetics default: soft cream tone + front soft light
- Jewelry default: dark background + strong edge light outlining
- Digital default: deep-space background + blue cool light
- Copy defaults to one line ≤ 8 characters, no long slogan

## Variant 1: Dark-Tone Luxury (Jewelry / Watch)

📝 Prompt

```json
{
  "type": "Dark-tone luxury studio visual",
  "subject": {
    "product_name": "{argument name=\"product name\" default=\"gold mechanical watch\"}",
    "visual_description": "{argument name=\"product visual\" default=\"round gold case, brown crocodile leather strap, clear dial\"}"
  },
  "background": {
    "type": "deep black plane + very weak reflection",
    "color_tone": "near-black + localized gold"
  },
  "lighting": {
    "key_light": "top spot light",
    "rim_light": "metal edge light emphasizing the case outline"
  },
  "constraints": {
    "must_feel": "Rare, reserved, ceremonial"
  }
}
```

## Variant 2: Cool Digital / Audiovisual

📝 Prompt

```json
{
  "type": "Cool-tone digital product studio visual",
  "subject": {
    "product_name": "{argument name=\"product name\" default=\"wireless smart speaker\"}",
    "visual_description": "{argument name=\"product visual\" default=\"cylindrical deep-space gray metal shell, touch ring with blue light on top\"}"
  },
  "background": {
    "type": "deep-space gray gradient",
    "color_tone": "gray + cool blue"
  },
  "lighting": {
    "key_light": "front soft light",
    "rim_light": "blue back light for a tech feel"
  },
  "props": {
    "enabled": false
  },
  "constraints": {
    "must_feel": "Premium, restrained, futuristic"
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "Premium studio visual auto-completion template",
  "mode": "auto-fill",
  "rule": "Background tone, light direction, and copy length chosen automatically by category, but the product remains the sole narrative center",
  "constraints": {
    "must_feel": "Magazine-ad grade"
  }
}
```

## Pitfalls to Avoid

- Do not pack in more than 2 props
- Do not include people or body parts (hands / lips / nails)
- Do not mix warm and cool tones (unless brand positioning explicitly allows)
- Do not let the product reflect so strongly that the brand lettering is unreadable
- Do not import the white-background style (without atmosphere it is not premium)
- Do not let text exceed the brand's restrained tone (the slogan should be few and short)
