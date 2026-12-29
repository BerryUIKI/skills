---
name: figure-studio
description: Draw diagrams as code — one structure file yields three deliverables: a single-file interactive HTML you can click through, publication figures laid out for journal column widths / slides / Xiaohongshu (SVG, PDF, PNG), and directly editable PPTX, draw.io and Excalidraw whose connectors stay attached to shapes. Covers system architecture diagrams, C4, swimlane workflows, sequence diagrams, data flows, state machines, ER diagrams, UML class diagrams, directory trees, mind maps, incident timelines, latency waterfalls, quadrants, paper method figures with (a)(b)(c) multi-panel layouts, technical roadmaps, and hand-drawn explainers; when diagramming an architecture from a code repository it binds nodes to verified source line ranges; it can also produce a before/changes/after diff page. Seventeen styles (research, hand-drawn, engineering) re-flow automatically on style change, checking font size, contrast, color-blindness and grayscale; formulas can be written directly as $...$. Use when the user says "draw a diagram", "architecture diagram", "sequence diagram", "ER diagram", "flowchart", "method figure", "technical roadmap", "hand-drawn style", "paper figure", "I want to edit it in PPT", "draw the structure of this repo", "draw what changed this time", "switch the style", or pastes Mermaid, draw.io, Excalidraw or Archify to redraw. Not for statistical charts like bar or line charts, nor for photo-realistic illustration.
---

# Figure Studio

Turn an idea into a diagram and deliver it where it's going: an HTML coworkers can click through, a vector figure for papers and slides, or a PPTX someone will keep editing.

**Principle**: you only write the structure file `fig.json`: what exists, how it connects, how it groups, what order things come in. No coordinates, colors or font sizes. The engine measures text, lays out and routes edges for the chosen style, then checks against the destination. So the same file can change style without redrawing, re-flows when the destination changes, and a one-line edit only touches that spot.

**Your job**: understand the content, decide which single sentence the diagram must convey, pick the diagram kind, write the structure, look at the figure, and fix the structure from the receipt. Position and color belong to the engine. The receipt never asks you to nudge a box, and you never write coordinates.

---

## Scope

| The user wants | How to do it |
|---|---|
| System architecture, deployment topology, trust boundaries, C4, swimlane workflows, sequence, data flow, state machine, ER, class diagram, directory tree, mind map, timeline, latency waterfall, quadrant, multi-panel | `schema: 2` plus the matching `kind`, see `references/families/` |
| Paper method figures, framework diagrams, technical roadmaps, taxonomy trees, cycle diagrams, option comparison | `pattern` layouts (`schema: 1` or `2` both work), see `references/patterns/` |
| Read a code repository and draw its structure; click nodes to see source | `architecture` / `c4` etc. plus `sources` plus `--repo-root`, see "Source binding" |
| Hand-drawn explainer, knowledge cards for WeChat, Xiaohongshu, courseware | Any kind plus the hand-drawn style plus `social.*` destinations |
| An editable PPTX, draw.io or Excalidraw | `--to pptx,drawio,excalidraw` |
| A revised version of the same diagram, showing what changed | `fig diff` |
| Existing Mermaid (flow/sequence/ER/class/state/gantt), draw.io, Excalidraw or Archify diagrams | `fig import` first, then render as usual |
| Bar, line, scatter charts | ❌ Use matplotlib, ECharts |
| Photo-realistic illustration, cover images | ❌ Use `gpt-image-2` |
| Illustrated explainer pages, retrospective documents | ❌ This only makes figures: produce the figure with `fig finalize`, then place it in the document or slide |
| Molecular structures, circuits, mechanical drawings | ❌ They have dedicated drafting standards |

Diagram size is not capped: screen destinations (interactive HTML) can lay out 100+ nodes. Only fixed-size destinations like print and slides compute area and report `medium/physical-capacity` when it doesn't fit — split into an overview plus details, or deliver interactive HTML instead.

---

## Workflow

