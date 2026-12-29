# schema 2 figure kinds: shared fields

`schema: 2` figures pick a kind with `kind`; each kind has its own page, and you read only the matching page. This page covers the shell fields every kind recognizes.

| `kind` | Draws | Page |
|---|---|---|
| `architecture` | System architecture, deployment topology, trust boundaries | `architecture.md` |
| `c4` | C4 model: people, systems, containers, drill-down to components | `c4.md` |
| `workflow` | Swimlane flow, approval, CI/CD, incident response | `workflow.md` |
| `sequence` | Sequence diagram: call chain, handshake, origin fetch | `sequence.md` |
| `dataflow` | Staged data pipelines, field lineage | `dataflow.md` |
| `lifecycle` | State machine: state flow of orders, tasks, releases | `lifecycle.md` |
| `erd` | Database schema, primary/foreign keys, cardinality | `erd.md` |
| `class` | UML class diagram | `class.md` |
| `tree` | Directory tree, capability breakdown, org chart | `tree.md` |
| `mindmap` | Mind map, course outline | `mindmap.md` |
| `timeline` | Incident review, release history, milestones | `timeline.md` |
| `waterfall` | Call-duration waterfall of one request (trace) | `waterfall.md` |
| `quadrant` | 2×2 quadrants: priority, technology choice | `quadrant.md` |
| `multipanel` | Paper (a)(b)(c) multipanel figures | `multipanel.md` |

`pipeline` `layers` `tree` `cycle` `compare` may also be written as `schema: 2`; the fields match the v1 forms in `references/patterns/`.

## Shell

```json
{
  "schema": 2,
  "kind": "sequence",
  "title": "Order Placement",
  "subtitle": "Production, single region",
  "caption": "Caption, shown under the figure in the interactive reader",
  "lang": "zh-CN"
}
```

- Without `kind`, the engine guesses from fields: `participants` means a sequence diagram, `tables` means an ER diagram, … Guessing wrong costs more than writing one word; **always write it**.
- `id` may use only letters, digits, `_ . : / -`, starting with a letter or underscore. All ids in one figure are unique.
- Without `--medium`, `schema: 2` defaults to `web.interactive`: one style only, producing the interactive reader `<name>.html` directly.
- Moving to a fixed-size destination makes the engine relayout: state machine and C4 turn vertical or wrap, mind map switches to one-sided spread, ER domains split into two rows, timeline and duration axes compress, swimlane titles move above lanes, and multipanel changes column count. Samples for document (`doc.inline`), single-column journal, and full-width rows pass for every kind.
- Slides are the hardest: `slide.16x9` is only 400 pt high, minimum font 18 pt. Samples that fit: C4, dataflow, mindmap, multipanel, quadrant, tree, call waterfall; architecture (11 components), sequence (9 messages), state machine (7 states), class, ER, timeline, and swimlane do not fit yet, and the receipt reports `medium/physical-capacity`. Split into two pages or switch to `doc.canvas`; do not shrink by force.

## No appearance fields

`x` `y` `w` `h` `width` `height` `size` `position` `points` `via` `color` `fill` `stroke` `fontSize` `fontFamily` `labelDx` `labelDy` and similar fields all error out as `struct/presentational-field`. To affect layout, write the intent fields listed on each page: lanes, columns, stages, groups, `mainPath`, grid cells. The sole exception is the quadrant item `size: "sm" | "md" | "lg"`.

## Role `role`

Most node fields recognize `role`; the engine maps it to a semantic class in the style, which determines shape and color. Pick by meaning:

| `role` written | Maps to | `role` written | Maps to |
|---|---|---|---|
| `service` `backend` `worker` `processor` `container` `component` `system` `ai` `model` | Module | `database` `store` `cache` `storage` | Storage |
| `frontend` `client` `ui` `data` `source` | Data/UI | `queue` `bus` `stream` `event` | Event |
| `gateway` `security` `auth` `policy` `proxy` `firewall` `waf` `iam` | Gateway/security (box, decision color) | `user` `person` `actor` `consumer` | Person |
| `decision` | Decision (diamond) | `observability` `artifact` | Artifact |
| `external` `cloud` `infra` | External system | | |

An unrecognized `role` draws as a module. Gateways and auth guard one path, not a branch, so they draw as boxes; only `decision` draws a diamond. To keep gateways as diamonds in an older figure, write `"semantics": 1` at top level.

## Optional fields recognized by every kind

