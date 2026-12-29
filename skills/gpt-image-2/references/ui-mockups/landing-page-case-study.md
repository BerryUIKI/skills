# Long-Page Landing Page / Case Study UI Mockup Template

This file is used to generate "a complete full-page SaaS / marketing / case study landing page UI mockup" — stitching multiple sections (hero / strategy / performance / social proof / CTA) top to bottom into one extra-long image.

Typical uses:

- SaaS product website homepage mockup
- Marketing case study long page (post-investment report / KPI review)
- Growth / agency business intro page
- Y Combinator style demo day project page
- Client proposal / investor deck web-rendered presentation

Characteristics (difference from existing UI templates):

| Template | Visual scope | Applicable scenarios |
|---|---|---|
| `chat-interface-scene.md` | single-screen chat interface | iMessage / WeChat / group chat |
| `social-interface-mockup.md` | single-screen social post detail | Twitter / Xiaohongshu / Weibo |
| `live-commerce-ui.md` | single-screen live UI overlay | Douyin / Taobao Live |
| `product-card-overlay.md` | single-screen hero / detail main image | e-commerce detail page main image |
| **This template** | **complete long page** (5-7 sections stitched vertically) | **SaaS / marketing long page / case study** |

## Applicable Scope

- SaaS landing page / product homepage
- Marketing case study long page
- Growth review report web version
- Investor / client proposal web mockup
- Agency business intro long page

## When to Use

- The user mentions "landing page / landing page / case study / full page / long page / website mockup"
- The user wants "complete top-to-bottom section structure" rather than a single-screen screenshot
- The client needs to see the complete marketing narrative "hero → data → timeline → social proof → CTA"

Do not use:

- Single-screen UI screenshot → use `chat-interface-scene` / `social-interface-mockup` / `live-commerce-ui`
- Hero section only → use `poster-and-campaigns/banner-hero.md`
- Real interactive HTML web page → should generate HTML code rather than an image

## Priority Order for Missing Information

1. Business type (SaaS / agency / course / case study / post-investment report)
2. Brand / main headline + one-line positioning
3. "Marketing case study" (show data + client logos) or "product homepage" (show features + screenshots)
4. Color tone (**dark + neon / pure white + strong accent / light beige business / glassmorphism**)
5. Core data that must appear (GMV / views / customer count / growth rate)
6. Whether to include client logo wall / testimonials / CTA form
7. Aspect ratio (**3:4 / 9:16 long screenshot / full desktop screenshot**)

## Main Template: Marketing Case Study Long-Page Mockup

📖 Description

One extra-long screenshot with 6-7 independent sections top to bottom; unified dark + neon accent overall; each section looks like a module that would appear on a real landing page.

📝 Prompt