```
1 Read the request ── one sentence, destination, audience → pick the track
2 Write the structure ── pick the kind, read only that page, write fig.json
3 Render ──── one finalize command
4 Fix by receipt ─ at most two rounds, only edit fig.json
5 Pick a style ── the user switches style and layout on the page; if they can't open HTML, give a contact sheet
6 Deliver ──── file paths, how to read it, which checks ran
```

Scripts live in the skill directory's `scripts/`; below `fig` means `node <skill>/scripts/fig.mjs`. No dependencies to install — runs on Node 18+.

### Step 1: read the request, pick the track

Settle three things first:

- **One sentence**: what the reader should remember after looking. If you can't say it, the diagram won't be clear.
- **Destination**: on screen (share a link, paste in a wiki, engineering review), print (which journal, single or double column, thesis, grant), slides, README, WeChat, Xiaohongshu.
- **Audience**: peers, reviewers, newcomers or a general audience — decides whether labels use jargon or plain language.

The destination picks the delivery track:

| Track | When | Destination | Default output |
|---|---|---|---|
| **Screen** | Engineering review, reading code, troubleshooting reports, big figures in docs, engineering diagrams with no stated destination | `web.interactive` (the default for `schema: 2` when `--medium` is omitted) | Viewer `<name>.html`: zoom, search, node details, upstream/downstream, path probe, verified source; lets you switch style and layout on the page, export follows the current choice |
| **Publication** | Papers, theses, grants, slides, README, social platforms | `paper.*` `thesis.cn` `grant.nsfc` `slide.*` `doc.*` `social.*` | The same viewer `<name>.html` (recommended style × given layout) plus `<name>.svg`. The user switches style and layout under "Adjust" at the top right, reads the quality checks, then clicks "Copy parameters" and sends them back so you can export submission PDF/PNG with those parameters |

Both tracks can apply to the same file. If the destination can be inferred from the user's words, use it; only ask when it can't be inferred and guessing wrong is costly — e.g. "a figure for my paper" without naming where it's submitted. When unsure, run first:

```bash
fig guide "trace the order and settlement path through the order service; must be clickable to source"
```

It returns the recommended kind or pattern, destination, style, which reference page to read, and whether to confirm with the user (`ask`).

Layout and rendering are fast: **render first, then let the user choose against the figure** — don't ask a long list of questions up front.

### Step 2: write the structure

Pick the kind first, then **read only the matching page**:

| What you're drawing | How to write it | Reference |
|---|---|---|
| Systems, services, deployment, trust boundaries | `"kind": "architecture"` | `references/families/architecture.md` |
| People, systems, containers that drill down to components | `"kind": "c4"` | `c4.md` |
| Swimlane processes, approvals, CI/CD | `"kind": "workflow"` | `workflow.md` |
| Who calls whom in one request | `"kind": "sequence"` | `sequence.md` |
| Staged data pipelines, lineage | `"kind": "dataflow"` | `dataflow.md` |
| States and transitions | `"kind": "lifecycle"` | `lifecycle.md` |
| Tables, fields, primary/foreign keys | `"kind": "erd"` | `erd.md` |
| Classes, interfaces, inheritance and composition | `"kind": "class"` | `class.md` |
| Directory trees, capability breakdowns, org charts | `"kind": "tree"` | `tree.md` |
| Central-topic knowledge maps, outlines | `"kind": "mindmap"` | `mindmap.md` |
| Events laid out on real time | `"kind": "timeline"` | `timeline.md` |
| Latency breakdown of one request | `"kind": "waterfall"` | `waterfall.md` |
| 2×2 prioritization, option selection | `"kind": "quadrant"` | `quadrant.md` |
| Paper (a)(b)(c) sub-figures | `"kind": "multipanel"` | `multipanel.md` |
| Method figures, framework diagrams, input-to-output spine | `"pattern": "pipeline"` | `references/patterns/pipeline.md` |
| Technical roadmaps, layered architecture | `"pattern": "layers"` | `references/patterns/layers.md` |
| Taxonomy, breakdown | `"pattern": "tree"` | `references/patterns/tree.md` |
| Flywheels, iterative loops | `"pattern": "cycle"` | `references/patterns/cycle.md` |
| Side-by-side comparison of options | `"pattern": "compare"` | `references/patterns/compare.md` |

