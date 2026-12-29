# Comparison Infographic Template

This file is used to generate "binary / multi-party comparison" infographics:

- A vs B two-column comparison (products / concepts / methods)
- Three-way comparison (e.g., three solutions / three tiers)
- Multi-dimensional evaluation comparison (multiple products × multiple dimensions)
- Pros and cons / advantages and disadvantages / pros-and-cons comparison
- "Traditional approach vs new approach" explainer graphics
- Price tier comparison graphics

Characteristics:

- Visual left-right / multi-column split, strictly aligned
- Each column has a clear column header (role / name / large image)
- Each row is one comparison dimension
- Obvious differentiation via ✓ ✗, color, ratings, and other means
- At a glance you can tell "who wins"

## Applicable Scenarios

- Product vs product comparison graphics
- Method / solution / school-of-thought comparison graphics
- Plan tier comparison graphics
- Pros and cons comparison graphics
- "Misconception vs correct answer" explainers

## When to Use

- The user mentions "compare / comparison / vs / pk / pros and cons / advantages and disadvantages / two columns / multi-column comparison / plan / tier"
- The reader should be able to tell at a glance "which suits them better"
- The user wants a visual sense of "showdown / choice"

Do not use:

- The user wants "steps / a process" (use `infographics/step-by-step-infographic.md`)
- The user wants "bento grid high-density information" (use `infographics/bento-grid-infographic.md`)
- The user wants "a single-slide explanation" (use `slides-and-visual-docs/`)
- The user wants a "real engineering comparison table / spec sheet" as a pure table graphic (use `academic-figures/qualitative-comparison-grid.md`)

## Priority Order for Asking for Missing Information

1. Number of compared objects (2 / 3 / 4)
2. Name of each object
3. Number of comparison dimensions (4-7 recommended, e.g., price, performance, ease of use, extensibility, ecosystem, learning curve)
4. The specific difference of each object under each dimension
5. Whether a clear "winner marker" is needed (crown / TOP 1 badge)
6. Palette tone (neutral / warm / tech / black and white)
7. Aspect ratio (Xiaohongshu 3:4 / Official Account 16:9 / 1:1)

## Main Template: Two-Column Comparison Infographic

📖 Description

The whole image splits into left and right columns. The column headers are the two compared objects (with logo / avatar / large image), followed by 4-7 comparison rows. Each row expresses the difference with an icon + short text + color / ✓✗, and a one-sentence conclusion sits at the bottom.

📝 Prompt

