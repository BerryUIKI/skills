# Chinese E-Commerce One-Page Full Sales Board Template

This file is used to generate a composite sales visual where "one very tall portrait image packs the e-commerce main image + detail page + selling points + usage steps + scenes + packaging info + TVC storyboard all into the same image".

Typical uses:

- Taobao / Tmall / JD detail-page main slot "one-image review before listing"
- Douyin / Kuaishou e-commerce detail-page vertical single image
- Recruitment proposal / client review one-image overview
- Seller's "master template" for a full set of new-product assets, later cut into main images / detail pages / video scripts
- Internal delivery of "a complete product marketing strategy" for cross-border e-commerce

Characteristics (how this differs from existing product-visuals templates):

| Template | Information density | Function |
|---|---|---|
| `white-background-product.md` (existing) | Low | Single product, multiple angles, pure white background |
| `premium-studio-product.md` (existing) | Medium | Premium studio commercial shoot |
| `lifestyle-product-scene.md` (existing) | Medium | Lifestyle scene |
| `packaging-showcase.md` (existing) | Medium | Gift box / packaging showcase |
| `exploded-view-poster.md` (existing) | High | Product exploded view + callouts |
| **This template** (new) | **Very high** | **5-7 sales modules + TVC storyboard table all in one image** |

**Key distinction**: this is not a "product visual poster" but a "design master board for detail page + main image + selling points + usage + scene + video script".

## Applicable Scenarios

- Chinese e-commerce detail-page full design master board
- New product launch one-image review draft
- Seller's all-scenario use: recruitment + review + internal handoff
- Food / beauty / daily-use / health categories (high information density by nature)
- Integrated "main image + detail page + video script" proposal

## When to Use

- The user mentions "detail page design / e-commerce main image + detail page together / one-image review / full sales board"
- The user wants a composite visual including usage steps + scenes + TVC storyboard
- Chinese e-commerce food / beauty / mother-baby / daily-use categories (naturally high density)

Do not use:

- Single-product white-background main image → use `white-background-product.md`
- Premium commercial shoot → use `premium-studio-product.md`
- TVC 9-panel storyboard only → use `storyboards-and-sequences/product-tvc-storyboard.md`
- Overseas e-commerce single image (low density) → use `product-card-overlay.md` or `banner-hero.md`

## Priority Order for Asking for Missing Information

1. Product category + brand + product name (must ask; the soul of the board)
2. Packaging appearance (outer box color / typeface / logo / contents)
3. Palette tone (dark luxury food / light fresh beauty / warm mother-baby / cool tech)
4. Core selling points that must appear (4-6, determines the middle feature panel content)
5. Usage / brewing steps (determines the HOW TO MAKE area)
6. Application scenario (breakfast / office / fitness / bedtime, pick 4)
7. Whether a bottom TVC storyboard table is needed (yes by default)

## Main Template: 5+1 Module E-Commerce One-Page Full Sales Board

📖 Description

A very tall portrait canvas divided into top / middle / lower + bottom storyboard table, four zones in total, containing 5 sales modules + 1 TVC storyboard band.

📝 Prompt

