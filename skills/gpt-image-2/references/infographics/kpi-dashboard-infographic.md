# KPI Dashboard-Style Infographic Template

This file is used to generate "KPI / dashboard / data review" infographics:

- Annual / quarterly / monthly data review graphics
- Product key-metric overview
- Personal annual retrospective (books read / km run / movies watched)
- Team performance board
- Key pages of an annual report
- Data-visualized summary of "what I did over X years"

Characteristics:

- Plenty of numbers + progress bars + mini charts + icons
- A combination of multiple independent "metric cards"
- Primary metrics in oversized type
- Visually like a "data visualization dashboard", with a strong data feel

## Applicable Scenarios

- Annual / quarterly / monthly reviews
- Personal retrospectives / data summaries
- Product / business KPI overviews
- Key pages of annual reports
- User Wrapped (Spotify Wrapped style)

## When to Use

- The user mentions "KPI / dashboard / dashboard / annual review / wrapped / data summary / retrospective"
- The user wants a visual that "feels data-driven, like a SaaS backend, like Wrapped"
- The user has real numbers to display

Do not use:

- The user wants "varied bento-grid content" (use `infographics/bento-grid-infographic.md`)
- The user wants a "serious publication-grade data chart" (use `academic-figures/publication-chart.md`)
- The user wants a "business report slide" (use `slides-and-visual-docs/visual-report-page.md`)
- The user wants a "brand identity system board" (use `branding-and-packaging/brand-identity-board.md`)

## Priority Order for Asking for Missing Information

1. Topic + time range (e.g., "2025 reading retrospective / Q3 business overview / monthly running data")
2. Primary metrics (1-3 biggest numbers, e.g., "read 47 books", "revenue ¥12M", "ran 612 km")
3. Secondary metrics (4-8, e.g., "most-read genre", "fastest lap", "busiest month")
4. Whether trend charts / rankings / proportion charts are needed (which data naturally suits visualization)
5. Palette (tech dark / warm summary / Spotify Wrapped gradient / minimal white background)
6. Aspect ratio (Xiaohongshu 3:4 / Official Account 16:9 / 1:1)

## Main Template: KPI Dashboard Infographic

📖 Description

The whole image is divided into multiple metric cards. At the top are the "primary metrics" (oversized numbers); below are arranged secondary metric cards (number + progress ring / mini chart / ranking / trend line). The overall look is a carefully designed data snapshot.

📝 Prompt