```json
{
  "type": "UI/UX landing page mockup",
  "goal": "Generate a high-fidelity marketing case study long-page screenshot usable as proposal, post-investment report, or portfolio cover",
  "theme": "{argument name=\"theme\" default=\"dark mode, sleek modern aesthetic, glassmorphism, neon purple and blue glowing accents\"}",
  "viewport": {
    "width": "{argument name=\"viewport width\" default=\"desktop 1440px width\"}",
    "scroll_capture": "{argument name=\"capture style\" default=\"full-page screenshot, vertical scroll captured into one tall image\"}",
    "aspect_ratio": "{argument name=\"aspect ratio\" default=\"3:4 portrait long page\"}"
  },
  "header": {
    "logo": "{argument name=\"brand name\" default=\"goViralX\"}",
    "nav_items": ["Home", "Case Studies", "Pricing", "Contact"],
    "top_right_cta": "{argument name=\"top cta\" default=\"Login\"}",
    "top_right_tag": "{argument name=\"top right tag\" default=\"VIRAL CAMPAIGN CASE STUDY\"}"
  },
  "layout": {
    "section_count": 6,
    "section_separation": "subtle horizontal divider, 80-120px vertical breathing room",
    "sections": [
      {
        "name": "Hero",
        "position": "top",
        "headline": "{argument name=\"hero headline\" default=\"How We Created 10M+ Viral Impact\"}",
        "subheadline": "{argument name=\"hero subhead\" default=\"Trended across the web in 3 days, driving exponential growth for the brand\"}",
        "stats_row": {
          "count": 4,
          "labels": ["{argument name=\"stat label 1\" default=\"Total Views\"}", "{argument name=\"stat label 2\" default=\"Engagement Rate\"}", "{argument name=\"stat label 3\" default=\"Converted Leads\"}", "{argument name=\"stat label 4\" default=\"Execution Cycle\"}"],
          "values": ["{argument name=\"stat value 1\" default=\"10,240,000+\"}", "{argument name=\"stat value 2\" default=\"18.7%\"}", "{argument name=\"stat value 3\" default=\"3,200+\"}", "{argument name=\"stat value 4\" default=\"72 hours\"}"]
        },
        "visual": "{argument name=\"hero visual\" default=\"cinematic shot of a person in a hoodie looking at glowing digital screens and graphs, large play button overlay\"}"
      },
      {
        "name": "Strategy",
        "title": "{argument name=\"strategy title\" default=\"Our 3-Day Execution Strategy\"}",
        "layout_type": "vertical timeline",
        "steps_count": 3,
        "elements_per_step": ["timeline node circle", "step title", "3 bullet points", "video thumbnail with play button", "description box"],
        "step_titles": ["Day 1: Asset Production", "Day 2: Multi-Platform Launch", "Day 3: Amplification & PR"]
      },
      {
        "name": "Performance",
        "title": "{argument name=\"perf title\" default=\"Data-Driven Performance\"}",
        "left_column": {
          "stat_cards_count": 4,
          "values": ["10M+", "43%", "28,000+", "3,200+"],
          "labels": ["Total Views", "Engagement", "New Followers", "Leads"]
        },
        "right_column": {
          "charts_count": 2,
          "chart_1": "line graph showing 7-day growth peaking at Day 3, x-axis days 1-7, y-axis views, glowing line",
          "chart_2": "horizontal segmented bar chart showing platform distribution (TikTok 52%, Instagram 24%, X 15%, YouTube 9%)"
        }
      },
      {
        "name": "Keys to Success",
        "title": "{argument name=\"keys title\" default=\"The 3 Keys to Viral Success\"}",
        "cards_count": 3,
        "card_elements": ["glowing icon (fire / target / antenna)", "card title", "2-line description", "VIEW DETAIL link with arrow"]
      },
      {
        "name": "Social Proof",
        "title": "{argument name=\"sp title\" default=\"TRUSTED BY CREATORS & BRANDS\"}",
        "left_column": {
          "logos_count": 8,
          "grid": "2x4",
          "brands": ["{argument name=\"logo 1\" default=\"SHEIN\"}", "SHOPLINE", "Blueglass", "instacart", "lemon8", "mi", "CIDER", "bellroy"]
        },
        "right_column": {
          "testimonial_cards_count": 2,
          "elements": ["large quotation mark", "italic quote text", "author avatar circle", "author name + title (e.g. SaaS Founder, Growth Manager)"]
        }
      },
      {
        "name": "Call to Action",
        "title": "{argument name=\"cta title\" default=\"READY TO GO VIRAL?\"}",
        "interactive_elements": [
          "text input field with placeholder '{argument name=\"input placeholder\" default=\"Your work email\"}'",
          "glowing button with text '{argument name=\"call to action text\" default=\"Get a tailored growth plan ->\"}'"
        ],
        "visual": "{argument name=\"cta visual\" default=\"3D render of a rocket ship taking off with purple and blue flames\"}"
      }
    ]
  },
  "footer": {
    "logo": "{argument name=\"brand name\" default=\"goViralX\"}",
    "columns": ["Product", "Company", "Resources", "Legal"],
    "social_icons": ["X", "LinkedIn", "YouTube", "Instagram"],
    "copyright": "© 2026 {argument name=\"brand name\" default=\"goViralX\"}. All rights reserved."
  },
  "global_style": {
    "rendering": "production-quality web UI mockup, sharp pixel-perfect typography, realistic component spacing, modern web design",
    "typography": "modern sans-serif (Inter / Space Grotesk feel), strong size hierarchy across sections",
    "color_tone": "{argument name=\"color tone\" default=\"dark navy / charcoal background, neon purple + electric blue accents, white-90% body text\"}",
    "components": "rounded corners 12-16px, soft glassmorphism cards, subtle shadows, accent gradient buttons",
    "browser_chrome": "{argument name=\"chrome\" default=\"none, just the page itself\"}"
  },
  "constraints": {
    "must_keep": [
      "6 sections in clear top-to-bottom order, independently identifiable",
      "internal components of each section follow conventional web design (cards / grid / timeline / chart)",
      "data readable, type clear, sufficient contrast",
      "overall looks like a real scrollable web screenshot, not a PPT collage"
    ],
    "avoid": [
      "no visual separation between sections (easily blended together)",
      "charts drawn as sketches rather than real data visualizations",
      "brand names in the logo wall becoming unreadable",
      "CTA button color clashing with the page palette",
      "Hero taking 80%+ height (flattening the sections below)"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: brand name + business positioning, core data values, color tone
- **Can default**: nav items, footer columns, stat labels (recommended by business type)
- **Can randomize**: specific brands in the logo wall (match real existing brand names by industry), testimonial quote content

### Auto-fill Strategy

- Given only "marketing case study landing page", default dark + neon scheme + standard 6-section structure
- Given core data (e.g., "10M views in 3 days"), reverse-derive stat labels / charts / strategy timeline
- Client logos unspecified → generate 8 real existing brand names by industry (do not invent names)

## Variant 1: SaaS Product Homepage (Feature-Driven)

📝 Prompt

```json
{
  "type": "SaaS product homepage mockup",
  "section_count": 7,
  "sections": [
    "Hero (headline + subhead + CTA + dashboard screenshot)",
    "Logo Strip (8 customer logos)",
    "Feature Grid (3x2 = 6 features with icon + title + description)",
    "How It Works (3-step process)",
    "Product Screenshot Showcase (1 large dashboard image)",
    "Pricing (3 tiers comparison table)",
    "Testimonials + CTA"
  ],
  "theme": "{argument name=\"theme\" default=\"clean white + accent blue, modern startup\"}",
  "must_have": "1 prominent product UI screenshot embedded in Hero, 1 dashboard image in showcase section"
}
```

### When to Choose This Variant

- Building a SaaS product website rather than a case study
- Need to show "what the product looks like" (screenshot nested in screenshot)
- Need a pricing table

## Variant 2: Investor / Client Deck Web Version

📝 Prompt

```json
{
  "type": "investor / client pitch deck rendered as one long landing page",
  "section_count": 8,
  "sections": [
    "Hero (problem statement)",
    "Solution Overview",
    "Market Size (chart)",
    "Product Demo (screenshots)",
    "Traction (key metrics + growth chart)",
    "Team (4 avatars + roles)",
    "Roadmap (4 phases timeline)",
    "Ask + Contact"
  ],
  "theme": "professional, premium, slightly editorial, soft shadow + light grid background",
  "tone": "credible, ambitious, data-backed"
}
```

### When to Choose This Variant

- Founder needs a web version of the demo day pitch
- Convert a Keynote deck into a shareable web mockup
- Need all elements of a "traditional deck" (market / team / ask)

## Variant 3: Glassmorphism + Gradient (Popular 2026 Style)

📝 Prompt

```json
{
  "type": "glassmorphism landing page",
  "theme_override": {
    "background": "deep purple-to-pink gradient with floating blur orbs",
    "cards": "frosted glass effect (backdrop-blur 20px), 1px white border at 20% opacity",
    "accents": "neon green and hot pink glow",
    "typography": "ultra-bold sans-serif headlines, very thin weight body"
  },
  "section_count": 5,
  "sections": ["Hero", "Feature Cards 3x", "Stats", "Testimonials", "CTA"],
  "vibe": "Y2K x Apple Vision Pro x Linear.app"
}
```

### When to Choose This Variant

- Design-driven brand / AI tool / creative product
- Needs to trigger designer shares on SNS
- Client wants "visually stunning" rather than "corporate steady"

## Pitfalls to Avoid

- ❌ Unclear section separation → must have 80-120px whitespace + subtle color/background difference
- ❌ Charts as pure decoration (must look like real data curves)
- ❌ Forcing fake brand names in the logo wall (use real well-known brands or clearly mark "sample")
- ❌ CTA button color clashing with brand color → should be an accent version of the brand color
- ❌ Hero area too large, flattening later sections (hero ≤ 35% of total height)
- ❌ Only one font size across the page → must have ≥ 4 hierarchy levels (H1 / H2 / Body / Caption)
- ❌ Keeping placeholder text ("VIEW DETAIL") as-is → replace with real copy per business
- ❌ Wrong output ratio (e.g., 1:1 cannot fit the full long page; 3:4 / 9:16 recommended)
