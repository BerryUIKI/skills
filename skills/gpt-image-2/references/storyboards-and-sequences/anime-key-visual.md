# Anime Key Visual Single-Image Template

This file is used for anime key visuals where "one image represents the whole work":

- Anime KV / key visual
- Light novel covers
- Doujinshi covers
- Anime posters
- Game card art (excluding UI)

Characteristics:

- Multiple characters or one character gathered in one image + strong atmosphere
- Dramatic composition and lighting
- Anime / semi-realistic style
- Usually portrait 3:4 / 4:5
- Title area reserved

## Applicable Scope

- Anime key visuals
- Light novel / doujinshi covers
- IP posters
- Game card art

## When to Use

- The user mentions "anime KV / anime key visual / light novel cover / IP poster"
- The user wants one image to convey the whole worldbuilding
- The user wants a high-finished large anime-style image

Do not use:

- Multi-panel narrative (use `manga-spread-page.md`)
- Four-panel gag comic (use `four-panel-comic.md`)
- Real-person portrait (use `portraits-and-characters/founder-portrait.md`)
- Cinematic concept grand scene (use `scenes-and-illustrations/concept-scene.md`)

## Priority Order for Missing Information

1. Work / theme
2. Main characters (count + relationships)
3. World / era / atmosphere
4. Style: modern anime / 90s anime / semi-realistic
5. Whether a title area is needed
6. Aspect ratio

## Main Template: Anime Key Visual Single Image

📖 Description

One large image overall: main character + scene atmosphere + title area, with strong narrative feel.

📝 Prompt

```json
{
  "type": "Anime Key Visual",
  "goal": "Generate a single image usable as an anime / light novel / IP key visual",
  "ip": {
    "title": "{argument name=\"ip title\" default=\"Frostwhite Fantasia\"}",
    "tagline": "{argument name=\"tagline\" default=\"This snow has fallen for a thousand years\"}"
  },
  "characters": {
    "count": "{argument name=\"character count\" default=\"3\"}",
    "items": [
      "{argument name=\"character 1\" default=\"girl protagonist, long silver-white hair, blue eyes, snow-white dress\"}",
      "{argument name=\"character 2\" default=\"swordsman companion, black hair, battle armor\"}",
      "{argument name=\"character 3\" default=\"small animal companion, snow-white fox\"}"
    ],
    "composition_relationship": "{argument name=\"composition\" default=\"protagonist centered, companions guarding on left and right, animal at feet\"}"
  },
  "world": {
    "scene": "{argument name=\"scene\" default=\"frozen city, distant castle, falling snowflakes\"}",
    "lighting": "{argument name=\"lighting\" default=\"cool blue key light + warm gold rim light\"}",
    "atmosphere": "{argument name=\"atmosphere\" default=\"epic, lonely, resolute\"}"
  },
  "style": {
    "art_style": "{argument name=\"art style\" default=\"modern anime + semi-realistic + impasto background\"}",
    "color_palette": "{argument name=\"color palette\" default=\"ice blue + moon white + warm gold\"}"
  },
  "title_block": {
    "enabled": "{argument name=\"title block enabled\" default=\"true\"}",
    "main_title": "{argument name=\"main title\" default=\"Frostwhite Fantasia\"}",
    "sub_title": "{argument name=\"sub title\" default=\"FROZEN FANTASIA\"}",
    "position": "{argument name=\"title position\" default=\"centered at the top of the frame\"}"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"3:4\"}",
  "constraints": {
    "must_keep": [
      "protagonist as the absolute visual center",
      "consistent lighting direction",
      "strictly consistent palette",
      "title does not overlap the protagonist"
    ],
    "avoid": [
      "too many characters, faces too small to recognize",
      "background too bright, drowning out the characters",
      "extra vivid colors appearing in the palette",
      "too many title font families"
    ]
  }
}
```

### Parameter Strategy

- Must ask: work title, main characters, worldbuilding
- Can default: style, palette, title area
- Can randomize: background details

### Auto-fill Strategy

- Main character count defaults to 1-3
- World → auto-decide palette (cold world = blue-white / post-apocalyptic = scorched-earth brown / school = warm orange)
- Default portrait 3:4

## Variant 1: Single Character + Strong Atmosphere KV

📝 Prompt

```json
{
  "type": "Single character + strong atmosphere KV",
  "characters": {
    "count": 1,
    "items": ["{argument name=\"character\" default=\"long-haired girl, backlit\"}"]
  },
  "world": {
    "atmosphere": "lonely + mysterious"
  },
  "constraints": {
    "must_feel": "movie poster feel"
  }
}
```

## Variant 2: Ensemble KV (5+ Characters)

📝 Prompt

```json
{
  "type": "Ensemble KV",
  "characters": {
    "count": 6,
    "composition_relationship": "pyramid composition: protagonist at top + supporting characters around"
  },
  "constraints": {
    "must_feel": "team feel, epic, usable as the anime premiere key visual"
  }
}
```

## Variant 3: Auto-fill Mode

📝 Prompt

```json
{
  "type": "Anime KV auto-fill",
  "mode": "auto-fill",
  "rule": "Given a one-line work concept, automatically decide main characters, composition, world, and title",
  "constraints": {
    "must_feel": "ready for premiere release"
  }
}
```

## Pitfalls to Avoid

- Do not exceed 7 characters (face recognition will break)
- Do not use inconsistent lighting directions
- Do not let the title cover the protagonist's face
- Do not use more than 4 primary colors
- Do not let background details exceed character detail volume
