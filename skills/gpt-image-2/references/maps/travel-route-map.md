# Travel Route Map Template

This file is used to generate a visualized map of "one travel route / one itinerary", common uses:

- Self-drive / cycling / hiking route recommendation graphics
- Multi-day itinerary guide main image
- Cross-city travel guides
- Social media travel content covers
- Travel brand campaign visuals

## Applicable Scenarios

- Multi-day itinerary graphics (D1-D7)
- Cross-city route maps
- Single-day city walk route maps
- Outdoor hiking / cycling route maps
- Theme routes (sakura, onsen, Pokémon filming locations, etc.)

## When to Use

- The user mentions "route map / itinerary map / guide map / self-drive route"
- The visual should emphasize "order + time" rather than "point density"

Do not use:

- The user wants a food map (use `food-map.md`)
- The user wants a cityscape map (use `illustrated-city-map.md`)

## Priority Order for Asking for Missing Information

1. Start / end / cities passed through
2. Number of travel days
3. Theme (food, nature, culture, family-friendly, art)
4. Travel mode (self-drive / high-speed rail / flight / hiking / cycling)
5. Style: vintage hand-drawn / modern flat / chibi cute
6. Whether a daily highlights list is needed

## Main Template: Multi-Day Itinerary Travel Route Map

📖 Description

On the map, multiple cities or sights are connected by colored solid / dashed lines, marked by number D1-Dn, each stop paired with a small illustration. A daily highlights list sits at the bottom or in a side panel.

📝 Prompt

```json
{
  "type": "Travel route map",
  "goal": "Generate a visualized multi-day itinerary route map, usable as a tourism guide / holiday campaign hero image",
  "style": "{argument name=\"art style\" default=\"vintage hand-drawn + watercolor + beige parchment base\"}",
  "title_section": {
    "title_text": "{argument name=\"title\" default=\"7-Day Deep Tour of Western Japan\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"D1-D7 food + culture + nature route\"}"
  },
  "route": {
    "transport": "{argument name=\"transport\" default=\"high-speed rail + walking\"}",
    "stops": [
      "{argument name=\"stop 1\" default=\"D1 Osaka: Dotonbori night view\"}",
      "{argument name=\"stop 2\" default=\"D2 Kyoto: Kiyomizu-dera + Gion\"}",
      "{argument name=\"stop 3\" default=\"D3 Kyoto: Arashiyama + Bamboo Grove\"}",
      "{argument name=\"stop 4\" default=\"D4 Nara: Todai-ji + feeding deer\"}",
      "{argument name=\"stop 5\" default=\"D5 Kobe: Kitano Ijinkan\"}",
      "{argument name=\"stop 6\" default=\"D6 Osaka: Universal Studios\"}",
      "{argument name=\"stop 7\" default=\"D7 Osaka: shopping on departure\"}"
    ],
    "line_style": "{argument name=\"route line style\" default=\"red dashed line + dot connectors\"}"
  },
  "stop_illustrations": "Each stop paired with a simple hand-drawn illustration, e.g., torii gate, temple, deer, onsen, pagoda",
  "side_panel": {
    "enabled": "{argument name=\"side panel enabled\" default=\"true\"}",
    "position": "{argument name=\"side panel position\" default=\"right side or bottom\"}",
    "content_type": "Daily highlights list covering D1-Dn, 2-3 bullets per day"
  },
  "legend": {
    "items": [
      "Red dashed line: high-speed rail route",
      "Blue solid line: walking route",
      "Gold star: must-see sight",
      "Pink flower: trendy check-in spot"
    ]
  },
  "extras": ["vintage compass", "short disclaimer", "fine patterned border"],
  "constraints": {
    "must_keep": [
      "Route order matches numbering",
      "Every stop has an illustration + label",
      "Side panel daily highlights brief, no more than 3 lines"
    ],
    "avoid": [
      "Obvious city position misplacement (should match rough geography)",
      "Labels covering the route",
      "Overly saturated colors",
      "More than 2 line styles"
    ]
  }
}
```

### Parameter Strategy

- Must ask: start, end, number of days, theme
- Can default: style, compass, legend
- Can randomize: secondary details in daily bullets

### Auto-Completion Strategy

- When the user only names a destination country: automatically pick 5-8 classic cities
- Automatically pick a matching mascot
- Automatically arrange a reasonable route order (no backtracking)
- Trip length defaults to 5-7 days

## Variant 1: Single-Day City Walk Route

📝 Prompt

```json
{
  "type": "Single-day city walk route map",
  "city": "{argument name=\"city\" default=\"Shanghai\"}",
  "duration": "{argument name=\"duration\" default=\"half day\"}",
  "title_text": "{argument name=\"title\" default=\"Shanghai Weekend City Walk: Wukang Road Area\"}",
  "stops": [
    "{argument name=\"stop 1\" default=\"Anfu Road\"}",
    "{argument name=\"stop 2\" default=\"Wukang Road\"}",
    "{argument name=\"stop 3\" default=\"Wuyuan Road\"}",
    "{argument name=\"stop 4\" default=\"Urumqi Middle Road\"}"
  ],
  "side_panel": {
    "enabled": true,
    "content_type": "One-sentence recommendation reason + recommended time slot per point"
  },
  "constraints": {
    "must_feel": "Relaxed, photogenic, life-like"
  }
}
```

## Variant 2: Outdoor Route (Hiking / Cycling)

📝 Prompt

```json
{
  "type": "Outdoor hiking / cycling route map",
  "title_text": "{argument name=\"title\" default=\"7-Day Cycling Loop of Western Sichuan\"}",
  "transport": "{argument name=\"transport\" default=\"cycling\"}",
  "stops_count": "{argument name=\"stops count\" default=\"7\"}",
  "elevation_chart": {
    "enabled": "{argument name=\"elevation chart\" default=\"true\"}",
    "position": "bottom"
  },
  "legend": {
    "items": [
      "Solid line: main route",
      "Dashed line: alternative route",
      "Triangle: campsite",
      "Heart: photo spot"
    ]
  },
  "constraints": {
    "must_feel": "Hardcore, outdoor, professional"
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "Travel route map auto-completion template",
  "mode": "auto-fill",
  "rule": "The user only names the destination and number of days; classic route, style, and side-panel highlights are arranged automatically",
  "constraints": {
    "must_feel": "Ready-to-publish guide hero image"
  }
}
```

## Pitfalls to Avoid

- Do not let the route exceed the canvas boundary and loop back on itself
- Do not break stop numbering (must be consecutive D1 → Dn)
- Do not let side-panel text density exceed the map itself
- Do not mix multiple transport line styles (solid + dashed is enough; not 5)
- Do not draw to a true precise scale, or the illustration style collapses
