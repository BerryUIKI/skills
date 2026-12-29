# mindmap: mind map

A central topic radiating outward: knowledge review, course outline, reading notes, brainstorming. Each first-level branch has one color, and child nodes follow the branch's color. Hand-drawn styles read best on social and public-account destinations.

For strict parent-child ownership (directory, org chart), use `tree`.

## Minimal example

```json
{
  "schema": 2,
  "kind": "mindmap",
  "title": "Transformer Intro",
  "root": {
    "label": "Transformer",
    "children": [
      { "label": "Attention", "children": ["Scaled dot-product", "Multi-head", "Masking"] },
      { "label": "Positional encoding", "children": ["Sinusoidal", "Learned", "RoPE"] },
      { "label": "Training", "children": ["Warmup", "Label smoothing"] },
      { "label": "Variants", "note": "by structure", "children": ["Encoder-only", "Decoder-only"] }
    ]
  }
}
```

## Fields

| Field | Values | Description |
|---|---|---|
| `root` | Object | Central topic. Required (or use `nodes` below) |
| `root.label` (or `title`) | Text | Central topic text |
| `children` (or `branches`) | Array | Child nodes. Items may be strings, or objects with their own `children` |
| Node `id` | Text | Optional. With an `id`, `fig diff` aligns by `id`; otherwise by "label path from root to it". |
| Node `note` `focal` | | Secondary label and emphasis. The central topic is emphasized automatically. |
| `layout` | `balanced` (default) `right` | Balanced left-right spread, or all spreading to the right |
| `nodes` | `[{ id, label, parent }]` | Flat form when you do not want nesting; the first node without a `parent` is the center |

## How to write it clearly

- Three to six first-level branches read best; no more than five child nodes per branch; split into another figure when finer.
- Labels are keywords, not sentences.
- First-level branches alternate between left and right in array order, going to whichever side is currently shorter; the first goes on the right, and the same side stacks top to bottom.
- When the destination is too narrow, `balanced` switches automatically to an all-right spread.
