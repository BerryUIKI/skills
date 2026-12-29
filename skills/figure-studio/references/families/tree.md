# tree: hierarchy tree (schema 2)

Parent-child relationships: code repository directory, capability breakdown, org chart. Three layouts: top-down, left-to-right, folder-style indent.

The v1 `pattern: "tree"` (`references/patterns/tree.md`) suits classification trees in papers; for source binding, stack badges, or an indented directory tree, use the form on this page.

## Minimal example

```json
{
  "schema": 2,
  "kind": "tree",
  "title": "Repository Structure",
  "mode": "indent",
  "nodes": [
    { "id": "root", "label": "figure-studio/", "role": "container" },
    { "id": "scripts", "label": "scripts/", "parent": "root" },
    { "id": "fig", "label": "fig.mjs", "parent": "scripts", "note": "CLI entry point", "brand": "node-js" },
    { "id": "lib", "label": "lib/", "parent": "scripts" },
    { "id": "styles", "label": "styles/", "parent": "root" },
    { "id": "refs", "label": "references/", "parent": "root", "focal": true }
  ]
}
```

## Fields

| Field | Values | Description |
|---|---|---|
| `nodes` | Array | Nodes. Required. Sibling order follows array order. |
| `nodes[].parent` | Node id | Parent node. Root node omits it. |
| `nodes[].role` | See the role table in `README.md` | Default `module` |
| `nodes[].label` `note` `brand` `glyph` `focal` `sources` | | As in `architecture.md` |
| `edges` | `[parent, child, label?]` array | Use edges for parent-child instead of `parent`; with `edges` written, `parent` is ignored |
| `mode` | `down` (default) `right` `indent` | Top-down, left-to-right, indented directory tree |

## How to choose a layout

- `down`: org chart, capability breakdown; few levels, not many nodes per level.
- `right`: saves space horizontally when levels are many and labels are long.
- `indent`: file directory, config-item hierarchy; one item per line like an editor sidebar.
