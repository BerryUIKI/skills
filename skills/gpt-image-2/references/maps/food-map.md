# Hand-Drawn City Food Map Template

This file is used to generate the "foodie map of a city / area" visual, common uses:

- Travel / food guide main visual
- Social media traffic-driving graphic
- Restaurant brand campaign main visual
- Educational / cultural explainer graphics
- City IP merchandise graphics

Main characteristics:

- Hand-drawn watercolor / vintage illustration style
- Numbered points + text labels
- Legend and compass rose
- Central IP mascot (panda / city mascot / food mascot)
- Corner decorations

## Applicable Scenarios

- City food maps
- Neighborhood food route maps
- Festival / themed event food maps
- Single cuisine / single category food maps (hotpot / tea drinks / baking)

## When to Use

- The user mentions "food map / foodie map / city eats / store-visit map"
- The user wants a strongly hand-drawn visual suitable for social sharing
- The user wants "one image that clearly conveys where to eat"

Do not use:

- The user wants a "general city map" (use `illustrated-city-map.md`)
- The user wants a "route navigation map" (use `travel-route-map.md`)
- The user wants a "store distribution map" (use `store-distribution-map.md`)

## Priority Order for Asking for Missing Information

1. City / area name
2. Theme: food / trendy spots / snacks / drinks
3. Food entries: specified by the user, or listed for you
4. Whether to include landmarks (within 10)
5. Style: vintage parchment / modern watercolor / cute chibi illustration
6. Whether a central mascot is needed (panda, chili, city symbol)
7. Language: Chinese / bilingual

## Main Template: Vintage Hand-Drawn City Food Map

📖 Description

The whole image sits on a vintage textured parchment or beige background, with an abstract base map of roads, rivers, and parks drawn on it. Landmarks and food spots are distributed as numbered small illustrations; a legend in the bottom-right corner, a mascot in the center, and plants accenting the corners.

📝 Prompt

```json
{
  "type": "Hand-drawn map infographic",
  "goal": "Generate a polished city food map, usable as a travel guide / social post cover / city culture main visual",
  "style": "{argument name=\"art style\" default=\"watercolor-ink hand-drawn illustration on vintage parchment\"}",
  "title_section": {
    "city": "{argument name=\"city name\" default=\"Chengdu\"}",
    "title_text": "{argument name=\"map title\" default=\"Foodie Walking Map\"}",
    "mascot": "{argument name=\"title mascot\" default=\"a cartoon red chili wearing sunglasses and giving a thumbs up\"}"
  },
  "border": "{argument name=\"border decoration\" default=\"green leaves and red chili vines\"}",
  "layout": {
    "background": "{argument name=\"background description\" default=\"textured beige parchment with yellow roads, blue rivers, and green park areas\"}",
    "sections": [
      {
        "title": "Landmark buildings",
        "count": "{argument name=\"landmark count\" default=\"6\"}",
        "illustrations": "{argument name=\"landmark illustrations\" default=\"traditional pavilion, traditional temple, modern skyscraper with a climbing panda, TV tower, traditional paifang arch, industrial building\"}",
        "labels": "{argument name=\"landmark labels\" default=\"People's Park, Wenshu Monastery, IFS, 339 TV Tower, Kuanzhai Alley, East Suburb Memory\"}"
      },
      {
        "title": "Food spots",
        "count": "{argument name=\"food count\" default=\"12\"}",
        "illustrations": "{argument name=\"food illustrations\" default=\"Mapo tofu, chili-oil dumplings, spicy cold skewers, San-da-pan rice cakes, egg pancake, nine-grid hotpot, pig-intestine noodles, bobo chicken, maocai, covered-bowl tea, ice jelly, rabbit heads\"}",
        "labels": "{argument name=\"food labels\" default=\"1 Chen Mapo Tofu, 2 Zhong Dumplings, 3 Chunxi Road, 4 Kuanzhai Alley San-da-pan, 5 Jianshe Road Ye Popo Egg Pancake, 6 Yulin Road Xiaolongkan Hotpot, 7 Xiangxiang Alley Intestine Noodles, 8 Wuhou Shrine Street Bobo Chicken, 9 East Suburb Memory Mao Jiao La Hua, 10 People's Park Heming Teahouse, 11 Jinli Ancient Street Ice Jelly, 12 Shuangliu Mom's Rabbit Heads\"}"
      },
      {
        "title": "Legend",
        "position": "bottom-right",
        "items": ["Red dot: food spot", "Green building: landmark sight", "Green tree: park green space", "Blue line: river or lake", "Yellow double line: main road"]
      }
    ],
    "centerpiece": "{argument name=\"centerpiece\" default=\"a giant panda sitting and eating bamboo\"}",
    "extras": [
      "{argument name=\"compass\" default=\"vintage compass rose showing north, south, east, and west\"}",
      "{argument name=\"disclaimer\" default=\"disclaimer with a red chili icon: gentle reminder: enjoy spicy food carefully, and protect your stomach~\"}"
    ]
  },
  "constraints": {
    "must_keep": [
      "Number of food entries and numbers must match",
      "Label text clear and legible",
      "Central mascot eye-catching but not taking the legend's space",
      "Overall hand-drawn watercolor style maintained"
    ],
    "avoid": [
      "Real map scale (this is an illustrated map)",
      "Too many food entries causing crowding",
      "Mixed label typeface styles",
      "Missing legend, or legend not matching the points"
    ]
  }
}
```

