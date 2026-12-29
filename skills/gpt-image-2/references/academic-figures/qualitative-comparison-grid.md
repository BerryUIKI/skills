# Multi-method Qualitative Comparison Grid Template

This file generates "paper qualitative results comparison grids":

- CV papers: multi-method segmentation / detection / generation result comparison
- NLP papers: multi-method generated text comparison (screenshot style)
- 3D / reconstruction papers: multi-method reconstruction result comparison
- Diffusion / image generation papers: grid of different prompts × different methods
- Visual comparison of ablation studies

Characteristics:

- Strict grid: rows = samples / inputs, columns = methods (including GT and Ours)
- Top row carries method names (with citation)
- The Ours column usually gets a border / highlight
- Cell content is uniform (image / text snippet / heatmap)
- Thin gaps between grid cells, white background overall
- Optional explanatory caption

## Applicable scope

- Paper qualitative results section
- Visual comparison of ablation studies
- Large grid figures for top-conference supplementary material
- Survey paper method gallery
- Defense slide comparison page

## When to use

- The user mentions "qualitative / comparison figure / comparison grid / methods comparison / ablation visual"
- The user wants "the standard paper comparison grid with rows = samples, columns = methods"

Do not use:

- The user wants a "dual-product consumer comparison" -> use `infographics/comparison-infographic.md`
- The user wants a "multi-person avatar grid" -> use `avatars-and-profile/character-grid-portrait.md`
- The user wants a "data chart" -> use `academic-figures/publication-chart.md`
- The user wants a "video frame sequence" -> use `storyboards-and-sequences/`

## Priority order for asking about missing information

1. Number of rows (sample count, 3-6 rows recommended)
2. Number of columns (method count, 3-6 columns recommended, including Input/GT and Ours)
3. Method name per column (including citation reference, e.g. "Method A [12]")
4. Cell content type (RGB image / mask / heatmap / text snippet / 3D render)
5. Whether row labels are needed (marking "Sample 1 / 2 / ..." or "Easy / Medium / Hard" on the left)
6. Whether red zoom-in boxes (focus area) need to be added at certain positions
7. Whether caption annotation is needed

## Main template: Qualitative comparison grid (M rows × N cols)

📖 Description

The whole image is a strict M×N grid: each row is a sample, each column is a method. Row labels can be added on the far left; the top row holds the column headers (method name + citation). The Ours column gets a highlighted border; a red zoom-in box can be drawn inside certain cells.

📝 Prompt

```json
{
  "type": "Qualitative Comparison Grid (paper-grade multi-method multi-sample comparison grid)",
  "goal": "Generate a grid comparison figure ready for a paper's qualitative results section: strict alignment, clear column headers, Ours highlight, readable in single-color print",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"4:3\"}",
    "background": "white #FFFFFF",
    "outer_padding": "40px"
  },
  "grid": {
    "rows": "{argument name=\"rows\" default=\"4\"}",
    "cols": "{argument name=\"cols\" default=\"5\"}",
    "cell_size_rule": "all cells identical size; gap between cells 4-6px",
    "cell_aspect": "{argument name=\"cell_aspect\" default=\"square\"}"
  },
  "headers": {
    "column_headers": {
      "enabled": true,
      "items": [
        { "id": "C1", "label": "{argument name=\"col1_name\" default=\"Input\"}" },
        { "id": "C2", "label": "{argument name=\"col2_name\" default=\"Method A [12]\"}" },
        { "id": "C3", "label": "{argument name=\"col3_name\" default=\"Method B [34]\"}" },
        { "id": "C4", "label": "{argument name=\"col4_name\" default=\"Method C [56]\"}" },
        { "id": "C5", "label": "{argument name=\"col5_name\" default=\"Ours\"}", "highlight": true }
      ],
      "style": "centered above each column, sans-serif bold 11pt, citations in smaller superscript or in [brackets]"
    },
    "row_labels": {
      "enabled": "{argument name=\"row_labels_enabled\" default=\"true\"}",
      "items": [
        "{argument name=\"row1_label\" default=\"Sample 1\"}",
        "{argument name=\"row2_label\" default=\"Sample 2\"}",
        "{argument name=\"row3_label\" default=\"Sample 3\"}",
        "{argument name=\"row4_label\" default=\"Sample 4\"}"
      ],
      "style": "rotated 90° on the left margin OR placed above each row in italic 10pt"
    }
  },
  "cell_content": {
    "type": "{argument name=\"content_type\" default=\"rgb_image\"}",
    "options_explained": {
      "rgb_image": "natural images / photos",
      "segmentation_mask": "color-coded mask overlays",
      "heatmap": "viridis / jet style heatmap",
      "depth_map": "grayscale or turbo colormap",
      "text_snippet": "rendered text block in a code-like box",
      "3d_render": "rendered 3D mesh from a fixed viewpoint",
      "side_by_side": "two halves: input | result"
    },
    "consistency_rule": "all cells in the same row should depict the SAME underlying sample so the comparison is fair"
  },
  "highlights": {
    "ours_column": {
      "enabled": true,
      "style": "thicker border 1.5px in deep red / accent color (e.g. #DC2626) around each Ours cell"
    },
    "zoom_in_boxes": {
      "enabled": "{argument name=\"zoom_in_enabled\" default=\"false\"}",
      "rule": "if true, draw small red rectangles inside cells highlighting interesting regions; same red box appears at the same coordinate across the row to make comparison fair",
      "callout_style": "optional zoomed crop placed below the row, connected by thin lines"
    }
  },
  "caption": {
    "enabled": "{argument name=\"caption_enabled\" default=\"true\"}",
    "label": "{argument name=\"figure_label\" default=\"Figure 4.\"}",
    "text": "{argument name=\"caption_text\" default=\"Qualitative comparison with state-of-the-art methods. Our method (last column) preserves fine details and reduces artifacts.\"}",
    "style": "below the grid, italic serif or compact sans-serif, justified, smaller font"
  },
  "constraints": {
    "must_keep": [
      "all cells identical size and tightly aligned",
      "white or near-white background, no gradient",
      "column headers clearly above each column with citation",
      "Ours column visually distinguished (border / shaded header)",
      "row content depicts the same sample across all methods",
      "if zoom-in boxes used, position is identical across the row",
      "labels in English by default, no mixing with Chinese unless requested",
      "must remain interpretable in grayscale print"
    ],
    "avoid": [
      "different cell sizes between rows / columns",
      "random colors as cell backgrounds (cells are content, not decoration)",
      "missing citations on baseline methods",
      "ours column hidden or unmarked",
      "rotated cells / tilted layouts (must be axis-aligned)",
      "decorative emoji / cartoon icons inside cells",
      "varying content type per row (e.g. one row mask, next row RGB) without explicit row label",
      "more than 6 cols (becomes unreadable in two-column paper format)"
    ]
  }
}
```

