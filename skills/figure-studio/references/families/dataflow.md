# dataflow: staged data pipelines

Where data goes from source through which processing to land: ETL, feature engineering, log pipelines, field-level lineage, sensitive-data flow. Each stage is a column, the column header names the stage, and sensitive data stands out.

When what you want to express is call relationships rather than data flow, use `architecture`.

## Minimal example

```json
{
  "schema": 2,
  "kind": "dataflow",
  "title": "User Behavior DW",
  "stages": ["Collect", "Cleanse", "Model", "Serve"],
  "nodes": [
    { "id": "app",   "label": "App Events", "role": "source", "stage": 0, "outputs": ["user_id", "event", "ts"] },
    { "id": "kafka", "label": "Raw Logs", "role": "queue", "stage": 0, "brand": "apache-kafka" },
    { "id": "clean", "label": "Dedup & Mask", "stage": 1, "inputs": ["user_id", "event", "ts"], "outputs": ["uid_hash", "event", "ts"] },
    { "id": "dwd",   "label": "Detail Table", "role": "database", "stage": 2, "pii": true },
    { "id": "agg",   "label": "DAU Rollup", "stage": 2, "inputs": ["uid_hash", "ts"] },
    { "id": "bi",    "label": "Report", "role": "frontend", "stage": 3 }
  ],
  "flows": [
    ["app", "kafka"],
    ["kafka", "clean", "JSON"],
    { "from": "clean", "to": "dwd", "classification": "PII" },
    ["clean", "agg"],
    ["agg", "bi", "hourly"]
  ],
  "mainPath": ["app", "kafka", "clean", "agg", "bi"]
}
```

## Fields

| Field | Values | Description |
|---|---|---|
| `stages` | Array; items are strings or `{ id, label }` | Stages; one column per stage, left to right |
| `nodes` | Array | Processing nodes. Required. |
| `nodes[].stage` | Stage index (from 0), stage id, or stage name | Which column it sits in. When omitted, the engine splits columns by edge order. |
| `nodes[].row` | Integer | Vertical order within the column; smaller on top. When omitted, the engine orders to reduce crossings. |
| `nodes[].role` | See the role table in `README.md` | Default `processor` |
| `nodes[].pii` | `true` | Contains personal sensitive information: add a `PII` badge and switch the status color |
| `nodes[].inputs` `outputs` | Field name array | Declare field lineage, see below |
| `nodes[].label` `note` `tag` `brand` `state` `focal` `sources` | | As in `architecture.md` |
| `flows` or `edges` | `[from, to, label?]` or object | Data flow |
| `flows[].classification` | Text | Data classification, such as `PII` `Internal`; shown after the label as `[PII]` |
| `flows[].kind` | `flow` `emphasis` `async` `security` `feedback` | Line type, same meaning as in `architecture.md` |
| `flows[].channel` | Short text, such as `realtime` `batch` | Which pipeline this flow belongs to. With two or more channels, each pipeline's edges use one color, and the legend lists counts by pipeline. Edges on the main chain (`mainPath`) still use the accent color. |
| `mainPath` | Id array | Main pipeline; straightened as much as possible |

## Field lineage check

When a node writes `inputs` and its upstream nodes write `outputs`, the engine verifies every input field can be found in an upstream output. A miss reports a `dataflow/lineage-mismatch` warning listing the missing fields and what the upstream actually has. When the upstream writes no `outputs`, no check runs, so no false positives.

In the example above, `agg` needs `uid_hash` and `ts`, both present in upstream `clean`'s outputs; it passes.

## How to write it clearly

- Stage names are verbs or noun phrases; four to six stages read best.
- Mark sensitive data with `pii` on nodes and `classification` on edges; it stands out more than writing "(sensitive)" in the label and reaches the receipt.
- When realtime and batch paths coexist, write `channel` on each flow; it reads better than writing "realtime" or "batch" in labels: colors separate at a glance, and the legend explains automatically.
