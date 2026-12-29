# 2×2 Marketing Banner Grid Template

This file generates visuals of "4 independent banners in one image, unified as a series design":

- Online education course series banners
- Training / enrollment banners
- Brand campaign multi-scene banners
- SNS / Moments four-piece ad set

Characteristics:

- 2×2 equal-size grid
- Each cell is an independent banner (with headline + visual + CTA)
- The 4 banners share a unified style but differ in content
- Each banner can be cropped and published separately

## Applicable scope

- Education / training banner series
- Brand SNS kit
- Campaign multi-scene ads
- A/B test candidate drafts

## When to use

- The user mentions "banner series / course banner / 4 ads"
- The user wants 4 consistently styled banners in one pass
- The user needs SNS placement assets

Do not use:

- One complete large banner (use `poster-and-campaigns/banner-hero.md`)
- Multi-panel narrative (use `storyboards-and-sequences/four-panel-comic.md`)
- Avatar grid (use `avatars-and-profile/character-grid-portrait.md`)

## Priority order for asking about missing information

1. Theme / business (education / e-commerce / brand campaign)
2. What each of the 4 banners promotes
3. Core character / prop per banner
4. Brand color / brand typeface
5. Whether logo / CTA are needed
6. Ratio (1:1 / 4:5 / 16:9 within each banner)

## Main template: 2×2 course / education banner kit

📖 Description

One whole image, 2×2 four independent banners; each banner promotes one course, sharing the brand colors and logo area.

📝 Prompt

```json
{
  "type": "2x2 course banner kit",
  "goal": "Generate a set of 4 consistently styled course banners, each crop-ready for SNS / official account header placement",
  "brand": {
    "name": "{argument name=\"brand name\" default=\"Starlight Academy\"}",
    "logo_position": "{argument name=\"logo position\" default=\"top-left corner of each banner\"}",
    "primary_color": "{argument name=\"primary color\" default=\"#FF6B35\"}",
    "secondary_color": "{argument name=\"secondary color\" default=\"#0F4C81\"}"
  },
  "layout": {
    "format": "2x2 grid",
    "panel_count": 4,
    "gap": "16px white divider",
    "panel_aspect_ratio": "{argument name=\"panel aspect\" default=\"4:5\"}",
    "overall_aspect_ratio": "1:1"
  },
  "panels": [
    {
      "position": "top-left",
      "course": "{argument name=\"course 1\" default=\"Kids' coding\"}",
      "headline": "{argument name=\"headline 1\" default=\"Scratch kids can learn at age 6\"}",
      "visual": "{argument name=\"visual 1\" default=\"cartoon boy typing at a screen\"}",
      "cta": "{argument name=\"cta 1\" default=\"Book a trial\"}"
    },
    {
      "position": "top-right",
      "course": "{argument name=\"course 2\" default=\"Kids' English\"}",
      "headline": "{argument name=\"headline 2\" default=\"Converse naturally with foreign teachers\"}",
      "visual": "{argument name=\"visual 2\" default=\"cartoon girl wearing headphones speaking English\"}",
      "cta": "{argument name=\"cta 2\" default=\"Claim a trial lesson\"}"
    },
    {
      "position": "bottom-left",
      "course": "{argument name=\"course 3\" default=\"Kids' math\"}",
      "headline": "{argument name=\"headline 3\" default=\"1v1 thinking training\"}",
      "visual": "{argument name=\"visual 3\" default=\"cartoon child solving problems on a whiteboard\"}",
      "cta": "{argument name=\"cta 3\" default=\"Get a diagnostic\"}"
    },
    {
      "position": "bottom-right",
      "course": "{argument name=\"course 4\" default=\"Kids' art\"}",
      "headline": "{argument name=\"headline 4\" default=\"One artwork a week\"}",
      "visual": "{argument name=\"visual 4\" default=\"cartoon child drawing\"}",
      "cta": "{argument name=\"cta 4\" default=\"Enroll online\"}"
    }
  ],
  "style": {
    "art_style": "{argument name=\"art style\" default=\"flat cartoon + rounded\"}",
    "typography": "rounded CJK face + English sans"
  },
  "constraints": {
    "must_keep": [
      "the 4 banners share the same brand color and logo style",
      "each banner also works standalone",
      "headline ≤ 12 characters per line",
      "uniform CTA button position"
    ],
    "avoid": [
      "style drift across the 4 banners",
      "too large a headline size difference",
      "inconsistent CTA wording",
      "cramming too many visual elements"
    ]
  }
}
```

### Parameter strategy

- Ask-first: brand name, 4 promotional contents
- Defaultable: brand color, style, layout
- Randomizable: specific look of each visual

### Auto-fill strategy

- When the user gives a brand + 4 products: automatically expand 4 headlines + visuals + CTAs
- Default 2×2 + 16px white divider
- CTA wording chosen automatically by business type

## Variant 1: e-commerce product banner kit

📝 Prompt

```json
{
  "type": "E-commerce product banner kit",
  "panels": [
    {"course": "New arrivals", "headline": "Limited-time debut", "cta": "Buy now"},
    {"course": "Bestseller", "headline": "TOP 1 hit", "cta": "View"},
    {"course": "Repurchase", "headline": "Loved by repeat customers", "cta": "Repurchase offer"},
    {"course": "Bundle", "headline": "Buy two, get one free", "cta": "Order now"}
  ],
  "constraints": {
    "must_feel": "e-commerce feel + conversion-oriented"
  }
}
```

## Variant 2: campaign multi-scene banner kit

📝 Prompt

```json
{
  "type": "Campaign multi-scene banner kit",
  "brand": {
    "name": "{argument name=\"event\" default=\"618 Big Sale\"}"
  },
  "panels": [
    {"headline": "Warm-up"},
    {"headline": "Open sale"},
    {"headline": "Hits"},
    {"headline": "Encore"}
  ],
  "constraints": {
    "must_feel": "unified campaign visual system"
  }
}
```

## Variant 3: auto-fill mode

📝 Prompt

```json
{
  "type": "2x2 banner auto-fill",
  "mode": "auto-fill",
  "rule": "Given a brand + one-line business description, decide the 4 banner themes + design automatically",
  "constraints": {
    "must_feel": "ready for direct placement"
  }
}
```

## Things to avoid

- Style drift across the 4 banners
- Inconsistent headline size / font
- Inconsistent CTA position
- Logo appearing in different positions
- More than 5 elements in a single banner
