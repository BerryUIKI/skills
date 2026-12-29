# Importing older figures

The user pastes Mermaid, or gives a draw.io, Excalidraw, or Archify file, wanting a redrawn, presentable figure. Import keeps structure only: nodes, edges, groups. Position, color, and font are dropped and decided again by the layout engine and style.

The imported result is a draft. It saves you the copying; the judgment is still yours.

## Mermaid

```bash
fig import mermaid old.mmd --out method.fig.json
```

The kind is judged from the first line and converted to the matching native kind:

| Mermaid | Structure file | Notes |
|---|---|---|
| `graph` / `flowchart` | schema 1 flow diagram | `kind` guessed from shape; `-.->` is `async`; an edge pointing back to an earlier one is `feedback`; `subgraph` is a group |
| `sequenceDiagram` | `kind: sequence` | `actor` reads as `role: user`; `-->>` is `return`, `-)` is `async`; `+`/`-` and `activate` read as activation bars; `alt/opt/loop/par/critical/break` read as fragments; `Note over A,B` reads as a note |
| `erDiagram` | `kind: erd` | `PK` `UK` `FK` and comments in entity blocks are kept; crow's-foot such as `||--o{` converts to `cardinality` |
| `classDiagram` | `kind: class` | `<|--` inheritance, `..|>` realization, `*--` composition, `o--` aggregation, `-->` association, `..>` dependency; `<<interface>>` reads as `stereotype` |
| `stateDiagram` / `-v2` | `kind: lifecycle` | `[*]` reads as start and end; `<<choice>>` is `decision`; composite states flatten |
| `gantt` | `kind: timeline` | `section` is a lane; tasks become events by start date, duration goes into `detail`; `after x` computes the date; `milestone`, `crit`, `done` map to event kinds |

Not read: `style` `classDef` `linkStyle`, sequence `box` and `rect`, class multiplicity annotations, state diagram concurrent regions, Gantt `excludes`. Whatever was dropped is named in `notes`. Pie charts, quadrant charts, git graphs, and other Mermaid kinds error out directly; write the structure file yourself.

When the user pastes Mermaid in chat, save it to a file first, then import; for a very short snippet, writing the structure file directly is faster.

## draw.io

```bash
fig import drawio old.drawio --out method.fig.json
```

- Shapes with text become nodes; cylinder, diamond, ellipse, parallelogram, etc. guess `kind` by shape. Text after the first line separated by a line break in an HTML label reads as `note`.
- Connectors glued to a shape at both ends become edges. Unconnected edges are not read out; the report states how many there are, and they must be reconnected in draw.io or added by hand.
- A shape holding other shapes becomes a group.
- Node order follows their on-page position: a horizontally spread figure left to right, a vertical one top to bottom.
- Only the first page is read.

## Excalidraw

```bash
fig import excalidraw old.excalidraw --out method.fig.json
```

- Rectangles, ellipses, and diamonds with text become nodes; in manually wrapped text, the first line is the label and the rest is `note`.
- Text directly below an empty shape (or grouped with it) counts as its label; this is how icon-style nodes draw.
- Arrows bound to shapes at both ends become edges; an unbound endpoint is guessed by which shape it lands on, and the report says how many were guessed.
- Frames and big boxes enclosing other shapes become groups, nestable.
- Dashed boxes are `external`; dashed arrows are `async`. Hand-drawn strokes and images are dropped.

## Archify

```bash
fig import archify old-system.architecture.json --out old-system.fig.json
```

Archify's semantic fields (`components`/`boundaries`/`connections`, `participants`/`messages`, `entities`/`relationships`, etc.) are already directly readable; the migration does only four things:

1. Strip hand-written geometry: `pos` `size` `width` `via` `y` `fromSide` `labelDy` `pad` `viewBox`, etc.; coordinates go to the layout engine.
2. Replace `diagram_type` with `kind`, hoist `meta.title` to top level, and output `schema: 2`.
3. Sequence activation bars are pixel intervals; convert them to `activate` / `deactivate` on messages first. Phase bands (`segments`) are dropped and named in `notes`.
4. ER `fromCardinality` / `toCardinality` convert to `cardinality`.

Boundary `wraps` are kept as-is: when one boundary's members are a subset of another (or identical and written later), it nests automatically. Archify's `explainer` pages do not support import; import each panel's figure separately.

## Images

When the user provides an image (screenshot, scan), read the nodes and relationships from it, write the structure file, and ask the user to verify the content. Arrow direction and text are easiest to misread.

## After importing

1. Read `notes`; it lists guesses and what was dropped.
2. Add the `title`.
3. Check each `kind` one by one. Import can only guess by shape; the meaning is yours to decide.
4. Write `mainPath` when the main chain is clear.
5. Shorten over-long labels; move the explanation to `note`.
6. Split the figure when there are too many nodes. Older figures tend to put everything in.
7. Run `finalize` as usual.

An imported older figure often exceeds the style's node limit or has messy edges. Do not copy it over; first ask what the figure most needs to show, then decide what to keep.