```json
{
  "type": "Two-column comparison infographic",
  "goal": "Generate a comparison graphic where the reader can tell at a glance which suits them better",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"3:4 portrait\"}",
    "background": "{argument name=\"background\" default=\"warm off-white #F8F6F2\"}",
    "split_line": "{argument name=\"split_line\" default=\"a thin divider line in the center / or a VS showdown mark\"}"
  },
  "header": {
    "main_title": "{argument name=\"main_title\" default=\"React vs Vue: Which to Choose? Practical Comparison for 2026\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"7 dimensions to help you decide\"}"
  },
  "columns": [
    {
      "id": "left",
      "name": "{argument name=\"left_name\" default=\"React\"}",
      "color_theme": "{argument name=\"left_color\" default=\"cyan #61DAFB + dark gray\"}",
      "header_visual": "{argument name=\"left_visual\" default=\"React logo (large size + light-background card)\"}",
      "tagline": "{argument name=\"left_tagline\" default=\"Flexible, strong ecosystem, large community\"}"
    },
    {
      "id": "right",
      "name": "{argument name=\"right_name\" default=\"Vue\"}",
      "color_theme": "{argument name=\"right_color\" default=\"emerald #41B883 + dark gray\"}",
      "header_visual": "{argument name=\"right_visual\" default=\"Vue logo (large size + light-background card)\"}",
      "tagline": "{argument name=\"right_tagline\" default=\"Quick to pick up, good docs, strong conventions\"}"
    }
  ],
  "comparison_rows": {
    "count": "{argument name=\"row_count\" default=\"7\"}",
    "structure": "Each row: dimension icon on the left + dimension name (centered) → left column performance + right column performance, marked on the right with color blocks / ✓✗ / 1-5 stars",
    "items": [
      "Learning curve",
      "Speed to get started",
      "Ecosystem maturity",
      "Job market",
      "Performance",
      "TypeScript experience",
      "Suitable project types"
    ],
    "marker_style": "{argument name=\"marker_style\" default=\"5-star rating + color contrast\"}",
    "highlight_winner_per_row": true
  },
  "footer": {
    "verdict": "{argument name=\"verdict\" default=\"Depends on team preference: pick Vue for quick onboarding, React for long-term ecosystem\"}",
    "winner_badge": {
      "enabled": "{argument name=\"winner_badge_enabled\" default=\"false\"}",
      "label": "{argument name=\"winner_badge_label\" default=\"Editor's Choice\"}",
      "position": "left | right"
    }
  },
  "constraints": {
    "must_keep": [
      "Symmetrical column widths",
      "Row heights aligned",
      "Dimension names centered (the middle column); each side shows its own performance",
      "Colors must not make one side visibly dominate the other (unless an explicit winner)",
      "Consistent typeface",
      "Data / ratings carry visual markers, not pure text"
    ],
    "avoid": [
      "Asymmetric column widths",
      "Dimension rows without icons",
      "Conflicting colors making it hard to tell which side is which",
      "Only 1-2 comparison dimensions (information density too low)",
      "More than 10 comparison dimensions (rows become too cramped)",
      "Overly subjective conclusion (prefer an objective one-sentence summary)"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: `left_name`, `right_name`, `row_count` (or a specific dimension list)
- **Can default**: `background`, `marker_style` (5 stars), `color_theme` (based on brand color / default color)
- **Can randomize**: the specific design of dimension icons, whether `split_line` is a thin line or a VS mark

### Auto-Completion Strategy

- When the user only gives two objects (e.g., "React vs Vue"): automatically infer 7 common comparison dimensions
- When the user only gives the topic (e.g., "compare React and Vue"): fill in names, taglines, and color themes (using brand colors)
- If the user does not mention a winner: omit the winner badge by default and keep the conclusion neutral
- User says "I want a clear showdown feel" → add a VS mark + winner badge + more contrasting colors

## Variant 1: Three-Column Comparison (Plan Tiers / Three Solutions)

```json
{
  "type": "Three-column tier comparison infographic",
  "columns_count": 3,
  "column_examples": ["Free", "Pro", "Enterprise"],
  "rule": "Middle column slightly wider + slightly brighter background + a 'Most Popular' corner badge; rows = feature dimensions + ✓ ✗ quantitative metrics"
}
```

Suitable for: SaaS pricing pages, plan comparisons, membership tier comparisons.

## Variant 2: Misconception vs Correct Answer (Explainer Style)

```json
{
  "type": "Misconception vs correct answer two-column comparison",
  "left_column": {
    "label": "❌ Common misconception",
    "color": "muted red / gray",
    "items": "3-5 common wrong claims"
  },
  "right_column": {
    "label": "✅ Correct approach",
    "color": "muted green / fresh",
    "items": "3-5 correct statements + brief explanation"
  },
  "vibe": "educational / explainer / health / parenting"
}
```

Suitable for: health explainers, parenting misconceptions, consumer pitfalls, fitness misconceptions.

## Variant 3: Multi-Product × Multi-Dimension Evaluation Matrix (Horizontal)

```json
{
  "type": "Multi-column horizontal evaluation matrix",
  "layout": "Top row = multiple products (4-6); left column = evaluation dimensions (5-8 rows); cells = rating / ✓✗ / short text",
  "highlight_rule": "Highlight the top score in each row in color; tally wins per column at the bottom",
  "vibe": "Media review graphics, consumer reports"
}
```

Suitable for: camera reviews, laptop reviews, app comparisons, SUV comparisons.

## Pitfalls to Avoid

- Asymmetric two-column widths (visual bias → looks unfair)
- Inconsistent row heights → comparison items cannot be lined up
- No dimension icons → rows are hard to tell apart
- Exactly the same colors → loses left-right distinction
- Overly strong color contrast (one side bright red, the other bright green) → looks like an emotional verdict
- Rating expressed only as 1 / 0 → no sense of gradient (recommend 1-5 stars / dots / progress bars)
- No conclusion footer → the reader does not know which one you are pushing
- Turning the comparison into a pure text table → loses the infographic's "readable at a glance" quality
