# Export

```bash
fig export method.fig.json --style ml-paper-pastel --medium paper.nature.double --to svg,pdf,png,pptx,drawio,excalidraw,html
```

`export` only ships figures that pass the quality gates. When one fails, it prints the receipt and exits. Add `--force` when the user explicitly wants a figure that did not pass, and say in the reply which check failed.

When a `style.lock.json` sits next to it, `--style` and `--medium` may be omitted.

## Formats

| Format | Dependency | Notes |
|---|---|---|
| `svg` | None | The size is the final size. Real text, layered by `fig-groups`, `fig-edges`, `fig-nodes`, `fig-notes`; element ids look like `node-<id>`, `edge-<from>--<to>`; no external links. Carries `<title>` and `<desc>` for screen readers |
| `pdf` | Local browser | Vector; the page equals the canvas, fonts embedded. Can be `\includegraphics` directly |
| `png` | Local browser | Paper destinations export at the standard dpi (Nature 300, thesis 600); screen destinations at 2×. `--dpi 600`, `--scale 3` adjust this |
| `pptx` | None | See below |
| `drawio` | None | See below |
| `excalidraw` | None | See below |
| `html` | None | Single-file viewer: browse, and switch style/format before exporting; see below |

PDF and PNG render headlessly with the local Chrome, Edge, or Chromium, downloading nothing. When no browser is found, those two formats are skipped with the reason, and the rest proceed. `fig doctor` shows which formats can be produced now.

In hand-drawn style SVGs, text is outlined and only the glyphs used are carried, so pasting into a README, Word, or a public-account editor loses no fonts. A transparent real-text copy is kept alongside, so search, copy, and screen reading still work.

## PPTX

- Each node is a native shape; its label is the shape's own text and can be edited directly.
- Each line is a connector, glued to the shape's connection points at both ends. Drag a box and the line follows.
- A group box is a standalone rectangle whose title is a text box. Members are not grouped with the box, so each box can be dragged directly.
- Slide destinations export the whole page; the figure sits in the lower-middle of the page, leaving the top for the slide title. Other destinations have a page size equal to the figure size.
- `--steps` exports one slide per step in main-path order, so elements appear one by one during the talk.

A few differences worth knowing:

- **Hand-drawn styles export clean shapes plus a handwritten font.** The brush strokes do not carry over; editability matters more. If the computer opening the file lacks the handwriting font, a substitute font is used.
- Diagonal hatching and dot fills are replaced with PowerPoint's built-in pattern fills or a light tint of the same hue.
- Edges with more than four bends are drawn straight; after either end moves, PowerPoint reroutes them. Curved edges in circular layouts are drawn as curve connectors. These are recorded in the export report's `approximated`.
- Edges glue to the midpoint of each shape's four sides. When several edges along one side are offset in the original, they converge to the midpoint after dragging.

`bindingRate` in the export report is the share of connectors glued at both ends; it should be 1.

When delivering PPTX, remind the user: open it in PowerPoint, Keynote, or WPS, drag a box, and confirm the lines follow.

## draw.io

- Each edge carries `source` and `target`, plus its bend points.
- Groups are containers; members are their children, and dragging the container moves the members together.
- Labels are editable text; secondary labels use one size smaller.
- Icon parts carry over as embedded SVG images; the label sits below the image and remains text.
- Hand-drawn styles open draw.io's sketch mode; the strokes are redrawn by draw.io.

Open the `.drawio` file in app.diagrams.net or the desktop app.

## Excalidraw

- Arrows bind to the shapes at both ends; dragging a shape moves the arrow with it.
- Labels are text bound inside the container.
- The outermost group is an Excalidraw Frame; inner groups are dashed rectangles.
- Excalidraw arrows can bind only to rectangles, diamonds, and ellipses, so shapes such as cylinders, parallelograms, and trapezoids export as rectangles, with cylinders carrying an extra arc along the top edge. `simplified` in the export report lists what was simplified.
- Hand-drawn extent and fill mapping go to Excalidraw's own settings; strokes are redrawn there.

Load the `.excalidraw` file with "Open" in excalidraw.com.

## HTML viewer

`--to html` (the default `finalize` product) writes a single-file `<name>.html`, offline and with no external links, opened by double-clicking `file://`. Reading and adjusting happen on the same page; the old `--to studio` and `--to reader` now both equal `html`, and `studio` will be removed in the next release.

