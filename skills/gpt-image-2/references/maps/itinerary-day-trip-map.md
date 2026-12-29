# Day Trip / Single-Day Itinerary Map Template (Left Stops + Right Painted Map)

This file is used to generate "a vertical 2:3 day-trip guide poster: the left half holds itinerary cards (5 numbered stops + time + description), the right half holds a fantasy-realistic landscape map (the same 5 markers matching)".

Typical uses:

- Scenic area / national park / ancient town one-day tour recommendation posters
- Tourism bureau / cultural-tourism campaign main visual
- Official Account / Xiaohongshu long-form cover
- Travel brand / B&B / OTA one-day itinerary materials
- Holiday check-in route sharing graphics
- Travel journal cover / itinerary souvenir poster

Characteristics (how this differs from existing maps templates):

| Template | Nature |
|---|---|
| `travel-route-map.md` (existing) | **Multi-day itinerary** (D1-D7) cross-city route map, emphasizing order + time |
| `food-map.md` (existing) | **Food map** (multi-store density) |
| `illustrated-city-map.md` (existing) | **Cityscape map** (landmark illustrations) |
| `store-distribution-map.md` (existing) | **Store distribution map** |
| **This template** (new) | **Single-day itinerary split poster**: left itinerary card + right fantasy-realistic map, 5-7 stops strictly aligned |

**Core distinction**: this template is a visual paradigm of "single-day itinerary + vintage travel poster aesthetics + strict two-column alignment", best suited for scenic-area day tours, national park itineraries, and single-day city walk plans.

## Applicable Scenarios

- Single-day itinerary (5-7 stops)
- Scenic area / national park / mountain / ancient town one-day tour
- Single-day city walk plan
- Cultural-tourism bureau / travel brand campaign
- Vintage illustration / national park poster aesthetics

## When to Use

- The user explicitly says "one-day tour / one-day plan / single-day itinerary / day check-in"
- Wants vintage illustration + parchment + two-column split design
- Moderate number of stops (5-7 recommended)
- Needs time + description + icon per stop

Do not use:

- Multi-day itinerary (D1-D7) → use `travel-route-map.md`
- Food map (high density, no strong order) → use `food-map.md`
- City landmark illustration (route not emphasized) → use `illustrated-city-map.md`
- Store distribution (commercial) → use `store-distribution-map.md`

## Priority Order for Asking for Missing Information

1. Destination (scenic area / city / national park name)
2. Title copy (Chinese / Japanese / English ...)
3. Number of stops (5 recommended; maximum 7)
4. Per stop: "name + time + one-sentence description + small illustration subject"
5. Overall route theme (nature / history / food / pilgrimage / photography)
6. Style tone (vintage illustration / national park poster / watercolor / Art Nouveau / parchment)
7. Palette tone (warm sepia + gold / emerald + gold / blue-white snow mountains)
8. Bottom stats (total distance / steps / altitude / estimated time)
9. Whether a compass rose / decorative border / vintage stamp is needed

## Main Template: 5-Stop Vertical Split Day-Trip Poster

📖 Description

A vertical 2:3 poster. The left half is a parchment itinerary card (title + 5 numbered stations, each with a circular number badge + small illustration + name + time in parentheses + description); the right half is a large fantasy-realistic landscape scene (a golden winding path connects the 5 markers, each strictly matching the numbered name on the left). Bottom-right holds a compass rose + stats info box. Overall sepia + gold + jade vintage travel poster aesthetic.

📝 Prompt