```json
{
  "type": "KPI dashboard infographic",
  "goal": "Present a set of numbers as a data-visualized dashboard, so the reader grasps the scale and distribution of the data at a glance",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"3:4 portrait\"}",
    "background": "{argument name=\"background\" default=\"deep ink #0F172A gradient to #1E293B (dark mode)\"}",
    "alt_background_light": "warm cream #F8F5EE (if the user prefers light)"
  },
  "header": {
    "main_title": "{argument name=\"main_title\" default=\"2025 Reading Retrospective\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"Completed / in progress / abandoned, all in one view\"}",
    "period": "{argument name=\"period\" default=\"2025.01 - 2025.12\"}"
  },
  "palette": {
    "primary_text": "{argument name=\"primary_text\" default=\"#F1F5F9\"}",
    "accent_main": "{argument name=\"accent_main\" default=\"cyan #22D3EE\"}",
    "accent_secondary": "{argument name=\"accent_secondary\" default=\"violet #A78BFA\"}",
    "accent_alert": "{argument name=\"accent_alert\" default=\"rose #FB7185\"}",
    "rule": "Limit to 4 main colors; accents used to highlight key numbers"
  },
  "hero_metrics": {
    "count": "{argument name=\"hero_count\" default=\"3\"}",
    "rule": "1-3 primary metric cards at the top, each with an oversized number + short label + year-over-year change arrow",
    "examples": [
      { "value": "47", "label": "books completed", "delta": "↑ +12 vs 2024" },
      { "value": "23,140", "label": "total pages", "delta": "↑ +28%" },
      { "value": "8.2", "label": "average rating", "delta": "↓ -0.1" }
    ]
  },
  "sub_metrics": {
    "count": "{argument name=\"sub_count\" default=\"6\"}",
    "card_types_to_use": [
      "progress_ring  — ring progress chart, center number + label (suitable for \"goal completion 78%\")",
      "bar_mini       — mini horizontal bars, ranking multiple entities (suitable for \"TOP 5 most-read genres\")",
      "trend_line     — mini line chart, trend over time (suitable for \"monthly reading trend\")",
      "donut_split    — proportion pie, 2-4 segments (suitable for \"e-book vs paperback ratio\")",
      "big_number_card — single large number + label (suitable for \"fastest finish: 3 days\")",
      "ranked_list    — numbered list, 3-5 items (suitable for \"TOP 3 highest-rated books\")"
    ],
    "rule": "Every card has: card title (small) + main visual (chart) + brief data note (≤1 line)",
    "examples": [
      { "type": "ranked_list", "title": "TOP 3 highest-rated", "items": ["Book ... 9.5", "Book ... 9.3", "Book ... 9.1"] },
      { "type": "donut_split", "title": "Paperback vs e-book", "values": "60% / 40%" },
      { "type": "trend_line", "title": "Monthly reading", "delta": "peak: 7 books in August" },
      { "type": "progress_ring", "title": "Annual goal", "value": "94% (47/50)" },
      { "type": "bar_mini", "title": "TOP 5 genres", "items": "Science / Fiction / History / Business / Philosophy" },
      { "type": "big_number_card", "title": "Fastest book finish", "value": "3 days" }
    ]
  },
  "layout": {
    "structure": "Top row of hero_metrics → middle sub_metrics grid (2 columns × 3 rows or 3 columns × 2 rows) → bottom footer bar",
    "card_styling": "Rounded corners 16-24px, semi-transparent dark fill + 1px light border, ample internal padding, clear text hierarchy"
  },
  "footer": {
    "tagline": "{argument name=\"footer_tagline\" default=\"Keep going next year 📚\"}",
    "credit": "{argument name=\"credit\" default=\"@your_handle · made with gpt-image-2\"}"
  },
  "constraints": {
    "must_keep": [
      "Numbers must be truly legible (large type, strong contrast)",
      "Every card carries a data visualization; no pure-text cards",
      "Colors map clearly: accent_main for key numbers, alert only for negative / abnormal values",
      "Fixed gaps between cards, uniform rounded corners",
      "At least one card uses a trend_line or progress_ring (conveying a sense of change)"
    ],
    "avoid": [
      "Numbers too small to read",
      "Cards with text only (loses the dashboard feel)",
      "More than 5 colors (looks like a rainbow, not a dashboard)",
      "Disguising fabricated precise data (e.g., fake exact coordinates) → mark it as illustrative",
      "Turning the dashboard into a pure table",
      "Using Comic Sans / handwritten typefaces (loses the data feel)"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: `hero_metrics` (specific number + label for at least one primary metric), number of `sub_metrics`, color preference (dark / light)
- **Can default**: `aspect_ratio` (3:4), `palette` (cyan + violet dark), card corner radius / spacing
- **Can randomize**: which chart type each sub-card uses (if unspecified by the user)

### Auto-Completion Strategy

- When the user only gives a topic and a few numbers → automatically assemble a reasonable mix of card types, ensuring at least one trend, one ranked_list, and one progress_ring
- User says "Spotify Wrapped style" → switch to vivid gradient background (pink-purple-orange), bolder type
- User says "serious annual report version" → switch to light background + mono palette, change typeface to Inter, remove emojis
- User says "personal retrospective" → add a footer credit, use warm accents, optional cute emoji

## Variant 1: Spotify Wrapped Style

```json
{
  "type": "Wrapped-style KPI dashboard",
  "modify": {
    "background": "vivid gradient (purple-red → blue-purple → orange)",
    "typography": "extreme bold display font, slogan-style",
    "hero_metrics": "Numbers oversized to fill the screen width; only one primary metric per page",
    "vibe": "like a music player's year-end summary: rhythmic, strongly emotional"
  }
}
```

Suitable for: personal annual summaries, brand Wrapped campaigns, year-end social graphics.

## Variant 2: Business / Serious Dashboard Version

```json
{
  "type": "Business KPI dashboard infographic",
  "modify": {
    "background": "pure white #FFFFFF or very light gray #F8FAFC",
    "palette": "primary text dark gray #0F172A, single deep-blue accent #1E40AF",
    "typography": "Inter / Söhne, highly restrained",
    "vibe": "investor deck / annual report / quarterly report"
  }
}
```

Suitable for: company annual reports, quarterly business reviews, investor briefings.

## Variant 3: Vintage / Newspaper Style Data Review

```json
{
  "type": "Vintage newspaper-style KPI infographic",
  "modify": {
    "background": "warm aged paper",
    "palette": "black + red + beige, three colors",
    "typography": "serif title (Playfair / Bodoni) + monospace numerals",
    "vibe": "like a data special feature page in The Economist / Wall Street Journal"
  }
}
```

Suitable for: media annual data specials, vintage-style content, serious readers.

## Pitfalls to Avoid

- Data all in text → defeats the dashboard's visualization purpose
- No gaps between cards → independence cannot be seen
- More than 5 main colors → looks like a rainbow board, not a dashboard
- Using handwritten typefaces such as Comic Sans → data credibility drops to zero
- Faking precision (fabricating true X/Y axis scale values) → misleading
- Cards packed with empty content (just one big number + one label) → excessive whitespace
- No hero metric (every card the same size) → loses the visual center of gravity
