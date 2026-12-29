# Character Design / Three-View Sheet Template

This file is used to generate the visual of "a complete design sheet / three-view turnaround / expression set / accessory set for one character":

- Animation / game character design
- IP mascot design
- Comic protagonist design
- Fan-created character design
- Brand mascot design

Characteristics:

- Multiple views / poses on one page
- Annotations for palette / costume details / key dimensions
- Grid-based layout
- Similar to an animation studio design sheet

## Applicable Scenarios

- Character three-view turnaround (front / side / back)
- 3×3 expression grid
- Costume variants
- Accessory / weapon sets

## When to Use

- The user mentions "character design / three-view turnaround / design sheet / expression set / character sheet"
- The user wants one image to present the complete design for a character

Do not use:

- Single portrait (use `professional-portrait.md` / `founder-portrait.md`)
- VTuber personal card (use `virtual-host.md`)

## Priority Order for Asking for Missing Information

1. Character name / concept
2. Style: anime / 3D cartoon / realistic / pixel
3. Gender / age / species
4. Costume style
5. Sheet type: three-view / expression set / costume variants / combined
6. Whether to include annotations and palette

## Main Template: Combined Character Design Sheet

📖 Description

A large 4:3 or 3:4 image containing the three-view turnaround (front / side / back), a 3×3 expression grid, costume and accessory close-ups, and a palette board.

📝 Prompt

```json
{
  "type": "Combined character design sheet",
  "goal": "Generate a complete character design sheet ready for animation / game / IP project initiation",
  "character": {
    "name": "{argument name=\"character name\" default=\"Frostwhite Nona\"}",
    "concept": "{argument name=\"character concept\" default=\"winter sentinel, lonely but resolute\"}",
    "art_style": "{argument name=\"art style\" default=\"anime + semi-realistic\"}",
    "gender": "{argument name=\"gender\" default=\"young girl\"}",
    "age_setting": "{argument name=\"age setting\" default=\"18 years old\"}"
  },
  "sections": {
    "three_view": {
      "enabled": "{argument name=\"three view enabled\" default=\"true\"}",
      "items": ["full-body front", "full-body side", "full-body back"],
      "annotations": ["hair color", "eye color", "costume layers", "accessories"]
    },
    "expression_grid": {
      "enabled": "{argument name=\"expression grid enabled\" default=\"true\"}",
      "count": "{argument name=\"expression count\" default=\"9\"}",
      "items": ["smile", "laugh", "shy", "angry", "upset", "surprised", "serious", "confused", "sleeping face"]
    },
    "outfit_variants": {
      "enabled": "{argument name=\"outfit variants enabled\" default=\"true\"}",
      "count": "{argument name=\"outfit count\" default=\"3\"}",
      "items": [
        "{argument name=\"outfit 1\" default=\"everyday gothic dress\"}",
        "{argument name=\"outfit 2\" default=\"battle outfit: silver-white armor\"}",
        "{argument name=\"outfit 3\" default=\"casual: sweater + long skirt\"}"
      ]
    },
    "props_and_weapons": {
      "enabled": "{argument name=\"props enabled\" default=\"true\"}",
      "items": ["{argument name=\"prop 1\" default=\"ice-crystal staff\"}", "{argument name=\"prop 2\" default=\"snow-velvet pendant\"}"]
    },
    "color_palette": {
      "enabled": "{argument name=\"palette enabled\" default=\"true\"}",
      "main": "{argument name=\"palette main\" default=\"ice blue / moon white / silver gray\"}",
      "accent": "{argument name=\"palette accent\" default=\"pale pink\"}"
    }
  },
  "layout": {
    "background": "{argument name=\"background\" default=\"off-white grid background, clean like a design sheet\"}",
    "grid": "The whole sheet is divided by thin lines; each region has a title + annotation"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"4:3\"}",
  "constraints": {
    "must_keep": [
      "Three-view proportions strictly consistent",
      "Same face shape across expressions; only the expression changes",
      "Costume variants keep the same facial identity",
      "Palette board matches the character's actual colors"
    ],
    "avoid": [
      "The three views looking like three different people",
      "Duplicate expressions in the 3×3 grid",
      "Crossing annotation lines",
      "Background overpowering the character"
    ]
  }
}
```

### Parameter Strategy

- Must ask: character name, style, gender, concept
- Can default: sheet type combination, background, layout
- Can randomize: expression types, accessory designs

### Auto-Completion Strategy

- Style chosen automatically by IP type (girl anime / male realistic / mascot 3D)
- Includes three-view turnaround + 3×3 expression grid + palette board by default
- Weapons do not appear unless specified

## Variant 1: Expression-Only 3×3 Grid

📝 Prompt

```json
{
  "type": "Character 3×3 expression grid sheet",
  "sections": {
    "three_view": { "enabled": false },
    "expression_grid": { "enabled": true, "count": 9 },
    "outfit_variants": { "enabled": false }
  },
  "constraints": {
    "must_feel": "Usable as emoji stickers / livestream expression assets"
  }
}
```

## Variant 2: Costume Variant Set

📝 Prompt

```json
{
  "type": "Character costume variant set sheet",
  "sections": {
    "three_view": { "enabled": false },
    "expression_grid": { "enabled": false },
    "outfit_variants": { "enabled": true, "count": 5 }
  },
  "constraints": {
    "must_feel": "Usable as a costume planning sheet"
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "Character design auto-completion template",
  "mode": "auto-fill",
  "rule": "The user gives one concept sentence; the full design is generated automatically (views, expressions, costumes, palette)",
  "constraints": {
    "must_feel": "Ready for project initiation"
  }
}
```

## Pitfalls to Avoid

- Do not make the three views inconsistent in proportion (most common error)
- Do not repeat expressions in the 3×3 grid
- Do not add a complex scene to the design sheet background
- Do not let annotations cover the character's body
- Do not use real copyrighted characters as reference
