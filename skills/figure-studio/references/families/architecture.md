# architecture: system architecture and deployment boundaries

Draw components, the calls between them, and the regions, VPCs, clusters, and trust boundaries they sit in. Boundaries may nest; screen destinations can hold up to a hundred components.

## Minimal example

```json
{
  "schema": 2,
  "kind": "architecture",
  "title": "Order Platform",
  "boundaries": [
    { "id": "prod", "label": "Production", "type": "region" },
    { "id": "svc",  "label": "Services", "parent": "prod", "members": ["api", "auth", "pay"] },
    { "id": "data", "label": "Data", "parent": "prod", "members": ["pg", "bus"] }
  ],
  "components": [
    { "id": "user", "label": "User", "role": "user" },
    { "id": "api",  "label": "API Gateway", "role": "gateway", "note": "REST", "focal": true },
    { "id": "auth", "label": "Auth", "role": "security" },
    { "id": "pay",  "label": "Payment", "role": "backend", "brand": "go" },
    { "id": "pg",   "label": "Order DB", "role": "database", "brand": "postgresql" },
    { "id": "bus",  "label": "Event Bus", "role": "queue", "brand": "apache-kafka" },
    { "id": "psp",  "label": "Card network", "role": "external" }
  ],
  "connections": [
    { "from": "user", "to": "api", "label": "HTTPS", "kind": "emphasis" },
    { "from": "api", "to": "auth", "label": "Verify", "kind": "security" },
    ["api", "pay"],
    ["pay", "pg", "SQL"],
    { "from": "pay", "to": "bus", "kind": "async" },
    ["pay", "psp", "Charge"]
  ],
  "mainPath": ["user", "api", "pay", "psp"]
}
```

## Fields

| Field | Values | Description |
|---|---|---|
| `components` or `nodes` | Array | Components. Required. |
| `components[].role` | See the role table in `README.md` | Determines shape and color. The v1 `kind` (`module`, `store`, …) may also be written directly. |
| `components[].label` `note` | Text | Main label and one-size-smaller secondary label |
| `components[].tag` | Short text | A small badge after the secondary label, such as `v2` `beta` |
| `components[].brand` | Brand name | Stack badge such as `postgres` `kafka`; see `references/brands.md` |
| `components[].glyph` `state` | Same as v1 | Parts and status badges; see `references/parts.md` |
| `components[].parent` or `boundary` | Boundary id | Which boundary it belongs to; either this or `members` on the boundary |
| `components[].cell` | `[row, column]`, from 1 | Pinned to a cell of its owning boundary's grid. Once one member inside a boundary is pinned, the rest lay out on the grid. |
| `components[].near` | Component or boundary id | Placed beside it on screen, for example a third-party payment next to the payment service. Journals and slides are unaffected. |
| `components[].side` | `left` `right` `above` `below` | Which side on screen. The two sides along the main direction (left and right when `flow: right`) take a column on their own, laid out first or last; the two sides across the main direction (above, below) share the column of the calling box and sit at its top or bottom. A bad value reports a `struct/unknown-side` warning. Journals and slides are unaffected. |
| `components[].assumed` | `true` | An inferred component: dashed box with a question mark; the legend lists "to confirm" |
| `boundaries` | Array | Boundary boxes. Nestable. |
| `boundaries[].type` | `region` `vpc` `subnet` `public-subnet` `private-subnet` `security-group` `cluster` `namespace` `trust-zone` `account` `zone` `group` | Boundary kind; appears in viewer details and the receipt. Except for `zone` and `group`, a kind prefix is added before the title, such as "VPC · Production network" |
| `boundaries[].members` or `wraps` | Id array | Members, which may be components or other boundaries. When omitted, elements whose `parent` points here are collected. |
| `boundaries[].parent` | Boundary id | Nested inside another boundary |
| `boundaries[].arrange` `cols` | `row` `column` `grid`, integer | Inside the boundary, arrange in a row, a column, or a grid |
| `boundaries[].flow` | `right` `down` | Changes only the direction inside this boundary |
| `boundaries[].collapsible` | `true` | Collapsible in the reader |
| `boundaries[].assumed` | `true` | A boundary the user did not state and was inferred (a guessed VPC, for example): dashed box with a question mark after the title |
| `boundaries[].near` | Component or boundary id | Place the whole boundary beside it on screen |
| `boundaries[].side` | `left` `right` `above` `below` | Place the whole boundary on that side; same rule as `components[].side` |
| `groups` | Array | Boxes like `boundaries`, without boundary semantics |
| `connections` or `edges` | `[from, to, label?]` or object | Endpoints may be boundary ids |
| `connections[].kind` | See below | Line type |
| `mainPath` | Id array | Main chain; straightened as much as possible during layout |
| `tiers` | Array of arrays, top to bottom | Layers of a layered architecture: each tier lists top-level boundaries or components, left to right. See "Layers" below. |
| `flow` | `right` `down` | Main direction of the whole figure; default `right` |
| `profile` | `"deployment-ownership"` | Enable the deployment-ownership gate: storage, service, and worker components outside any boundary error out |
| `layout` | `{ "wrap": 2 }` | On screen, fold the main axis into 2–4 rows (S-shape, the second row runs backward); use when the main chain is too long to read on first paint. The longest run is folded: top level laid out in a row folds the top level; a long chain inside a boundary folds that boundary. No folding when `tiers` are written. Journals and slides are unaffected. |
| `semantics` | `1` | Gateways, auth, and policy draw as diamonds as in the older version; otherwise they draw as boxes (`control`) |

