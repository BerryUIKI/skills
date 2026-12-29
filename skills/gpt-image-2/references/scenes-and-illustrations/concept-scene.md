# Concept / Grand-Scene Illustration Template

This file is used to generate cinematic grand scenes / concept art / epic illustrations:

- Game concept art
- Film key art
- Novel / IP key visual
- Teaser poster scene
- Worldbuilding intro scene

Characteristics:

- Grand scene / strong perspective
- Strong atmosphere
- High visual information density
- Dramatic lighting
- Suitable for large-format display

## Applicable Scope

- Game / animation / film concept art
- Novel / IP key visual
- Teaser poster
- Worldbuilding key art

## When to Use

- The user mentions "concept art / key art / grand scene / cinematic / epic"
- The user wants a single image that conveys an entire world

Do not use:

- Cozy everyday scenes (use `healing-scene.md`)
- Children's book style (use `picture-book-scene.md`)
- Minimalist mood (use `minimalist-mood-scene.md`)

## Priority Order for Missing Information

1. World theme (cyberpunk / Eastern fantasy / post-apocalyptic / space / wuxia)
2. Subject (character + distant view / giant creature / city)
3. Time / weather / atmosphere
4. Color palette + lighting tone
5. Aspect ratio (landscape 21:9 / 16:9 / portrait 9:16)
6. Whether there is a title text area

## Main Template: Cinematic Concept Grand Scene

📖 Description

Wide overall composition: foreground character + midground narrative + distant background with strong perspective, dramatic lighting, with a title area reserved.

📝 Prompt

```json
{
  "type": "Cinematic concept grand scene",
  "goal": "Generate a concept grand scene usable as game key art / film key art / IP worldbuilding key visual",
  "world": {
    "theme": "{argument name=\"world theme\" default=\"cyberpunk Eastern metropolis\"}",
    "tone": "{argument name=\"world tone\" default=\"neon + rainy night + dense buildings\"}"
  },
  "composition": {
    "foreground": "{argument name=\"foreground\" default=\"back view of the heroine holding an umbrella\"}",
    "midground": "{argument name=\"midground\" default=\"wet street + neon signs + reflections\"}",
    "background": "{argument name=\"background\" default=\"towering skyscrapers + holographic ads\"}",
    "perspective": "{argument name=\"perspective\" default=\"low-angle upward view\"}"
  },
  "lighting": {
    "key_light": "{argument name=\"key light\" default=\"interweaving neon pink and neon blue\"}",
    "fill_light": "{argument name=\"fill light\" default=\"wet-ground reflections\"}",
    "atmosphere": "{argument name=\"atmosphere\" default=\"humid air + misty rain + faint light particles\"}"
  },
  "color_palette": "{argument name=\"color palette\" default=\"neon pink + electric blue + deep black\"}",
  "title_safe_area": "{argument name=\"title area\" default=\"reserve the top quarter of the frame for the title\"}",
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"21:9\"}",
  "style": {
    "rendering": "cinematic concept art + digital painting + high detail"
  },
  "constraints": {
    "must_keep": [
      "clear layering of foreground, midground, and background",
      "consistent lighting direction",
      "strictly consistent color palette",
      "clear silhouette of the foreground character"
    ],
    "avoid": [
      "foreground and background blending together",
      "excessive details crowding the frame",
      "real brand logos or signs appearing",
      "sudden color shifts"
    ]
  }
}
```

### Parameter Strategy

- Must ask: world theme, compositional layering, aspect ratio
- Can default: lighting, color palette, style
- Can randomize: background details

### Auto-fill Strategy

- Theme auto-selects palette (cyber = neon / wuxia = ink wash / post-apocalyptic = scorched-earth brown / space = deep purple)
- Default 21:9 landscape
- Automatically reserve the title area

## Variant 1: Portrait IP Key Visual

📝 Prompt

```json
{
  "type": "Portrait IP key visual",
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"9:16\"}",
  "composition": {
    "foreground": "full-body main character centered",
    "midground": "halo glow + teammates' silhouettes",
    "background": "core architecture representing the world"
  },
  "constraints": {
    "must_feel": "poster feel, heroic presence, launch key art"
  }
}
```

## Variant 2: Natural Wonder Grand Scene

📝 Prompt

```json
{
  "type": "Natural wonder grand scene",
  "world": {
    "theme": "{argument name=\"natural theme\" default=\"polar ice floes + giant whales\"}",
    "tone": "lonely, grand, solemn"
  },
  "composition": {
    "foreground": "tiny human figure",
    "background": "giant natural subject"
  },
  "constraints": {
    "must_feel": "smallness vs grandeur"
  }
}
```

## Variant 3: Auto-fill Mode

📝 Prompt

```json
{
  "type": "Concept grand scene auto-fill template",
  "mode": "auto-fill",
  "rule": "Given a one-line world premise, automatically decide composition, lighting, palette, and aspect ratio",
  "constraints": {
    "must_feel": "usable as large-screen / launch KV"
  }
}
```

## Pitfalls to Avoid

- Do not let foreground and background merge into the same color
- Do not use inconsistent light sources
- Do not cram in too many secondary details
- Do not make characters larger than buildings (breaks worldbuilding scale)
- Do not use more than 4 primary colors
