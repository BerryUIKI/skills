# multipanel: paper multipanel figures

Several subfigures in one figure, numbered (a)(b)(c): overall architecture plus a core-module detail plus training pipeline, or method A and method B side by side. All subfigures share one style and one font-size tier, and numbers align automatically.

Each subfigure is an ordinary structure file of any figure kind.

## Minimal example

```json
{
  "schema": 2,
  "kind": "multipanel",
  "title": "Method Overview",
  "panels": [
    { "label": "Training", "figure": {
      "kind": "pipeline",
      "nodes": [
        { "id": "data", "kind": "data", "label": "Dataset" },
        { "id": "model", "kind": "module", "label": "Model", "state": "trainable" },
        { "id": "loss", "kind": "operator", "label": "Loss" }
      ],
      "edges": [["data", "model"], ["model", "loss"]]
    } },
    { "label": "Inference", "figure": {
      "kind": "pipeline",
      "nodes": [
        { "id": "q", "kind": "data", "label": "Query" },
        { "id": "model", "kind": "module", "label": "Model", "state": "frozen" },
        { "id": "ans", "kind": "artifact", "label": "Answer" }
      ],
      "edges": [["q", "model"], ["model", "ans"]]
    } }
  ]
}
```

## Fields

| Field | Values | Description |
|---|---|---|
| `panels` | Array | Subfigures, numbered (a)(b)(c)… in order. Required. |
| `panels[].label` | Text | Subfigure title; the number is added automatically: `Training` renders as `(a) Training`. If you write one starting with `(a)`, no number is added. |
| `panels[].figure` | A structure file | Subfigure content. `kind` is required; `schema` falls back to 2. |
| `panels[].id` | Text | Optional; default `a` `b` `c`. In the receipt, subfigure errors start with `panel:<id>/`. |
| `arrange` | `row` (default) `column` `grid` | Panels in a row, column, or grid |
| `cols` | Integer | Number of grid columns |

Ids may repeat across panels: both panels above have `model` without affecting each other.

## How to write it clearly

- Each subfigure should explain one thing on its own; the relationship between panels goes in the caption, with no edges crossing panels.
- Two or three panels in a row read best; four use `"arrange": "grid", "cols": 2`.
- When the destination cannot fit, the engine reduces the number of panels per row, and if that still fails, turns panels that can turn (flow, architecture, tree, etc.) vertical.
- On screen, when `cols` and `arrange` are omitted, the engine also tries half, a third, or one panel per row, and turning panels vertical, picking by first-paint legibility and label conflicts; it changes the column count only when that reads clearly better. With `cols` or `arrange` written, it follows what you wrote.
- For paper, write `--medium paper.<journal>.double` as usual; with many panels and narrow columns, the receipt flags that it does not fit, and you split the figure or switch to a full-width row as advised.
- `fig diff` currently reports only "panel changed" for multipanel figures, not a per-panel comparison.
