# Anime Pitch Board Template

This file generates proposal-level document visuals that "present poster + characters + settings + copy in one image":

- Anime / game project pitch
- Complete IP settings document
- Single page of a film/TV project pitch deck
- Publisher new-work proposal
- Animation studio in-house proposal

Characteristics:

- One large image divided into multiple blocks
- Main area: poster / KV
- Secondary areas: character cards / settings / worldbuilding
- Copy area: title + tagline + logline
- Looks like a "professional project document", not a single image

## Applicable scope

- Anime / game project pitch
- Film/TV proposal
- Complete IP proposal

## When to use

- The user mentions "project initiation / pitch / proposal / full settings / tell the whole work in one image"
- The user wants a "project-document-level" visual

Do not use:

- Single-image KV (use `storyboards-and-sequences/anime-key-visual.md`)
- Character sheet (use `portraits-and-characters/character-sheet.md`)
- Relationship diagram (use `storyboards-and-sequences/character-relationship-diagram.md`)
- General marketing poster (use `poster-and-campaigns/brand-poster.md`)

## Priority order for asking about missing information

1. Work title + one-line tagline
2. Theme + genre (sci-fi / campus / post-apocalyptic / ...)
3. Number of protagonists + protagonist description
4. Worldbuilding / era
5. Style basis
6. Whether Japanese / English / Chinese titles are needed

## Main template: anime pitch board

📖 Description

One whole large image, divided into a KV main area + character card area + worldbuilding area + copy area.

📝 Prompt

```json
{
  "type": "Anime pitch board",
  "goal": "Generate a single-page complete visual document usable as an anime / game project pitch",
  "ip": {
    "title": "{argument name=\"title\" default=\"Frostwhite Fantasia\"}",
    "title_localized": "{argument name=\"title localized\" default=\"FROZEN FANTASIA\"}",
    "tagline": "{argument name=\"tagline\" default=\"This snow has fallen for a thousand years\"}",
    "logline": "{argument name=\"logline\" default=\"In a kingdom of eternal winter, a girl who forgot her own name meets a fox that can listen to the snow; together they set out to find the source of spring\"}",
    "genre": "{argument name=\"genre\" default=\"Fantasy / Healing / Adventure\"}"
  },
  "regions": {
    "main_kv": {
      "position": "{argument name=\"kv position\" default=\"upper half, 60%\"}",
      "content": "{argument name=\"kv content\" default=\"The heroine standing in a snowfield, an ice-sealed castle in the background, the fox at her feet\"}",
      "style": "movie-poster-grade anime thick paint"
    },
    "character_cards": {
      "position": "{argument name=\"character region\" default=\"bottom-left\"}",
      "count": "{argument name=\"character count\" default=\"3\"}",
      "items": [
        "{argument name=\"char 1\" default=\"Heroine · frost-white hair · amnesiac\"}",
        "{argument name=\"char 2\" default=\"Swordswoman companion · black hair · guardian\"}",
        "{argument name=\"char 3\" default=\"Fox companion · snow-white · spirit-talker\"}"
      ],
      "card_design": "rounded-square avatar + name + one-line intro"
    },
    "world_setting": {
      "position": "{argument name=\"world region\" default=\"bottom-right\"}",
      "content": "{argument name=\"world content\" default=\"A floating kingdom sealed in winter for a thousand years; the only living things are falling snow and the aurora\"}",
      "extras": ["map thumbnail (optional)", "3 key item icons"]
    },
    "title_block": {
      "position": "{argument name=\"title position\" default=\"top center of the frame\"}",
      "components": ["main title (large)", "localized title", "tagline (small italic)"]
    },
    "footer_meta": {
      "position": "bottom",
      "content": "{argument name=\"footer\" default=\"PRESENTED BY · X STUDIO · 2026\"}"
    }
  },
  "style": {
    "art_style": "{argument name=\"art style\" default=\"modern anime + semi-realistic + thick-paint background\"}",
    "color_palette": "{argument name=\"color palette\" default=\"ice blue + moon white + warm gold\"}",
    "typography": "serif headings + sans body"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"3:4\"}",
  "constraints": {
    "must_keep": [
      "KV area always the visual anchor",
      "unified character card style",
      "clear, orderly information zones",
      "strictly unified palette"
    ],
    "avoid": [
      "cramming too much information and squeezing the KV area",
      "character card style drift",
      "more than 2 title fonts",
      "missing tagline / logline"
    ]
  }
}
```

### Parameter strategy

- Ask-first: work title, tagline, protagonists
- Defaultable: layout, style, palette, fonts
- Randomizable: background details

### Auto-fill strategy

- When the user gives a one-line work concept: automatically expand title + tagline + logline + protagonists + worldbuilding
- Default KV 60% + character cards + worldbuilding zones
- Default portrait 3:4

## Variant 1: game project pitch

📝 Prompt

```json
{
  "type": "Game project pitch board",
  "regions": {
    "main_kv": {"content": "game key visual + core gameplay scene"},
    "character_cards": {"content": "playable characters + intro"},
    "world_setting": {"content": "core gameplay loop + key systems"}
  },
  "constraints": {
    "must_feel": "GDC pitch grade"
  }
}
```

## Variant 2: film/TV project pitch

📝 Prompt

```json
{
  "type": "Film/TV project pitch board",
  "regions": {
    "main_kv": {"content": "film key visual"},
    "character_cards": {"content": "main characters + actor candidates"},
    "world_setting": {"content": "era + art references"}
  },
  "constraints": {
    "must_feel": "ready to send to investors"
  }
}
```

## Variant 3: auto-fill mode

📝 Prompt

```json
{
  "type": "Pitch board auto-fill",
  "mode": "auto-fill",
  "rule": "Given a one-line work concept, expand all regions automatically",
  "constraints": {
    "must_feel": "usable as the first page of a formal pitch deck"
  }
}
```

## Things to avoid

- Squeezing the KV area below 50%
- Character card style drift
- Disorderly information zones
- Missing tagline / logline
- More than 4 primary colors in the palette
- More than 2 title fonts
