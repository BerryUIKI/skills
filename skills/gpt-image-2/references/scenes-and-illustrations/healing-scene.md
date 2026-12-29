# Cozy Scene Illustration Template

This file is used to generate soft, warm, healing scene illustrations:

- Cozy everyday scenes
- Seasonal mood illustrations
- Card / merchandise cover art
- Official account / Xiaohongshu cover images
- Gentle brand key art

Characteristics:

- Soft color palette
- Natural light feel
- Restrained negative space
- Built from character + scene + small props
- No dramatic conflict emphasized

## Applicable Scope

- Cozy everyday scenes
- Seasonal mood images
- Official account cover images
- Merchandise cards

## When to Use

- The user mentions "cozy / gentle / soft light / everyday / Studio Ghibli style"
- The user wants visuals that make people stop and take a look

Do not use:

- Concept / epic blockbuster scenes (use `concept-scene.md`)
- Children's book illustrations (use `picture-book-scene.md`)
- Minimalist negative-space mood (use `minimalist-mood-scene.md`)

## Priority Order for Missing Information

1. Setting (cafe / room / windowsill / seaside / street corner)
2. Season / time of day
3. Whether a person is present
4. Props (book / cat / tea / plants)
5. Style: hand-drawn anime / watercolor / digital illustration
6. Color tone

## Main Template: Cozy Everyday Scene

📖 Description

A single soft-lit scene illustration; the subject is an everyday environment, optionally with one person or one animal, with a warm, natural palette.

📝 Prompt

```json
{
  "type": "Cozy everyday scene illustration",
  "goal": "Generate a cozy everyday scene illustration that makes people stop and take a look",
  "scene": {
    "location": "{argument name=\"location\" default=\"small desk by the window\"}",
    "season": "{argument name=\"season\" default=\"early summer\"}",
    "time_of_day": "{argument name=\"time of day\" default=\"early morning\"}",
    "weather_or_mood": "{argument name=\"mood\" default=\"sunny, light breeze, just-woken-up feeling\"}"
  },
  "subject": {
    "human_or_animal": "{argument name=\"main subject\" default=\"back view of a short-haired girl, chin resting on her hand, looking out the window\"}",
    "scale": "{argument name=\"subject scale\" default=\"takes up one third of the frame\"}"
  },
  "props": {
    "items": [
      "{argument name=\"prop 1\" default=\"open book + half a cup of hot tea\"}",
      "{argument name=\"prop 2\" default=\"small potted plant on the windowsill\"}",
      "{argument name=\"prop 3\" default=\"folded beige blanket\"}"
    ]
  },
  "lighting": {
    "type": "{argument name=\"light type\" default=\"natural light\"}",
    "direction": "{argument name=\"light direction\" default=\"side light streaming in through the window\"}",
    "intensity": "{argument name=\"light intensity\" default=\"soft\"}",
    "color_temp": "{argument name=\"color temp\" default=\"warm gold\"}"
  },
  "style": {
    "art_style": "{argument name=\"art style\" default=\"hand-drawn anime + soft watercolor\"}",
    "rendering": "grainy texture + soft light + low saturation",
    "color_palette": "{argument name=\"color palette\" default=\"off-white + warm orange + green\"}"
  },
  "constraints": {
    "must_keep": [
      "overall warm and healing atmosphere",
      "consistent light direction",
      "restrained, non-flashy tone",
      "props and scene share the same mood"
    ],
    "avoid": [
      "dramatic emotions",
      "oversaturated colors",
      "overcrowded scene elements",
      "brand advertising"
    ]
  }
}
```

### Parameter Strategy

- Must ask: setting, season, subject
- Can default: style, lighting, palette
- Can randomize: specific forms of props

### Auto-fill Strategy

- Season auto-decides palette (spring = cherry pink / summer = blue-white / autumn = warm brown / winter = snow white)
- Subject defaults to back view or partial figure to avoid the face stealing focus
- Style defaults to hand-drawn anime + watercolor

## Variant 1: Pet Cozy Scene

📝 Prompt

```json
{
  "type": "Pet cozy scene illustration",
  "subject": {
    "human_or_animal": "{argument name=\"animal\" default=\"orange cat curled up in a blanket\"}"
  },
  "constraints": {
    "must_feel": "fluffy, reassuring, wants to be petted"
  }
}
```

## Variant 2: Outdoor Cozy Scene

📝 Prompt

```json
{
  "type": "Outdoor cozy scene illustration",
  "scene": {
    "location": "{argument name=\"outdoor\" default=\"wooden boardwalk by the lake\"}",
    "weather_or_mood": "dusk + light breeze"
  },
  "subject": {
    "human_or_animal": "two people walking side by side, seen from behind"
  },
  "constraints": {
    "must_feel": "cinematic, negative space, slow pace"
  }
}
```

## Variant 3: Auto-fill Mode

📝 Prompt

```json
{
  "type": "Cozy scene auto-fill template",
  "mode": "auto-fill",
  "rule": "Given a season / time of day / one-line mood, automatically decide scene, subject, props, and palette",
  "constraints": {
    "must_feel": "usable as official account / Xiaohongshu cover image"
  }
}
```

## Pitfalls to Avoid

- Do not let the front-facing face steal focus
- Do not use inconsistent light source directions
- Do not let colors saturate to the point of being cloying
- Do not cram in too many props
- Do not show recognizable logos
