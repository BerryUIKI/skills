# Cultural / Historical Figure Series Portrait Template

This file generates "batch series portraits based on cultural / historical / mythology themes":

- Dynasty emperor series (Ming emperor collection / Qing emperor collection)
- Mythology character series (Greek mythology / Norse mythology)
- Historical celebrity series
- Classic literature character series
- Ethnic costume series

Characteristics:

- Multiple characters, one cell per character
- Each cell has a name / title label
- Unified style (same illustrator / same era style)
- Suited to education / cultural merchandise / themed marketing

## Applicable scope

- Dynasty emperors / celebrity series
- Mythology / literature character series
- Ethnic / cultural theme series

## When to use

- The user mentions "series / collection / dynasty / mythology / historical figure"
- The user wants multiple characters + labels

Do not use:

- Multiple versions of the same person (use `character-grid-portrait.md`)
- Single-person style transfer (use `style-transfer-selfie.md`)
- Character IP design sheet (use `portraits-and-characters/character-sheet.md`)

## Priority order for asking about missing information

1. Theme (dynasty / mythology / literature / culture)
2. Number of characters (6-12 recommended)
3. Whether names / titles / brief descriptions are needed
4. Style: ink-wash realism / oil painting / cartoon / semi-realistic
5. Whether to reference a certain style (user-provided reference photo / classic painter style)
6. Aspect ratio

## Main template: dynasty emperor portrait series

📖 Description

One large image containing several emperor portraits, each with a posthumous title + personal name below it.

📝 Prompt

```json
{
  "type": "Dynasty emperor portrait series",
  "goal": "Generate a series portrait image of multiple emperors of one dynasty, usable as an education / cultural merchandise / self-media popular-science figure",
  "theme": {
    "dynasty": "{argument name=\"dynasty\" default=\"Ming dynasty\"}",
    "subject_count": "{argument name=\"subject count\" default=\"9\"}"
  },
  "style": {
    "art_style": "{argument name=\"art style\" default=\"Chinese gongbi realistic portrait + slight ink-wash feel\"}",
    "consistency": "all portraits must be painted in the same illustrator's style",
    "color_palette": "{argument name=\"color palette\" default=\"low-saturation gold + vermilion + black\"}"
  },
  "layout": {
    "format": "{argument name=\"format\" default=\"3x3 grid\"}",
    "background": "{argument name=\"background\" default=\"beige silk fabric texture\"}",
    "panel_design": {
      "portrait_shape": "rounded square / oval",
      "label_position": "centered below the portrait",
      "label_content": "posthumous title + personal name, e.g. 'Taizu Zhu Yuanzhang'"
    }
  },
  "subjects": {
    "auto_select": "{argument name=\"auto select\" default=\"true\"}",
    "rule": "if auto_select is true, pick representative emperors in dynasty order; if the user provides a list, follow the user list",
    "user_list": "{argument name=\"user list\" default=\"\"}"
  },
  "constraints": {
    "must_keep": [
      "all portraits in the same illustrator style",
      "attire and accessories strictly match the dynasty",
      "labels clear, readable, and historically accurate",
      "even spacing between portraits"
    ],
    "avoid": [
      "attire from the wrong dynasty",
      "portrait style drift (each by a different painter)",
      "label typos / misplacement",
      "overly decorated background"
    ]
  }
}
```

### Parameter strategy

- Ask-first: theme, count
- Defaultable: style, layout, color palette, labels
- Randomizable: background texture details

### Auto-fill strategy

- When the user gives a dynasty: automatically pick 9 representative emperors
- Style defaults to Chinese gongbi
- Labels default to "posthumous title + personal name"

## Variant 1: mythology character series

📝 Prompt

```json
{
  "type": "Mythology character portrait series",
  "theme": {
    "mythology": "{argument name=\"mythology\" default=\"Greek mythology\"}",
    "subject_count": 12
  },
  "style": {
    "art_style": "classical oil painting + thick impasto",
    "color_palette": "deep blue + gold + warm brown"
  },
  "layout": {
    "format": "4x3 grid",
    "panel_design": {
      "label_content": "deity name + domain"
    }
  },
  "subjects": {
    "user_list": "Zeus / Hera / Poseidon / Hades / Athena / Apollo / Artemis / Ares / Aphrodite / Hermes / Hephaestus / Dionysus"
  },
  "constraints": {
    "must_feel": "classical oil-painting museum collection feel"
  }
}
```

## Variant 2: classic literature character series

📝 Prompt

```json
{
  "type": "Classic literature character series",
  "theme": {
    "literature": "{argument name=\"literature\" default=\"Twelve Beauties of Jinling, Dream of the Red Chamber\"}",
    "subject_count": 12
  },
  "style": {
    "art_style": "gongbi heavy-color + classical Chinese illustration",
    "color_palette": "rouge red + moon white + emerald green"
  },
  "constraints": {
    "must_feel": "classic literature picture-book grade"
  }
}
```

## Variant 3: ethnic costume series

📝 Prompt

```json
{
  "type": "Ethnic costume portrait series",
  "theme": {
    "subject_count": 9,
    "category": "{argument name=\"category\" default=\"9 representatives selected from China's 56 ethnic groups\"}"
  },
  "style": {
    "art_style": "high-resolution realistic portrait + studio shot",
    "color_palette": "keep the original colors of each ethnic costume"
  },
  "constraints": {
    "must_feel": "culturally respectful, costumes accurate"
  }
}
```

## Variant 4: auto-fill mode

📝 Prompt

```json
{
  "type": "Cultural figure series auto-fill",
  "mode": "auto-fill",
  "rule": "Given one cultural theme, select the character list, style, layout, and labels automatically",
  "constraints": {
    "must_feel": "textbook-grade / publishable as cultural merchandise"
  }
}
```

## Things to avoid

- Mixing up dynasty attire (the most common mistake)
- Style drift (the same series must be unified)
- Playful expressions on culturally sensitive themes
- Drawing deities in a cosplay style
- Label typos / missing characters
- More than 12 figures per cell, otherwise the visual fragments
