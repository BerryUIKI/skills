# Brand badge (`brand`)

When a node or actor is written as `"brand": "postgresql"`, a small technology-stack mark is drawn to the left of its label. This is optional: omit it and nothing appears, yet the figure still ships.

## Typical use

Write only the name in the structure file; leave the rest to `finalize`:

```json
{ "id": "db", "label": "Order DB", "role": "database", "brand": "postgres" }
```

- **Any common name works**: `postgres`, `PostgreSQL`, `k8s`, `kafka`, `Node.js`, `node-js` are all recognized. Case, spaces, dots, and hyphens do not matter.
- **The mark is fetched automatically on the first render**: when `finalize` finds a mark the figure does not have yet, it pulls it from Simple Icons (pinned version 16.28.0, 3000+ technology and product marks) and stores it in `fig-brands.json` next to the structure file. Later figures in this directory reuse it directly, with no further network access.
- **The HTML carries only the marks actually used**, so the page still opens offline and styles can be switched inside it.
- **A misspelled name raises a warning**: the receipt carries `brand/not-found` along with the closest name (for example `postgress` suggests `postgresql`). That badge first shows its role icon; delivery is not affected.

Commit `fig-brands.json` alongside the structure file, so others get the same figures without network access.

## Commands

```bash
fig brands add postgres kafka redis      # fetch into this directory's fig-brands.json (--dir picks a directory)
fig brands search mongo                  # look up by name; returns available ids
fig brands list                          # see which marks this directory has and which are built in
```

- **Offline or intranet**: first run `npm pack simple-icons@16.28.0` on a machine with network access, bring the resulting `.tgz` over, and use `fig brands add <name> --from simple-icons-16.28.0.tgz` or `finalize ... --brands-from simple-icons-16.28.0.tgz`.
- **Do not let finalize go online**: add `--offline`, or set the env var `FIG_OFFLINE=1`. Missing marks raise a warning only.
- Marks are fetched in this order: local cache, jsDelivr, unpkg, and finally your own npm registry via `npm pack` (company mirrors work too). The cache lives in `~/.cache/figure-studio/`; use `FIG_CACHE_DIR` to move it.

## A few built in

When a mark is absent from Simple Icons or cannot be fetched, the names below use simplified marks drawn by this project (not official marks): `aws` `azure` `openai` `grpc` `java`, plus `nginx` `kong` `envoy` `etcd` `graphql` `opentelemetry` `milvus` `tidb` `apache-spark` `langchain`. Prefer the official mark when one is available.

## Adding your own marks

For internal company systems or products absent from Simple Icons, add an entry directly under `marks` in `fig-brands.json`:

```json
{
  "schema": 1,
  "marks": {
    "acme-bus": { "title": "Acme Bus", "hex": "0F766E", "path": "M4 4h16v16H4z", "aliases": ["acmebus"] }
  }
}
```

| Field | Description |
|---|---|
| Key | The mark id; in the structure file `brand` may be this id, `title`, or any `aliases` entry |
| `title` | The name |
| `hex` | One color, six hex digits; a leading `#` is optional |
| `path` | One SVG path string (only the `d` content, not a whole SVG), drawn in a 24×24 box |
| `viewBox` | Optional; write it when the box side is not 24 |
| `aliases` | Optional, alternative names |

Only path data is accepted, not a whole SVG, so no script or external reference can slip into the page. A malformed entry reports `brand/invalid-mark` and is not drawn.

A single figure may also carry its marks directly in the top-level `brandMarks` of the structure file (same format as `marks`); it takes precedence over `fig-brands.json`.

## License

Simple Icons is released overall under CC0, but individual marks carry their own licenses, and trademarks belong to their respective owners. Every entry in `fig-brands.json` records the source, license, and usage-guidelines links (`source`, `license`, `guidelines`). Check the relevant brand's guidelines before using it in external-facing material.
