# Publication-Ready Data Chart Template

This file generates "standard data charts appearing in papers / reports":

- Bar chart / grouped bar chart (ablation studies, method comparison)
- Line chart / training curves (loss / accuracy over epoch)
- Scatter plot (performance-efficiency trade-off)
- Box plot / Violin plot (statistical distribution)
- Heatmap (confusion matrix / attention map / correlation matrix)

Characteristics:

- matplotlib / seaborn / R ggplot2 publication style
- Includes axes + labels + units + legend + error bars + significance markers
- Font ≥ 10pt (ensures print readability)
- Restrained palette (≤6 colors), printable in single color
- Gridlines very faint or absent

> ⚠️ Important disclaimer: **this template produces the "visual presentation of a publication-grade chart", not real data visualization.** GPT Image 2 cannot guarantee an exact correspondence between coordinates and data.
>
> - If you need to "show what a paper chart looks like" / "make a cover / hero illustration" -> use this template
> - If you need to "generate a publishable chart from real data" -> use matplotlib / seaborn / ggplot2 / Plotly instead

## Applicable scope

- Visual example of a paper method-comparison chart
- Demo figure in teaching slides that "speaks at a glance"
- Blog / official-account illustration — "how our method performs on this chart"
- "Data mock" in investor decks
- Charts for demonstration and visual teaching

## When to use

- The user mentions "publication chart / matplotlib style / seaborn style / paper chart / bar chart / line chart / scatter / heatmap / confusion matrix"
- The user wants a "white background, restrained, single-color, NeurIPS-paper-style chart"
- The user **explicitly understands** this is only a visual presentation and does not rely on coordinate precision

Do not use:

- The user wants "real data visualization output" -> recommend matplotlib / seaborn / Plotly
- The user wants a "KPI dashboard / data review" -> use `infographics/kpi-dashboard-infographic.md`
- The user wants a "commercial PPT data page" -> use `slides-and-visual-docs/visual-report-page.md`
- The user wants a "hand-drawn style infographic" -> use `infographics/hand-drawn-infographic.md`

## Priority order for asking about missing information

1. Chart type (bar / line / scatter / box / violin / heatmap / pie)
2. Topic ("our method's accuracy on ImageNet vs baselines")
3. X-axis and Y-axis names + units
4. Number of data series (single series / multiple series)
5. Whether there are error bars, significance markers *
6. Color tone (academic restraint / contrast emphasis / black-and-white single color)
7. Figure title + caption (paper figures usually have a caption)

## Main template: Publication-Ready Bar Chart (default)

📖 Description

The whole image is a standard academic bar chart: the horizontal axis shows methods / categories, the vertical axis shows the metric, multiple methods compared, with error bars, significance *, and legend. White background overall, sans-serif font, limited palette.

📝 Prompt

