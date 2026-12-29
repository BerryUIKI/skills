# Minimalist Mood Illustration Template

This file is used to generate minimalist negative-space / strong-atmosphere illustrations:

- Minimalist posters
- Literary mood images
- Brand emotion images
- Official account end-of-article images
- Desktop / phone wallpapers

Characteristics:

- Large negative space
- Single subject or very few elements
- One dominant color
- Strong emotion / strong character
- Minimal text (if any)

## Applicable Scope

- Literary mood images
- Minimalist posters
- Brand emotion images
- Wallpapers / end-of-article images

## When to Use

- The user mentions "minimalist / negative space / mood / a feeling / literary style"
- The user wants emotion-first visuals without narrative

Do not use:

- Cozy everyday scenes (use `healing-scene.md`)
- Concept grand scenes (use `concept-scene.md`)
- Children's book illustrations (use `picture-book-scene.md`)

## Priority Order for Missing Information

1. A mood / a one-liner
2. Subject (a person / a bird / a tree / abstract shape)
3. Dominant color
4. Whether text is needed
5. Aspect ratio

## Main Template: Minimalist Negative-Space Mood Image

📖 Description

Ample negative space overall; subject small and offset, consistent tone, and at most one sentence of text (if any).

📝 Prompt

```json
{
  "type": "Minimalist negative-space mood image",
  "goal": "Generate a minimalist illustration that puts emotion first and maximizes negative space",
  "mood": {
    "feeling": "{argument name=\"feeling\" default=\"quiet, solitude, deep autumn\"}",
    "one_sentence": "{argument name=\"one sentence\" default=\"The wind stopped, and I finally paused for a moment.\"}"
  },
  "subject": {
    "description": "{argument name=\"main subject\" default=\"a lone small tree in the distance\"}",
    "scale": "{argument name=\"subject scale\" default=\"takes up 10% of the frame\"}",
    "position": "{argument name=\"subject position\" default=\"bottom right of the frame\"}"
  },
  "background": {
    "type": "{argument name=\"background\" default=\"off-white mist + faint paper texture\"}",
    "main_color": "{argument name=\"main color\" default=\"off-white + a touch of warm gray\"}"
  },
  "text_overlay": {
    "enabled": "{argument name=\"text enabled\" default=\"true\"}",
    "text": "{argument name=\"text\" default=\"The wind stopped, and I finally paused for a moment.\"}",
    "position": "{argument name=\"text position\" default=\"top left of the frame\"}",
    "font_style": "{argument name=\"font style\" default=\"thin serif\"}",
    "color": "dark gray"
  },
  "style": {
    "rendering": "minimalist illustration + faint paper texture + soft grain",
    "lighting": "overall soft light, almost no dramatic lighting",
    "color_palette": "no more than 2 primary colors"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"3:4\"}",
  "constraints": {
    "must_keep": [
      "negative space ≥ 70% of the frame",
      "subject small but essential",
      "strictly consistent tone",
      "emotion conveyed through color + negative space, not decoration"
    ],
    "avoid": [
      "stacking secondary elements",
      "more than 2 colors",
      "more than one sentence of text",
      "brand logos appearing"
    ]
  }
}
```

### Parameter Strategy

- Must ask: mood, subject
- Can default: background, palette, font
- Can randomize: small subject details

### Auto-fill Strategy

- Mood → palette (solitude = off-white; night = deep blue; autumn = warm brown; spring = cherry pink)
- Subject chosen by mood (loneliness = a tree / a bird; calm = a sea; longing = a receding back view)
- Text ≤ 18 characters

## Variant 1: Solid-Color Minimalist Poster

📝 Prompt

```json
{
  "type": "Solid-color minimalist poster",
  "subject": {
    "description": "{argument name=\"subject\" default=\"silhouette of a flying bird\"}",
    "scale": "5%"
  },
  "background": {
    "type": "solid color",
    "main_color": "{argument name=\"main color\" default=\"deep blue\"}"
  },
  "text_overlay": {
    "text": "{argument name=\"text\" default=\"freedom\"}",
    "font_style": "extra-bold sans-serif"
  },
  "constraints": {
    "must_feel": "strong one-liner, restrained, conceptual"
  }
}
```

## Variant 2: Abstract Shape Mood

📝 Prompt

```json
{
  "type": "Abstract shape mood image",
  "subject": {
    "description": "{argument name=\"abstract\" default=\"two tangent circles\"}",
    "scale": "30%"
  },
  "constraints": {
    "must_feel": "conceptual, designed feel, brand asset"
  }
}
```

## Variant 3: Auto-fill Mode

📝 Prompt

```json
{
  "type": "Minimalist mood image auto-fill template",
  "mode": "auto-fill",
  "rule": "Given a one-line mood or a single word, automatically decide subject, palette, text, and aspect ratio",
  "constraints": {
    "must_feel": "usable as wallpaper / end-of-article image"
  }
}
```

## Pitfalls to Avoid

- Do not crowd the frame
- Do not use more than 2 primary colors
- Do not let text exceed 18 characters
- Do not center the subject (minimalist layouts usually offset it)
- Do not use fancy fonts
