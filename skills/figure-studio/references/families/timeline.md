# timeline: timeline

Events sit on a proportionally scaled axis by real time: incident review, release evolution, project milestones. Different sources (system, team, customer) each occupy a lane sharing one axis, so who came first and how long the gap is show at a glance.

## Minimal example

```json
{
  "schema": 2,
  "kind": "timeline",
  "title": "Payment Incident Review",
  "timezone": "Asia/Shanghai",
  "lanes": [
    { "id": "sys",  "label": "System" },
    { "id": "team", "label": "On-call" }
  ],
  "events": [
    { "id": "deploy",   "at": "2024-03-04T09:00:00+08:00", "title": "Release v42", "lane": "sys", "kind": "deploy" },
    { "id": "alert",    "at": "2024-03-04T09:12:00+08:00", "title": "Error-rate alert", "lane": "sys", "kind": "alert", "detail": "5xx rose to 8%" },
    { "id": "page",     "at": "2024-03-04T09:15:00+08:00", "title": "Page on-call", "lane": "team", "kind": "action" },
    { "id": "rollback", "at": "2024-03-04T09:31:00+08:00", "title": "Rollback", "lane": "team", "kind": "mitigation" },
    { "id": "ok",       "at": "2024-03-04T09:40:00+08:00", "title": "Recovered", "lane": "sys", "kind": "recovery" }
  ],
  "links": [["deploy", "alert", "introduced"], ["rollback", "ok"]]
}
```

## Fields

| Field | Values | Description |
|---|---|---|
| `lanes` | Array; items are strings or `{ id, label }` | Lanes, top to bottom. One lane when omitted. |
| `events` | Array | Events. Required. |
| `events[].at` (or `time`) | ISO 8601 timestamp or date | When it happened. When every event is a valid time and there are at least two, the axis scales by real interval. |
| `events[].title` (or `label`) | Text | Event name |
| `events[].detail` (or `note`) | Text | Supplementary note |
| `events[].lane` | Lane id | Falls into the first lane when omitted |
| `events[].kind` | See below | Event kind; determines color and marker |
| `events[].focal` `sources` | | As in `README.md` |
| `links` | Array; items are `[from, to]`, `[from, to, "label"]`, or `{ from, to, label, kind }` | Causality between events, for example "release → alert". When a label does not fit between two cards, the later one moves to the next row to make room. `kind` is one of `flow` (default) `async` `feedback`. Connect only events with real causality; do not chain every adjacent event — the time-ordered axis already expresses order. |
| `timezone` | IANA zone such as `Asia/Shanghai` `America/New_York` | Ticks print in this zone, including DST |
| `mode` | `"illustrative"` | Illustrative axis: events are evenly spaced, not by real interval |
| `axis.breaks` | `"auto"` (default) `"none"`, or `[["start", "end"], …]` | Cut long idle stretches from the axis: when an interval between events is much wider than elsewhere, that segment draws a break mark showing how long was omitted. No event is ever cut. |
| `events[].assumed` | `true` | Inferred event, dashed card |

## Event kinds `kind`

| `kind` | Meaning |
|---|---|
| `change` (default) `deploy` `release` | Change, release |
| `alert` `incident` `error` | Alert, incident. `alert` and `error` carry an error marker; `alert` is emphasized automatically. |
| `action` `mitigation` | Human action |
| `recovery` `resolved` | Recovery. `recovery` carries a recovery marker. |
| `milestone` | Milestone |

Colors follow meaning: change one color, alert/incident one, human action one, recovery one, milestone one; the legend lists them by these categories. Category-colored styles (`product-light`, etc.) draw events uniformly as cards, separated only by color and marker; other styles keep shape differences as a second cue beyond color.

When the figure has an alert (or incident) and a later recovery, a line prints under the legend automatically: "Impact duration: 20m 20s (14:02 → 14:22)", measured from the first alert to the first recovery after it.

## Time and timezone

- Ticks print in the author's timezone, not the machine's: first check `timezone`; without it, use the offset carried in the timestamp (`Z`, `+08:00`); a bare date (`2024-03-04`) counts as UTC; a timestamp with no offset prints as the local wall-clock value as given.
- Use one timestamp format in a figure, preferably all with offsets.
- When the destination is narrow, the axis compresses: close events stagger into two rows, ticks thin out, and lane names move above the lane.
- If one `at` is not a valid time (for example "day 3"), the whole axis becomes illustrative and events space evenly. For an illustrative timeline, write `"mode": "illustrative"` directly so readers do not mistake intervals for meaningful.
- When timestamps carry seconds (`14:02:37`), ticks and impact duration print to the second; when all are whole minutes, they print to the minute only.
- Ticks use a step the reader can count: whole seconds, whole minutes, 5 minutes, 15 minutes, hour, whole day.

## How to write it clearly

- `alert` is emphasized automatically. Keep to at most two emphasized per figure; with many alerts, keep the most critical as `alert` and write the rest as `incident`.
- In a review figure, split "who did what" and "what the system did" into two lanes. Connect causality with `links`, only the pairs that truly cause one another.
- For a review with nobody on call at night and a quiet stretch of dozens of minutes, do not delete events to tighten it: `axis.breaks` breaks that idle segment by default.
