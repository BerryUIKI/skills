# Brand Main Poster Template

This file is used to generate "a main poster that represents a brand's expression at a given stage":

- New product launch main poster
- Quarterly campaign main image
- Brand upgrade main image
- Holiday event main poster
- Company anniversary main image

Characteristics:

- One strong slogan
- Clear visual center
- Strictly unified brand colors
- Adaptable to landscape / portrait / square versions

## Applicable Scenarios

- Single brand main poster
- Large campaign main visual
- Holiday / anniversary / milestone main image

## When to Use

- The user mentions "brand poster / main visual / KV / event main image / slogan poster"
- One image should represent the brand

Do not use:

- KV series (use `campaign-kv.md`)
- Web banner (use `banner-hero.md`)
- Magazine cover (use `editorial-cover.md`)

## Priority Order for Asking for Missing Information

1. Brand name + industry
2. Theme / slogan
3. Visual tone: futuristic / vintage / minimalist / guochao / streetwear
4. Whether there is a person / product / scene
5. Ratio: portrait / landscape / square
6. Palette

## Main Template: Single Brand Main Poster

📖 Description

One poster overall; main visual centered or occupying a large share, slogan clear, brand logo in a corner, suitable as a single-image communications main visual.

📝 Prompt

```json
{
  "type": "Brand main poster",
  "goal": "Generate a brand main poster ready for launch event main image, event main visual, or social cover",
  "brand": {
    "name": "{argument name=\"brand name\" default=\"AURORA\"}",
    "industry": "{argument name=\"industry\" default=\"consumer electronics\"}"
  },
  "visual_tone": {
    "aesthetic": "{argument name=\"aesthetic\" default=\"minimal futuristic\"}",
    "color_palette": "{argument name=\"color palette\" default=\"deep blue + silver white + violet highlights\"}",
    "lighting": "{argument name=\"lighting\" default=\"cool rim light + soft central light\"}"
  },
  "centerpiece": {
    "type": "{argument name=\"centerpiece type\" default=\"product\"}",
    "description": "{argument name=\"centerpiece description\" default=\"new-generation flagship headphones floating in the center of the frame, with a subtle glow at one third\"}",
    "scale": "{argument name=\"scale\" default=\"occupies 50% of the frame\"}"
  },
  "slogan": {
    "main": "{argument name=\"main slogan\" default=\"Hear what has never been heard\"}",
    "sub": "{argument name=\"sub slogan\" default=\"AURORA Pro · new-generation active noise cancellation\"}"
  },
  "logo_placement": {
    "position": "{argument name=\"logo position\" default=\"bottom-right\"}",
    "size": "Moderate, not overpowering the main visual"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"3:4 portrait\"}",
  "constraints": {
    "must_keep": [
      "Main visual as the visual anchor",
      "Slogan no more than 12 characters",
      "Brand logo must appear and be legible",
      "Strictly consistent palette"
    ],
    "avoid": [
      "Information density too high",
      "Extra brand elements appearing",
      "More than 2 typefaces",
      "Background color blending into the main visual"
    ]
  }
}
```

### Parameter Strategy

- Must ask: brand, slogan, main visual type, ratio
- Can default: palette, lighting, logo position
- Can randomize: background texture details

### Auto-Completion Strategy

- User gives brand + industry; tone chosen automatically (consumer electronics = futuristic, guochao = warm colors, retail = warm gray)
- Slogan defaults to 8-12 characters
- Logo defaults to bottom-right

## Variant 1: Person + Product Dual Subject

📝 Prompt

```json
{
  "type": "Person + product dual-subject poster",
  "centerpiece": {
    "type": "human + product",
    "human": "{argument name=\"human\" default=\"young East Asian woman, natural smile\"}",
    "product": "{argument name=\"product\" default=\"white serum bottle\"}",
    "composition": "person on the right, product at the left one third"
  },
  "constraints": {
    "must_feel": "Trust, quality, clear brand persona"
  }
}
```

## Variant 2: Typography-Only Main Poster

📝 Prompt

```json
{
  "type": "Typography-only brand main poster",
  "slogan": {
    "main": "{argument name=\"slogan\" default=\"We want to win, but we want to bring our partners along\"}"
  },
  "visual_tone": {
    "aesthetic": "minimalist, generous whitespace, type as the visual"
  },
  "constraints": {
    "must_feel": "Attitude, values, conviction"
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "Brand main poster auto-completion template",
  "mode": "auto-fill",
  "rule": "The user gives brand and milestone; tone, palette, slogan, and main visual are chosen automatically",
  "constraints": {
    "must_feel": "Ready to go live"
  }
}
```

## Pitfalls to Avoid

- Do not let the slogan exceed 12 characters
- Do not let the logo overpower the main visual
- Do not put multiple products on one poster
- Do not use more than 3 typefaces
- Do not let recognizable third-party brands appear in the background