`schema: 2` kinds share a common shell of fields (`role`, `focal`, `brand`, `sources`, `metrics`, `views`, `cards`); for `brand` just write the common product name — the logo is fetched on the first `finalize` into `fig-brands.json` in the same directory (`references/brands.md`). All of this is in `references/families/README.md`; read it once when first writing `schema: 2`. Don't force sequence diagrams, state machines or ER into a flowchart — dedicated kinds draw better and check more strictly.

A minimal example:

```json
{
  "schema": 2,
  "kind": "architecture",
  "title": "Checkout path",
  "nodes": [
    { "id": "web",   "role": "frontend", "label": "Web / App" },
    { "id": "gw",    "role": "gateway",  "label": "API Gateway", "note": "JWT + rate limit" },
    { "id": "order", "role": "service",  "label": "Order Service", "focal": true },
    { "id": "pg",    "role": "database", "label": "Orders DB", "brand": "postgresql" },
    { "id": "mq",    "role": "queue",    "label": "order.events", "brand": "apache-kafka" }
  ],
  "boundaries": [{ "id": "vpc", "type": "vpc", "label": "Production VPC", "members": ["gw", "order", "pg", "mq"] }],
  "edges": [
    { "from": "web", "to": "gw", "label": "HTTPS" },
    { "from": "gw", "to": "order", "label": "gRPC" },
    { "from": "order", "to": "pg", "label": "write order" },
    { "from": "order", "to": "mq", "label": "Outbox", "kind": "async" }
  ],
  "mainPath": ["web", "gw", "order", "pg"]
}
```

Follow these rules when writing the structure — most of the diagram's quality depends on them:

- **One conclusion per diagram**. Two conclusions → two diagrams, or use `views` to define several named views over one large diagram.
- **Array order is reading order**. The engine lays out in that order and won't rearrange for you. Write main-path items in appearance order.
- **Keep labels short**. One name, ideally ≤8 Chinese characters or ≤3 English words. Explanations go in `note`; longer text goes in the caption or `metrics`.
- **Pick roles by meaning** (`role`, `kind`), never for a particular shape.
- **Highlight only one or two things**.
- **Draw only what really exists**. Module names, table names, call relations come from the user's material or code you've read; ask when something is missing — don't invent components.
- **Mark anything you inferred**. Nodes or boundaries you added by inference ("there should be a gateway") get `"assumed": true`: drawn as a dashed box with a question mark, listed under "to confirm" in the legend. Tell the user about each at delivery. Not marking it claims it really exists.
- **Record what the user asked to see in `requirements`**. For requests like "show idempotency", "mark retries", "include the third-party payment", write `{ "need": "idempotency key", "by": ["idem"] }` (`by` is an id, a `from->to` or a label). If it's really not drawn, write `"dropped": "reason"`. The engine checks each one lands on the diagram; missing ones raise `struct/dropped-requirement`, and the receipt lists how many were drawn, which were missed, which were dropped.
- **When requirements are described in layers, use `tiers`**. For statements like "overall it has layers A, B, C", list the top-level boundary of each layer from top to bottom with `tiers` (see "layers" in `architecture.md`); otherwise regions line up in one horizontal row and get very wide and hard to read when there are many edges.
- **Write no appearance**. Fields like `x`, `color`, `fontSize` are rejected. To influence layout, use the intents each page lists: grouping, swimlanes, `mainPath`, `flow`, `break`, `side`, grid cells, plus three generic intents: `"near": "<id>"` (in architecture diagrams, place a node or boundary next to the box containing an element), top-level `"layout": { "wrap": 2 }` (break a long chain into rows), and timeline `"axis": { "breaks": "auto" }` (cut long empty gaps, auto by default).

Formulas can appear in labels: `"$\\mathcal{L}_{\\text{CE}}$"`, `"$\\sigma(QK^\\top/\\sqrt{d_k})V$"` — supported syntax in `references/math.md`.

### Step 3: render

```bash
fig finalize arch.fig.json --json                                    # screen track: viewer
fig finalize method.fig.json --medium paper.nature.double --json      # publication track: viewer + SVG
```

