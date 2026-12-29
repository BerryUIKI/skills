# quadrant: 2×2 quadrants

Split a group of items into four categories by two dimensions: requirement priority (effort × impact), technology choice, risk assessment. Each item lands in one quadrant by its high/low standing on the two dimensions.

## Minimal example

```json
{
  "schema": 2,
  "kind": "quadrant",
  "title": "Roadmap Trade-offs",
  "xAxis": { "label": "Effort", "low": "Low", "high": "High" },
  "yAxis": { "label": "Impact", "low": "Low", "high": "High" },
  "quadrants": { "topLeft": "Do first", "topRight": "Plan", "bottomLeft": "Hold", "bottomRight": "Re-evaluate" },
  "items": [
    { "id": "sso",     "label": "SSO", "effort": 30, "impact": 80, "focal": true },
    { "id": "search",  "label": "Search v2", "effort": 70, "impact": 85 },
    { "id": "dark",    "label": "Dark mode", "effort": "low", "impact": "low" },
    { "id": "billing", "label": "Rewrite billing", "quadrant": "bottom-right", "note": "wait for compliance call" }
  ]
}
```

## Fields

| Field | Values | Description |
|---|---|---|
| `xAxis` `yAxis` | String, or `{ label, low, high }` | Horizontal and vertical axes: the name, and how the two ends read |
| `quadrants` | `{ topLeft, topRight, bottomLeft, bottomRight }` | Names of the four quadrants. Falls back to English defaults when omitted. |
| `items` | Array | Items. Required. |
| `items[].xScore` (or `effort`, `cost`) | Number or `low` `medium` `high` | Horizontal position |
| `items[].yScore` (or `impact`, `value`) | Number or `low` `medium` `high` | Vertical position |
| `items[].quadrant` | `top-left` `top-right` `bottom-left` `bottom-right` | Use when only the quadrant is known, not the exact high/low |
| `items[].size` | `sm` `md` (default) `lg` | Item size; can express a third dimension |
| `items[].label` `note` `focal` `sources` | | As in `README.md` |

## How scores read

- Numbers read 0 to 100, with 50 as the center line. When every numeric score in the figure is between 0 and 1, they read proportionally (0.3 equals 30). Do not mix 0–1 and 0–100 in one figure.
- `low` `medium` `high` are 25, 50, 78.
- Scores are relative position, not coordinates: the engine places the item in the quadrant its score falls in, leaves room from the center line and boundaries, and spreads items apart when they cluster. On-figure position is therefore approximate; put exact values in `note` or the caption.
- An item with neither score written and no `quadrant` counts as 50, 50 and lands in the top-right quadrant; its position is meaningless, so do not write it that way.

## How to write it clearly

- Quadrant names state the conclusion ("Do first", "Hold"), which reads better than "high impact, low effort".
- Up to ten items. Beyond that, split by category or switch to a table.
- On fixed-size destinations, the quadrant board stretches to the available width and height and is not necessarily square.
- On screen the engine also tries a wider board (about 1.6:1), compared against the square board by the same scoring; it uses the wide board only when labels crowd noticeably less.