## Edge kinds

| `kind` | Drawing | Used for |
|---|---|---|
| `flow` | Solid arrow (default) | Synchronous call |
| `emphasis` | Bold, accent color | The edge on the main chain the reader should see first |
| `async` | Dotted line | Messages, events, async writes |
| `security` | Solid warning-color line | Auth, verification, encrypted channel |
| `return` | Gray thin dashed line, open arrow | Response, callback |
| `feedback` `skip` | Dashed, routed around the outside | Loopback, cross-layer direct connection |
| `contains` | No arrow | Containment |

## Layers

When the requirement says "overall split into layer A, layer B, layer C", use `tiers` to tell the engine about these layers, one row each, laid out top to bottom:

```json
"tiers": [
  ["online"],
  ["ctrl", "store"],
  ["realtime", "compute", "offline"],
  ["bus"]
]
```

- Only top-level boundaries or components (without a `parent`) may be listed. Listing something inside a boundary reports `arch/tier-member`; list the owning top-level boundary instead.
- Top-level elements not listed in any tier go into the tier they connect to most.
- Within a tier, order follows your writing order; the engine also tries "reorder the same tier by connections", scoring by crossings and routing, and picks the best.
- Without `tiers`, top-level boundaries lay out in a row left to right along the connection direction. When many edges crisscross between a few regions, the result is wide and flat (for example 6:1) and requires scrolling back and forth; `tiers` usually reads far better in that case.

## How the engine lays out

- **Boundaries are laid out outside in**: inside each boundary, the main chain is straightened first per `mainPath`, and the rest of the members hang beside it; with `arrange` or pinned `cell`, it follows the grid.
- **A boundary may list only leaves**: when one boundary's `members` is a subset of another's, the smaller nests into the larger; when members match exactly, the later one nests into the earlier one. So flat `wraps` imported from another tool do not need manual tree conversion.
- **One element belongs to one nesting chain only.** Two non-containing boundaries both list it: `struct/multi-group`.
- **High-fan-out nodes get ports automatically**, and same-direction edges sharing a routing run merge into a bus. On screen destinations, only edges with the **same label** merge into one bus; edges with different labels keep their own routes so you can tell what each line says; journals and slides still merge them to save space.
- **On screen the main chain pulls into a straight line**: when `mainPath` crosses a boundary, the engine lines up the boxes on both sides vertically so the main path does not bend. External systems called by only a few components (third-party payment, SMS) sit beside the caller instead of being flung to the far right edge.
- **Screen destinations try a few layouts and pick the best**: author order, deciding who comes first by the edge count between two regions, reversing the same-tier order (or reordering tiers when `tiers` are written); scored by crossings, bends, and label conflicts, picking the best. For small changes, the last passing layout is recorded in `<name>.layout.json` and reused first, so editing one row does not shift the whole figure.
- **Over-long figures wrap automatically**: when the best layout is still a long strip (aspect ratio beyond about 2.2:1) and the whole figure shrinks noticeably once on screen, the engine also tries folding into 2 rows (S-shape, Z-shape), 3 rows, and reversing direction, compared against the original by the same scoring. So `layout.wrap` usually need not be written by hand; write it only when you want to fix the number of rows.
- **Large figures open with a grouped overview first** (screen destinations): with more than 30 components, two or more top-level boundaries, and no `subfigures`, the reader opens a grouped overview: each boundary collapses to a box (secondary label "12 components", shape following the majority role inside), the several lines between two boxes merge into one labeled "×3" or "5 edges", and components outside boundaries draw as before. When a boundary holds most of the figure, the overview expands it one level: an outer frame with its child boundaries inside. Click "Expand" on a box or double-click to open the full figure stopped at that boundary; the back button at the toolbar's top left returns to the overview. A link with `?overview=0` (or locators such as `view`, `focus`) opens the full figure directly. Names, roles, and edges in the overview all come from this figure; nothing extra is added. Journals and slides are unaffected.
- **Boundaries stacked in one column share a width** (screen destinations): when a tier has one boundary, several boxes of similar width pull to the same width, reading as a stack of layers. Boxes far narrower do not pull.

## Common rule codes

| Code | Meaning | Fix |
|---|---|---|
| `struct/multi-group` | One element sits in two non-nested boundaries | Remove it from one, or make one boundary contain the other |
| `struct/empty-group` | A boundary has no members | Add `members`, or let the component write `parent` |
| `struct/unknown-member` | Member id does not exist | Fix the spelling or add the component |
| `struct/self-loop` | A component connects to itself | Architecture figures do not draw self-loops; use `sequence` or `lifecycle` instead |
| `arch/deployment-ownership` | Deployment gate enabled, a component is outside any boundary | Find a boundary for it |
| `medium/physical-capacity` | The destination cannot hold this many components | Switch to `web.interactive`, or split into overview plus detail |
| `arch/tier-member` | `tiers` lists a non-top-level element | List its owning top-level boundary instead |
| `struct/unknown-near` (warning) | `near` points at a nonexistent id | Correct the id |
| `screen/first-screen-legibility` (warning) | Text too small once the whole figure fits one screen on screen | Write `layout.wrap`, `near`, or add `views`; see `references/repair.md` |
| `screen/first-screen-measured` (warning) | On opening in a real browser at 1600×1000, first-paint text is too small or clipped | Same as above |
| `geom/label-ownership` (warning) | An edge label sits about equally close to another edge and its own, so the reader cannot tell which it belongs to | Start with layout intent, then shorten it or move it into the caption; see `references/repair.md` |