```json
{
  "type": "Publication-Ready Bar Chart (academic publication-grade bar chart)",
  "goal": "Generate a visual presentation of a bar chart from a paper / report: white background, restrained, professional, printable in single color",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"4:3\"}",
    "background": "white #FFFFFF",
    "outer_padding": "60px"
  },
  "title": {
    "text": "{argument name=\"title\" default=\"Accuracy on ImageNet-1K\"}",
    "position": "top-center, sans-serif bold 13pt",
    "subtitle": "{argument name=\"subtitle\" default=\"\"}"
  },
  "axes": {
    "x_axis": {
      "label": "{argument name=\"x_label\" default=\"Method\"}",
      "categories": [
        "{argument name=\"cat1\" default=\"ResNet-50\"}",
        "{argument name=\"cat2\" default=\"ViT-B\"}",
        "{argument name=\"cat3\" default=\"Swin-B\"}",
        "{argument name=\"cat4\" default=\"ConvNeXt-B\"}",
        "{argument name=\"cat5\" default=\"Ours\"}"
      ],
      "tick_label_rotation": "0deg or 30deg if labels are long"
    },
    "y_axis": {
      "label": "{argument name=\"y_label\" default=\"Top-1 Accuracy (%)\"}",
      "range": "{argument name=\"y_range\" default=\"75 to 86\"}",
      "tick_format": "decimal or percent",
      "gridlines": "very faint horizontal gridlines (light gray dashed, low opacity)"
    }
  },
  "bars": {
    "style": "vertical bars, ~30-40% width of category slot, gap between bars",
    "color_rule": {
      "default": "use a single muted color for all baselines (e.g. slate blue #64748B), highlight 'Ours' bar in accent color (e.g. orange #D97706 or red #DC2626)",
      "alternative": "if comparing methods grouped by family, use 2-3 muted colors to encode family"
    },
    "value_labels": {
      "enabled": "{argument name=\"value_labels_enabled\" default=\"true\"}",
      "rule": "show numeric value above each bar, sans-serif 9pt bold, e.g. '82.3'"
    }
  },
  "error_bars": {
    "enabled": "{argument name=\"error_bars_enabled\" default=\"true\"}",
    "style": "thin black T-bar at top of each bar, ±std or ±95% CI",
    "annotation": "mention what the error represents in caption (e.g. 'error bars show ±1 std over 5 runs')"
  },
  "significance_markers": {
    "enabled": "{argument name=\"significance_enabled\" default=\"false\"}",
    "rule": "if true, draw thin horizontal brackets between compared bars, with * / ** / *** annotation above (p<0.05 / p<0.01 / p<0.001)"
  },
  "legend": {
    "enabled": "{argument name=\"legend_enabled\" default=\"false\"}",
    "rule": "only show legend if multiple colors / groups used; place top-right inside or outside the plot area",
    "items": ["Baselines", "Ours"]
  },
  "caption": {
    "enabled": "{argument name=\"caption_enabled\" default=\"true\"}",
    "label": "{argument name=\"figure_label\" default=\"Figure 3.\"}",
    "text": "{argument name=\"caption_text\" default=\"Top-1 accuracy on ImageNet-1K. Our method outperforms all baselines while using fewer parameters. Error bars show ±1 std over 5 runs.\"}",
    "style": "below the chart, italic serif or compact sans-serif, justified, smaller font"
  },
  "constraints": {
    "must_keep": [
      "white background, no gradient, no pattern fills",
      "sans-serif fonts only (Helvetica / Inter / Arial); axis tick labels ≥ 9pt, axis labels ≥ 11pt, title ≥ 13pt",
      "color palette ≤ 6 colors, must remain readable in grayscale",
      "all axes have labels and units",
      "no 3D bar effects, no perspective tilt",
      "if multiple bars per category, group them with consistent spacing",
      "Ours bar is visually distinguishable (color or annotation)"
    ],
    "avoid": [
      "rainbow colors / saturated palette",
      "3D extruded bars / pie charts (3D distorts perception)",
      "missing axis labels or units",
      "unreadable tick labels (too small or rotated awkwardly)",
      "decorative background images / textures",
      "emoji / cartoon icons inside or around bars",
      "value labels overlapping bars or each other",
      "random / irrelevant accent colors",
      "fake precision: don't render bar heights to imply real numbers — keep it clearly illustrative"
    ]
  }
}
```

### Parameter strategy

- **Ask-first**: chart type (if not bar), `title`, `x_label` / `y_label` / units, `categories`
- **Defaultable**: `aspect_ratio` (4:3), `background` (white), `error_bars_enabled` (true), `value_labels_enabled` (true), `legend_enabled` (false for single series)
- **Randomizable**: bar width, tick count, gridline density (within a reasonable range)

### Auto-fill strategy

- If the user gives "I have an accuracy comparison of 5 methods" -> automatically use the default 5 categories, highlighting the last one as Ours
- If the user does not specify y_range -> infer it (±5% around the value range)
- If the user does not mention error bars -> enable error bars by default (standard paper practice)
- If the user does not mention significance -> disable by default (unless it is a statistics paper)
- If the user says "not a bar" -> switch to the corresponding variant

