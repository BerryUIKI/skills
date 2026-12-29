# Virtual Host / VTuber Character Template

This file is used to generate character visuals of the "virtual host / digital human / VTuber" type:

- VTuber profile card
- Digital host hero image
- Livestream character model
- Cross-dimensional brand endorsement character

Characteristics:

- 2D / 3D + semi-2D
- Strong character recognizability
- Usually includes name / debut info / tags
- Often paired with background effects and brand colors

## Applicable Scenarios

- VTuber avatar
- Digital human main image
- Virtual host debut card
- Cross-dimensional endorsement hero image

## When to Use

- The user mentions "VTuber / virtual host / digital human / virtual avatar"
- The visual should be "non-real person" but strongly anthropomorphic

Do not use:

- Real-person professional headshot (use `professional-portrait.md`)
- Real-person founder feature shoot (use `founder-portrait.md`)
- Character three-view turnaround (use `character-sheet.md`)

## Priority Order for Asking for Missing Information

1. Character name / theme
2. Style: Japanese anime / Korean style / semi-realistic / cartoon 3D
3. Gender / age setting
4. Color theme
5. Debut info (premiere date / tags)
6. Whether background effects are needed

## Main Template: VTuber Debut Profile Card

📖 Description

One 9:16 or 3:4 card overall; subject is the virtual host avatar, with name / debut time / tags / platform logo beside it.

📝 Prompt

```json
{
  "type": "VTuber debut profile card",
  "goal": "Generate an official profile card visual for a VTuber's debut day",
  "character": {
    "name": "{argument name=\"vtuber name\" default=\"Frostwhite Nona\"}",
    "style": "{argument name=\"art style\" default=\"Japanese anime + semi-realistic\"}",
    "gender": "{argument name=\"gender\" default=\"young girl\"}",
    "age_setting": "{argument name=\"age setting\" default=\"18 years old\"}",
    "appearance": "{argument name=\"appearance\" default=\"silver-white long hair, blue double pupils, snow-velvet hat + gothic dress\"}",
    "pose": "{argument name=\"pose\" default=\"half-body front view, head tilted slightly, smiling\"}"
  },
  "color_theme": {
    "main_color": "{argument name=\"main color\" default=\"ice blue + moon white\"}",
    "accent_color": "{argument name=\"accent\" default=\"pale pink\"}"
  },
  "debut_info": {
    "debut_date": "{argument name=\"debut date\" default=\"2026.05.20\"}",
    "platform": "{argument name=\"platform\" default=\"YouTube · Bilibili\"}",
    "tags": "{argument name=\"tags\" default=\"#FirstStream #SnowVelvet #VTuber\"}",
    "agency": "{argument name=\"agency\" default=\"NEX Live\"}"
  },
  "background": {
    "type": "{argument name=\"background\" default=\"winter snowfield + aurora\"}",
    "fx": "{argument name=\"fx\" default=\"falling snowflakes + cool light particles\"}"
  },
  "layout": {
    "character_position": "right half of the frame",
    "info_block_position": "vertical column on the left of the frame",
    "logo_position": "agency logo in the bottom-right corner"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"3:4\"}",
  "constraints": {
    "must_keep": [
      "The character as the visual subject",
      "Name and debut info clear and legible",
      "Main color matches the character's palette",
      "Agency logo no larger than 5%"
    ],
    "avoid": [
      "Character's face covered by the info block",
      "Background effects overpowering the character",
      "Multiple typeface families",
      "Real platform real logos appearing (unless provided by the user)"
    ]
  }
}
```

### Parameter Strategy

- Must ask: character name, style, palette, debut info
- Can default: background, effects, layout
- Can randomize: background details

### Auto-Completion Strategy

- Style chosen automatically by theme (snow → ice blue; fire → red-orange; night → deep purple; spring → sakura pink)
- Costume matched to the style
- Debut info defaults to today + 30 days

## Variant 1: Livestream Preview Thumbnail (Landscape)

📝 Prompt

```json
{
  "type": "VTuber livestream preview thumbnail",
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"16:9\"}",
  "character": {
    "pose": "{argument name=\"pose\" default=\"upper body + big expression\"}"
  },
  "title_overlay": {
    "main": "{argument name=\"stream title\" default=\"Tonight! My First Stream!\"}",
    "sub": "{argument name=\"stream sub\" default=\"See you at 21:00 / SnowVelvet\"}"
  },
  "constraints": {
    "must_feel": "Live-stream feel, inviting, photogenic"
  }
}
```

## Variant 2: Cross-Dimensional Endorsement Hero Image

📝 Prompt

```json
{
  "type": "Cross-dimensional endorsement hero image",
  "character": {
    "pose": "holding the endorsed product, looking at the camera"
  },
  "brand": {
    "name": "{argument name=\"brand\" default=\"AURORA Coffee\"}",
    "co_brand_visual": "brand logo + product in the character's hands"
  },
  "constraints": {
    "must_feel": "Endorsement feel, brand-consistent, usable as an official KV"
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "VTuber avatar auto-completion template",
  "mode": "auto-fill",
  "rule": "The user gives a theme (snow, night, sea, sakura); name, palette, costume, background, and debut info are generated automatically",
  "constraints": {
    "must_feel": "Ready to go live"
  }
}
```

## Pitfalls to Avoid

- Do not cover the character's face with text
- Do not use existing copyrighted character designs
- Do not pack more than 5 lines of info onto one card
- Do not let background effects outweigh the character
- Do not use more than 3 typefaces
