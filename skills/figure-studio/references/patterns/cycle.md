# cycle: closed loop

Use it for flywheels, iteration loops, lifecycles. Nodes start at the top and circle clockwise; between adjacent nodes the edge follows the circle as an arc.

## Minimal example

```json
{
  "schema": 1,
  "title": "Data Flywheel",
  "pattern": "cycle",
  "nodes": [
    { "id": "use",   "label": "User use" },
    { "id": "log",   "kind": "data", "label": "Behavior log" },
    { "id": "label", "label": "Auto-label" },
    { "id": "train", "label": "Model training", "focal": true },
    { "id": "ship",  "label": "Release" },
    { "id": "hub",   "kind": "store", "label": "Data Lake" }
  ],
  "edges": [
    ["use", "log"], ["log", "label"], ["label", "train"], ["train", "ship"], ["ship", "use"],
    ["log", "hub", "Persisted"]
  ],
  "mainPath": ["use", "log", "label", "train", "ship"]
}
```

## How the engine lays out

- Nodes on `mainPath` form a circle, the first straight up, progressing clockwise. Without `mainPath`, every node sits on the circle.
- Nodes off the circle go in the center as a hub. Prefer one hub only.
- Edges between two adjacent circle nodes draw as arcs, including the one from the last back to the first. Do not forget this closing edge; without it the loop does not close.
- Other edges draw straight: spokes from the hub to circle nodes, chords between non-adjacent circle nodes.
- The circle compresses to an ellipse for the destination: flat on wide destinations, near round on tall ones.
- Groups are not drawn in this layout.

## Points for a good cycle

- Three to six nodes on the circle. Two nodes cannot form a loop; beyond eight, arcs are short and arrows crowd together.
- Each node is one step in the loop, as a verb-object phrase: `User use`, `Auto-label`.
- Keep labels off arcs whenever possible; the circle already says "next step". To emphasize one step's output, put it in the node's `note`.
- Spokes may carry labels; the engine makes room for them.
- If the whole loop matters, no emphasis is needed; give `focal` only to the key step.

## Common receipts

| Code | Most likely because | Try first |
|---|---|---|
| `geom/label-clearance` | A spoke or chord label has no room | Shorten or remove it |
| `medium/overflow` | Too many circle nodes or over-long labels | Reduce nodes; shorten labels |
| `struct/isolated-node` | The hub has no edges | Add a spoke or remove the hub |
