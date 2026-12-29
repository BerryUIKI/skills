# In-Game Screenshot Mockup Template

This file generates visuals that "fake an in-game screenshot":

- Open-world game screenshot
- RPG combat screenshot
- Pixel / voxel game screenshot
- Visual novel screenshot
- Game UI mockup

Characteristics:

- Overall looks "like a real in-game frame"
- Includes game UI (HUD / quest panel / health bar / minimap)
- Has a viewpoint language (first-person / third-person / top-down / isometric)
- Emphasizes game feel rather than pure illustration
- Usually includes text bubbles / quest prompts

## Applicable scope

- In-game screenshot mockup
- Game promotional image (pseudo screenshot)
- Game project demo visual
- Live-stream thumbnail (pseudo game frame)

## When to use

- The user mentions "game screenshot / mockup / HUD / UI"
- The user wants it to "look like a game frame" rather than an illustration

Do not use:

- Anime KV (use `storyboards-and-sequences/anime-key-visual.md`)
- Game project pitch (use `grids-and-collages/anime-pitch-board.md`)
- Character design (use `portraits-and-characters/character-sheet.md`)

## Priority order for asking about missing information

1. Game type (open world / RPG / pixel / visual novel / simulation)
2. Perspective (first-person / third-person / top-down / isometric)
3. Scene (outdoor / indoor / city / combat)
4. Protagonist description (if any)
5. UI elements (HUD / health bar / quest / minimap)
6. Aspect ratio

## Main template: open-world game screenshot

📖 Description

One whole image simulating a real in-game screenshot, including HUD UI.

📝 Prompt

```json
{
  "type": "Open-world game screenshot",
  "goal": "Generate a visual that looks like a real in-game screenshot",
  "game_meta": {
    "game_name": "{argument name=\"game name\" default=\"FROZEN FANTASIA\"}",
    "engine_feel": "{argument name=\"engine feel\" default=\"modern 3A engine (close to Unreal 5 rendering)\"}",
    "perspective": "{argument name=\"perspective\" default=\"third-person over-the-shoulder\"}"
  },
  "scene": {
    "environment": "{argument name=\"environment\" default=\"snowfield + distant castle + aurora\"}",
    "time_of_day": "{argument name=\"time\" default=\"dusk\"}",
    "weather": "{argument name=\"weather\" default=\"light snow\"}",
    "lighting": "{argument name=\"lighting\" default=\"cool blue key light + warm golden rim light\"}"
  },
  "character": {
    "description": "{argument name=\"character\" default=\"young female protagonist, silver-white long hair, seen from behind, drawing her sword\"}",
    "position": "lower third of the frame, facing away toward the distance"
  },
  "ui_elements": {
    "hud": {
      "enabled": "{argument name=\"hud enabled\" default=\"true\"}",
      "items": [
        "{argument name=\"hud item 1\" default=\"bottom-left: health bar + mana bar + character avatar\"}",
        "{argument name=\"hud item 2\" default=\"bottom-right: 4 skill slots + inventory\"}",
        "{argument name=\"hud item 3\" default=\"top-left: minimap (circular) + current coordinates\"}",
        "{argument name=\"hud item 4\" default=\"top-right: quest tracker - 'Find the Spring Source'\"}"
      ]
    },
    "subtitle": {
      "enabled": "{argument name=\"subtitle enabled\" default=\"true\"}",
      "speaker": "{argument name=\"speaker\" default=\"fox companion\"}",
      "text": "{argument name=\"subtitle text\" default=\"The frozen canyon is just ahead; stay careful\"}"
    },
    "interaction_prompt": {
      "enabled": "{argument name=\"prompt enabled\" default=\"true\"}",
      "text": "{argument name=\"prompt\" default=\"Press [E] to investigate\"}"
    }
  },
  "style": {
    "rendering": "{argument name=\"rendering\" default=\"PBR rendering + high dynamic range + slight film grain\"}",
    "color_palette": "{argument name=\"color palette\" default=\"ice blue + moon white + warm gold\"}"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"16:9\"}",
  "constraints": {
    "must_keep": [
      "looks like an in-game screenshot (with real HUD)",
      "HUD and scene colors do not clash",
      "subtitle font matches HUD font",
      "protagonist-to-scene proportion is correct"
    ],
    "avoid": [
      "looks like a static illustration (no HUD)",
      "more than 8 HUD elements",
      "mixed UI styles (pixel and modern in the same frame)",
      "overlong subtitles / typos"
    ]
  }
}
```

### Parameter strategy

- Ask-first: game type, perspective, scene
- Defaultable: UI elements, subtitle, color palette
- Randomizable: environmental details

### Auto-fill strategy

- When the user gives a game concept: decide perspective / HUD / subtitle automatically
- Default 16:9
- Default modern 3A rendering

## Variant 1: pixel game screenshot

📝 Prompt

```json
{
  "type": "Pixel game screenshot",
  "game_meta": {
    "engine_feel": "16-bit JRPG style (e.g. Trials of Mana 3)",
    "perspective": "top-down / isometric"
  },
  "style": {
    "rendering": "pixel art + 16-color palette",
    "color_palette": "16-color retro RPG palette"
  },
  "ui_elements": {
    "hud": {
      "items": ["bottom dialogue box + character standing art"]
    }
  },
  "constraints": {
    "must_feel": "FC / SNES JRPG"
  }
}
```

## Variant 2: visual novel screenshot

📝 Prompt

```json
{
  "type": "Visual novel screenshot",
  "game_meta": {
    "engine_feel": "Galgame / Visual Novel",
    "perspective": "first-person (looking at the character)"
  },
  "ui_elements": {
    "hud": null,
    "subtitle": {
      "enabled": true,
      "speaker": "{argument name=\"speaker\" default=\"heroine\"}",
      "text": "..."
    }
  },
  "style": {
    "rendering": "anime semi-thick painting + soft light"
  },
  "constraints": {
    "must_feel": "standard VN dialogue scene"
  }
}
```

## Variant 3: auto-fill mode

📝 Prompt

```json
{
  "type": "Game screenshot auto-fill",
  "mode": "auto-fill",
  "rule": "Given one sentence of game concept, decide perspective / scene / HUD / protagonist automatically",
  "constraints": {
    "must_feel": "usable as a Steam store screenshot"
  }
}
```

## Things to avoid

- More than 8 HUD elements
- UI style disconnected from the game type (a pixel game should not have modern frosted-glass HUD)
- Subtitles longer than 2 lines
- The protagonist occupying too much of the frame and overpowering the HUD
- The "screenshot" looking like a static illustration (HUD is the key identifier)
- Obvious typos / garbled text in the quest panel