One command runs validation, layout, all quality gates and rendering:

- **Both tracks produce the same kind of HTML**: `out/<name>.html` is a single-file viewer that opens offline. It opens on the laid-out diagram; the UI has only three persistent buttons: Adjust, Present, Export. The swatch book in "Adjust" shows thumbnails of this diagram under every style (fits-current-layout first, recommended ones marked); layouts are grouped into web, document, paper, slide, social. Switching re-lays out in the background without blocking, and thumbnails re-render. When a quality check fails, a red mark and count sit next to the scale bar; clicking shows the annotations on the diagram. Export to SVG, PNG, PPTX, draw.io, Excalidraw all follow the current choice; both "Adjust" and "Export" panels have "Copy parameters".
- **Screen track**: `schema: 2` without `--medium` defaults to `web.interactive`, producing only `<name>.html`. Default style is `product-light` (color by meaning, category icons, indigo main line marked ①②③, automatic legend below the diagram); if the reader's system is dark, the page switches to the twin `product-dark` keeping positions. The legend lists only the categories and line types used in this diagram; disable with top-level `"legend": false`. When the whole diagram shrinks to fit the window and text drops below 11 px, the page opens at a readable size from the start of the main line and hints that 0 shows the full diagram; the receipt raises `screen/first-screen-legibility` — consider splitting or wrapping. If Chrome is available locally, `finalize` also opens the page at 1600×1000 to measure first-screen text size; the receipt's `firstScreen` records the measured value, and too-small text raises `screen/first-screen-measured`; disable with `--no-browser-check` (or `FIG_NO_BROWSER_CHECK=1`). Architecture diagrams with more than 30 components and multiple top-level boundaries open first on a group overview (one box per boundary); clicking a box expands to the full diagram; links with `?overview=0` open the full diagram directly.
- **Publication track**: without `--style`, the engine tries styles suited to the layout in order and uses the first that passes (the receipt's `styleChoice` lists what it tried), producing `<name>.html` and `<name>.svg`. After the user picks, "Copy parameters" gives a `fig export` command line. If the user named a style, pass `--style <style>` and read `styles/<style>/STYLE.md` first.
- **Contact sheet**: `--styles auto3` builds `out/<name>.sheet.png` with three styles side by side. Only when the user cannot view HTML (e.g. images only in chat), or when you want to compare styles side by side yourself.
- **Multiple formats**: `--to html,svg,pdf,png,pptx,drawio,excalidraw`. `--to studio` is the old name; it now equals `html` and will be removed next version.
- **Size**: the viewer carries the layout engine — about 630 KB for the sample, about 880 KB for a 40-node diagram. If you only need browsing and no style switching, add `--no-engine` to roughly halve the size (sample ~290 KB); the page then shows only the recommended style, and switching requires copying parameters back to the command line.
- If a template width isn't listed, add `--width 120mm`; `fig mediums` lists all destinations, common ones in `references/mediums.md`.

Output goes to `out/` next to the structure file: `<name>.html` or `.svg`, `<name>.receipt.json` (receipt), `<name>.scene.json` (laid-out skeleton). Exit code 0 means at least one style passed; with `--json` the output is the slim receipt — read that directly.

For edit-and-see, use `fig preview arch.fig.json`: listens only on `127.0.0.1`, recompiles on save; when a gate fails the page keeps the last good diagram and an overlay in the corner shows the rule code and fixes.

### Step 4: fix by receipt

`errors` in the receipt must all be fixed; `warnings` as appropriate. Each carries a rule code, the measured values and optional fixes:

```json
{ "code": "medium/physical-capacity", "subject": "fig",
  "message": "Natural layout needs 970.7 × 587.6 pt at 18 pt minimum font floor, exceeding the slides 16:9 physical width (864 pt).",
  "fixes": [{ "op": "flow", "value": "down" }, { "op": "shorten", "maxUnits": 6 }, { "op": "move-to-caption" }, { "op": "split-figure" }, { "op": "medium", "value": "web.interactive" }] }
```

All fixes are content-level: shorten labels, move detail into `note` or caption, split the figure, change destination, reorder, change roles. **Try layout intents first, delete content last**: when too wide or crowded, try `layout.wrap`, `near`, `axis.breaks` first (the receipt's `fixes` with `op: "layout-intent"` means this); before deleting anything check `requirements` — what the user explicitly asked for cannot be dropped; if it truly doesn't fit, record it as `dropped` and tell the user. Read the section for that rule code in `references/repair.md`, edit `fig.json`, and run the same command again.

The slim receipt's `layoutNote` is one sentence: "already tried X, short by Y": which layouts the engine already tried (rotate, wrap, change column count, break the axis…) and what remains unresolved. Don't re-write layouts listed there; `fixes` is already ordered "layout intents first, splitting later" — try from the first.

At most two fix rounds. If it still fails, the diagram usually holds too much — tell the user, suggest splitting, changing destination or switching to interactive HTML rather than forcing it. A failed run never overwrites the last passing output; it leaves `<name>.failed.svg` for inspection.

### Step 5: pick a style

Seventeen styles in three groups — research, hand-drawn, engineering; how to choose is in `references/styles/INDEX.md`. The destination rules some out: journals accept only the research group (hand-drawn text is outlines and fails "editable text"); dark styles can't print. The engine blocks non-compliant combinations.

Have the user open the HTML, click "Adjust" top right (or press `A`), and browse the swatch book: each style's thumbnail is this diagram laid out in that style, fitting the current layout first, recommended ones flagged, hover previews on the thumbnail, click applies it; after switching, failing quality checks appear next to the scale bar. When the user sends back the "Copy parameters" contents, export the final files with that style and layout. Only when the user can't view HTML, produce a contact sheet and describe each style's character and best-fit occasion in one line. If more diagrams follow in the same project, lock the choice so the set matches:

```bash
fig lock method.fig.json --style ml-paper-pastel --medium paper.nature.double
fig set check figures/*.fig.json        # check a group for consistent font size, palette and shapes
```

If the user gives a reference image and wants the same style: read `references/style-extract.md`.

### Step 6: deliver

```bash
fig export method.fig.json --style ml-paper-pastel --medium paper.nature.double --to pdf,pptx,drawio
```

| Format | How editable it is |
|---|---|
| `html` | Single-file viewer, opens offline, no external links. Can browse, or switch style and layout and re-export. Moving-light effects are an overlay only — not in exported figures |
| `svg` | Real text, semantic layers, stable ids. Hand-drawn style uses outlines plus an invisible copy of real text for search and screen readers |
| `pdf` `png` | Vector PDF, page equals canvas; PNG at the destination's resolution. Needs local Chrome, Edge or Chromium |
| `pptx` | Native shapes and text boxes; connectors stick to connection points and follow when shapes are dragged |
| `drawio` `excalidraw` | Edges carry `source`/`target` or bindings; groups become containers |

Details in `references/export.md`. When replying to the user, say three things, in the user's language, as briefly as possible:

1. The file path.
2. One sentence on how to read the diagram, plus one on using the page: click a node for details, `/` or `⌘K` to search; "Adjust" top right switches style and layout, "Export" gives PPTX, draw.io, etc. On the publication track also add: after choosing, click "Copy parameters" and send the contents back — you'll export the submission PDF and PNG from it (browsers don't export PDF).
3. Which checks ran. **Automated checks passing and you having looked at the diagram are two different things — say them separately**. To see the final look, produce a review sheet `fig review <fig.json> --style S --medium M` (full size, close-up crops, grayscale, three color-blindness simulations); if you spot problems, still only edit `fig.json`.

If a destination's numbers don't come from official pages, the receipt carries a `note` — relay it verbatim to the user, e.g. that the thesis text-block width is an estimate.

---

## Source binding: diagram a repo from code

When diagramming a real repository, nodes can carry `sources`, and clicking a node in the viewer shows the code:

```json
"repository": { "url": "https://github.com/org/repo", "revision": "<the 40-char git rev-parse HEAD>" },
"nodes": [{ "id": "auth", "role": "security", "label": "Auth", "sources": [{ "path": "src/auth/jwt.ts", "lines": [12, 58], "symbol": "verify" }] }]
```

```bash
fig finalize arch.fig.json --repo-root . --json
```

- Read the code before drawing. `sources` lists only files and line ranges you actually opened; relations only show calls, references, reads/writes you saw in the code.
- The engine verifies at that commit that files exist, line ranges are in bounds and the URL contains no credentials — **one failure means no diagram at all** (`stage: "repo"`). Fix the path and lines; don't delete `sources` to get past it.
- Only verified paths and snippets enter the viewer; SVG, PDF and PPTX carry no source markers.
- Upstream/downstream and paths in the viewer follow only the edges you declared — reachability on the diagram, not real production call chains; don't describe it to the user as the latter.

---

## Editing and comparing

**Small edits**: when the user says "add a cache" or "mark the rescheduler as the focus", edit only the relevant few lines of `fig.json` and run `finalize` again. The last passing layout is recorded in `<name>.layout.json` and reused for small changes; add `--relayout` to make the engine re-choose.

**Showing changes for review**:

```bash
fig diff old.fig.json new.fig.json      # → <newname>.diff.html (Before / Changes / After), .diff.svg, .diff.json
```

Elements align by `id`, so don't change ids between versions. Base what you say about the changes on the receipt, don't count yourself. Add `--exit-code` in CI. Details in `references/diff.md`.

**Existing diagrams**: `fig import mermaid|drawio|excalidraw|archify <file> --out x.fig.json`, then add `title` and render. See `references/import.md`.

---

## When to read what

| When | Read |
|---|---|
| Writing a `schema: 2` kind | `references/families/README.md`, plus the one matching `references/families/<kind>.md` |
| Using a pattern for method figures or roadmaps | `references/patterns/<pattern>.md` — just that one |
| Formulas in labels | `references/math.md` |
| The user names a style, or wants to customize one | `styles/<style>/STYLE.md`, at most two |
| No style chosen yet, want to know how to choose | `references/styles/INDEX.md` |
| Receipt has errors | the section for that rule code in `references/repair.md` |
| Destination unclear, or custom width | `references/mediums.md` |
| Need parts like tensors, matrices, tokens, documents, users | `references/parts.md` |
| Exporting editable formats, or viewer details | `references/export.md` |
| Comparing two versions | `references/diff.md` |
| User gave a reference image and wants that style | `references/style-extract.md` |
| User gave an existing diagram | `references/import.md` |
| Tech-stack logos (`brand`), or offline/intranet rendering | `references/brands.md` |

`style.json`, `metrics.json` and `scripts/` are for the engine — no need to read them.

---

## Chinese and handwritten fonts

- Chinese line breaking follows kinsoku rules; spacing between Chinese and Latin text is automatic — a CJK term beside a Latin letter (`[CJK] A` vs `[CJK]A`) renders the same either way.
- The hand-drawn style uses the bundled Patrick Hand for Latin letters. The Chinese handwriting font "Xiaolai" is 22 MB and not bundled; when missing, Chinese falls back to a system Kai-style font output as real text, and the receipt raises `type/font-fallback`.
- If the user wants genuinely handwritten Chinese, get consent before downloading (OFL license, hash-verified, stored in the user cache): `fig fonts install xiaolai` shows instructions; add `--yes` after the user agrees.

Apart from this command, the skill makes no network calls and collects no data.

---

## Bottom line

- **Never deliver a diagram that failed the quality gates.** A non-zero exit code or a receipt `status` of `fail` is not done. If the user insists, `export --force` and state clearly which check failed.
- **Don't invent content.** Components, tables, calls, numbers and flows follow the user's material or code you read; source locations only for what you looked at.
- **Hand-drawn style is not for journals requiring editable text; dark styles are not for print.** The engine blocks them.
- **Don't call a diagram "verified to comply with journal X's spec".** You may say it was checked against the spec recorded in `fig mediums`, and explain how the check was done.
- **When the environment is off, self-check first.** `fig doctor` lists which formats can be produced and what's missing.
