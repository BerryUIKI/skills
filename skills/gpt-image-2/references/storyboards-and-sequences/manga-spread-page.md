# Manga Spread / Multi-Panel Page Template

This file is used for comics that narrate through multiple irregular panels on a single page:

- Comics with 5-7 panels per page
- Spread (two facing pages connected)
- Psychological / mystery / battle / everyday multi-panel
- Doujin / commercial comics
- Storyboards

Characteristics:

- Irregular panels
- Mix of large and small panels
- Clear reading order (usually top-right → bottom-left)
- Speech bubbles + inner monologue + narration
- More "comic book" feel than a four-panel gag

## Applicable Scope

- Single-page multi-panel comics
- Spreads
- Storyboards / panel drafts
- Doujin / commercial comics

## When to Use

- The user mentions "comic panels / spread / multi-panel comic / storyboard"
- The user wants more complex narrative, more dynamic pacing
- The user wants a "comic book" texture

Do not use:

- Four-panel gag (use `four-panel-comic.md`)
- Single-image KV (use `anime-key-visual.md`)
- Character design sheet (use `portraits-and-characters/character-sheet.md`)

## Priority Order for Missing Information

1. Story summary / what this page conveys
2. Panel count (5-9)
3. Main character description
4. Style: Japanese manga / Korean manhwa / American comic / doujin
5. Reading direction (Japanese right-to-left / American left-to-right)
6. Whether colored or pure black-and-white

## Main Template: Single-Page Multi-Panel Comic

📖 Description

One comic page overall with 5-7 irregular panels, narrating a sequence in reading order.

📝 Prompt

```json
{
  "type": "Single-page multi-panel comic",
  "goal": "Generate a complete single-page comic with multiple panels and tight narrative pacing",
  "story": {
    "summary": "{argument name=\"story summary\" default=\"the protagonist receives a mysterious call and decides to go alone\"}",
    "main_character": "{argument name=\"main character\" default=\"young female detective, short hair, black trench coat\"}",
    "supporting": "{argument name=\"supporting\" default=\"none\"}"
  },
  "style": {
    "art_style": "{argument name=\"art style\" default=\"Japanese black-and-white manga + screentone + strong shadows\"}",
    "tone": "{argument name=\"tone\" default=\"mystery + tense\"}",
    "color": "{argument name=\"color\" default=\"black-and-white + grayscale\"}"
  },
  "page_layout": {
    "panel_count": "{argument name=\"panel count\" default=\"6\"}",
    "reading_direction": "{argument name=\"reading direction\" default=\"Japanese: right-to-left, top-to-bottom\"}",
    "panels": [
      {
        "id": 1,
        "size": "large panel spanning the top half",
        "scene": "{argument name=\"panel 1\" default=\"close-up of protagonist's profile, phone to ear\"}",
        "text": "{argument name=\"text 1\" default=\"Narration: That call changed everything\"}"
      },
      {
        "id": 2,
        "size": "medium panel, bottom right",
        "scene": "{argument name=\"panel 2\" default=\"close-up of static in the receiver\"}",
        "text": "{argument name=\"text 2\" default=\"Other party: Tonight at ten, the usual place\"}"
      },
      {
        "id": 3,
        "size": "small panel, bottom left",
        "scene": "{argument name=\"panel 3\" default=\"close-up of protagonist's eyes, pupils dilated\"}",
        "text": "{argument name=\"text 3\" default=\"Thought: It's him again\"}"
      },
      {
        "id": 4,
        "size": "medium panel, right",
        "scene": "{argument name=\"panel 4\" default=\"panel sequence of the protagonist putting on the trench coat\"}",
        "text": ""
      },
      {
        "id": 5,
        "size": "medium panel, middle",
        "scene": "{argument name=\"panel 5\" default=\"protagonist pushing open the door, rainy night street\"}",
        "text": ""
      },
      {
        "id": 6,
        "size": "large panel spanning the bottom half",
        "scene": "{argument name=\"panel 6\" default=\"protagonist's back receding, dim yellow streetlamp\"}",
        "text": "{argument name=\"text 6\" default=\"Narration: Is this a date, or walking to death\"}"
      }
    ]
  },
  "dialogue_design": {
    "balloon_style": "white fill + black outline + pointing tail",
    "narration_box": "rectangle + gray fill + black border",
    "thought_balloon": "cloud shape + dashed tail",
    "font_style": "sans-serif comic lettering"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"3:4\"}",
  "constraints": {
    "must_keep": [
      "panel sizes rhythmically varied (large + small + large)",
      "clear reading order",
      "protagonist consistent across panels",
      "dialogue boxes do not block key character actions"
    ],
    "avoid": [
      "all panels the same size (monotonous rhythm)",
      "chaotic reading order",
      "protagonist appearance drift",
      "sudden tone shift (color appearing in a black-and-white page)"
    ]
  }
}
```

### Parameter Strategy

- Must ask: story summary, panel count, protagonist
- Can default: style, reading direction, bubble style
- Can randomize: background details

### Auto-fill Strategy

- Given only the story, auto-decide the 5-7 panel rhythm
- Default Japanese black-and-white manga + screentone
- Default Japanese reading direction

## Variant 1: Spread (Two Facing Pages)

📝 Prompt

```json
{
  "type": "Spread comic",
  "page_layout": {
    "panel_count": "8-12 (two facing pages combined)",
    "format": "horizontal spread, image split into left and right pages"
  },
  "aspect_ratio": "16:11",
  "constraints": {
    "must_feel": "two pages continuous; the central gutter must not cut key elements"
  }
}
```

## Variant 2: Color Commercial Comic Page

📝 Prompt

```json
{
  "type": "Color commercial comic page",
  "style": {
    "color": "full color + flat coloring + digital comic texture",
    "art_style": "American comic / Korean manhwa style"
  },
  "constraints": {
    "must_feel": "usable as a serialized commercial comic page"
  }
}
```

## Variant 3: Auto-fill Mode

📝 Prompt

```json
{
  "type": "Manga spread auto-fill",
  "mode": "auto-fill",
  "rule": "Given a story segment, auto-split panels, lay out, and write dialogue",
  "constraints": {
    "must_feel": "ready for an editor to drop into layout"
  }
}
```

## Pitfalls to Avoid

- Do not make all panels equal size
- Do not make the reading order hard to follow
- Do not let dialogue boxes cover faces / actions
- Do not let strong color appear suddenly on a black-and-white page
- Do not make the protagonist look like a different person in different panels
- On a spread, do not place key elements exactly on the central binding line
