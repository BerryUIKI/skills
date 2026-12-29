# Hand-Drawn Cityscape Map Template

This file is used to generate "an overall cityscape map" that focuses not on food / routes / stores but on the city itself:

- City tourism promotion graphics
- City culture main visual
- City IP image
- Festival event main visual
- Educational / public advocacy graphics

Characteristics:

- City-level coverage
- Multiple iconic landmarks distributed across it
- Stylized illustration
- A city symbol / river / mountains may sit in the center

## Applicable Scenarios

- Overall cityscape graphics
- City culture main visual
- City IP image graphics
- District / neighborhood-level cityscape graphics

## When to Use

- The user mentions "city map / city illustrated map / cityscape map / city main-visual map"
- The user wants to highlight city culture and landmarks rather than food / routes

Do not use:

- Food theme (use `food-map.md`)
- Route theme (use `travel-route-map.md`)
- Store distribution theme (use `store-distribution-map.md`)

## Priority Order for Asking for Missing Information

1. City / area name
2. Style: vintage watercolor / modern flat / chibi cute / isometric 3D / guochao
3. Which landmarks to highlight (5-12)
4. Whether to include rivers / mountains / lakes
5. Whether a central mascot is needed
6. Language: Chinese / bilingual

## Main Template: Vintage Watercolor Cityscape Map

📖 Description

A top-down hand-drawn city illustration with iconic buildings distributed across the scene; terrain elements (river, mountains, bridges) serve as the visual skeleton, and cultural elements accent the corners.

📝 Prompt

```json
{
  "type": "Cityscape illustrated map",
  "goal": "Generate an illustrated map representing the whole cityscape, usable as a city culture main visual, tourism main image, or city IP main visual",
  "style": "{argument name=\"art style\" default=\"vintage watercolor + beige parchment\"}",
  "title_section": {
    "city": "{argument name=\"city\" default=\"Hangzhou\"}",
    "title_text": "{argument name=\"title\" default=\"A Thousand-Year View of Hangzhou\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"Poetic Jiangnan · Between landscape and water\"}"
  },
  "geography_skeleton": {
    "rivers_or_lakes": "{argument name=\"water elements\" default=\"West Lake, Qiantang River\"}",
    "mountains": "{argument name=\"mountains\" default=\"Baoshi Mountain, Leifeng Mountain\"}",
    "main_streets": "{argument name=\"streets\" default=\"Nanshan Road, Hubin Road\"}"
  },
  "landmarks": {
    "count": "{argument name=\"landmark count\" default=\"10\"}",
    "items": "{argument name=\"landmarks\" default=\"Leifeng Pagoda, Broken Bridge, Su Causeway, Lingyin Temple, City God Pavilion, Qinghefang, Longjing Village, Hefang Street, Beijing-Hangzhou Grand Canal, Xixi Wetland\"}"
  },
  "centerpiece": "{argument name=\"centerpiece\" default=\"keep West Lake and Leifeng Pagoda at the center as the visual core\"}",
  "edge_decorations": [
    "{argument name=\"deco 1\" default=\"silhouettes of Jiangnan eaves\"}",
    "{argument name=\"deco 2\" default=\"flying osmanthus blossoms\"}",
    "{argument name=\"deco 3\" default=\"small poetic inscription seal\"}"
  ],
  "extras": ["vintage compass", "thin-line border", "short city-culture phrase"],
  "constraints": {
    "must_keep": [
      "Iconic landmarks must be recognizable",
      "Relative positions of rivers / lakes / mountains must not be badly scrambled",
      "Overall hand-drawn watercolor feel maintained"
    ],
    "avoid": [
      "Modern cars / highways / skyscrapers overpowering the scene",
      "Mixed label typeface styles",
      "Colors with overly high saturation"
    ]
  }
}
```

### Parameter Strategy

- Must ask: city name, style, landmark list (or permission to list one)
- Can default: edge decorations, compass, subtitle
- Can randomize: inscription seal, decorative flowers

### Auto-Completion Strategy

- When the user only gives a city name: automatically pick 8-12 classic landmarks + the city's most recognizable terrain
- Style defaults to watercolor
- Inscription defaults to a short phrase related to city culture

## Variant 1: Modern Flat Isometric View

📝 Prompt

```json
{
  "type": "Modern flat isometric city illustrated map",
  "city": "{argument name=\"city\" default=\"Shenzhen\"}",
  "style": "flat vector + isometric 3D + bright blue-green tones",
  "highlights": [
    "{argument name=\"highlight 1\" default=\"Shenzhen Bay\"}",
    "{argument name=\"highlight 2\" default=\"Ping An Finance Center\"}",
    "{argument name=\"highlight 3\" default=\"OCT Creative Park\"}"
  ],
  "constraints": {
    "must_feel": "Modern, tech-oriented, youthful"
  }
}
```

## Variant 2: Guochao Chibi City Map

📝 Prompt

```json
{
  "type": "Chibi guochao city illustrated map",
  "city": "{argument name=\"city\" default=\"Chengdu\"}",
  "style": "chibi guochao + warm orange + beige, all elements personified",
  "centerpiece": "{argument name=\"centerpiece\" default=\"cartoon panda sitting in the center of the map\"}",
  "constraints": {
    "must_feel": "Cute, youthful, usable for cultural merchandise"
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "Cityscape map auto-completion template",
  "mode": "auto-fill",
  "rule": "The user only gives the city name; style, landmarks, and decorations are decided automatically",
  "constraints": {
    "must_feel": "Ready to use directly as a tourism / cultural main visual"
  }
}
```

## Pitfalls to Avoid

- Do not compress the city map into a true precise scale
- Do not draw every high-rise in the city (the composition will collapse)
- Do not let river directions show obvious errors
- Do not let border decorations overpower the main image
- Do not stuff in more than 15 landmarks