## Variant 1: Line Chart (training curves / time series)

```json
{
  "type": "Publication-Ready Line Chart (academic publication-grade line chart)",
  "modify": {
    "x_axis_typical": "epoch / step / time / iteration",
    "y_axis_typical": "loss / accuracy / metric",
    "lines_count": "1-5 series, each a different muted color",
    "line_style": "solid 1.5px main line + optional shaded area (semi-transparent same color) for std band",
    "markers": "optional small markers at sparse intervals (circles / triangles), not on every point",
    "legend": "always enabled for multi-series, top-right or below",
    "rule_extra": "axes can be log-scale if data spans orders of magnitude (label as 'log scale')"
  }
}
```

Applicable to: training curves, time-series trends, ablation vs hyperparameter, scaling laws.

## Variant 2: Scatter Plot (trade-off chart)

```json
{
  "type": "Publication-Ready Scatter Plot (academic publication-grade scatter plot)",
  "modify": {
    "typical_use": "performance vs efficiency trade-off (e.g. accuracy vs FLOPs / latency / params)",
    "x_axis_typical": "compute / params / latency (often log scale)",
    "y_axis_typical": "accuracy / metric",
    "point_style": "filled circles, size encodes a third dimension (e.g. model size), color encodes a category (e.g. method family)",
    "label_each_point": "small text label next to each point with method name (no leader lines unless crowded)",
    "ours_emphasis": "Our method points are larger and use accent color + black border",
    "frontier_line": "optional: draw a Pareto frontier curve to show 'we push the frontier'"
  }
}
```

Applicable to: performance-efficiency trade-off, params vs accuracy, Pareto frontier.

## Variant 3: Heatmap (confusion matrix / attention map / correlation)

```json
{
  "type": "Publication-Ready Heatmap (academic publication-grade heatmap)",
  "modify": {
    "grid": "N × N (default 5×5 to 10×10)",
    "color_map": "sequential — viridis / Blues / Reds / grayscale; diverging (e.g. correlation matrix) — RdBu_r red-blue bidirectional",
    "cell_annotation": "show numeric value inside each cell in monospace, color flips for readability on dark cells",
    "axes_label": "row labels = ground truth, column labels = predicted (confusion matrix scenario)",
    "colorbar": "right side vertical colorbar with label and ticks",
    "rule_extra": "always include colorbar; never use rainbow colormap for sequential data (jet has been deprecated by academia)"
  }
}
```

Applicable to: confusion matrix, attention weight visualization, correlation matrix, ablation grid.

## Variant 4: Box Plot / Violin Plot (statistical distribution)

```json
{
  "type": "Publication-Ready Box / Violin Plot (academic publication-grade distribution plot)",
  "modify": {
    "typical_use": "compare distributions across methods / conditions / groups",
    "elements": "box (Q1, median, Q3) + whiskers (1.5 IQR) + outlier dots; violin shape overlays to show density",
    "median_line_emphasis": "median line is a thick solid line, color distinguishes groups",
    "annotation": "a swarm / strip plot can be overlaid to show every data point",
    "rule_extra": "if a violin is used, still draw a box inside the violin; avoid a pure violin (median information would be lost)"
  }
}
```

Applicable to: distributions of repeated experiment results, distribution comparison across datasets / users / conditions.

## Things to avoid

- 3D bars / 3D pie -> severely unprofessional
- Rainbow / jet colormap for continuous values (abandoned by academia)
- Missing units / missing axis labels
- Value labels too small to read
- No caption, or a caption that does not explain the error bar
- Cramming 4-5 unrelated charts into one image (use the multi-panel figure template instead; each subfigure independent)
- Faking precision (implying this is real data when it is actually illustrative)
- Flashy fonts (Comic Sans / handwriting)
- Watermarks / decorative backgrounds
- Missing legend (required for multi-series)
- Multiple series with identical colors
- Missing Ours highlight (paper figures usually let reviewers spot your method at a glance)