### Parameter strategy

- **Ask-first**: `rows`, `cols`, each column's method name (including citation), `content_type`
- **Defaultable**: `aspect_ratio` (4:3), `row_labels_enabled` (true), `caption_enabled` (true)
- **Randomizable**: exact pixel gaps between columns, font size (within a reasonable range)

### Auto-fill strategy

- If the user gives "I have 4 methods + ours" -> automatically add an Input column (becoming 6 columns in total: Input / M1 / M2 / M3 / M4 / Ours)
- If the user does not give row labels -> default to "Sample 1, 2, 3, ..." or ask whether difficulty levels should be marked
- If the user does not give a citation -> suggest adding an "[n]" citation placeholder rather than fabricating one on your own
- If the user says "ablation study" -> change column names to ablation variants such as "w/o A", "w/o B", "Full"
- If the user says "zoom-in needed" -> enable `zoom_in_enabled` and note that region coordinates need to be marked

## Variant 1: plain-text NLP qualitative comparison

```json
{
  "type": "NLP qualitative comparison grid",
  "modify": {
    "content_type": "text_snippet",
    "cell_aspect": "tall rectangle (e.g. 2:3 portrait)",
    "cell_styling": "monospace font in cell, black text on white, with key tokens highlighted in colored boxes",
    "row_labels": "input prompt / question shown at the far left of each row",
    "use_case": "comparing outputs of multiple LLMs / translation / summarization"
  }
}
```

Applicable to: NLP paper generation result comparison, machine translation quality comparison.

## Variant 2: segmentation mask multi-column comparison (with color overlay)

```json
{
  "type": "Segmentation mask comparison grid",
  "modify": {
    "content_type": "segmentation_mask",
    "cell_styling": "RGB image base + semi-transparent mask overlay; the color per class is consistent; the GT column and Ours column are easy to compare",
    "extras": "small quantitative metrics such as 'mIoU: 0.78' can be added below cells",
    "color_legend": "attach a small legend at the figure's bottom-right: color -> class name"
  }
}
```

Applicable to: semantic segmentation, instance segmentation, medical image segmentation papers.

## Variant 3: Diffusion / generation model prompt × method matrix

```json
{
  "type": "Generation prompt × method matrix",
  "modify": {
    "rows": "different text prompts (left labels show prompt text)",
    "cols": "different generation methods or different sampling steps",
    "cell_content": "generated images, all from same prompt across the row",
    "extras": "a small label such as '↑ +0.3 CLIP score' can be added in the Ours column"
  }
}
```

Applicable to: diffusion models, text-to-image generation, image editing method comparison.

## Things to avoid

- Inconsistent cell sizes -> the comparison loses all meaning
- Missing citations -> reviewers will deduct points
- Ours column unmarked -> readers cannot tell which is yours
- Inconsistent samples within the same row (first column a cat, second column a dog) -> the comparison does not hold
- Adding gradients / shadows / oversized rounded corners -> does not look like a paper
- Emoji or cartoon decoration -> severely unprofessional
- More than 6 columns -> unreadable in a two-column paper layout
- No caption -> readers cannot tell what the figure means to say
- Zoom-in box positions inconsistent across cells -> unfair comparison
