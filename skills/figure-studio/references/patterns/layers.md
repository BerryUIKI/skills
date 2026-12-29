# layers: stacked tiers

Use it for technology roadmaps, layered architectures, capability stacks. Each group is a tier; tiers share width, and tier titles line up in a column so the eye reads top to bottom.

## Minimal example

```json
{
  "schema": 1,
  "title": "Technology Roadmap",
  "pattern": "layers",
  "nodes": [
    { "id": "p",  "kind": "data", "label": "Research question: evidence localization in long-doc QA" },
    { "id": "c1", "label": "Research item 1", "note": "Evidence retrieval mechanism" },
    { "id": "c2", "label": "Research item 2", "note": "Multi-granularity reranker" },
    { "id": "c3", "label": "Research item 3", "note": "Verifiable generation" },
    { "id": "t1", "label": "Dense retrieval" },
    { "id": "t2", "label": "Contrastive learning" },
    { "id": "t3", "label": "Cross-encoder rerank", "focal": true },
    { "id": "t4", "label": "Citation-constrained decoding" },
    { "id": "o1", "kind": "artifact", "label": "Open benchmark" },
    { "id": "o2", "kind": "artifact", "label": "Prototype system" }
  ],
  "edges": [["p", "content"], ["content", "tech"], ["tech", "out"]],
  "groups": [
    { "id": "content", "label": "Research Items", "members": ["c1", "c2", "c3"] },
    { "id": "tech",    "label": "Key Tech", "members": ["t1", "t2", "t3", "t4"] },
    { "id": "out",     "label": "Expected Outcomes", "members": ["o1", "o2"] }
  ]
}
```

## How the engine lays out

- `groups` order is tier order, top to bottom.
- Each tier's members form a row, stretched to fill the tier. When a row does not fit, it wraps into two rows automatically; `cols` may set how many per row.
- All tiers stretch to the same width. Tier titles sit on the left in one column.
- A node outside any group takes its own row, centered at its position in `nodes`: in the example, "Research question" writes first, so it sits on top.
- With `flow` `right`, tiers become side-by-side columns, titles on top of each column.

## Edges between tiers

Write group ids as endpoints; the edge attaches to the tier's border, so one edge says "this tier supports the next":

```json
"edges": [["content", "tech"], ["tech", "out"]]
```

You may also connect specific nodes, for example `["c2", "t3"]`. Node-to-node edges get messy when many; beyond four or five, connect tiers only and put the mapping in the caption.

## Points for a good layers

- Three to five tiers read best. Beyond five, consider merging or splitting.
- Members of one tier are parallel; keep wording and granularity consistent. Do not write "Contrastive learning" on one and "a new training method we propose" on another.
- When tier member counts differ a lot, the figure weighs unevenly. Set `cols` for the heavier tier so it wraps into two rows.
- Tier titles are two to four words.
- Grant applications and theses mostly print in black and white; choose `grant.nsfc` or `thesis.cn` and the `print-grayscale` style. These destinations require grayscale separability, and a color style may not pass.

## Common receipts

| Code | Most likely because | Try first |
|---|---|---|
| `type/below-floor` `medium/overflow` | One tier has too many members, or labels are over-long | Set `cols` for that tier; shorten labels; move detail to `note` or caption |
| `type/ragged-wrap` `type/long-label` | Labels wrap raggedly | Shorten labels; details in `note` |
| `color/gray-collision` | The destination requires grayscale separability, but color is the only difference | Switch to `print-grayscale`, or give the nodes to distinguish different `kind`s |
