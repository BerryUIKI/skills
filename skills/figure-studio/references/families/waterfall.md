# waterfall: call-duration waterfall

In one request or one agent run, when each call starts, how long it took, and who is whose child call. One shared time scale, parents and children indented, concurrent call bars overlap, and the critical path is marked automatically.

Copy numbers as in the trace; do not estimate.

## Minimal example

```json
{
  "schema": 2,
  "kind": "waterfall",
  "title": "GET /checkout",
  "unit": "ms",
  "spans": [
    { "id": "root",  "name": "GET /checkout", "service": "gateway", "start": 0, "duration": 420 },
    { "id": "auth",  "name": "auth.verify", "service": "auth", "start": 5, "duration": 40, "parent": "root" },
    { "id": "cart",  "name": "cart.load", "service": "cart", "start": 50, "duration": 120, "parent": "root" },
    { "id": "db1",   "name": "SELECT cart", "service": "postgres", "start": 60, "duration": 90, "parent": "cart" },
    { "id": "price", "name": "pricing.quote", "service": "pricing", "start": 175, "duration": 230, "parent": "root" },
    { "id": "tax",   "name": "tax.calc", "service": "tax", "start": 190, "duration": 180, "parent": "price", "error": true }
  ]
}
```

## Fields

| Field | Values | Description |
|---|---|---|
| `unit` | `ms` (default) `s` `us`, etc. | Time unit, printed after the scale and each duration |
| `spans` | Array | Calls. Required. Order is free: the engine builds a tree from parent-child relations, and siblings order by start time. |
| `spans[].id` | Text | Required |
| `spans[].name` (or `label`) | Text | Call name, such as method name, SQL, tool name |
| `spans[].service` | Text | Owning service; shown beside the name |
| `spans[].start` | Non-negative number | Start time relative to the trace start |
| `spans[].duration` or `end` | Non-negative number | Duration, or end time; one of the two |
| `spans[].parent` | Span id | Parent call. Root omits it. |
| `spans[].status` | `error` `timeout` `retry` `cancelled` | Status, printed after the duration ("· timeout"). `error` and `timeout` mark red. `"error": true` equals `"status": "error"`. |
| `spans[].detail` (or `note`) | Text | Supplementary note, such as cache miss, retry count. Not drawn on the figure (no room in the row); shown only in the interactive reader's detail card. |
| `spans[].critical` | `true` | Mark the critical path manually. Once any one is written, automatic inference stops. |
| `spans[].sources` | | As in `README.md` |

## Critical path

When no span writes `critical`, the engine starts from the root call that ends latest and walks back: at each level it takes the child call that ends latest, then continues along sibling calls that abut it end-to-end without overlap. Spans on this chain are marked critical, so the reader sees at a glance what pulled the total duration.

If the inferred chain is not the one you mean to explain, write `critical: true` yourself.

A span on the critical path taking more than a fifth of the total gets a `★` after its duration. Two summary lines print under the legend automatically: "Total duration" and "Time spent on" — the top three spans by **self time** on the critical path (after subtracting child calls), with each share. The reader does not have to subtract themselves.

In category-colored styles (`product-light`, etc.), each `service` has one color, and calls of the same service share it.

## On screen

On screen the engine also tries a layout that stretches the time axis to fill one screen, compared against the compact layout by the same scoring. When short spans cluster and labels do not fit, the stretched version usually wins. Journals and slides are unaffected.

## Common rule codes

| Code | Meaning | Fix |
|---|---|---|
| `waterfall/invalid-timing` | `start` or `duration` is not non-negative, or `end` precedes `start` | Fix the numbers per the trace |
| `waterfall/unknown-parent` | `parent` points at a nonexistent span | Fix the spelling or remove `parent` |
