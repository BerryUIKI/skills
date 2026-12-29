# pipeline: one main chain

Any figure from input to output: method figure, flow diagram, system overview, data flow. The main chain pulls into a straight line, branches hang beside it, and groups draw as boxes.

## Minimal example

```json
{
  "schema": 1,
  "title": "Multimodal Agent",
  "pattern": "pipeline",
  "nodes": [
    { "id": "img",  "kind": "data",   "label": "Image", "glyph": "image" },
    { "id": "venc", "kind": "module", "label": "Vision Encoder", "state": "frozen", "glyph": "encoder" },
    { "id": "proj", "kind": "module", "label": "Projection", "state": "trainable" },
    { "id": "llm",  "kind": "module", "label": "Planner", "focal": true },
    { "id": "mem",  "kind": "store",  "label": "Memory" },
    { "id": "ans",  "kind": "artifact", "label": "Answer" }
  ],
  "edges": [
    ["img", "venc"], ["venc", "proj", "Patch"], ["proj", "llm", "Tokens"],
    ["llm", "mem", "Write"], { "from": "mem", "to": "llm", "kind": "feedback", "label": "Read" },
    ["llm", "ans"]
  ],
  "mainPath": ["img", "venc", "proj", "llm", "ans"]
}
```

## How the engine lays out

- **Main chain**: nodes on `mainPath` line up one after another. Without `mainPath`, the engine takes the longest path that walks in entry order; among equally long ones, the middle one, so fan-out branches stay symmetric left and right.
- **Branches**: nodes off the main chain hang beside the main-chain node they connect to, as a straight segment. Written **before** that main-chain node in `nodes`, they sit above the line (left when vertical); written **after**, below (right). Inputs first, storage and output after, reads most smoothly.
- **Side branches**: when a branch has later nodes of its own, they continue along the main direction, parallel to the main chain. When a side branch is too long, the main chain spreads apart to make room.
- **Groups**: each group in `groups` draws as a box, laid out by the same rules inside. Groups nest, and members may be other groups.
- **Loops and jumps**: `feedback` is a line going back, `skip` jumps over intermediate nodes; both draw dashed, routed around the outside of the main chain.
- **Does not fit**: first tighten spacing, then lower the size within the destination's allowed range, then wrap into two or three rows, and turn vertical only last. On horizontal wrap, the second row runs backward; the turn is a short vertical segment.

## Edge kinds

| `kind` | Drawing | Used for |
|---|---|---|
| `flow` (default) | Solid arrow | Forward flow of data or control |
| `skip` | Dashed arrow | Skipping intermediate steps, such as residual or direct raw input |
| `feedback` | Dashed arrow | Going back, such as gradient, read-back, retry |
| `async` | Dotted arrow | Async, optional, side path |
| `contains` | Dotted, no arrow | Ownership |

Edge endpoints may be group ids; the edge attaches to the box. This is the cleanest way to write stage-to-stage relations.

## Layout intervention

```json
{
  "flow": "down",
  "break": "after:proj",
  "side": { "mem": "above:llm" },
  "groups": [{ "id": "enc", "label": "Encoding", "members": ["a", "b", "c", "d"], "arrange": "grid", "cols": 2 }]
}
```

- `flow`: main-axis direction. Without it, the engine picks between horizontal and vertical by destination; once written, it turns only when it truly cannot fit.
- `break`: wrap after a node; may be an array.
- `side`: place a branch above, below, left, or right of a chosen node.
- `arrange`: inside a group, arrange as `row`, `column`, or `grid`; `cols` is the grid column count. Stack several parallel modules with `column`.
- `cell`: written on a node, `[row, column]`, from 1, fixing its position in its owning container grid.

These are relative positions. When style or destination changes, every row and column size recomputes.

## Points for a good pipeline

- Write main-chain nodes in entry order in `nodes`, then write `mainPath`. Without a clear main chain the figure falls apart.
- Keep five to seven nodes on the main chain. Beyond that, group into two or three stages; the reader sees stages first, details after.
- When a node draws four or more edges, first see whether any can merge or drop.
- Edge labels are two to four characters saying what flows on the line: `Vector`, `Top-5`, `Gradient`. Long labels stretch node spacing.
- Roles such as storage, external systems, and users do not go on the main chain; let them hang beside the node using them.
- Notes `notes` point out only the one or two spots the reader should see first, such as "this paper's contribution".

## Common receipts

| Code | Most likely because | Try first |
|---|---|---|
| `type/below-floor` `medium/overflow` | Does not fit one row, and still too wide or tall after wrapping | Shorten the longest labels; move `note` and edge labels to the caption; switch to full width; split the figure |
| `geom/crossings` | Node order disagrees with edge direction | Reorder `nodes` along the main path and write `mainPath` |
| `geom/too-many-bends` | An edge takes a long detour | Use `side` to move its endpoint to the other side |
| `struct/isolated-node` | A node has no edges | Add the relation or move it to the caption |
