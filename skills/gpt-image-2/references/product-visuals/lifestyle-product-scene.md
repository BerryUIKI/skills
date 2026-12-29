# Lifestyle Product Scene Template

This file is used to generate visuals where "the product appears in a real-life scene":

- Laptop in a desk work scene
- Drink on a seaside vacation table
- Latte on a cafe table
- Skincare products on a morning vanity
- Headphones on a dorm bed
- Gear in an outdoor camping scene

Emphasis:

- The product is "being used / about to be used / just used" in the scene
- Real-life atmosphere
- Natural or soft light as the main source
- Moderate props, not overpowering the subject

How it differs from `premium-studio-product.md`:

- Studio shot: pure atmosphere, pure product, dramatic lighting, no scene
- Lifestyle shot: real scene, natural light, may include partial people (hands, back view)

How it differs from `product-card-overlay.md`:

- product-card-overlay: e-commerce detail-page hero, must have UI card / text overlay
- This template: pure photographic scene image, no UI required

## Applicable Scenarios

- Brand website first screen
- Marketing banner main visual
- Instagram / Xiaohongshu / Moments cover image
- Content-driven e-commerce assets
- Holiday promotion scene image
- Magazine-style lifestyle cover

## When to Use

- The user mentions "scene image / lifestyle / real scene / magazine feel"
- The product should look like "someone is using it"
- The visual should feel natural, not commercialized

Do not use:

- The user wants an e-commerce main image (use `white-background-product.md`)
- The user wants an exploded view (use `exploded-view-poster.md`)
- The user wants a packaging showcase (use `packaging-showcase.md`)
- The user wants a pure atmosphere ad-grade single product (use `premium-studio-product.md`)

## Priority Order for Asking for Missing Information

1. What the product is
2. Scene: desk / cafe / morning vanity / seaside / outdoors / kitchen / bedroom
3. Time: early morning, afternoon, dusk, night
4. Weather / lighting: natural light, warm light, overcast soft light, indoor lighting
5. Whether a person is included (partial / full body / back view)
6. Whether light copy is needed (slogan / hashtag)

## Main Template: Single Product + Real Scene

📖 Description

The product is placed in a real-life scene, natural light as the main source, may include partial people (hand / back view), a few props adding a life-like feel.

📝 Prompt

```json
{
  "type": "Lifestyle product scene image",
  "goal": "Generate a visual of the product in a real-life scene, authentic, restrained, high-quality, usable as a brand main visual or social cover",
  "subject": {
    "product_name": "{argument name=\"product name\" default=\"white pump serum bottle\"}",
    "visual_description": "{argument name=\"product visual\" default=\"rounded-shoulder bottle, frosted white, 'DERMA CALM' printed on the body\"}",
    "position": "{argument name=\"product position\" default=\"center, slightly lower right\"}"
  },
  "scene": {
    "location": "{argument name=\"scene location\" default=\"wooden vanity in morning sunlight\"}",
    "time_of_day": "{argument name=\"time of day\" default=\"early morning\"}",
    "weather_or_mood": "{argument name=\"mood\" default=\"fresh, soft, just-woken-up feeling\"}",
    "extra_props": [
      "{argument name=\"prop 1\" default=\"clear water in a translucent cup\"}",
      "{argument name=\"prop 2\" default=\"a few scattered white petals\"}",
      "{argument name=\"prop 3\" default=\"folded off-white towel\"}"
    ]
  },
  "lighting": {
    "type": "{argument name=\"light type\" default=\"natural light\"}",
    "direction": "{argument name=\"light direction\" default=\"side light, entering through the left window\"}",
    "intensity": "{argument name=\"light intensity\" default=\"soft\"}",
    "color_temp": "{argument name=\"color temperature\" default=\"slightly warm\"}"
  },
  "human_presence": {
    "enabled": "{argument name=\"include human\" default=\"true\"}",
    "form": "{argument name=\"human form\" default=\"partial, e.g., fingers lightly touching the bottle\"}",
    "rule": "If a person is included, it must feel natural and unposed; no full front face"
  },
  "text_overlay": {
    "enabled": "{argument name=\"text enabled\" default=\"false\"}",
    "brand": "{argument name=\"brand name\" default=\"\"}",
    "headline": "{argument name=\"headline\" default=\"\"}"
  },
  "style": {
    "rendering": "real-photo feel + grain + low saturation, not like a polished ad shot",
    "depth": "shallow depth of field, subject sharp",
    "consistency": "unified color tone, no jarring high-saturation elements"
  },
  "constraints": {
    "must_keep": [
      "Product is the visual focus",
      "Scene believable and real",
      "Unified light direction",
      "Props in the same color family as the product"
    ],
    "avoid": [
      "Scene looking like a 3D render",
      "Person's front face stealing the show",
      "Props overpowering the subject",
      "Obvious e-commerce ad cards appearing"
    ]
  }
}
```

