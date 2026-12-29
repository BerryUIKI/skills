# White-Background E-Commerce Main Image Template

This file is used to generate the most common "e-commerce pure white-background product image":

- Single product on white background
- Multi-angle white background
- White background + soft shadow
- White background + minimal copy

Suitable for:

- Platform main image (Taobao / JD / Amazon / Douyin e-commerce cover)
- Product SKU card
- Detail page first-screen static image
- App-icon-style product anchor image

## Applicable Scenarios

- Single product image
- Multi-angle combination image
- Minimal-copy main image
- General e-commerce main image

## When to Use

- The user mentions "white-background image / main image / product image / platform main image / SKU card"
- The image goes directly onto an e-commerce platform; no scene atmosphere needed
- The product itself should stand out, with no decoration

Do not use:

- The product should appear in a life scene (use `lifestyle-product-scene.md`)
- The user wants studio-grade atmosphere texture (use `premium-studio-product.md`)
- The user wants to show the packaging appearance (use `packaging-showcase.md`)

## Priority Order for Asking for Missing Information

1. What the product is (name + key visual features)
2. Single product or multi-angle
3. Whether text is needed (brand name / selling point / price)
4. Whether badges are needed (new / limited / discount)
5. Whether slight shadow and reflection are needed

## Main Template: Minimal White-Background Single Product

📖 Description

Pure white background, product centered, soft reflection / floor shadow, optional overlay of brand name and single selling point.

📝 Prompt

```json
{
  "type": "White-background e-commerce main image",
  "goal": "Generate a white-background product image ready for the e-commerce platform main image slot, with the product as the absolute visual center",
  "subject": {
    "product_name": "{argument name=\"product name\" default=\"white pump serum bottle\"}",
    "visual_description": "{argument name=\"product visual description\" default=\"rounded-shoulder bottle, frosted white body, metallic silver pump head, simple label on the front\"}",
    "label_text": "{argument name=\"label text\" default=\"DERMA CALM Moisture Serum 30ml\"}",
    "angle": "{argument name=\"shot angle\" default=\"front 3/4 view\"}",
    "scale": "{argument name=\"product scale\" default=\"occupies 60% of the frame\"}"
  },
  "background": {
    "type": "{argument name=\"background type\" default=\"pure white\"}",
    "shadow": "{argument name=\"shadow\" default=\"slight soft bottom shadow\"}",
    "reflection": "{argument name=\"reflection\" default=\"none\"}"
  },
  "lighting": {
    "key_light": "{argument name=\"key light\" default=\"front soft light\"}",
    "fill_light": "{argument name=\"fill light\" default=\"even soft fill from both sides\"}"
  },
  "text_overlay": {
    "enabled": "{argument name=\"text overlay enabled\" default=\"false\"}",
    "brand": "{argument name=\"overlay brand\" default=\"\"}",
    "selling_point": "{argument name=\"overlay selling point\" default=\"\"}"
  },
  "style": {
    "rendering": "high-resolution commercial photography + clean post-processing, no scene elements at all",
    "consistency": "Colors and textures rendered faithfully"
  },
  "constraints": {
    "must_keep": [
      "Pure white background",
      "Product as the sole visual center",
      "Label text clear and legible"
    ],
    "avoid": [
      "Any decorative props appearing",
      "Color patches in the background",
      "Strong reflection interfering with the product",
      "Strong outline around the product edges"
    ]
  }
}
```

### Parameter Strategy

- Must ask: product name, key visual features, label text
- Can default: shooting angle, shadow method, lighting scheme
- Can randomize: frame share (within a reasonable range)

### Auto-Completion Strategy

- If no angle given: skincare / drink / digital default to front 3/4, shoes to 45° side view, bags to front eye level
- If no label text given: do not invent a brand; leave blank
- If no badge given: add none by default

## Variant 1: Multi-Angle White-Background Combination

📝 Prompt

```json
{
  "type": "Multi-angle white-background combination image",
  "subject": {
    "product_name": "{argument name=\"product name\" default=\"wireless earbuds\"}",
    "angles_count": "{argument name=\"angle count\" default=\"3\"}",
    "angles": [
      "{argument name=\"angle 1\" default=\"closed charging case, front view\"}",
      "{argument name=\"angle 2\" default=\"open case with earbuds visible\"}",
      "{argument name=\"angle 3\" default=\"single earbud close-up\"}"
    ],
    "arrangement": "{argument name=\"arrangement\" default=\"horizontally spaced evenly\"}"
  },
  "background": {
    "type": "pure white",
    "shadow": "faint shadow"
  },
  "constraints": {
    "must_feel": "The combination looks shot in the same set, with consistent lighting"
  }
}
```

## Variant 2: White Background + Minimal Marketing Overlay

Suitable for a simplified main image that overlays "brand + single selling point + price" on the white background.

📝 Prompt

```json
{
  "type": "White-background minimal marketing main image",
  "subject": {
    "product_name": "{argument name=\"product name\" default=\"sports water bottle\"}"
  },
  "background": "pure white",
  "text_overlay": {
    "enabled": true,
    "brand": "{argument name=\"brand\" default=\"AQUA GO\"}",
    "selling_point": "{argument name=\"selling point\" default=\"24-hour insulation\"}",
    "price": "{argument name=\"price\" default=\"¥ 89\"}",
    "badge": "{argument name=\"badge\" default=\"New launch\"}",
    "layout": "brand top-left, selling point top-right, price bottom-right, badge bottom-left"
  },
  "constraints": {
    "must_feel": "Like an e-commerce platform SKU main image",
    "avoid": "Confusing information hierarchy"
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "White-background main image auto-completion template",
  "mode": "auto-fill",
  "rule": "The user only gives the product name; angle, shadow, and frame share are decided automatically, but the pure white background is strictly kept",
  "constraints": {
    "must_feel": "Ready to list on the e-commerce platform"
  }
}
```

## Pitfalls to Avoid

- No gray edges, gradients, or textures in the background
- Do not automatically add flowers, stones, fabric, or other props for looks
- Do not let shadow direction contradict the light direction
- Do not let the product occupy < 40% of the frame; it looks thin
- Do not invent a non-existent brand name for the label (unless explicitly allowed)
- Do not add stylized typefaces to the white-background image (unless `text_overlay` is explicitly enabled)
