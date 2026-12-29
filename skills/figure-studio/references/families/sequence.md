# sequence: sequence diagram

Messages between participants in time order: API call chain, cache origin fetch, auth handshake, multi-agent collaboration. Participants lay out horizontally, time runs top to bottom.

## Minimal example

```json
{
  "schema": 2,
  "kind": "sequence",
  "title": "Order Placement",
  "participants": [
    { "id": "u", "label": "User", "role": "user" },
    { "id": "w", "label": "Web", "role": "frontend" },
    { "id": "a", "label": "Order Service" },
    { "id": "p", "label": "Payment Gateway", "role": "external" }
  ],
  "messages": [
    { "from": "u", "to": "w", "label": "Submit order" },
    { "from": "w", "to": "a", "label": "POST /orders", "activate": true },
    { "from": "a", "to": "a", "label": "Check inventory" },
    { "from": "a", "to": "p", "label": "charge(card)" },
    { "fragment": "alt", "branches": [
      { "guard": "Charge succeeded", "events": [
        { "from": "p", "to": "a", "label": "ok", "kind": "return" },
        { "from": "a", "to": "w", "label": "order.created", "kind": "async" }
      ] },
      { "guard": "Declined", "events": [
        { "from": "p", "to": "a", "label": "declined", "kind": "return" },
        { "note": "Retry once", "over": ["a", "p"] }
      ] }
    ] },
    { "from": "a", "to": "w", "label": "201 Created", "kind": "return", "deactivate": true },
    { "from": "w", "to": "u", "label": "Order placed", "kind": "return" }
  ]
}
```

## Fields

| Field | Values | Description |
|---|---|---|
| `participants` | Array; items are strings or objects | Participants; the left-to-right order is the array order. Required. |
| `participants[].id` `label` `note` | Text | Name and caption in the top box |
| `participants[].role` | See the role table in `README.md` | Default `backend` |
| `participants[].brand` `sources` | | As in `README.md` |
| `messages` or `events` | Array | Written in time order. Items are messages, notes, or fragments. Required. |

**Message**

| Field | Values | Description |
|---|---|---|
| `from` `to` | Participant id | Equal means a self-call, drawn as a small loop back to itself |
| `label` | Text | Message name, method name |
| `kind` | `sync` (default) `return` `async` `emphasis` `security` | Solid, dashed return, async, emphasis, security |
| `activate` | `true` | The receiver's activation bar starts when this message arrives |
| `deactivate` | `true` | The sender's activation bar ends after this message is sent |
| `id` | Text | Optional. Write it when `fig diff` should compare a revision precisely; see below. |

**Note**: `{ "note": "text", "over": ["a", "p"] }` spans several participants, or `{ "note": "text", "at": "a" }` hugs one participant.

**Fragment**: `{ "fragment": "<type>", "guard": "condition", "events": [...] }`; with several branches write `"branches": [{ "guard": "...", "events": [...] }, ...]`. Types: `alt` (one of many), `opt` (optional), `loop`, `par` (parallel), `break`, `critical`, `seq` (a box only). Fragments may nest.

On screen destinations, a note right after a single message and explaining only it merges into the second line of that message's label, instead of taking its own line. Journals and slides still draw it separately.

## How to write it clearly

- One sequence diagram covers one interaction. Beyond 8 participants or 30 messages, split into two.
- Return messages use `kind: "return"`; readers tell request from response by the dashed line.
- Activation bars come in pairs: `activate` goes on the incoming message, `deactivate` on the last message this participant sends.
- When many messages pass between two participants and a revision is coming, write an `id` on each message. Without it, `fig diff` aligns by sender and receiver, and inserting a message makes the later ones show as "changed".
