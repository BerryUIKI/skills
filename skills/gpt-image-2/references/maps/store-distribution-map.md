# Store Distribution Map Template

This file is used to generate a visual map of "brand / restaurant / retail stores distributed within an area":

- Chain brand store distribution
- Franchise recruitment map
- City / commercial district store coverage
- Holiday campaign reachable-store markers
- Bank / charging pile / shared facility distribution

## Applicable Scenarios

- National / provincial / city-level store distribution
- Single commercial district store distribution
- Franchise recruitment showcase graphics
- Regional service coverage maps

## When to Use

- The user mentions "store distribution / outlet distribution / coverage map / store map / franchise recruitment"
- The user wants one image to clearly convey "where the stores are"
- The user wants to emphasize store density and brand coverage

Do not use:

- Food store-hopping map (use `food-map.md`)
- Route map (use `travel-route-map.md`)
- Cityscape map (use `illustrated-city-map.md`)

## Priority Order for Asking for Missing Information

1. Region: national / provincial / city / commercial district
2. Brand name + logo description
3. Store type: flagship / standard / pop-up / franchise
4. Number of stores and specific names (or permission to list one)
5. Whether a legend is needed to distinguish store types
6. Style: brand-color modern flat / realistic map / infographic style

## Main Template: Modern Flat Brand Store Distribution Map

📖 Description

The base map is a simplified regional outline; stores are marked with brand-color pins / icon points, paired with a brand info card + legend.

📝 Prompt

```json
{
  "type": "Brand store distribution map",
  "goal": "Generate a store distribution visualization map ready for brand website / recruitment brochure / holiday campaign use",
  "brand": {
    "name": "{argument name=\"brand name\" default=\"AURA Coffee\"}",
    "logo_description": "{argument name=\"brand logo\" default=\"golden coffee bean + brand wordmark\"}",
    "brand_color": "{argument name=\"brand color\" default=\"warm brown + cream white\"}"
  },
  "scope": {
    "region": "{argument name=\"region scope\" default=\"nationwide\"}",
    "base_map_style": "{argument name=\"base map style\" default=\"simplified province outlines + light fill\"}"
  },
  "stores": {
    "total_count": "{argument name=\"total stores\" default=\"168\"}",
    "by_type": [
      "{argument name=\"flagship\" default=\"8 flagship stores\"}",
      "{argument name=\"standard\" default=\"120 standard stores\"}",
      "{argument name=\"pop_up\" default=\"12 pop-up stores\"}",
      "{argument name=\"franchise\" default=\"28 franchise stores\"}"
    ],
    "highlight_cities": "{argument name=\"highlight cities\" default=\"Beijing, Shanghai, Guangzhou, Shenzhen, Chengdu, Hangzhou\"}"
  },
  "marker_design": {
    "shapes": "circular brand-color pins, different sizes representing different types",
    "rule": "Size ranking: flagship > standard > pop-up > franchise"
  },
  "info_panel": {
    "enabled": "{argument name=\"info panel enabled\" default=\"true\"}",
    "position": "{argument name=\"info panel position\" default=\"right\"}",
    "content": [
      "Total store count",
      "Number of covered cities",
      "Opened in the past year",
      "Top 5 key cities"
    ]
  },
  "legend": {
    "items": [
      "Large dot: flagship store",
      "Medium dot: standard store",
      "Triangle: pop-up store",
      "Square: franchise store"
    ]
  },
  "extras": ["brand logo corner badge", "recruitment contact section"],
  "constraints": {
    "must_keep": [
      "Store density realistic and reasonable (do not blanket the whole country in dense dots)",
      "Brand colors strictly consistent",
      "Legend matches store types",
      "Key cities clearly legible"
    ],
    "avoid": [
      "Base-map details overpowering the stores",
      "Non-brand colors appearing",
      "Markers too dense to read",
      "Missing legend"
    ]
  }
}
```

### Parameter Strategy

- Must ask: brand, region, store count, brand color
- Can default: legend style, info card content
- Can randomize: city ordering, secondary decorations

### Auto-Completion Strategy

- When the user only gives a brand name: automatically set a 100-200 store scale, Top 5-10 key cities
- Brand color unspecified: use the industry's common color (coffee brown, milk-tea pink, retail blue, medical green)
- Legend minimum 2 items, maximum 5

## Variant 1: Single Commercial District Density Map

📝 Prompt

```json
{
  "type": "Commercial district store density map",
  "scope": {
    "region": "{argument name=\"district\" default=\"Shanghai Jing'an Temple district\"}"
  },
  "stores": {
    "total_count": "{argument name=\"store count\" default=\"24\"}",
    "highlight_cities": "specific store names + numbers"
  },
  "constraints": {
    "must_feel": "Localized, density-driven, neighborhood-level"
  }
}
```

## Variant 2: Service Coverage Map (Charging Piles / Outlets / Service Points)

📝 Prompt

```json
{
  "type": "Service coverage distribution map",
  "service": {
    "name": "{argument name=\"service name\" default=\"NEX Charging Network\"}",
    "color": "{argument name=\"service color\" default=\"tech blue + highlight yellow\"}"
  },
  "stations_count": "{argument name=\"station count\" default=\"800+\"}",
  "marker_design": {
    "shapes": "lightning icon, different colors representing charging speed tiers"
  },
  "legend": {
    "items": ["Yellow: supercharging", "Blue: fast charging", "Gray: slow charging"]
  },
  "constraints": {
    "must_feel": "Tech-oriented, professional, reliable"
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "Store distribution map auto-completion template",
  "mode": "auto-fill",
  "rule": "The user gives brand + industry; store scale, brand color, and legend are estimated automatically",
  "constraints": {
    "must_feel": "Recruitment brochure grade"
  }
}
```

## Pitfalls to Avoid

- Do not let point density detach from reality (a small brand should not be drawn as dots filling the whole country)
- Do not let the brand logo drown in map details
- Do not mix brands from different industries in one image
- Do not let the info card take up more than one third of the canvas
- Do not use a real map screenshot style (this is a brand graphic, not a GIS screenshot)
