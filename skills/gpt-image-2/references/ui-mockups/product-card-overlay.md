# Product Card Overlay Mockup Template

This file is used to generate e-commerce mockups "built on a person / scene photo with product cards / marketing UI elements overlaid".

Difference from `live-commerce-ui.md`:

- `live-commerce-ui.md`: Simulates a livestream platform interface, emphasizing chat area / gift area / platform UI
- This template: leans toward "product + model / product + scene + selling-point card" product marketing visuals, closer to a landing page hero or e-commerce detail page main image

## Applicable Scope

- E-commerce detail page main image mockup
- Landing page hero section
- Moments / official account illustration with product card
- Single-image ad: person + product card + selling-point badge
- Model holding product + info card overlay

## When to Use

- The user wants "one image that explains what the product is / its selling points / its price"
- The user mentions "detail page main image / ad creative / hero image / landing page mockup"
- The user wants both a real-person visual and an e-commerce information layer

Do not use:

- Real livestream room screenshot (use `live-commerce-ui.md`)
- Pure white-background product photo (use `product-visuals/white-background-product.md`)

## Priority Order for Missing Information

1. What the product is (name + category)
2. Subject source: real model photo, model description, abstract "no-person" scene
3. Whether to show price / selling points / badges
4. Style: Japanese minimal / geek tech / warm lifestyle / premium studio / street fashion
5. Main color palette
6. Copy language: Chinese / English / Japanese / bilingual

## Main Template: Person + Product Card + Selling-Point Overlay

📖 Description

Generate an e-commerce landing page hero visual with a stable structure: copy on the left + product in the center + model / scene on the right.

📝 Prompt

```json
{
  "type": "e-commerce landing page hero product card overlay mockup",
  "goal": "Generate an image ready to use as an e-commerce detail page main visual or marketing landing page hero, covering the four elements: person, product, selling points, price info",
  "brand": {
    "name": "{argument name=\"brand name\" default=\"DERMA CALM\"}",
    "subtext": "{argument name=\"brand subtext\" default=\"Formulated for sensitive skin\"}"
  },
  "color_palette": {
    "base": "{argument name=\"base color\" default=\"white\"}",
    "primary": "{argument name=\"primary color\" default=\"deep blue\"}",
    "accent": "{argument name=\"accent color\" default=\"light blue\"}"
  },
  "layout": {
    "header": {
      "logo": "brand name on the left + subtitle",
      "navigation_links": "{argument name=\"nav links\" default=\"ABOUT, PRODUCT, FEATURE, INGREDIENT, VOICE, Q&A\"}",
      "cta_buttons": "{argument name=\"cta buttons\" default=\"My Page, Buy Now\"}"
    },
    "hero": {
      "left_column": {
        "headline": "{argument name=\"main headline\" default=\"Gentle care safe for daily use even on sensitive skin\"}",
        "subtext": "{argument name=\"sub headline\" default=\"low irritation · long-lasting moisture · fragrance-free · alcohol-free\"}",
        "buttons": ["Buy Now", "Learn More"]
      },
      "center_column": {
        "product": "{argument name=\"product description\" default=\"white pump bottle, bottle printed with 'Moisture Barrier Serum'\"}",
        "props": [
          "close-up of white lotion-textured droplet",
          "round 'dermatologist-supervised' badge"
        ]
      },
      "right_column": {
        "subject": "{argument name=\"model description\" default=\"young East Asian woman, translucent skin, fingers lightly touching cheek\"}",
        "background": "{argument name=\"background\" default=\"blurred lab glassware background, bright and clean\"}"
      }
    },
    "bottom_features_panel": {
      "left_cards": {
        "count": "{argument name=\"left feature count\" default=\"3\"}",
        "items": [
          "{argument name=\"feature 1\" default=\"95% of users give 5-star reviews\"}",
          "{argument name=\"feature 2\" default=\"low-irritation formula, shield icon\"}",
          "{argument name=\"feature 3\" default=\"water-drop icon + barrier repair\"}"
        ]
      },
      "right_badges": {
        "count": 3,
        "items": ["fragrance-free", "alcohol-free", "sensitive-skin tested"]
      },
      "footer": "small disclaimer at the bottom"
    }
  },
  "style": {
    "rendering": "clean, clinical, commercial-grade rendering, looks like a real landing page screenshot",
    "consistency": "palette strictly follows base / primary / accent three colors"
  },
  "constraints": {
    "must_keep": [
      "three-column structure clear",
      "product at visual center",
      "copy consistent with product",
      "badges must not be larger than the logo"
    ],
    "avoid": [
      "extremely crowded layout",
      "model pose looking unnatural",
      "extra vivid colors in the palette"
    ]
  }
}
```

