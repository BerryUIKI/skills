# Comparing two figure versions

When the architecture changes, a step is added, or the table schema moves, the reader does not want two figures; they want "what changed".

```bash
fig diff old.fig.json new.fig.json [--style S] [--medium M] [--out DIR] [--exit-code]
```

It produces three outputs in `out/` next to the new file:

| File | Content |
|---|---|
| `<new-name>.diff.html` | Single-file page: Before / Changes / After tabs (switch with 1, 2, 3), a change list on the right; clicking a row jumps to the corresponding element in the change view (Changes) |
| `<new-name>.diff.svg` | The change view, ready to paste into a document or PR |
| `<new-name>.diff.json` | Receipt: SHA-256 of both files, each change, what was drawn and what was not |

## How alignment works

- Elements align by `id`, never by position or text. A relabeled box counts as a "change", not "delete one and add one". So **do not change ids when revising**.
- Edges align by `id` when present, otherwise by `from>to`; when several edges share the same pair of nodes, they are numbered in order of appearance.
- When mindmap nodes have no `id`, they align by the label path from the root to them (`/Launch/Product/Docs`); changing an upper label makes every node below count as deleted and re-added. Write `id` when stability matters.
- Changing only the position/grouping (`parent`, group, lane, phase, column, `domain`, `package`) is a "move"; changing any other field is a "change".
- When a group's members change, and that change is entirely caused by members themselves being added, removed, or moved, it is recorded only on the members, not repeated on the group.
- Title, caption, `mainPath`, declaration order (which affects layout), and other top-level fields (quadrant axes, etc.) count as figure-level changes. Two different files are never reported as identical.
- The two files error out directly when their `kind` differs: that is two figures, not two versions of one.

## Change view

The two versions merge into one figure laid out once, so elements from Before and After stay in place in the change view instead of jumping around:

| Mark | Meaning | Drawing |
|---|---|---|
| `+` | Added | Green box, edges in the same color |
| `−` | Removed | Kept in place, faded and dashed |
| `~` | Changed | Blue dashed box |
| `→` | Moved / rewired | Purple dashed box |

Colors come from the Okabe–Ito colorblind-safe palette, and each state also has its own symbol, so grayscale print still separates them. The style's own emphasis in the change view (focus box, main-path accent, `emphasis` edges) is turned off so it does not blend with the change colors; semantic edge types such as `security` are kept.

It draws with `editorial-hairline` by default; if a `style.lock.json` exists, the locked style is used, and `--style` may also specify one. Before and After are just the normal renders of each file; checks still run, and the state is written to the receipt.

## What to tell the reader

Follow the receipt's `changes`; do not count them yourself. `delta.notShown` in the receipt lists changes that are in the list but cannot be marked on the figure (for example changes inside a sequence fragment); call those out separately.

## Multipanel

Multipanel figures compare panel by panel. Panels align by `id`, then by `label` when there is no `id`, and only then by position; so give panels an `id` or a stable label, and inserting a panel will not make everything after it count as changed. Each row in the change list is prefixed with the panel name, for example `[Training] Model renamed to Encoder`; when a whole panel is added or removed, its box is marked too. Elements inside a panel align by `id` as usual.
