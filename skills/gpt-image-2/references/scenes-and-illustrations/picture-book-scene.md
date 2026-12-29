# Children's Book / Picture Book Scene Illustration Template

This file is used to generate children's book / picture book / kids' content style illustrations:

- Children's book interior pages / covers
- Kids' content official account header images
- Picture-book-style merchandise
- Educational content illustrations
- Festival cards

Characteristics:

- Soft watercolor / crayon / collage style
- Cute, chibi characters
- Warm colors
- Clear, easy-to-understand information
- Storytelling feel

## Applicable Scope

- Children's book interior pages / covers
- Educational content illustrations
- Kids' festival cards
- Playful brand illustrations

## When to Use

- The user mentions "picture book / children's book / kids / crayon style / watercolor kids' book style"
- The user wants warmth, playfulness, and storytelling feel

Do not use:

- Cozy everyday scenes (use `healing-scene.md`)
- Concept blockbuster scenes (use `concept-scene.md`)
- Minimalist mood (use `minimalist-mood-scene.md`)

## Priority Order for Missing Information

1. Story / theme
2. Main character (child / animal)
3. Scene
4. Style: watercolor / crayon / collage / playful anime
5. Whether text is included
6. Aspect ratio

## Main Template: Children's Book Interior Illustration

📖 Description

A single-page children's book illustration; the main character is cute and endearing, the scene is softly lit, and it may include one sentence of story text.

📝 Prompt

```json
{
  "type": "Children's book interior illustration",
  "goal": "Generate a warm illustration ready to use as a children's book interior page",
  "story": {
    "theme": "{argument name=\"story theme\" default=\"a bear's first adventure in the forest\"}",
    "scene": "{argument name=\"scene\" default=\"forest path in morning mist\"}",
    "moment": "{argument name=\"story moment\" default=\"the bear looks up and sees the first ray of sunlight through the leaves\"}"
  },
  "main_character": {
    "description": "{argument name=\"main character\" default=\"round, chubby little bear carrying a small cloth bag\"}",
    "expression": "{argument name=\"expression\" default=\"curious + smiling\"}",
    "pose": "{argument name=\"pose\" default=\"looking up\"}"
  },
  "secondary_characters": {
    "items": [
      "{argument name=\"secondary 1\" default=\"small bird flying by\"}",
      "{argument name=\"secondary 2\" default=\"rabbit peeking out\"}"
    ]
  },
  "style": {
    "art_style": "{argument name=\"art style\" default=\"watercolor picture-book style + soft outlines\"}",
    "color_palette": "{argument name=\"color palette\" default=\"warm orange + soft green + off-white\"}",
    "rendering": "grainy paper texture + soft watercolor + simple lines"
  },
  "text_overlay": {
    "enabled": "{argument name=\"text enabled\" default=\"true\"}",
    "text": "{argument name=\"text\" default=\"The bear looks up, and the world suddenly feels huge.\"}",
    "position": "{argument name=\"text position\" default=\"centered at the bottom of the frame\"}",
    "font_style": "rounded handwritten font"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"4:3\"}",
  "constraints": {
    "must_keep": [
      "main character as the visual center",
      "overall warm, healing palette",
      "reasonable balance between text and frame negative space",
      "secondary characters do not steal focus from the main character"
    ],
    "avoid": [
      "complex adult expressions appearing",
      "overly cold tone",
      "overly realistic scene",
      "brand logos appearing"
    ]
  }
}
```

### Parameter Strategy

- Must ask: main character, scene, text
- Can default: style, palette, font
- Can randomize: secondary characters

### Auto-fill Strategy

- Prioritize cute chibi main characters (animal > child)
- Style defaults to watercolor picture book
- Text ≤ 25 characters
- Aspect ratio defaults to 4:3 or 3:4

## Variant 1: Festival Card

📝 Prompt

```json
{
  "type": "Playful festival card",
  "story": {
    "theme": "{argument name=\"festival\" default=\"Christmas\"}",
    "scene": "cabin on a snowy night"
  },
  "main_character": {
    "description": "little fox wearing a red hat"
  },
  "text_overlay": {
    "text": "Merry Christmas",
    "position": "top"
  },
  "constraints": {
    "must_feel": "festive mood, warm, shareable"
  }
}
```

## Variant 2: Educational Illustration

📝 Prompt

```json
{
  "type": "Children's educational illustration",
  "story": {
    "theme": "{argument name=\"concept\" default=\"the correct order for brushing teeth\"}",
    "scene": "bathroom"
  },
  "main_character": {
    "description": "child holding a toothbrush"
  },
  "text_overlay": {
    "enabled": true,
    "text": "1. Rinse mouth → 2. Upper teeth → 3. Lower teeth → 4. Rinse mouth"
  },
  "constraints": {
    "must_feel": "easy to understand, teachable, friendly"
  }
}
```

## Variant 3: Auto-fill Mode

📝 Prompt

```json
{
  "type": "Children's book illustration auto-fill template",
  "mode": "auto-fill",
  "rule": "Given a theme, automatically decide main character, scene, style, and text",
  "constraints": {
    "must_feel": "ready to be printed as a picture book"
  }
}
```

## Pitfalls to Avoid

- Do not make facial features realistic
- Do not make the scene too dark
- Do not let text exceed 25 characters
- Do not use more than 3 fonts
- Do not introduce concepts only adults understand
