# Headline Slogan / Title-Safe Poster Template

This file is used for posters "where the huge type itself is the main visual":

- Headline slogan (hyper-energetic Japanese promo)
- Type-first poster
- Slogan / claim-type banner
- Extreme typography exercise
- Text-driven movie poster feel

Characteristics:

- Type itself is the subject (huge size, 50%+ of canvas)
- Usually 3-7 characters + 1-2 lines of small text
- Strongly designed type (handwritten / retro print / grain / graffiti)
- Restrained background
- Emphasis on "readable at a glance"

## Applicable Scope

- Slogan / claim poster
- Event / big-sale key visual
- Type-first banner

## When to Use

- The user mentions "headline / slogan / hero text / type-first / text poster"
- The user wants "one sentence as the main image"
- The user wants Japanese / extreme typography style

Do not use:

- Poster with product (use `poster-and-campaigns/brand-poster.md`)
- Editorial magazine cover (use `poster-and-campaigns/editorial-cover.md`)
- Complex narrative (use `scenes-and-illustrations/concept-scene.md`)

## Priority Order for Missing Information

1. Main slogan (3-7 characters)
2. Subtitle / tagline
3. Style positioning (Japanese Showa / modern minimal / retro print / graffiti / grain)
4. 1-2 primary colors
5. Whether it includes small-text annotation / logo
6. Aspect ratio

## Main Template: Japanese High-Energy Headline Poster

📖 Description

One overall image, subject is the large slogan type itself + subtitle + small text + minimal graphic aids.

📝 Prompt

```json
{
  "type": "Japanese high-energy headline poster",
  "goal": "Generate a high-energy poster where the huge type itself is the main visual",
  "headline": {
    "text": "{argument name=\"headline\" default=\"Run Full Speed\"}",
    "language": "{argument name=\"language\" default=\"mixed Chinese / Japanese\"}",
    "size": "60%+ of canvas",
    "alignment": "{argument name=\"alignment\" default=\"centered\"}",
    "treatment": "{argument name=\"treatment\" default=\"overlaid grain + halftone dots + offset outline\"}"
  },
  "subheadline": {
    "text": "{argument name=\"subheadline\" default=\"GO ALL OUT 2026\"}",
    "size": "headline 1/4",
    "position": "{argument name=\"sub position\" default=\"centered below headline\"}"
  },
  "small_text": {
    "items": [
      "{argument name=\"small text 1\" default=\"4.24-5.24 SPECIAL CAMPAIGN\"}",
      "{argument name=\"small text 2\" default=\"X COLLECTIVE\"}"
    ],
    "position": "bottom corner"
  },
  "design": {
    "primary_color": "{argument name=\"primary color\" default=\"#FF2C2C vermilion red\"}",
    "background_color": "{argument name=\"background\" default=\"#F4EEDC beige\"}",
    "decoration": "{argument name=\"decoration\" default=\"4-5 simple geometric shapes (circle / triangle / short bold arrow), deliberate whitespace\"}",
    "typography_family": "{argument name=\"font family\" default=\"modern Japanese sans + one handwritten accent\"}"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"3:4\"}",
  "constraints": {
    "must_keep": [
      "slogan type must be readable at a glance",
      "type is the absolute main subject of the canvas",
      "colors ≤ 3",
      "font families ≤ 2"
    ],
    "avoid": [
      "slogan type too small, drowned by decoration",
      "more than 6 decorative shapes",
      "more than 3 typefaces",
      "typos"
    ]
  }
}
```

### Parameter Strategy

- Must ask: slogan, subtitle, style, primary color
- Can default: layout, decoration, fonts
- Can randomize: specific decorative shapes

### Auto-fill Strategy

- When the user gives a slogan + style keywords, auto-decide type treatment + colors + decoration
- Default Japanese high-energy = grain + halftone + offset
- Default 3:4

## Variant 1: Minimal Swiss-Typography Headline Poster

📝 Prompt

```json
{
  "type": "Minimal Swiss-typography headline poster",
  "headline": {
    "treatment": "no decoration + sans-serif + strict grid"
  },
  "design": {
    "primary_color": "pure black",
    "background_color": "pure white",
    "decoration": "none / one thin horizontal rule only"
  },
  "constraints": {
    "must_feel": "Swiss graphic / Minimal"
  }
}
```

## Variant 2: Retro Print Headline Poster

📝 Prompt

```json
{
  "type": "Retro print headline poster",
  "headline": {
    "treatment": "misregistration offset + ink bleed + slight grime"
  },
  "design": {
    "primary_color": "retro red",
    "background_color": "aged cream paper",
    "decoration": "retro print symbols"
  },
  "constraints": {
    "must_feel": "1960s letterpress"
  }
}
```

## Variant 3: Auto-fill Mode

📝 Prompt

```json
{
  "type": "Headline poster auto-fill",
  "mode": "auto-fill",
  "rule": "user gives one slogan; auto-decide style + colors + type treatment + decoration",
  "constraints": {
    "must_feel": "printable + readable at a glance"
  }
}
```

## Pitfalls to Avoid

- Do not make slogan type smaller than 40% of canvas
- Do not let decoration overpower the subject
- Do not introduce typos in the slogan (most severe)
- Do not use more than 2 font families
- Do not let background saturation exceed the main slogan
- Do not cram small text over 3 lines
