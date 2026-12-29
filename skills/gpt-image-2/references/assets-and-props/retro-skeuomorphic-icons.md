# Skeuomorphic / Retro Icon Set Template

This file generates visuals for "icon sets / skeuomorphic / Y2K / retro" icons:

- Skeuomorphic app icon set
- Y2K-style crystal icons
- Pixel / retro game icons
- Themed icon pack (life / work / travel)
- UI icon system

Characteristics:

- Multiple icons in a unified style
- Usually 6 / 8 / 12 / 16
- Each icon in a rounded square / circle
- Emphasizes material texture (glass / metal / skeuomorphic)
- Suited as an app icon pack / icon set

## Applicable scope

- App icon set
- Themed icon pack
- UI icon system
- Merch stickers / cards

## When to use

- The user mentions "icon / icon set / skeuomorphic / Y2K / pixel icon"
- The user wants a set of icons

Do not use:

- A single 3D icon avatar (use `avatars-and-profile/themed-3d-icon.md`)
- Sticker set (use `avatars-and-profile/sticker-set.md`)
- General brand identity (use `branding-and-packaging/brand-identity-board.md`)

## Priority order for asking about missing information

1. Style (skeuomorphic / Y2K / pixel / Flat / Glass / Clay)
2. Icon theme (app / work / life / travel)
3. Number of icons (6 / 8 / 12 / 16)
4. 1-2 primary colors
5. Shape base (rounded square / circle / freeform)
6. Whether text labels are included

## Main template: skeuomorphic app icon set

📖 Description

One whole image containing N skeuomorphic icons in a unified style, arranged in a grid.

📝 Prompt

```json
{
  "type": "Skeuomorphic app icon set",
  "goal": "Generate a set of icons in a unified style, usable as an icon pack / theme pack",
  "theme": "{argument name=\"theme\" default=\"classic office apps\"}",
  "style": {
    "rendering": "{argument name=\"rendering\" default=\"skeuomorphic 3D + soft light + soft shadows\"}",
    "material": "{argument name=\"material\" default=\"glass texture + slight reflection\"}",
    "color_palette": "{argument name=\"color palette\" default=\"off-white + warm orange + light blue + gray\"}",
    "shape_base": "{argument name=\"shape base\" default=\"rounded square (24% corner radius)\"}"
  },
  "layout": {
    "grid": "{argument name=\"grid\" default=\"4x3\"}",
    "icon_count": "{argument name=\"icon count\" default=\"12\"}",
    "spacing": "16px",
    "background": "{argument name=\"background\" default=\"beige paper texture\"}",
    "label_below": "{argument name=\"label below\" default=\"true\"}",
    "label_style": "thin gray small sans-serif text"
  },
  "icons": [
    {"id": 1, "concept": "{argument name=\"icon 1\" default=\"mail - envelope + glowing indicator\"}", "label": "Mail"},
    {"id": 2, "concept": "{argument name=\"icon 2\" default=\"calendar - open page + red today marker\"}", "label": "Calendar"},
    {"id": 3, "concept": "{argument name=\"icon 3\" default=\"notes - yellow sticky note + red bookmark\"}", "label": "Notes"},
    {"id": 4, "concept": "{argument name=\"icon 4\" default=\"camera - retro film camera\"}", "label": "Camera"},
    {"id": 5, "concept": "{argument name=\"icon 5\" default=\"music - vinyl record\"}", "label": "Music"},
    {"id": 6, "concept": "{argument name=\"icon 6\" default=\"maps - folded map + red pin\"}", "label": "Maps"},
    {"id": 7, "concept": "{argument name=\"icon 7\" default=\"weather - sun + cloud\"}", "label": "Weather"},
    {"id": 8, "concept": "{argument name=\"icon 8\" default=\"calculator - number keys\"}", "label": "Calc"},
    {"id": 9, "concept": "{argument name=\"icon 9\" default=\"clock - round dial\"}", "label": "Clock"},
    {"id": 10, "concept": "{argument name=\"icon 10\" default=\"settings - gear\"}", "label": "Settings"},
    {"id": 11, "concept": "{argument name=\"icon 11\" default=\"health - heart pulse line\"}", "label": "Health"},
    {"id": 12, "concept": "{argument name=\"icon 12\" default=\"wallet - brown leather wallet\"}", "label": "Wallet"}
  ],
  "constraints": {
    "must_keep": [
      "12 icons in strictly unified style (same light source, same corner radius, same thickness)",
      "palette ≤ 6 colors",
      "consistent label font",
      "each icon recognizable on its own"
    ],
    "avoid": [
      "style drift between icons (some skeuomorphic, some flat)",
      "more than 6 colors",
      "over-dense internal details in an icon",
      "typos in labels"
    ]
  }
}
```

### Parameter strategy

- Ask-first: theme, count, style
- Defaultable: layout, color palette, shape base
- Randomizable: the specific design of each icon

### Auto-fill strategy

- When the user gives a theme + count: expand the specific depiction of each icon
- Default 4×3 = 12 icons
- Default skeuomorphic 3D + glass texture

## Variant 1: Y2K crystal icon pack

📝 Prompt

```json
{
  "type": "Y2K crystal icon pack",
  "style": {
    "material": "transparent crystal + refracted light",
    "color_palette": "high-saturation pink + blue-violet + silver"
  },
  "constraints": {
    "must_feel": "Y2K Aero style"
  }
}
```

## Variant 2: pixel retro game icons

📝 Prompt

```json
{
  "type": "Pixel retro game icons",
  "style": {
    "rendering": "16-bit pixel + sharp edges",
    "color_palette": "16-color retro game palette"
  },
  "constraints": {
    "must_feel": "FC / SNES era"
  }
}
```

## Variant 3: auto-fill mode

📝 Prompt

```json
{
  "type": "Icon pack auto-fill",
  "mode": "auto-fill",
  "rule": "Given a theme, decide icon count, style, palette, and layout automatically",
  "constraints": {
    "must_feel": "ready to list as an icon pack"
  }
}
```

## Things to avoid

- Style drift between icons
- Palette > 6
- More than 1 label font
- More than 3 elements stuffed inside a single icon
- Inconsistent grid sizes
- Insufficient contrast between icon and background
