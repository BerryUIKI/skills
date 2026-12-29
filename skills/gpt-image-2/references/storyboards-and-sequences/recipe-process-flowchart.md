# Recipe / Process Step Diagram Template

This file is used for visuals that show a process through illustrated steps:

- Recipe / cooking step diagrams
- Product usage step diagrams
- DIY tutorial step diagrams
- Craft / makeup step diagrams
- Process flow diagrams

Characteristics:

- Clear steps (number + description + illustration)
- Obvious flow direction (→ or numbered order)
- Emphasizes "follow along in one image"
- Usually includes an ingredients / tools list
- Clear visuals, moderate information density

## Applicable Scope

- Recipe / baking step diagrams
- Product usage / installation tutorial diagrams
- Craft / DIY tutorial diagrams
- Makeup / skincare step diagrams

## When to Use

- The user mentions "step diagram / flowchart / recipe diagram / tutorial diagram / how-to"
- The user wants "follow-along from the image"

Do not use:

- Educational diagram (use `slides-and-visual-docs/educational-diagram-slide.md`)
- High-density infographic (use `infographics/legend-heavy-infographic.md`)
- Character relationship diagram (use `character-relationship-diagram.md`)

## Priority Order for Missing Information

1. Topic (what recipe / what tutorial)
2. Step count (4-8)
3. Whether an ingredients / tools list is needed
4. Style: hand-drawn watercolor / skeuomorphic 3D / flat cartoon / real photography
5. Whether bilingual / English included
6. Aspect ratio

## Main Template: Recipe Step Diagram

📖 Description

One image overall: dish name + ingredients list at top, 4-6 numbered step illustrations as the main body, final dish image at the bottom.

📝 Prompt

```json
{
  "type": "Recipe step diagram",
  "goal": "Generate a recipe step diagram usable for an official account / Xiaohongshu / recipe book page",
  "recipe": {
    "name": "{argument name=\"recipe name\" default=\"Tomato Scrambled Eggs\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"5-Minute Home-Style Version\"}",
    "servings": "{argument name=\"servings\" default=\"Serves 2\"}",
    "time": "{argument name=\"time\" default=\"5 minutes\"}"
  },
  "ingredients": {
    "enabled": "{argument name=\"ingredients enabled\" default=\"true\"}",
    "position": "{argument name=\"ingredients position\" default=\"top right\"}",
    "items": [
      "{argument name=\"ing 1\" default=\"2 tomatoes\"}",
      "{argument name=\"ing 2\" default=\"3 eggs\"}",
      "{argument name=\"ing 3\" default=\"chopped scallions, to taste\"}",
      "{argument name=\"ing 4\" default=\"salt / sugar / oil, to taste\"}"
    ],
    "design": "each item paired with a small icon"
  },
  "steps": {
    "count": "{argument name=\"step count\" default=\"5\"}",
    "items": [
      {"id": 1, "scene": "{argument name=\"step 1\" default=\"Cut tomatoes into pieces, beat the eggs\"}"},
      {"id": 2, "scene": "{argument name=\"step 2\" default=\"Heat oil, pour in eggs, stir-fry until half-cooked, remove\"}"},
      {"id": 3, "scene": "{argument name=\"step 3\" default=\"Add oil, tomatoes, stir-fry until juice comes out\"}"},
      {"id": 4, "scene": "{argument name=\"step 4\" default=\"Return eggs, add salt and a little sugar\"}"},
      {"id": 5, "scene": "{argument name=\"step 5\" default=\"Stir-fry evenly, sprinkle scallions, serve\"}"}
    ],
    "step_block_style": "number + illustration + one-sentence description"
  },
  "final_dish": {
    "enabled": "{argument name=\"final dish enabled\" default=\"true\"}",
    "position": "{argument name=\"final dish position\" default=\"large centered image at the bottom\"}"
  },
  "style": {
    "art_style": "{argument name=\"art style\" default=\"hand-drawn watercolor + beige paper texture\"}",
    "color_palette": "{argument name=\"color palette\" default=\"tomato red + egg yolk + off-white\"}"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"3:4\"}",
  "constraints": {
    "must_keep": [
      "continuous clear step numbering",
      "each step illustration matches its description",
      "ingredients list corresponds to the steps",
      "final dish image visually striking"
    ],
    "avoid": [
      "step description over 15 characters",
      "illustration disconnected from text",
      "non-food natural colors in the palette",
      "multiple font families"
    ]
  }
}
```

### Parameter Strategy

- Must ask: dish name, step count
- Can default: style, palette, ingredient presentation
- Can randomize: background texture

### Auto-fill Strategy

- Given only the dish name, auto-list ingredients + auto-expand 4-6 steps
- Default hand-drawn watercolor
- Step description ≤ 15 characters each

## Variant 1: Product Usage / Installation Tutorial Diagram

📝 Prompt

```json
{
  "type": "Product usage / installation tutorial diagram",
  "recipe": {
    "name": "{argument name=\"product\" default=\"AURORA Pro Headphone Pairing\"}"
  },
  "ingredients": { "enabled": false },
  "steps": {
    "count": 4,
    "items": [
      {"id": 1, "scene": "Open the charging case"},
      {"id": 2, "scene": "Enable Bluetooth on the phone"},
      {"id": 3, "scene": "Select 'AURORA Pro'"},
      {"id": 4, "scene": "Pairing succeeds when the prompt tone sounds"}
    ]
  },
  "final_dish": { "enabled": false },
  "style": {
    "art_style": "flat vector + brand colors"
  },
  "constraints": {
    "must_feel": "manual-grade clarity"
  }
}
```

## Variant 2: Makeup / Skincare Step Diagram

📝 Prompt

```json
{
  "type": "Makeup / skincare step diagram",
  "recipe": {
    "name": "{argument name=\"routine\" default=\"5-Step Morning Skincare\"}"
  },
  "steps": {
    "count": 5,
    "items": [
      {"id": 1, "scene": "Cleanser"},
      {"id": 2, "scene": "Toner"},
      {"id": 3, "scene": "Serum"},
      {"id": 4, "scene": "Moisturizer"},
      {"id": 5, "scene": "Sunscreen"}
    ]
  },
  "style": {
    "art_style": "minimalist illustration + soft pink"
  },
  "constraints": {
    "must_feel": "clean, feminine, shareable"
  }
}
```

## Variant 3: Auto-fill Mode

📝 Prompt

```json
{
  "type": "Process flow diagram auto-fill",
  "mode": "auto-fill",
  "rule": "Given a topic, auto-decide step count, ingredients / tools, style, palette",
  "constraints": {
    "must_feel": "ready to post to official account / Xiaohongshu"
  }
}
```

## Pitfalls to Avoid

- Do not exceed 8 steps (attention breaks)
- Do not let a single step description exceed 15 characters
- Do not let illustration and description mismatch
- Do not let the palette drift from the theme (food images should not show neon blue)
- Do not omit numbers / miss steps
- Do not let the ingredients list overshadow the steps
