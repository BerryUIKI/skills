# Sticker Set Template

This file generates visuals where "one image contains N independent, cuttable stickers":

- Fun animal stickers
- Character expression stickers
- Themed holiday stickers
- Industry / interest theme stickers
- iMessage / Telegram style sticker packs

Characteristics:

- Multiple independent small elements in one image
- Each element has a transparent / white / outlined outer ring
- Not connected to each other
- Whole image printable or individually cut out
- Highly unified style

## Applicable scope

- Sticker set (4-12)
- Emoji pack collection
- Holiday gift box stickers
- Merch sticker cards

## When to use

- The user mentions "sticker / sticker set / emoji pack"
- The user wants multiple independent small elements in one image
- The user wants each element usable on its own

Do not use:

- Same-character multi-expression nine-grid (use `character-grid-portrait.md`)
- Multi-version avatars (use `themed-3d-icon.md`)
- Multi-panel story collage (use `grids-and-collages/mixed-style-multi-panel.md`)

## Priority order for asking about missing information

1. Theme (animal / food / character / holiday / mood)
2. Sticker count (4 / 6 / 8 / 9 / 12)
3. Style: hand-drawn / 3D chibi / skeuomorphic / Anime
4. Whether text labels are included
5. Color tone
6. Whether a white outline is needed

## Main template: fun animal sticker set (9)

📖 Description

One large 1:1 or 4:3 image on a light beige background; 9 independent stickers arranged 3×3, each with a white outline.

📝 Prompt

```json
{
  "type": "Sticker set",
  "goal": "Generate a collection image containing N independent small stickers, each cuttable and usable on its own",
  "theme": "{argument name=\"theme\" default=\"fun animal daily life\"}",
  "style": {
    "rendering": "{argument name=\"art style\" default=\"3D chibi + soft light\"}",
    "color_palette": "{argument name=\"color palette\" default=\"warm orange + off-white + light green\"}"
  },
  "sticker_design": {
    "outline": "{argument name=\"outline\" default=\"3px white outline\"}",
    "shadow": "{argument name=\"shadow\" default=\"slight bottom drop shadow\"}",
    "with_label": "{argument name=\"with label\" default=\"true\"}",
    "label_style": "{argument name=\"label style\" default=\"rounded handwriting font, dark brown\"}"
  },
  "layout": {
    "background": "{argument name=\"background\" default=\"light beige + subtle paper texture\"}",
    "grid": "{argument name=\"grid\" default=\"3x3\"}",
    "spacing": "even spacing between stickers",
    "aspect_ratio": "{argument name=\"aspect ratio\" default=\"1:1\"}"
  },
  "stickers": {
    "count": "{argument name=\"sticker count\" default=\"9\"}",
    "items": [
      "{argument name=\"sticker 1\" default=\"orange cat drinking coffee + label 'morning'\"}",
      "{argument name=\"sticker 2\" default=\"Shiba inu holding a balloon + label 'yay'\"}",
      "{argument name=\"sticker 3\" default=\"yawning bear + label 'sleepy'\"}",
      "{argument name=\"sticker 4\" default=\"rabbit wearing sunglasses + label 'cool'\"}",
      "{argument name=\"sticker 5\" default=\"capybara holding flowers + label 'love'\"}",
      "{argument name=\"sticker 6\" default=\"leaping little fox + label 'go'\"}",
      "{argument name=\"sticker 7\" default=\"owl reading a book + label 'study'\"}",
      "{argument name=\"sticker 8\" default=\"hamster eating cake + label 'yum'\"}",
      "{argument name=\"sticker 9\" default=\"waving penguin + label 'hi'\"}"
    ]
  },
  "constraints": {
    "must_keep": [
      "each sticker independent and not connected",
      "overall style unified, no drift",
      "even white outlines",
      "consistent label font"
    ],
    "avoid": [
      "too large a size difference between stickers",
      "mixed styles (realistic + cartoon)",
      "typos in labels",
      "background overpowering the stickers"
    ]
  }
}
```

### Parameter strategy

- Ask-first: theme, count
- Defaultable: style, outline, labels
- Randomizable: the specific depiction of each sticker

### Auto-fill strategy

- Default 9 stickers (3×3)
- Default white outline + short labels
- Style chosen automatically by theme (animals = chibi / food = 3D skeuomorphic / holidays = holiday colors)

## Variant 1: holiday sticker set

📝 Prompt

```json
{
  "type": "Holiday sticker set",
  "theme": "{argument name=\"festival\" default=\"Christmas\"}",
  "style": {
    "color_palette": "Christmas red + Christmas green + gold"
  },
  "stickers": {
    "count": 6,
    "items": [
      "Christmas tree + 'Merry'",
      "snowman + 'Joy'",
      "gift box + 'Gift'",
      "Santa head + 'Ho Ho Ho'",
      "reindeer + 'Rudolph'",
      "snowflake + 'Cool'"
    ]
  },
  "constraints": {
    "must_feel": "festive, shareable, printable"
  }
}
```

## Variant 2: mood expression stickers (no text)

📝 Prompt

```json
{
  "type": "Mood expression stickers (no text)",
  "sticker_design": {
    "with_label": false
  },
  "stickers": {
    "count": 12,
    "items": ["happy", "angry", "wronged", "speechless", "dying of laughter", "shocked", "sleepy", "hungry", "smitten", "cool", "embarrassed", "bye-bye"]
  },
  "constraints": {
    "must_feel": "directly usable as an emoji pack"
  }
}
```

## Variant 3: auto-fill mode

📝 Prompt

```json
{
  "type": "Sticker set auto-fill",
  "mode": "auto-fill",
  "rule": "Given a theme, decide count, style, palette, and label content automatically",
  "constraints": {
    "must_feel": "directly printable / uploadable to iMessage"
  }
}
```

## Things to avoid

- More than 16 stickers (visually too dense)
- Size difference between stickers > 2×
- Mixing realistic and chibi styles
- More than 1 label font
- A recognizable logo appearing in the background
- Stickers overlapping each other (they must be independent)
