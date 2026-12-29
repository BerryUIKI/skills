# tree: parent and child

Use it for classification, problem breakdown, org structure, mind map. A parent sits centered above its children; one level aligns.

## Minimal example

```json
{
  "schema": 1,
  "title": "Retrieval Methods by Category",
  "pattern": "tree",
  "nodes": [
    { "id": "r",  "label": "Retrieval", "focal": true },
    { "id": "s",  "label": "Sparse" },
    { "id": "d",  "label": "Dense" },
    { "id": "h",  "label": "Hybrid" },
    { "id": "bm", "kind": "data", "label": "BM25" },
    { "id": "sp", "kind": "data", "label": "SPLADE" },
    { "id": "bi", "kind": "data", "label": "Two-tower encoder" },
    { "id": "li", "kind": "data", "label": "Late interaction" },
    { "id": "rf", "kind": "data", "label": "RRF fusion" }
  ],
  "edges": [["r", "s"], ["r", "d"], ["r", "h"], ["s", "bm"], ["s", "sp"], ["d", "bi"], ["d", "li"], ["h", "rf"]]
}
```

## How the engine lays out

- Edge direction is parent to child. The node with no parent is the root; with several such nodes, that many trees draw side by side.
- Children order by the appearance of their edges in `edges`.
- With `flow` `down`, the root is on top, suiting a tree with few levels and few nodes per level. With `right`, the root is left, suiting a leaf-heavy tree, i.e. a mind map. Without `flow`, the engine tries both and picks the one that fits and is tighter.
- Edges to the same parent merge into one trunk before splitting.
- An edge pointing at a node that already has a parent does not take part in layout; it draws as an ordinary edge. Mark such a cross-reference `"kind": "skip"`, drawn dashed apart from the branches.

## Points for a good tree

- Up to three levels reads clearest. From the fourth level, leaves are usually too small to read; split into two.
- Nodes on one level share one `kind`; hierarchy comes from position, and color separates levels only. In the example, leaves use `data`, distinct from the middle level.
- With many leaves, use `"flow": "right"`. A vertical tree widens fast in a narrow column.
- Mark the key node `focal`; often the root.
- In a tree, a group draws one box only and does not affect layout. The box should hold a whole subtree; boxing an unrelated node reports `geom/group-intrusion`.

## Common receipts

| Code | Most likely because | Try first |
|---|---|---|
| `medium/overflow` `type/below-floor` | Too many leaves to fit horizontally | `"flow": "right"`; shorten leaf labels; split into two trees |
| `struct/isolated-node` | A node is not attached to the tree | Add a parent-to-child edge |
| `geom/group-intrusion` | The group box encloses another node | Make group members a whole subtree, or remove the group |