### Parameter Strategy

- Must ask: city name, theme, food list (or permission to list one), style
- Can default: background texture, legend, compass
- Can randomize: specific landmark names (reasonable within the city)

### Auto-Completion Strategy

- When the user only gives a city name: pick 8-12 well-known dishes from that city + 6 classic landmarks
- Style defaults to "vintage watercolor + beige parchment"
- Central mascot chosen by city: Chengdu panda, Chongqing panda with hotpot, Guangzhou roasted goose, Beijing dragon, Changsha stinky tofu
- Slogan no longer than 12 characters

## Variant 1: Single-Category Food Map (Hotpot / Tea Drinks / Desserts)

📝 Prompt

```json
{
  "type": "Single-category food map",
  "city": "{argument name=\"city\" default=\"Chongqing\"}",
  "category": "{argument name=\"category\" default=\"hotpot\"}",
  "title_text": "{argument name=\"title\" default=\"Hotpot Map\"}",
  "mascot": "{argument name=\"mascot\" default=\"a cartoon panda holding a red soup ladle\"}",
  "sections": [
    {
      "title": "Recommended stores",
      "count": "{argument name=\"store count\" default=\"10\"}"
    },
    {
      "title": "Legend",
      "items": ["Red dot: store", "Number of chilies: spice level", "Gold badge: must-eat"]
    }
  ],
  "constraints": {
    "must_feel": "Store theme distinct; no other categories mixed in"
  }
}
```

## Variant 2: Modern Flat-Style Food Map

📝 Prompt

```json
{
  "type": "Flat-illustration style food map",
  "city": "{argument name=\"city\" default=\"Shanghai\"}",
  "style": "flat vector illustration, soft pink + beige + gray-blue",
  "title_text": "{argument name=\"title\" default=\"Weekend Store-Hopping Map\"}",
  "centerpiece": "cartoon girl holding a map",
  "constraints": {
    "must_feel": "Suitable for Xiaohongshu / Moments sharing; clean, not vintage"
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "Food map auto-completion template",
  "mode": "auto-fill",
  "rule": "The user only gives the city; landmarks, food list, style, and mascot are decided automatically",
  "constraints": {
    "must_feel": "Complete and shareable, with no further information needed from the user"
  }
}
```

## Pitfalls to Avoid

- Do not draw the food map as a real geographic scale map
- Do not exceed 15 food entries; too many will make labels squeeze each other
- Do not let the legend overlap with landmarks
- Do not mix three functions in one map: "food + route + store distribution" (split into separate templates)
- Do not let the mascot stand out more than the title (the mascot is auxiliary)
