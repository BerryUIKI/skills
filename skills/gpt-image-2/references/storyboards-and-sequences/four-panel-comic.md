# Four-Panel Comic Template

This file is used for four-panel comic / satirical comic / gag comic visuals:

- Twist four-panel gags
- Satirical product ad comics
- Short-story four-panel comics
- Self-media four-panel comics
- Food / mood four-panel comics

Characteristics:

- Four equal panels (2×2 or 1×4)
- Each panel an independent scene, but the story flows
- Setup / development / twist / punchline rhythm
- Usually with speech bubbles / inner monologue
- Unified style

## Applicable Scope

- Self-media four-panel comics
- Satirical ad four-panels
- Twist gags
- Mood diary comics

## When to Use

- The user mentions "four-panel / four-panel comic / gag comic / satirical comic"
- The user wants to tell a short story with rhythm
- The user wants a twist / punchline

Do not use:

- Multi-panel spread comic (use `manga-spread-page.md`)
- Narrative-free icon collage (use `grids-and-collages/banner-grid-2x2.md`)
- Single-image KV (use `anime-key-visual.md`)

## Priority Order for Missing Information

1. Theme / story core
2. Main character description
3. What each of the 4 panels shows (setup / development / twist / punchline)
4. Style (hand-drawn Japanese manga / minimalist line art / American cartoon / Chinese manhua)
5. Whether speech bubbles are present
6. Aspect ratio (1:1 / 4:3 / 9:16)

## Main Template: 2×2 Twist Four-Panel Comic

📖 Description

One image overall, split into 2×2 four panels, telling a small twisty story in setup / development / twist / punchline order.

📝 Prompt

```json
{
  "type": "2×2 twist four-panel comic",
  "goal": "Generate a 2×2 four-panel comic telling a short story with rhythm and a twist",
  "story": {
    "theme": "{argument name=\"theme\" default=\"The dieter and the midnight fried chicken\"}",
    "structure": "setup / development / twist / punchline",
    "main_character": "{argument name=\"main character\" default=\"short-haired girl in pajamas\"}"
  },
  "style": {
    "art_style": "{argument name=\"art style\" default=\"Japanese manga line art + flat light coloring\"}",
    "consistency": "the protagonist must be the same person across all 4 panels, unified art style",
    "color_palette": "{argument name=\"color palette\" default=\"off-white + warm orange + gray\"}"
  },
  "panels": {
    "format": "2x2 grid",
    "items": [
      {
        "position": "top-left",
        "label": "Setup",
        "scene": "{argument name=\"panel 1\" default=\"protagonist standing on a scale, frowning\"}",
        "dialogue": "{argument name=\"dialogue 1\" default=\"Starting my diet tonight!\"}"
      },
      {
        "position": "top-right",
        "label": "Development",
        "scene": "{argument name=\"panel 2\" default=\"protagonist resolutely drinking a glass of water\"}",
        "dialogue": "{argument name=\"dialogue 2\" default=\"Water keeps you full too, right?\"}"
      },
      {
        "position": "bottom-left",
        "label": "Twist",
        "scene": "{argument name=\"panel 3\" default=\"late at night, the protagonist secretly opens the food delivery app\"}",
        "dialogue": "{argument name=\"dialogue 3\" default=\"...just one order of fried chicken\"}"
      },
      {
        "position": "bottom-right",
        "label": "Punchline",
        "scene": "{argument name=\"panel 4\" default=\"protagonist hugging a bucket of fried chicken, teary-eyed\"}",
        "dialogue": "{argument name=\"dialogue 4\" default=\"Starting the diet tomorrow\"}"
      }
    ]
  },
  "dialogue_design": {
    "balloon_style": "{argument name=\"balloon style\" default=\"white rounded bubble, black outline\"}",
    "font_style": "{argument name=\"font style\" default=\"rounded handwritten font\"}"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"1:1\"}",
  "constraints": {
    "must_keep": [
      "same protagonist across all 4 panels",
      "clear story rhythm (setup / development / twist / punchline)",
      "bubbles do not cover faces",
      "unified art style, no drift"
    ],
    "avoid": [
      "flat story with no twist",
      "dialogue over 12 characters",
      "inconsistent panel sizes",
      "multiple fonts"
    ]
  }
}
```

### Parameter Strategy

- Must ask: theme, protagonist, four-panel plot
- Can default: style, palette, balloon style
- Can randomize: exact dialogue wording

### Auto-fill Strategy

- Given only a theme, auto-expand a setup/development/twist/punchline four-panel plot + 4 lines of dialogue
- Protagonist appearance chosen to fit the theme by default
- Default 2×2

## Variant 1: Satirical Product Ad Four-Panel

📝 Prompt

```json
{
  "type": "Satirical product ad four-panel",
  "story": {
    "theme": "{argument name=\"product satire theme\" default=\"Tech company PPT vs the actual product\"}"
  },
  "panels": {
    "format": "2x2 grid",
    "items": [
      {"label": "How it looks in the PPT", "scene": "futuristic product + delighted user"},
      {"label": "Launch demo", "scene": "engineer's hands trembling"},
      {"label": "What actually arrived", "scene": "the product box contains only a charger"},
      {"label": "Support reply", "scene": "'It will be in the next version'"}
    ]
  },
  "constraints": {
    "must_feel": "satire + gag + instantly readable"
  }
}
```

## Variant 2: 1×4 Horizontal Strip (for Twitter / X long posts)

📝 Prompt

```json
{
  "type": "1×4 horizontal strip comic",
  "panels": {
    "format": "1x4 horizontal strip",
    "items": [
      {"label": "1", "scene": "..."},
      {"label": "2", "scene": "..."},
      {"label": "3", "scene": "..."},
      {"label": "4", "scene": "..."}
    ]
  },
  "aspect_ratio": "16:9",
  "constraints": {
    "must_feel": "horizontal reading, four panels forming one continuous action"
  }
}
```

## Variant 3: Food / Mood Diary Four-Panel

📝 Prompt

```json
{
  "type": "Mood four-panel diary comic",
  "story": {
    "theme": "{argument name=\"daily theme\" default=\"Me on Monday morning\"}"
  },
  "style": {
    "art_style": "minimalist line art + very few color blocks"
  },
  "constraints": {
    "must_feel": "friendly, everyday, relatable"
  }
}
```

## Variant 4: Auto-fill Mode

📝 Prompt

```json
{
  "type": "Four-panel comic auto-fill",
  "mode": "auto-fill",
  "rule": "Given a theme, auto-expand the four panels + protagonist + dialogue",
  "constraints": {
    "must_feel": "ready to post to social media"
  }
}
```

## Pitfalls to Avoid

- Do not leave the four panels without a twist / rhythm
- Do not let dialogue exceed 12 characters per panel
- Do not let the art style drift between panels
- Do not make the four panels unequal size (unless intentionally designed)
- Do not let bubbles cover faces
