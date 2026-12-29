# compare: side-by-side comparison

Use it for item-by-item comparison of two or three options: method comparison, before/after, selection. Each group is a column; members align by row, cells equal in size.

## Minimal example

```json
{
  "schema": 1,
  "title": "Bitmap vs Structured",
  "pattern": "compare",
  "rows": ["Output", "Change", "Size"],
  "nodes": [
    { "id": "a1", "kind": "data", "label": "Bitmap" },
    { "id": "a2", "label": "Regenerate" },
    { "id": "a3", "label": "Uncontrolled" },
    { "id": "b1", "kind": "data", "label": "Vector, editable" },
    { "id": "b2", "label": "One-line schema change" },
    { "id": "b3", "label": "Validate per destination", "focal": true }
  ],
  "groups": [
    { "id": "ga", "label": "Image Model", "members": ["a1", "a2", "a3"] },
    { "id": "gb", "label": "Structured", "members": ["b1", "b2", "b3"] }
  ]
}
```

## How the engine lays out

- `groups` order is column order; the group title is the column header, centered at the top of the box.
- The first member of each group goes in the first row, the second in the second row, and so on. Cells in one row share height; all cells share width.
- `rows` are the row titles on the far left; optional.
- Nodes outside any group: those listed before all group members in `nodes` sit above the table; those after sit below. Common inputs go above, common conclusions below.
- Edges are allowed, for example `["a2", "b2"]` means this row changed from left to right. Keep edges few; one or two suffice.

## Points for a good compare

- Columns have the same member count, and each row says the same thing. Rows that do not match make the figure invalid.
- Two to three columns, three to five rows. Beyond that, a table fits better.
- Cells state conclusions, not sentences: `Regenerate`, `One-line schema change`.
- Mark the cell you want to emphasize with `focal`. Usually the most critical item in your approach.
- Differences between columns come from content. Do not paint the left column entirely in `error` state to disparage the other side.

## Common receipts

| Code | Most likely because | Try first |
|---|---|---|
| `medium/overflow` `type/below-floor` | Too many columns or over-long cell text | Shorten cell content; reduce columns; switch to a wider destination |
| `type/overflow` | Column header wider than cells | Shorten the group `label` |