```json
{
  "type": "vintage illustrated travel itinerary poster, vertical split layout",
  "goal": "Generate a day-trip guide poster with left itinerary card / right fantasy-realistic map and 5 numbered stops strictly aligned, usable as a scenic-area / national park / city day-trip main visual",
  "language": "{argument name=\"language\" default=\"English\"}",
  "destination": {
    "name": "{argument name=\"destination name\" default=\"Alishan National Scenic Area\"}",
    "duration": "{argument name=\"duration\" default=\"1 day\"}",
    "theme": "{argument name=\"trip theme\" default=\"mountain forest railway and sunset cloud sea\"}"
  },
  "headline": {
    "main": "{argument name=\"headline text\" default=\"Alishan National Scenic Area Day Tour\"}",
    "tagline": "{argument name=\"tagline\" default=\"One mountain, five classic sights. An unforgettable journey.\"}",
    "divider": "small decorative mountain divider beneath the tagline"
  },
  "style": {
    "overall": "{argument name=\"art style\" default=\"premium tourism poster, painterly digital illustration, nostalgic national-park brochure aesthetic\"}",
    "left_panel_look": "{argument name=\"left look\" default=\"parchment-textured itinerary card in warm beige with ornate gold Art Nouveau borders and dark brown typography\"}",
    "right_panel_look": "{argument name=\"right look\" default=\"dramatic painted fantasy-realism map scene of a mountain journey at sunrise and sunset tones\"}",
    "color_palette": "{argument name=\"color palette\" default=\"warm sepia, gold, jade green, deep brown, cream, soft sunset orange\"}",
    "atmosphere": "layered mountain ranges, mist-filled valleys, evergreen forests, golden-hour light, luminous cloud seas, romantic painterly atmosphere"
  },
  "layout": {
    "format": "vertical 2:3 poster, split into two equal vertical columns",
    "left_panel": {
      "type": "itinerary card",
      "header": ["headline title centered top", "tagline beneath", "decorative mountain divider"],
      "stop_count": 5,
      "stop_design": [
        "circular black-and-gold number badge",
        "small vignette illustration",
        "bold location name in headline font",
        "time in parentheses beside name",
        "1-2 sentence description"
      ],
      "border": "ornate gold Art Nouveau frame with corner flourishes"
    },
    "right_panel": {
      "type": "painted map scene",
      "background": "continuous mountain landscape at sunrise to sunset gradient",
      "path": "glowing golden winding path connecting all numbered markers in order",
      "marker_design": "black-and-gold marker plaques with number + same location name as left panel",
      "compass_rose": "decorative compass rose labeled N E S W at bottom-right",
      "stats_box": "dark green and gold information box at bottom-right corner"
    },
    "alignment_rule": "the 5 numbered stops on the left must match the 5 numbered markers on the right exactly in order, label, and visual identity"
  },
  "stops": {
    "count": 5,
    "items": [
      {
        "number": 1,
        "name": "{argument name=\"stop 1 name\" default=\"Alishan Station\"}",
        "time": "{argument name=\"stop 1 time\" default=\"8:00 AM\"}",
        "description": "{argument name=\"stop 1 desc\" default=\"Begin the journey through sacred trees and forest.\"}",
        "left_vignette": "{argument name=\"stop 1 left vignette\" default=\"wooden mountain railway station\"}",
        "right_scene": "{argument name=\"stop 1 right scene\" default=\"a rustic alpine wooden station perched on a cliff among pine forests\"}"
      },
      {
        "number": 2,
        "name": "{argument name=\"stop 2 name\" default=\"Alishan Forest Railway\"}",
        "time": "{argument name=\"stop 2 time\" default=\"9:30 AM\"}",
        "description": "{argument name=\"stop 2 desc\" default=\"Cross the forest and experience a century-old mountain railway.\"}",
        "left_vignette": "{argument name=\"stop 2 left vignette\" default=\"red-and-black steam train\"}",
        "right_scene": "{argument name=\"stop 2 right scene\" default=\"a small steam locomotive traveling on a curved mountain railway with smoke drifting upward\"}"
      },
      {
        "number": 3,
        "name": "{argument name=\"stop 3 name\" default=\"Sacred Tree Boardwalk\"}",
        "time": "{argument name=\"stop 3 time\" default=\"11:30 AM\"}",
        "description": "{argument name=\"stop 3 desc\" default=\"Walk beneath thousand-year-old giants and feel the forest's spirit.\"}",
        "left_vignette": "{argument name=\"stop 3 left vignette\" default=\"giant cedar trees and elevated wooden boardwalk\"}",
        "right_scene": "{argument name=\"stop 3 right scene\" default=\"towering ancient red cypress trees with a spiral and zigzag wooden walkway around the trunks\"}"
      },
      {
        "number": 4,
        "name": "{argument name=\"stop 4 name\" default=\"Sister Lakes\"}",
        "time": "{argument name=\"stop 4 time\" default=\"1:30 PM\"}",
        "description": "{argument name=\"stop 4 desc\" default=\"Take in the tranquil lake light and listen to nature's music.\"}",
        "left_vignette": "{argument name=\"stop 4 left vignette\" default=\"tranquil forest lake and pavilion\"}",
        "right_scene": "{argument name=\"stop 4 right scene\" default=\"an emerald lake surrounded by dense forest with a small pavilion and arched bridge\"}"
      },
      {
        "number": 5,
        "name": "{argument name=\"stop 5 name\" default=\"Ogasawara Mountain Observation Deck\"}",
        "time": "{argument name=\"stop 5 time\" default=\"4:00 PM\"}",
        "description": "{argument name=\"stop 5 desc\" default=\"Take in the sweeping mountain views and cloud sea, and watch the sunset.\"}",
        "left_vignette": "{argument name=\"stop 5 left vignette\" default=\"wooden observation deck above clouds at sunset\"}",
        "right_scene": "{argument name=\"stop 5 right scene\" default=\"a lookout deck on a peak above a sea of clouds, facing a glowing sunset\"}"
      }
    ]
  },
  "footer_box": {
    "compass_rose": "decorative compass labeled N / E / S / W at bottom-right of map panel",
    "stats_box": {
      "design": "dark green and gold information box",
      "stats": [
        "{argument name=\"stat 1\" default=\"Total distance ~9 km / 5.6 miles\"}",
        "{argument name=\"stat 2\" default=\"Estimated time full day - 14,500 steps\"}"
      ]
    }
  },
  "constraints": {
    "must_keep": [
      "5 stops strictly aligned: left number / name / order = right marker",
      "Vertical 2:3 split layout, equal left-right widths",
      "Left parchment + gold Art Nouveau border + number badges",
      "Right winding golden path connecting all markers (in number order)",
      "Bottom-right with compass + stats box",
      "Overall vintage travel poster aesthetic (sepia + gold)",
      "Title language, typeface, and palette consistent throughout",
      "Each stop name identical in both columns"
    ],
    "avoid": [
      "Left-right number misalignment / name drift",
      "Right path not connecting all markers",
      "Marker count not matching the left stop count",
      "Breaking the 2:3 split layout (unequal widths / offset)",
      "Using a modern minimalist style on the parchment card (breaks the vintage tone)",
      "Reducing the itinerary graphic to a simple map (a full realistic landscape scene is required)",
      "Missing time / description text",
      "Packing a multi-day itinerary into one image (use travel-route-map.md)"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: destination name, headline, 5 stops (name + time + desc + left vignette + right scene)
- **Can default**: overall style, left/right look, color palette, stats, tagline, language
- **Can randomize**: tagline copy, stats figures (unless the user provides actual data)

### Auto-Completion Strategy

- User asks for "a day tour of XX" → infer 5 stops from popular sights (early-to-late time chain)
- User gives no times → advance naturally by 8:00 / 9:30 / 11:30 / 1:30 PM / 4:00 PM
- Language unspecified → default to the official language of the destination (Taiwan → Traditional Chinese, Kyoto → Japanese, Paris → French, New York → English)
- Stats unspecified → give reasonable estimates (5-15 km / 8,000-15,000 steps)

## Variant 1: 7-Stop City Walk Version (Walking + Food / Culture)

📝 Prompt

```json
{
  "type": "city walk one-day itinerary poster, vertical split layout",
  "stops_count": 7,
  "transport": "walking only",
  "stop_design": ["each stop adds estimated walking minutes between previous and current"],
  "right_scene_override": "vintage illustrated city map with streets, buildings, parks, and golden walking path threading through 7 markers",
  "use_case": "Kyoto city walk / Paris Left Bank / Tokyo shitamachi one-day walking route"
}
```

### When to Choose This Variant

- Urban walking route
- More stops (6-7)
- Emphasis on streets / alleys / food / coffee culture

## Variant 2: Horizontal 16:9 Two-Column (Suitable for Website Banner / PPT Main Image)

📝 Prompt

```json
{
  "type": "horizontal split itinerary banner, 16:9",
  "layout_override": {
    "format": "horizontal 16:9 wide",
    "split": "left 40% itinerary card, right 60% map scene",
    "stops_arrangement": "left card lists 5 stops in 1 vertical column"
  },
  "use_case": "Scenic area website hero / PPT pitch / video opening image"
}
```

### When to Choose This Variant

- Landscape carrier (website banner / presentation home)
- No vertical social sharing needed

## Variant 3: Japanese Watercolor Style (Sakura / Onsen / Shrine)

📝 Prompt

```json
{
  "type": "Japanese watercolor one-day itinerary poster",
  "style_override": {
    "art_style": "delicate Japanese watercolor with soft sumi-e ink lines, sakura pastel palette",
    "color_palette": "soft pink, mint, indigo, cream, gold accents",
    "left_panel_look": "washi paper card with cherry blossom decorations and elegant kanji typography",
    "right_panel_look": "hazy mountain shrine and onsen valley painted in watercolor with cherry blossom drifting"
  },
  "use_case": "Kyoto sakura day tour / Hakone onsen day tour / Kamakura temple pilgrimage"
}
```

### When to Choose This Variant

- Japanese theme / sakura / onsen / shrine
- Want a softer, more graceful watercolor Japanese aesthetic
- Do not want a vintage Western Art Nouveau tone

## Pitfalls to Avoid

- ❌ Left-right number misalignment / name drift
- ❌ Right path not connecting all markers (must form one golden path in order)
- ❌ Breaking the 2:3 split layout (left and right must be equal width)
- ❌ Packing a multi-day itinerary into one image (**use `travel-route-map.md`**)
- ❌ Fitting a food map in here (**use `food-map.md`**)
- ❌ Missing time / description / stats
- ❌ Using a modern minimalist style on the parchment card
- ❌ Drawing the right side as a simple line map (must be a full realistic landscape scene painting)
- ❌ Letting the model generate stops freely (each stop's name + time + desc + left vignette + right scene must be listed explicitly)
- ❌ More than 7 stops (visual density too high)
