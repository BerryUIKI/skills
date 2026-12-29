# Character Relationship Diagram Template

This file is used to generate character relationship diagrams based on a work / an organization:

- Anime / film / novel character relationship diagrams
- Company / organization member relationship diagrams
- Historical event participant relationship diagrams
- Team / faction relationship diagrams

Characteristics:

- Multiple character cards (avatar + name + tags)
- Different colors / line styles denote different relationships
- Clear visual hierarchy (lead large, supporting small)
- Emphasizes "information visualization + poster design feel"
- Overall restrained, not cluttered

## Applicable Scope

- IP character relationship diagrams
- Organization / team structure charts
- Historical event character diagrams
- Self-media explainer graphics

## When to Use

- The user mentions "relationship diagram / relationship network / character graph / faction chart"
- The user wants one image to explain who has what relationship with whom

Do not use:

- Single-image KV (use `anime-key-visual.md`)
- Character design sheet (use `portraits-and-characters/character-sheet.md`)
- General infographic (use `infographics/legend-heavy-infographic.md`)

## Priority Order for Missing Information

1. Topic (which work / which organization)
2. Character count (recommend 6-12)
3. Who is the lead (highest visual weight)
4. Relationship types (bloodline / friendship / mentor-student / enemy / alliance / secret crush)
5. Style: faithful to original art / generic modern design
6. Aspect ratio

## Main Template: Work Character Relationship Poster

📖 Description

One large image: multiple character cards arranged along the relationship network, connecting lines distinguish relationship types, with a legend and title.

📝 Prompt

```json
{
  "type": "Work character relationship poster",
  "goal": "Generate a high-finished character relationship diagram usable as an explainer / doujin / entry-guide poster",
  "ip": {
    "name": "{argument name=\"ip name\" default=\"Demon Slayer\"}",
    "tone": "{argument name=\"ip tone\" default=\"faithful to original style + poster design feel\"}"
  },
  "characters": {
    "count": "{argument name=\"character count\" default=\"9\"}",
    "auto_select": "{argument name=\"auto select\" default=\"true\"}",
    "rule": "if auto_select is true, automatically select the 6-12 most representative characters for the topic",
    "user_list": "{argument name=\"user list\" default=\"\"}",
    "card_design": {
      "components": ["avatar", "name", "faction / identity tag"],
      "shape": "{argument name=\"card shape\" default=\"rounded square\"}"
    }
  },
  "composition": {
    "structure": "{argument name=\"composition\" default=\"protagonist center + companions left and right + enemies at the far end\"}",
    "hierarchy": "lead card largest, key supporting medium, minor characters smallest"
  },
  "relationships": {
    "types": [
      {"name": "bloodline", "color": "deep red", "line": "solid line"},
      {"name": "friendship / companion", "color": "warm orange", "line": "solid line"},
      {"name": "mentor-student", "color": "gold", "line": "double solid line"},
      {"name": "enemy", "color": "deep purple", "line": "zigzag line"},
      {"name": "secret crush", "color": "pink", "line": "dashed line"},
      {"name": "alliance", "color": "green", "line": "thick solid line"}
    ],
    "annotation_rule": "label each line at its midpoint with a short relationship text"
  },
  "title_block": {
    "main_title": "{argument name=\"main title\" default=\"Demon Slayer · Character Relationship Diagram\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"Get into the series in one image\"}",
    "position": "top"
  },
  "legend": {
    "enabled": "{argument name=\"legend enabled\" default=\"true\"}",
    "position": "{argument name=\"legend position\" default=\"bottom right\"}"
  },
  "style": {
    "art_style": "{argument name=\"art style\" default=\"character avatars faithful to the original art + modern poster layout\"}",
    "color_palette": "{argument name=\"color palette\" default=\"reference the original work's main colors\"}"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"3:4\"}",
  "constraints": {
    "must_keep": [
      "lead visually largest",
      "relationship lines do not cross chaotically",
      "every character name clearly legible",
      "legend strictly corresponds to relationship types"
    ],
    "avoid": [
      "information overload (>15 characters)",
      "more than 6 line styles",
      "more than 8 colors",
      "cheap flowchart feel"
    ]
  }
}
```

### Parameter Strategy

- Must ask: topic, character count
- Can default: relationship types, layout, legend, style
- Can randomize: background texture

### Auto-fill Strategy

- Given a topic, auto-select representative characters + auto-determine relationship types
- Default lead-centered composition
- Default 6 relationship types, simplify as needed

## Variant 1: Organization / Team Structure Chart

📝 Prompt

```json
{
  "type": "Organization / team structure chart",
  "ip": {
    "name": "{argument name=\"organization\" default=\"An AI startup\"}",
    "tone": "modern corporate poster"
  },
  "composition": {
    "structure": "pyramid: CEO at top + executives middle + regular employees bottom"
  },
  "relationships": {
    "types": [
      {"name": "reporting", "color": "gray", "line": "solid line"},
      {"name": "collaboration", "color": "blue", "line": "dashed line"}
    ]
  },
  "constraints": {
    "must_feel": "professional + releasable"
  }
}
```

## Variant 2: Historical Event Participant Chart

📝 Prompt

```json
{
  "type": "Historical event participant relationship diagram",
  "ip": {
    "name": "{argument name=\"event\" default=\"Battle of Chibi, Three Kingdoms\"}",
    "tone": "historical illustration + poster design"
  },
  "composition": {
    "structure": "three opposing factions: Cao Cao's side / Sun Quan's side / Liu Bei's side"
  },
  "constraints": {
    "must_feel": "both textbook and poster quality"
  }
}
```

## Variant 3: Auto-fill Mode

📝 Prompt

```json
{
  "type": "Character relationship diagram auto-fill",
  "mode": "auto-fill",
  "rule": "Given a topic (work / organization / event), auto-select characters + relationships + style + legend",
  "constraints": {
    "must_feel": "entry-guide-grade"
  }
}
```

## Pitfalls to Avoid

- Do not exceed 15 characters
- Do not use more than 6 line styles
- Do not let all lines cross into a net (keep a clear reading order)
- Do not simply copy the official poster layout
- Do not make tag font smaller than the character name
- Do not omit the legend