### Parameter Strategy

- Must ask: product, scene, whether a person is included
- Can default: time, lighting, props
- Can randomize: specific prop items (generated reasonably within the palette and scene)

### Auto-Completion Strategy

- Skincare defaults: morning vanity + natural side light + towel, petals, glass cup
- Drinks defaults: outdoors or table + natural light + ice cubes, lemon slices
- Digital defaults: desk + indoor natural light + laptop, coffee cup
- Outdoor gear defaults: dusk natural light + mountains / seaside + simple background objects

## Variant 1: Drink Outdoor Scene

📝 Prompt

```json
{
  "type": "Drink outdoor lifestyle scene image",
  "subject": {
    "product_name": "{argument name=\"product name\" default=\"golden sparkling beverage aluminum can\"}"
  },
  "scene": {
    "location": "seaside wooden table",
    "time_of_day": "sunny afternoon",
    "extra_props": [
      "stemmed glass + lemon garnish",
      "aluminum can with water droplets in foreground",
      "blurred beach and sky in distance"
    ]
  },
  "lighting": {
    "type": "natural light",
    "direction": "top light + flash bokeh",
    "intensity": "bright"
  },
  "human_presence": {
    "enabled": true,
    "form": "back view of a woman looking out at the sea in the distance"
  },
  "text_overlay": {
    "enabled": true,
    "headline": "{argument name=\"headline\" default=\"Summer deserves this one sip\"}"
  },
  "constraints": {
    "must_feel": "Holiday, refreshing, free"
  }
}
```

## Variant 2: Desk Digital Scene

📝 Prompt

```json
{
  "type": "Desktop digital lifestyle scene image",
  "subject": {
    "product_name": "{argument name=\"product name\" default=\"wireless earbuds charging case\"}"
  },
  "scene": {
    "location": "minimalist Nordic-style desk",
    "time_of_day": "morning",
    "extra_props": [
      "laptop half open",
      "coffee cup",
      "small plant",
      "open notebook"
    ]
  },
  "lighting": {
    "type": "indoor natural light + top soft light",
    "direction": "front, slightly left",
    "intensity": "bright and even"
  },
  "human_presence": {
    "enabled": true,
    "form": "partial fingers resting naturally on the desk"
  },
  "constraints": {
    "must_feel": "Professional, focused, crisp"
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "Lifestyle scene image auto-completion template",
  "mode": "auto-fill",
  "rule": "The user only gives the product name; the most suitable scene, time, lighting, and human presentation are decided automatically, but the product must remain the visual focus",
  "constraints": {
    "must_feel": "Magazine-style, credible, not exaggerated"
  }
}
```

## Pitfalls to Avoid

- Do not let the person's front face become the protagonist
- Do not pack in more than 4-5 props
- Do not mix "studio top light + indoor natural light" lighting
- Do not let the saturation run high; it turns into a polished ad shot
- Do not overlay e-commerce-style "price + discount" cards on a lifestyle image (that is the job of product-card-overlay)
- Do not let obvious brand conflicts appear in the background (e.g., an Apple computer in a competitor's launch scene)