**It opens already laid out.** At generation it was laid out with the recommended style and format and embedded in the page; opening does no layout, so even a large figure appears instantly. The page is a "proofing table": the figure (proof) fills the canvas, crop marks sit at the four corners, and the interface floats above it, using a single blue for markers that never enters the exported file.

| Location | What it is |
|---|---|
| Top left | Title area: figure name, commit hash when source was verified (opens the repository), format, ratio. When `cards` exist, the figure's conclusion appears below |
| Top center | Search and command palette (`/` or `⌘K`): nodes, source files, views, styles, formats, and actions are all searchable; the canvas previews live as the arrow keys select |
| Top right | Three main actions: Adjust (`A`), Present (`F`), Export |
| Bottom | View tabs (when `views` exist), path probe (`R`), role lens (`L`), edge-flow toggle (`M`) |
| Bottom left | Scale bar: interactive formats show the zoom percentage, fixed formats show millimeters and ticks; when checks fail, a red marker with the count appears |
| Bottom right | Minimap, expanded automatically when the figure exceeds twice the window |

Click a node to open its detail card (name, role, description, key metrics, upstream/downstream, verified source); press `Enter` to expand it into a full-height panel on the right showing the full source. After `Tab` enters the canvas, the arrow keys move along edges. C4 containers can go "into" the next level; the title area has a back-up control on its left. `?` opens the keyboard shortcut list. Below 1024 px the panels become full-height sidebars; below 600 px they become bottom drawers.

**The Adjust panel switches style and format.** The proof book is this figure's own thumbnails under each style, generated in sequence in the background; ones suited to the current format come first, the recommended one is marked, and the rest are under "More styles". Hover a proof for 0.4 s to preview it; click to apply. Formats are grouped by web, document, paper, slide, social; each shows an outline scaled to real proportions. "Inspect" has actual size, five color-vision simulations (side-by-side comparison possible, the center divider draggable), and step-through; paper formats add "Place on the page", which puts the figure on a journal page drawn at real size. "Checks" writes failed items in plain author language with suggestions; clicking a row draws a proofreading red circle at the matching spot on the figure. At the bottom is "Copy command": a sentence and one `fig export` line; send it to an agent or paste it into a terminal for the submission PDF and high-DPI PNG.

When switching style or format, layout runs in the browser background (Web Worker); the page stays usable, old proofs fade slightly, a progress line runs between the crop marks, and the action can be cancelled. Small and medium figures take about a second; figures over 60 nodes first show an estimated time (100 nodes ≈ twenty seconds) before laying out. Once laid out, proofs are "re-proofed": nodes move from old to new positions, edges trace along their routing, and crop marks and the scale-bar reading change to the new size together; when the system asks to reduce motion, a crossfade is used instead. Combinations that have been laid out are cached, so switching back is instant. Links remember the current combination (`?style=…&medium=…`); a shared link first shows the recommended version, then lays out the linked combination in the background. Other link parameters: `?view=`, `?lens=`, `?focus=`, `?route=a~b`, `?present=1`, `?embed=1` (figure only), `?theme=light|dark` (tabletop shade only).

**Export follows the current selection**: the "Export" panel has one row per format stating what it can do and the produced size. SVG, PNG, PPTX, draw.io, and Excalidraw all render in the style and format currently on screen; SVG is byte-identical to the command-line export. Office files for the recommended combination are already in the page; other combinations are made on demand in the background. **PDF is not made in the browser**: the precise page size and embedded fonts a journal requires only the command line can do, so that row is "Copy command".

**Size**: the page carries the layout engine, style packs, format table, and the glyphs this figure uses; example figures are about 630 KB and a 40-node figure about 880 KB. When only browsing is needed and no style switch is required, add `--no-engine` to roughly halve the size (example ≈ 290 KB); the page shows only the recommended version, and "Adjust" notes that switching style requires the command line, with "Copy command" provided.

**Interface language** follows the figure: when the figure's `lang` is Chinese or the figure contains Chinese characters, the interface is Simplified Chinese; otherwise English. `?lang=zh|en` forces one. English style and format names come from `nameEn` in `style.json` and `mediums.json`.

## A small pack for paper users

```bash
fig export method.fig.json --to pdf,svg,pptx
```

Hand it over with a citation and a draft caption:

```latex
\begin{figure}[t]
  \centering
  \includegraphics[width=\linewidth]{figures/method.pdf}
  \caption{...}
  \label{fig:method}
\end{figure}
```

The caption should add what was moved out of the figure: `note`, long labels, the meaning of status badges (flame = trainable, snowflake = frozen), and the meaning of dashed lines.
