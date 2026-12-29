# Web Banner / Hero Template

This file is used to generate "website top hero area / app banner / ad creative" visuals:

- Website homepage hero
- Landing page banner
- App top event banner
- Email marketing banner
- Feed ad creative

Characteristics:

- Landscape ratio (16:9 / 21:9 / 3:1)
- One strong claim
- CTA area reserved
- Safe whitespace (avoid cropping key elements)

## Applicable Scenarios

- Web hero
- Landing page hero
- App banner
- Email banner
- Ad creative

## When to Use

- The user mentions "banner / hero / landing page main image / top image"
- A landscape composition + CTA area is needed

Do not use:

- Portrait / square main poster (use `brand-poster.md`)
- Campaign KV series (use `campaign-kv.md`)
- Magazine cover (use `editorial-cover.md`)

## Priority Order for Asking for Missing Information

1. Use (web hero / app banner / email)
2. Theme / claim
3. Main visual
4. CTA copy + color
5. Brand color
6. Ratio

## Main Template: Web Hero Banner

📖 Description

Landscape composition overall; left side has headline + subhead + CTA, right side the main visual, safe whitespace at the bottom.

📝 Prompt

```json
{
  "type": "Web hero banner",
  "goal": "Generate a landscape banner ready for product website / marketing landing page hero area",
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"16:9\"}",
  "layout": {
    "left_column": {
      "headline": "{argument name=\"headline\" default=\"Redefine your work rhythm\"}",
      "subhead": "{argument name=\"subhead\" default=\"AURORA Pro · let AI handle 80% of the trivial tasks for you\"}",
      "cta": {
        "text": "{argument name=\"cta text\" default=\"Free trial\"}",
        "color": "{argument name=\"cta color\" default=\"primary brand color\"}",
        "secondary": "{argument name=\"secondary cta\" default=\"Learn more\"}"
      }
    },
    "right_column": {
      "centerpiece": "{argument name=\"hero visual\" default=\"product screenshot + slight 3D perspective + highlights\"}",
      "scale": "{argument name=\"hero scale\" default=\"occupies 80% of the right side\"}"
    }
  },
  "background": {
    "type": "{argument name=\"background type\" default=\"light gradient\"}",
    "decoration": "{argument name=\"decoration\" default=\"subtle noise + very faint geometric shapes\"}"
  },
  "brand": {
    "logo_position": "top-left",
    "navigation_hint": "{argument name=\"nav hint\" default=\"top navigation bar already exists; do not draw one in the banner\"}"
  },
  "safe_area": {
    "rule": "Reserve 10% whitespace at the bottom + 5% on the right to avoid cropping",
    "mobile_consideration": "{argument name=\"mobile aware\" default=\"true\"}"
  },
  "constraints": {
    "must_keep": [
      "Headline largest font size",
      "CTA must feel clickable (clear button shape)",
      "Main visual on the right, within the safe area",
      "Strictly unified palette"
    ],
    "avoid": [
      "Headline overlapping the main visual",
      "CTA color with too-low contrast against the background",
      "Information density too high",
      "Main visual spanning the whole canvas with no claim space"
    ]
  }
}
```

### Parameter Strategy

- Must ask: headline, CTA, main visual, ratio
- Can default: background, subhead, safe area
- Can randomize: decorative geometric shapes

### Auto-Completion Strategy

- When the user gives a product name: automatically generate one headline + one subhead + one CTA
- CTA defaults to a primary brand-color button + a gray secondary button
- Main visual chosen automatically by industry (SaaS = screenshot, consumer = product, service = person)

## Variant 1: Full-Bleed Background Image + Overlay Copy

📝 Prompt

```json
{
  "type": "Full-screen background image hero",
  "background": {
    "type": "full-image background",
    "description": "{argument name=\"background image\" default=\"morning work desk, soft light\"}"
  },
  "layout": {
    "left_column": {
      "headline": "{argument name=\"headline\" default=\"AI gives you 30 extra minutes each morning\"}",
      "cta": "Try now"
    }
  },
  "constraints": {
    "must_feel": "Atmosphere, lifestyle, brand spirit"
  }
}
```

## Variant 2: Long Wide Banner (21:9 / 3:1)

📝 Prompt

```json
{
  "type": "Ultra-wide banner",
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"21:9\"}",
  "layout": {
    "left_column": { "headline": "Limited time 20% off · only 7 days" },
    "right_column": { "centerpiece": "countdown numbers + small product image" }
  },
  "constraints": {
    "must_feel": "Promotional, urgent, strong CTA"
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "Banner / hero auto-completion template",
  "mode": "auto-fill",
  "rule": "The user gives product + theme + ratio; headline / CTA / main visual / safe area are generated automatically",
  "constraints": {
    "must_feel": "Ready to go live on web / app"
  }
}
```

## Pitfalls to Avoid

- Do not let the headline and main visual block each other
- Do not let CTA color contrast against the background fall below 4.5:1
- Do not pack more than 3 lines of body text onto the banner
- Do not ignore safe whitespace (mobile cropping will break it)
- Do not turn the banner landscape composition into a pure image (a claim is required)
