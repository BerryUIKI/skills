# Mascot Brand Kit Template

This file generates "multi-panel brand identity / merchandise visual documents centered on a mascot":

- Mascot multiple views + expressions + application scenarios
- Mascot merchandise catalog
- Complete brand IP intro page
- Cartoon character brand identity document

Characteristics:

- One large image, multiple blocks
- Main area: mascot three views + main figure
- Secondary areas: expressions + colors + merchandise
- Style emphasizes "friendly + cute + consistent"
- Usually includes IP name + personality description

## Applicable scope

- Mascot brand identity kit
- IP merchandise catalog
- Cartoon character intro page
- Marketing campaign IP pack

## When to use

- The user mentions "mascot / IP character / cartoon spokesperson"
- The user wants a "complete IP kit" rather than a single image

Do not use:

- Single character sheet (use `portraits-and-characters/character-sheet.md`)
- General brand identity (use `brand-identity-board.md`)
- Single anime KV (use `storyboards-and-sequences/anime-key-visual.md`)

## Priority order for asking about missing information

1. Brand / IP name + one-line personality description
2. Mascot main form (animal / person / skeuomorphic / food)
3. 1-2 palette colors
4. Whether sticker pack / merchandise / apparel are needed
5. Rendering style (2D cartoon / 3D cute-chibi / Pixar realistic cartoon)
6. Aspect ratio

## Main template: mascot brand identity kit

📖 Description

One whole large image, divided into a main-figure area + three-view area + expression area + application area.

📝 Prompt

```json
{
  "type": "Mascot brand identity kit",
  "goal": "Generate a multi-panel visual document usable as a mascot brand kit / merchandise intro page",
  "ip": {
    "name": "{argument name=\"ip name\" default=\"AURORA Xiaoguang\"}",
    "tagline": "{argument name=\"tagline\" default=\"With you through every night\"}",
    "personality": "{argument name=\"personality\" default=\"gentle, curious, loves to glow\"}",
    "brand_owner": "{argument name=\"brand owner\" default=\"AURORA home lighting\"}"
  },
  "mascot": {
    "form": "{argument name=\"mascot form\" default=\"small translucent lightbulb sprite, round and chubby, with a glowing tail\"}",
    "color_palette": "{argument name=\"color palette\" default=\"warm gold + off-white + light blue\"}",
    "rendering": "{argument name=\"rendering\" default=\"3D Pixar style + cute chibi\"}"
  },
  "regions": {
    "hero": {
      "position": "{argument name=\"hero position\" default=\"large top-left area\"}",
      "content": "mascot main figure + name + one-line personality description",
      "background": "solid color + subtle halo"
    },
    "three_view": {
      "position": "{argument name=\"three view position\" default=\"top-right\"}",
      "content": "front / side / back three views",
      "label": "FRONT / SIDE / BACK"
    },
    "expressions": {
      "position": "{argument name=\"expression position\" default=\"bottom-left\"}",
      "count": "{argument name=\"expression count\" default=\"6\"}",
      "items": ["happy", "curious", "sleepy", "surprised", "shy", "slightly annoyed"]
    },
    "applications": {
      "position": "{argument name=\"app position\" default=\"bottom-right\"}",
      "items": [
        "{argument name=\"app 1\" default=\"corner of a product packaging box\"}",
        "{argument name=\"app 2\" default=\"app splash screen\"}",
        "{argument name=\"app 3\" default=\"merchandise sticker\"}",
        "{argument name=\"app 4\" default=\"still frame of mascot animation for a short-video intro\"}"
      ]
    }
  },
  "style": {
    "background": "{argument name=\"background\" default=\"beige paper texture + thin gray guide lines\"}",
    "typography": "rounded sans + one handwritten accent line"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"3:4\"}",
  "constraints": {
    "must_keep": [
      "the mascot looks consistent across all blocks",
      "three-view proportions strictly unified",
      "expressions clearly recognizable",
      "application scenarios match the brand"
    ],
    "avoid": [
      "mascot art style drifting between blocks",
      "expressions exaggerated to the point of distortion",
      "palette with strong contrast that breaks the IP tone",
      "conflicting mockup styles"
    ]
  }
}
```

### Parameter strategy

- Ask-first: IP name, form, personality, primary color
- Defaultable: layout, expressions, application scenarios
- Randomizable: merchandise details

### Auto-fill strategy

- When the user gives one line like "I want a cute spokesperson for the X industry": automatically decide form + personality + palette + 6 expressions + 4 applications
- Default 3D cute-chibi rendering
- Default 4-block layout

## Variant 1: mascot merchandise catalog (focus on products)

📝 Prompt

```json
{
  "type": "Mascot merchandise catalog",
  "regions": {
    "hero": {"content": "mascot + IP name"},
    "three_view": null,
    "expressions": null,
    "applications": {
      "items": [
        "T-shirt", "mug", "phone case", "sticker pack", "key chain", "plush toy", "canvas tote", "phone stand"
      ]
    }
  },
  "constraints": {
    "must_feel": "e-commerce product catalog feel"
  }
}
```

## Variant 2: minimal mascot intro page (main figure + personality only)

📝 Prompt

```json
{
  "type": "Minimal mascot intro page",
  "regions": {
    "hero": {"content": "mascot + name + personality"},
    "three_view": null,
    "expressions": {"count": 4},
    "applications": null
  },
  "constraints": {
    "must_feel": "clean, easy to read"
  }
}
```

## Variant 3: auto-fill mode

📝 Prompt

```json
{
  "type": "Mascot brand kit auto-fill",
  "mode": "auto-fill",
  "rule": "Given brand + industry + personality keywords, decide mascot form + expressions + applications automatically",
  "constraints": {
    "must_feel": "ready for merchandise / PR release"
  }
}
```

## Things to avoid

- Inconsistent mascot proportions across blocks
- Expressions exaggerated to look like a different character
- Too many extra design elements on application mockups
- More than 4 primary colors in the palette
- Missing the IP name + personality description
