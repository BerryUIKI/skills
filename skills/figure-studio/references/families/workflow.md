# workflow: swimlane flow

Who does which step when: approval flow, CI/CD, release runbook, incident response. Each role or system is a lane, steps advance left to right by column, and cross-lane handoffs show at a glance.

For a single line with no "who does it" distinction, use the v1 `pipeline`.

## Minimal example

```json
{
  "schema": 2,
  "kind": "workflow",
  "title": "Expense Approval",
  "lanes": [
    { "id": "emp", "label": "Employee" },
    { "id": "mgr", "label": "Manager" },
    { "id": "fin", "label": "Finance" }
  ],
  "nodes": [
    { "id": "submit", "lane": "emp", "label": "Submit expense", "type": "start" },
    { "id": "review", "lane": "mgr", "label": "Review" },
    { "id": "ok",     "lane": "mgr", "label": "Within budget?", "type": "decision" },
    { "id": "fix",    "lane": "emp", "label": "Attach receipts" },
    { "id": "pay",    "lane": "fin", "label": "Pay" },
    { "id": "done",   "lane": "fin", "label": "End", "type": "end" }
  ],
  "edges": [
    ["submit", "review"], ["review", "ok"],
    { "from": "ok", "to": "pay", "label": "Yes" },
    { "from": "ok", "to": "fix", "label": "No" },
    { "from": "fix", "to": "review", "kind": "feedback", "label": "Resubmit" },
    ["pay", "done"]
  ],
  "mainPath": ["submit", "review", "ok", "pay", "done"]
}
```

## Fields

| Field | Values | Description |
|---|---|---|
| `lanes` | Array; items are strings or `{ id, label }` | Lanes, top to bottom in order (left to right when `flow: "down"`). One whole figure when omitted. |
| `nodes` or `steps` | Array | Steps. Required. |
| `nodes[].lane` | Lane id | Falls into the first lane when omitted; a nonexistent one reports `workflow/unknown-lane`. |
| `nodes[].type` | See below | Step kind; determines shape |
| `nodes[].col` | Integer, from 0 | Pinned to which column. When omitted, the engine splits columns by edge order. |
| `nodes[].label` `note` `tag` | Text | As in `architecture.md` |
| `nodes[].state` `brand` `focal` `sources` | | As in `README.md` |
| `edges` | `[from, to, label?]` or object | Endpoints are steps only |
| `edges[].kind` | `flow` `emphasis` `async` `security` `feedback` `skip` | Line type, same meaning as in `architecture.md`. `feedback` is send-back, redo. |
| `phases` | `[{ "label": "Prepare", "fromCol": 0, "toCol": 1 }]` | Phase band drawn above the lanes, spanning columns `fromCol` to `toCol`. Drawn only for horizontal flows. |
| `mainPath` | Step id array | Normal path; straightened as much as possible |
| `flow` | `right` `down` | Default `right`: lanes horizontal, steps left to right |

## Step kinds `type`

| `type` | Shape |
|---|---|
| `step` (default), or any `role` | Rounded rectangle |
| `start` `end` `terminator` | Capsule. `end` is emphasized automatically. |
| `decision` `gateway` `condition` | Diamond |
| `fork` `join` | Thin bar, for parallel fork and merge |
| `security` | Rectangle in the decision-class color |
| `error` | With an error badge |

## How the engine lays out

- **Columns**: steps without a pinned `col` split columns by edge topology, aligned vertically within a column; with cycles, back edges are cut first before splitting. To put steps from two lanes side by side, write the same `col` for them.
- **Handoffs**: cross-lane edges run through the gap between lanes; send-back edges route around the outside.
- **Send-back edges run along lane gaps**: on screen, a cross-lane `feedback` edge prefers running horizontally along the gap between two lanes, not crossing another step through a lane's interior; when several send-back edges share one gap, the engine widens that gap by count, leaving spacing between edges. When a diamond already has an edge in and out of one corner, another edge does not crowd the same corner.
- Write a `Yes`/`No` label on a decision node's outgoing edges, so the reader knows the condition on each path.
- When a row does not fit, lane names first move above the lanes to free width; if still not enough, the whole figure turns vertical.
- **Long flows segment on screen**: with too many step columns to read on first paint, the engine tries splitting the flow into two or three stacked segments, each with its own set of lanes; a repeated lane name gets "(cont.)" after it, and the best one is picked by crossings and first-paint legibility. To fix the number of segments, write `"layout": { "wrap": 2 }` at top level. No segmentation when `phases` are written.
- **Rework steps sit at the reflow point**: a step reached only by a send-back edge and connected only back (an "attach material" type) sits on screen after the column it returns to, instead of at the end of the flow, so the return edge does not span the whole figure.
- **Same-name send-back edges merge into one**: on screen, when several `feedback` edges return to the same step with the same label ("rejected" at several spots), those entering from the same side converge into one before the entry. Edges returning from different directions keep their own routes; they do not detour just to merge.

`end` is emphasized automatically; when emphasizing manually, keep to at most two per figure.
