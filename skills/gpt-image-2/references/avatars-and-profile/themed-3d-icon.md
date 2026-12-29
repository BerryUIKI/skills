# Themed 3D Icon Avatar Template

This file generates avatar visuals at "3D cartoon / chibi icon" level:

- Kawaii 3D character icon
- Minecraft-style skin render
- Skeuomorphic 3D avatar
- App-icon-style avatar
- Merch sticker / small mascot character

Characteristics:

- 3D rendering feel
- Chibi, cute, strong theme
- Single image / single character
- Rounded square / circular composition
- Suited to social platform avatars / app icons

## Applicable scope

- Rounded square / circular avatar
- App icon
- Small mascot character design
- Cartoon version of "me"

## When to use

- The user wants a 3D cartoon version of a character or themselves
- The user wants a Pixar / Kawaii / chibi-style character avatar
- The user wants the character to appear at IP icon level

Do not use:

- Realistic-style selfie (use `style-transfer-selfie.md`)
- Multi-version grid (use `character-grid-portrait.md`)
- Complete character design sheet (use `portraits-and-characters/character-sheet.md`)

## Priority order for asking about missing information

1. Theme (cat / character / self / hobby)
2. Style base (Kawaii chibi / Pixar realistic cartoon / Minecraft pixel 3D / skeuomorphic 3D)
3. Color palette / primary color
4. Accessories / props (glasses / hat / hand-held item)
5. Composition: bust / full body / headshot
6. Output form: circle / rounded square / transparent background

## Main template: Kawaii 3D character icon

📖 Description

One 1:1 avatar image overall, subject a chibi 3D character, rounded-square composition, solid-color background.

📝 Prompt

```json
{
  "type": "Kawaii 3D character icon",
  "goal": "Generate a 3D chibi character image usable as a social platform avatar / app icon / small mascot character",
  "character": {
    "subject": "{argument name=\"character subject\" default=\"round little orange Shiba Inu\"}",
    "personality": "{argument name=\"personality\" default=\"cheerful, clever\"}",
    "expression": "{argument name=\"expression\" default=\"smile + open mouth with tongue out\"}",
    "pose": "{argument name=\"pose\" default=\"front bust portrait, looking at camera\"}",
    "outfit_or_accessory": [
      "{argument name=\"item 1\" default=\"small red bow tie\"}",
      "{argument name=\"item 2\" default=\"hanging a tiny bell\"}"
    ]
  },
  "style": {
    "rendering": "{argument name=\"rendering\" default=\"3D Pixar style + slight toon shading\"}",
    "color_palette": "{argument name=\"color palette\" default=\"warm orange + cream white\"}",
    "lighting": "{argument name=\"lighting\" default=\"soft light + slight backlight\"}"
  },
  "background": {
    "type": "{argument name=\"background\" default=\"solid cream yellow + extremely faint halo\"}"
  },
  "format": {
    "shape": "{argument name=\"shape\" default=\"rounded square\"}",
    "aspect_ratio": "{argument name=\"aspect ratio\" default=\"1:1\"}",
    "composition_safety": "keep a 10% margin around the subject to avoid cropping"
  },
  "constraints": {
    "must_keep": [
      "overall chibi-cute",
      "subject centered and clear",
      "palette ≤ 3 colors",
      "restrained details (do not cram in too many elements)"
    ],
    "avoid": [
      "realistic style mixed in",
      "colors so saturated they are harsh",
      "background distracting from the subject",
      "accessories covering the character's face"
    ]
  }
}
```

### Parameter strategy

- Ask-first: character theme, expression
- Defaultable: style, color palette, background, form
- Randomizable: specific accessory design

### Auto-fill strategy

- When the user gives a subject (Shiba / cat / self / hobby): automatically choose chibi style + warm colors + rounded square
- Default 1-2 accessories
- Default 1:1 aspect ratio

## Variant 1: Minecraft-style skin render

📝 Prompt

```json
{
  "type": "Minecraft-style personalized skin render",
  "character": {
    "subject": "{argument name=\"character\" default=\"Minecraft character stylized from the person in the reference photo\"}",
    "outfit": "{argument name=\"outfit\" default=\"blue T-shirt + jeans + red backpack\"}"
  },
  "style": {
    "rendering": "Minecraft voxel 3D style, blocky body, pixel textures",
    "color_palette": "Minecraft standard 16-level palette"
  },
  "background": {
    "type": "Minecraft grass-block scene"
  },
  "constraints": {
    "must_feel": "recognizably Minecraft style and still like themself"
  }
}
```

## Variant 2: skeuomorphic 3D app icon

📝 Prompt

```json
{
  "type": "Skeuomorphic 3D app-icon-style avatar",
  "character": {
    "subject": "{argument name=\"theme\" default=\"photography enthusiast\"}",
    "metaphor_object": "{argument name=\"object\" default=\"3D solid camera + slight reflection\"}"
  },
  "style": {
    "rendering": "skeuomorphic 3D + soft light + thick shadows",
    "color_palette": "Apple Big Sur style"
  },
  "background": {
    "type": "rounded-square light gray gradient"
  },
  "constraints": {
    "must_feel": "like a real clickable app icon"
  }
}
```

## Variant 3: auto-fill mode

📝 Prompt

```json
{
  "type": "3D icon avatar auto-fill",
  "mode": "auto-fill",
  "rule": "Given one theme (hobby / personality / preference), decide the subject image, style, palette, and form automatically",
  "constraints": {
    "must_feel": "directly usable as an avatar"
  }
}
```

## Things to avoid

- A 3D character that looks "half-real, half-fake" (either chibi or skeuomorphic, not like neither)
- A background flashy enough to overpower the subject
- Readable English labels / text appearing in the avatar
- Accessories covering the face
- More than 2 characters stuffed into a single icon
