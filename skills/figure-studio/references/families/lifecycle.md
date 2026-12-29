# lifecycle: state machine

Which states an object flows between: orders, tickets, releases, task retries. The normal path pulls into one main line; branches such as waiting, failure, and retry hang above and below it, and rollback transitions route back from the outside.

## Minimal example

```json
{
  "schema": 2,
  "kind": "lifecycle",
  "title": "Document Review",
  "states": [
    { "id": "start",     "label": "Start", "type": "start" },
    { "id": "draft",     "label": "Draft" },
    { "id": "review",    "label": "In Review", "note": "Two reviewers" },
    { "id": "check",     "label": "Approved?", "type": "decision" },
    { "id": "published", "label": "Published", "type": "success" },
    { "id": "rejected",  "label": "Rejected", "type": "failure" },
    { "id": "archived",  "label": "Archived", "type": "terminal" }
  ],
  "transitions": [
    ["start", "draft"],
    ["draft", "review", "Submit"],
    ["review", "check"],
    ["check", "published", "Yes"],
    ["check", "rejected", "No"],
    ["rejected", "draft", "Revise"],
    ["published", "archived", "Expire"]
  ]
}
```

## Fields

| Field | Values | Description |
|---|---|---|
| `states` or `nodes` | Array | States. Required. |
| `states[].type` | See below | State kind; determines shape, color, and whether it can join the main line |
| `states[].label` `note` `tag` `focal` `sources` | | As in `architecture.md` |
| `transitions` or `edges` | `[from, to, event?]` or object | Transitions. The label names the event that triggers it. |
| `transitions[].kind` | `flow` `emphasis` `async` `security` `feedback` `skip` | Line type. `dashed` is treated as `feedback`. |
| `mainPath` | State id array | Main line. When omitted, the engine infers it; see below. |

## State kinds `type`

| `type` | Drawing | On main line |
|---|---|---|
| `active` (default) | Rectangle | Yes |
| `start` | Capsule | The starting point |
| `decision` | Diamond | Yes |
| `success` | Capsule, automatically emphasized | Yes |
| `completed` `terminal` | Capsule | Yes |
| `waiting` | Data-class color | No |
| `failure` | External-class color with error badge | No |

Colors follow the state category: start/end and success one color, in progress one, waiting one, failure one; the legend lists them by these categories. The error badge draws only on `failure`. `pending` is treated as `waiting`, `failed` `error` `cancelled` as `failure`, and `final` `end` as `terminal`.

## How the engine lays out

- **Main-line inference**: without `mainPath` (or fewer than two states), it starts from the `start` state and follows transitions to the longest chain; back edges do not count, and `waiting` and `failure` stay off the main line. Without a `start` state, it starts from the first state with no incoming transition, and if there is none, from the first state.
- **Back edges**: ordinary transitions running back along the main line are treated as `feedback` automatically, routing back from the outside of the main line instead of crowding the forward edges.
- **Branches**: states off the main line lay out above or below it, aligned with the main-line state they connect to.
- If the inferred main line is not what you want, write `mainPath` explicitly.
- **On screen, the start dot is drawn filled**: when the main line starts from a `start` state, screen destinations add a UML-style filled small dot before it, connecting an edge into `start`, so the reader sees at a glance where it begins. This dot does not enter the legend, does not count as a main-line number, and is not drawn on journals or slides.
- **Narrow destinations** (document, single-column journal, social): when a row does not fit, the whole figure turns vertical: main line top to bottom, waiting states left, failure and terminal states right.

`success` is emphasized automatically; when emphasizing manually, keep to at most two per figure.