| Field | Where | Effect |
|---|---|---|
| `focal: true` | Node | Emphasis. At most two per figure. |
| `brand` | Node, participant | Stack badge; any common name works: `postgres` `redis` `kafka` `k8s` `aws`. On the first `finalize` it is pulled from Simple Icons and stored in `fig-brands.json` next to the file; a misspelled name reports `brand/not-found` with the closest name. See `references/brands.md`. |
| `sources` | Node, table, class, event, span | Source location `[{ "path": "src/a.ts", "lines": [42, 88], "symbol": "dispatch" }]`. Must pair with `repository` and `--repo-root`; see below. |
| `metrics` | Node | Any key/value pair; shown only in the interactive reader's detail card |
| `views` | Top level | Named views `[{ "id": "write", "label": "Write path", "focus": ["api", "pg"] }]`, switchable with one click in the reader |
| `cards` | Top level | Summary cards at the reader's bottom `[{ "title": "Conclusion", "items": ["...", "..."] }]` |
| `assumed: true` | Node, group/boundary | Inferred element the user did not state. Drawn as a dashed box with a question mark after the title, listed as "to confirm" in the legend. Do not use it to cover guesses: when unsure, leave it out. |
| `near` | Node, group | On screen, place it beside another element: `"near": "pay"`. Affects screen layout only; journals and slides are unchanged. A wrong id reports a `struct/unknown-near` warning. |
| `side` | Architecture component, boundary | Which side on screen: `left` `right` `above` `below`, for example an external system `"side": "below"`. Screen layout only. A wrong value reports a `struct/unknown-side` warning. |
| `layout` | Top level | `{ "wrap": 2 }`: on screen, fold the main axis into 2–4 rows. Use when the main chain is too long to read on first paint; see `screen/first-screen-legibility`. The engine also tries wrapping automatically when an architecture figure is overlong. |
| `legend` | Top level | Automatic legend. On screen destinations (`web.*`, `doc.canvas`) it defaults on; journals and slides default off; `false` turns it off, `true` forces it on. Lists only the categories and edge types this figure uses. Exporting PPTX, draw.io, or Excalidraw carries the legend along as shapes that can be moved or deleted individually. |
| `requirements` | Top level | Requirement ledger; see below |

### Requirement ledger `requirements`

Things the user named must be shown, written one by one with the element that draws them. The receipt's `figure.requirements` reports `shown / missing / dropped`; a missed one reports a `struct/dropped-requirement` warning.

```json
"requirements": [
  { "need": "Idempotency key", "by": ["idem"] },
  { "need": "Timeout retry", "by": ["order->pay"] },
  { "need": "Audit log", "dropped": "This figure shows only the write path; audit is in the dataflow figure" }
]
```

- `by` writes an id, a `from->to` (one edge), or the label as-is on the element.
- When space is tight, first free room with `layout.wrap`, `near`, `side`, or the timeline's `axis.breaks`; do not delete silently. If something must be dropped, write `dropped` with the reason and tell the user at delivery.
- Without `requirements`, no check runs and no extra tokens are spent; write it only once the user lists three or more requirements.

## Source binding

```json
"repository": { "url": "https://github.com/org/repo", "revision": "<40-char commit SHA>", "linkMode": "web" }
```

- `revision` must be the full 40-char SHA, obtained with `git rev-parse HEAD`. A `url` carrying a username, password, or token errors out directly. When the local repository has no remote, write `"linkMode": "local-only"`.
- Declaring `sources` requires `--repo-root <repo directory>`: the engine verifies under that commit that the file exists and line numbers are in range, and only then puts code snippets into the reader; static exports (SVG, PDF, PPTX) carry no source markers.
- Write in `sources` only files and line numbers you actually opened and read. A failed check means the whole figure does not ship.

## Common structural errors in the receipt

| Code | Meaning | Fix |
|---|---|---|
| `struct/dangling-edge` | An edge or message points at a nonexistent id | Add that element or delete the edge |
| `struct/duplicate-id` | Repeated id | Make them unique |
| `struct/node-id` | Missing id or illegal characters | Fix per the id rules above |
| `struct/no-nodes` | The body array for this kind is empty | See which array is required on each page's "Minimal example" |
| `struct/presentational-field` | Coordinates or appearance fields written | Remove them; write intent fields instead |
| `struct/kind` | Misspelled `kind` | Use the name in the table above |
| `struct/dropped-requirement` (warning) | A ledger requirement has no element drawing it | Add the element, free room with layout intent, or write `dropped` with the reason |
| `struct/unknown-near` (warning) | `near` points at a nonexistent id | Correct the id |

Geometry, font-size, and contrast rule codes match v1; look them up in `references/repair.md`.