### Parameter Strategy

- Must ask: product name, brand name, model direction, primary color
- Can default: nav copy, button copy, badge copy
- Can randomize: small disclaimer, specific selling-point wording

### Auto-fill Strategy

- If no brand given, generate a concise English brand name + Chinese subtitle
- If model direction unspecified, default to target user persona (skincare -> young women / men's skincare -> young men / digital -> urban youth)
- Selling points must be 3, non-repeating, non-empty

## Variant 1: Dark Tech Product Landing Page

📝 Prompt

```json
{
  "type": "dark tech brand landing page hero mockup",
  "theme": "{argument name=\"theme\" default=\"men's skincare / digital hardware\"}",
  "color_palette": ["deep navy", "white", "blue gradient"],
  "header": {
    "logo": "{argument name=\"brand name\" default=\"NEX SKIN\"}",
    "navigation": ["HOME", "PRODUCT", "ABOUT", "FEATURE", "FAQ"],
    "cta_button": "Start Now >"
  },
  "hero": {
    "left_column": {
      "headline": "{argument name=\"main headline\" default=\"Freshness starts with daily care\"}",
      "sub_headline": "Men's skin needs simplicity most",
      "feature_highlights": [
        "Oil control: regulates sebum",
        "Moisture: long-lasting hydration",
        "One bottle: toner + serum + lotion"
      ]
    },
    "center_image": {
      "subject": "{argument name=\"model\" default=\"fresh, capable young Asian man\"}",
      "pose": "hand resting on chin, thinking"
    },
    "right_column": {
      "product_shot": "{argument name=\"product\" default=\"tall slim deep-blue bottle with water droplets\"}"
    }
  },
  "bottom_stats_bar": {
    "items": [
      "1.2M bottles sold",
      "Satisfaction 92.1%",
      "Repurchase rate 85.3%"
    ]
  },
  "constraints": {
    "must_feel": "solid, professional, trustworthy"
  }
}
```

## Variant 2: Four-Grid Person + Product Card Collection

Suitable for one image covering multiple audiences / scenes.

📝 Prompt

```json
{
  "type": "four-grid person-product card collection mockup",
  "layout": "2x2 grid, each cell independent person + independent product card",
  "quadrants": [
    {
      "position": "top-left",
      "industry": "skincare",
      "subject": "Asian woman lightly touching cheek",
      "product": "white pump bottle",
      "headline": "{argument name=\"q1 headline\" default=\"Bare Skin Awakens\"}"
    },
    {
      "position": "top-right",
      "industry": "F&B",
      "subject": "close-up of spaghetti bolognese",
      "product": "restaurant logo + limited launch mark",
      "headline": "{argument name=\"q2 headline\" default=\"This Bowl, Event-Level\"}"
    },
    {
      "position": "bottom-left",
      "industry": "travel",
      "subject": "backpacking woman facing a mountain lake",
      "product": "travel brand + discount banner",
      "headline": "{argument name=\"q3 headline\" default=\"Set Off, Set Yourself Free\"}"
    },
    {
      "position": "bottom-right",
      "industry": "SaaS app",
      "subject": "phone showing task management app interface",
      "product": "app brand + 7-day free trial",
      "headline": "{argument name=\"q4 headline\" default=\"Make Task Management Simpler\"}"
    }
  ],
  "constraints": {
    "must_feel": "looks like output from one brand matrix or one ad campaign"
  }
}
```

## Variant 3: Auto-fill Mode

For when the user only says "make an e-commerce landing page main image".

📝 Prompt

```json
{
  "type": "Landing page product card overlay auto-fill template",
  "mode": "auto-fill",
  "rule": "based on the main template, auto-fill brand name, copy, model direction, while keeping all four elements: brand, person, product, selling points",
  "constraints": {
    "must_feel": "real e-commerce ad creative",
    "avoid": "looks like a PPT"
  }
}
```

## Pitfalls to Avoid

- Do not over-exaggerate expressions or fake smiles (immediately breaks credibility)
- Selling-point badges ≤ 3-4; more becomes ad noise
- Copy color must not be too close to the base image, otherwise unreadable
- The product must have clear key light in frame, must not be blurred along with the model
- Do not let Chinese + English + Japanese occupy equal size at once; there must be a dominant language