```json
{
  "type": "Chinese e-commerce product marketing board",
  "goal": "Generate a composite sales board containing main image / detail page / selling points / usage steps / scenes / portability / TVC storyboard, usable as detail page master / recruitment draft / seller internal asset",
  "product": {
    "category": "{argument name=\"product category\" default=\"instant grain powder drink\"}",
    "brand": "{argument name=\"brand\" default=\"Wugu Mofang\"}",
    "name": "{argument name=\"product name\" default=\"Walnut Sesame Black Bean Powder\"}",
    "packaging": "{argument name=\"packaging description\" default=\"matte black retail box with gold Chinese typography and a large swirling bowl graphic on the front, plus individual black sachets inside\"}",
    "net_weight": "{argument name=\"net weight\" default=\"320g (32g×10 sachets)\"}"
  },
  "style": {
    "overall": "{argument name=\"overall style\" default=\"premium dark food advertising layout\"}",
    "color_palette": ["black", "deep brown", "warm gold", "beige", "walnut brown"],
    "lighting": "dramatic studio lighting with glossy highlights and warm rim light",
    "mood": "{argument name=\"mood\" default=\"luxurious, nourishing, healthy, appetizing\"}"
  },
  "layout": {
    "format": "single tall composite board divided into 5 major sections plus a bottom storyboard table",
    "aspect_ratio": "{argument name=\"aspect ratio\" default=\"portrait, approximately 9:16\"}",
    "grid": "top area split into left main image and right detail page; middle area split into preparation guide and feature panel; lower area split into lifestyle scenarios and sachet carry section; bottom is a full-width tabular storyboard",
    "sections": [
      {
        "title": "Main image",
        "position": "top-left",
        "count": 8,
        "labels": [
          "{argument name=\"brand\" default=\"Wugu Mofang\"}",
          "{argument name=\"product name\" default=\"Walnut Sesame Black Bean Powder\"}",
          "32g×10 sachets, individually packaged",
          "{argument name=\"main keyword 1\" default=\"Five-black grains\"}",
          "{argument name=\"main keyword 2\" default=\"Rich and mellow\"}",
          "{argument name=\"main keyword 3\" default=\"Individual sachets\"}",
          "{argument name=\"main keyword 4\" default=\"Instant mix and drink\"}",
          "product box and drink cup hero composition"
        ]
      },
      {
        "title": "Details page",
        "position": "top-right",
        "count": 5,
        "labels": ["{argument name=\"ingredient 1\" default=\"black sesame\"}", "{argument name=\"ingredient 2\" default=\"black beans\"}", "{argument name=\"ingredient 3\" default=\"black rice\"}", "{argument name=\"ingredient 4\" default=\"walnut\"}", "{argument name=\"ingredient 5\" default=\"grain powder\"}"]
      },
      {
        "title": "{argument name=\"feature title\" default=\"Rich and Fine, Smooth and Delicious\"}",
        "position": "mid-right",
        "count": 4,
        "labels": [
          "{argument name=\"feature 1\" default=\"Instant mix, nutritious and tasty\"}",
          "{argument name=\"feature 2\" default=\"Fine powder\"}",
          "{argument name=\"feature 3\" default=\"Rich & Smooth\"}",
          "{argument name=\"feature 4\" default=\"Nutritious\"}"
        ]
      },
      {
        "title": "{argument name=\"how to title\" default=\"How to Make\"}",
        "position": "mid-left lower",
        "count": 3,
        "labels": [
          "{argument name=\"step 1\" default=\"1 Pour in one sachet of powder (32g)\"}",
          "{argument name=\"step 2\" default=\"2 Add 200ml hot water or milk\"}",
          "{argument name=\"step 3\" default=\"3 Stir evenly and enjoy\"}"
        ]
      },
      {
        "title": "{argument name=\"scenario title\" default=\"A Good Bowl of Grains, An Easy Good Life\"}",
        "position": "lower-left",
        "count": 4,
        "labels": [
          "{argument name=\"scenario 1\" default=\"Energizing breakfast\"}",
          "{argument name=\"scenario 2\" default=\"Afternoon office tea\"}",
          "{argument name=\"scenario 3\" default=\"Fitness meal replacement\"}",
          "{argument name=\"scenario 4\" default=\"Warm bedtime drink\"}"
        ]
      },
      {
        "title": "{argument name=\"convenience title\" default=\"Individual Sachets, Easy to Carry\"}",
        "position": "lower-right",
        "count": 3,
        "labels": ["Individual sachets, portable and hygienic", "Locks in freshness, moisture and oxidation resistant", "One sachet per cup, precise portion"]
      },
      {
        "title": "TVC video prompt + storyboard script",
        "position": "bottom full width",
        "count": 7,
        "labels": [
          "Shot 1 Opening - product reveal",
          "Shot 2 Ingredient close-up",
          "Shot 3 Pour powder into cup",
          "Shot 4 Brewing and stirring",
          "Shot 5 Drinking scene",
          "Shot 6 Product selling points",
          "Shot 7 Closing slogan"
        ]
      }
    ]
  },
  "scene_elements": {
    "ingredients": [
      { "name": "{argument name=\"ingredient 1\" default=\"black sesame\"}", "form": "small black seeds in a round bowl" },
      { "name": "{argument name=\"ingredient 2\" default=\"black beans\"}", "form": "glossy whole beans in a round bowl" },
      { "name": "{argument name=\"ingredient 3\" default=\"black rice\"}", "form": "dark long grains in a round bowl" },
      { "name": "{argument name=\"ingredient 4\" default=\"walnuts\"}", "form": "walnut halves in a round bowl" },
      { "name": "{argument name=\"ingredient 5\" default=\"grain powder\"}", "form": "light beige powder in a round bowl" }
    ],
    "serving": {
      "drink": "{argument name=\"drink description\" default=\"thick gray-brown sesame walnut bean beverage with smooth surface swirl\"}",
      "cup": "transparent glass cup with handle",
      "utensil": "metal spoon stirring or resting inside drink"
    },
    "supporting_props": ["walnuts on table", "scattered black beans", "grain stalks or wheat stems", "dark tabletop", "ingredient bowls", "open package showing 5 visible sachets"]
  },
  "text_treatment": {
    "headline_font": "bold elegant Chinese display type in metallic gold",
    "body_font": "clean sans serif Chinese with occasional English subtitles",
    "accent": "thin gold divider lines and circular ingredient frames"
  },
  "camera_and_composition": {
    "product_shots": "front-facing hero box, angled sachet display box, close-up beverage macro",
    "food_photography": "high-detail commercial food styling, shallow depth of field, crisp texture emphasis"
  },
  "quality": "ultra-detailed commercial design mockup, polished e-commerce key visual plus details page plus ad storyboard, 4K",
  "constraints": {
    "must_keep": [
      "All 5 sales modules + 1 TVC storyboard band appear and are recognizable",
      "Each module has its own subtitle + number or icon",
      "Packaging / product keeps a consistent appearance across modules",
      "Clear Chinese copy hierarchy: main title / subtitle / selling points"
    ],
    "avoid": [
      "Drawing the detail-page area as pure text (ingredient images / icons required)",
      "No visual boundaries between the 5 modules",
      "TVC storyboard band drawn as a text list rather than thumbnails + annotations",
      "All copy piled onto the main image area so it does not look like a main image",
      "Packaging color changing between areas"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: product brand + name, packaging description, 5 ingredient / component / selling-point keywords
- **Can default**: overall style (automatic by category), scenario / step / feature copy (category-standard phrasing)
- **Can randomize**: supporting prop details, concrete copy for the 7 TVC shots

### Auto-Completion Strategy

- User only says "make a full one-image e-commerce detail page for XX" → default to dark / light / warm palette by food / beauty / mother-baby category
- 5 ingredients unspecified → list by product category automatically (e.g., milk powder → 5 milk sources; skincare → 5 ingredients; fitness meal replacement → 5 grains)
- TVC shots unspecified → use the template's standard 7-shot structure

## Variant 1: Light Fresh Beauty / Skincare Board (Style Swap)

📝 Prompt

```json
{
  "type": "Chinese e-commerce skincare product marketing board",
  "style_override": {
    "overall": "clean light premium beauty layout",
    "color_palette": ["off-white", "soft beige", "rose gold", "pastel pink", "champagne"],
    "lighting": "bright airy soft daylight with subtle highlights",
    "mood": "fresh, clean, hydrating, premium"
  },
  "section_replacements": {
    "ingredients_section": "5 active ingredient icons (hyaluronic acid / niacinamide / ceramide / retinol / VC)",
    "feature_section": "4 efficacy claims (moisturizing / brightening / anti-wrinkle / repair)",
    "scenario_section": "4 use moments (morning / commute / before makeup / nighttime repair)",
    "how_to_section": "3-step routine (cleanse → apply → massage)"
  }
}
```

### When to Choose This Variant

- Beauty / skincare / personal care categories
- Client wants "Japanese fresh / Korean healing" style
- No need for the dark + gold luxury feel of food boards

## Variant 2: Mother-Baby / Child / Warm Color Palette

📝 Prompt

```json
{
  "type": "Chinese e-commerce baby/child product marketing board",
  "style_override": {
    "overall": "warm friendly child-safe layout with rounded corners and soft illustrations",
    "color_palette": ["cream", "soft yellow", "baby blue", "pastel pink", "wood brown"],
    "lighting": "warm natural daylight, gentle shadows",
    "mood": "safe, gentle, healthy, trustworthy"
  },
  "extra_section": {
    "title": "Mom's peace of mind / safety certifications",
    "elements": ["EU certification", "No additives", "0 preservatives", "Baby-safe"]
  }
}
```

### When to Choose This Variant

- Mother-baby / child / maternity categories
- Must emphasize "safety / certification / no additives"
- Warm colors + rounded visuals

## Variant 3: 3C / Digital / Tool Category (Less Text, More Technical Specs)

📝 Prompt

```json
{
  "type": "Chinese e-commerce 3C / digital product marketing board",
  "style_override": {
    "overall": "tech minimal dark layout with neon accents",
    "color_palette": ["matte black", "graphite", "cyan", "white"],
    "mood": "high-tech, precise, professional"
  },
  "section_replacements": {
    "ingredients_section": "spec table (CPU / RAM / Battery / Connectivity / Weight)",
    "feature_section": "4 tech feature pills with icons",
    "scenario_section": "4 user scenarios (office / business trip / creation / gaming)",
    "how_to_section": "skip; replace with 6 product angle close-ups"
  }
}
```

### When to Choose This Variant

- Digital / tool / electronics
- Client wants "less sentiment, more specs, strong tech feel"

## Pitfalls to Avoid

- ❌ Cramming all 5+1 modules into a 1:1 square → a tall 9:16 / 3:4 image is required
- ❌ Main image area filled with text → the main image is the main image; text belongs in the selling-point area
- ❌ No visual boundaries between modules (lines / color blocks / whitespace) → the whole image turns into a mush
- ❌ TVC storyboard band as a plain text list → 7 thumbnail previews + numbers + titles required
- ❌ Packaging / product changing color / typeface between modules → consistency is the lifeline of this board type
- ❌ 6+ main colors → keep to 3-4 main colors + 1 accent
- ❌ 4+ typefaces across the whole image → title + body + 1 handwritten accent is enough
- ❌ Letting the model "invent 5 ingredients" when your product has specific components → list them explicitly in the prompt
