# Multi-condition / Multi-case Result Comparison Figure Template

This file generates "multi-panel comparison figures of the same research object under different working conditions / conditions / groups":

- Experimental or simulation results under different temperatures / pressures / concentrations / ratios / times
- Side-by-side results of different treatment groups / control groups / process schemes
- Paper result figures in multi-panel (a)(b)(c)(d) form

Characteristics:

- Unified grid layout such as 2×2 / 1×3 / 1×4
- **All panels strictly consistent**: same size, same color logic, same legend, same font hierarchy, same margins
- White background, low-saturation engineering colors, paper result-figure style
- **Without real data, only qualitative expression; fabricated values / isolines / color-scale ranges are prohibited**

## Applicable scope

- Multi-condition result comparison in engineering / physics / chemistry / energy / materials / environmental directions
- Comparison of field maps such as combustion / flow field / temperature field / stress field / concentration field
- Experimental control across different treatment groups / doses / time points
- Multi-panel visualization of the same metric under multiple conditions

## When to use

- The user mentions "multi-condition / multi-case / comparison under different X / panel (a)(b)(c)(d) / result comparison figure"
- The user wants a "paper result figure, not a marketing infographic"
- What is compared is **same-type results of the same object under different conditions**

Do not use:

- The user wants "output comparison of different methods on the same sample" (rows = samples, columns = methods) -> use `academic-figures/qualitative-comparison-grid.md`
- The user wants a "single publication-ready chart" (bar / line / scatter) -> use `academic-figures/publication-chart.md`
- The user wants a "binary comparison in marketing / infographic style" -> use `infographics/comparison-infographic.md`

## Priority order for asking about missing information

1. What is the comparison object (same phenomenon / same metric)
2. Which working conditions / conditions are compared (2-6 recommended; consider splitting into two figures if more than 6)
3. What each panel shows (field map / line chart / bar chart / contour / micrograph) — **all panels must be the same type**
4. Whether there is real data (**key**: determines whether the figure is qualitative or quantitative)
5. Grid layout (2×2 / 1×3 / 1×4 / 2×3)
6. Label language (Chinese / English / bilingual)
7. Shared legend / shared color scale (strongly recommended to share)

## Main template: N-panel multi-condition comparison (uniform spec)

📖 Description

The whole image is split into N panels on a unified grid, each panel showing the same type of result under a different working condition. All panels share the color scale / legend / font hierarchy / margins. Subfigures are marked (a)(b)(c)(d), with short restrained labels. **Each panel is absolutely not allowed to form its own separate style.**

📝 Prompt

```json
{
  "type": "Academic multi-condition result comparison figure (multi-condition comparison figure)",
  "goal": "Generate a multi-panel comparison figure ready for a paper's results section: all panels strictly consistent, white background, low-saturation engineering colors, readable in single-color print",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"4:3\"}",
    "background": "pure white #FFFFFF",
    "outer_padding": "50px around the grid",
    "inter_panel_gap": "16-20px, identical horizontal and vertical",
    "render_quality": "vector-clean look, anti-aliased, sharp text"
  },
  "title_caption": {
    "figure_label": "{argument name=\"figure_label\" default=\"Figure X.\"}",
    "caption": "{argument name=\"caption\" default=\"Comparison of results under varying conditions.\"}",
    "position": "bottom-center, italic serif or compact sans-serif, smaller font size"
  },
  "grid_layout": {
    "rows": "{argument name=\"rows\" default=\"2\"}",
    "cols": "{argument name=\"cols\" default=\"2\"}",
    "panel_count": "{argument name=\"panel_count\" default=\"4\"}",
    "rule": "rows × cols == panel_count; all panels identical size; consistent vertical and horizontal alignment"
  },
  "panels": {
    "panel_type": "{argument name=\"panel_type\" default=\"contour-field\"}",
    "panel_type_options": "contour-field | line-chart | bar-chart | heatmap | micrograph | flow-field | bubble-chart",
    "rule": "ALL panels MUST share the same panel_type; never mix bar with line within the same comparison figure",
    "items": [
      {
        "id": "(a)",
        "condition_label": "{argument name=\"panel_a_label\" default=\"Condition A\"}",
        "condition_detail": "{argument name=\"panel_a_detail\" default=\"e.g. excess-air ratio λ = 1.0\"}"
      },
      {
        "id": "(b)",
        "condition_label": "{argument name=\"panel_b_label\" default=\"Condition B\"}",
        "condition_detail": "{argument name=\"panel_b_detail\" default=\"e.g. excess-air ratio λ = 1.2\"}"
      },
      {
        "id": "(c)",
        "condition_label": "{argument name=\"panel_c_label\" default=\"Condition C\"}",
        "condition_detail": "{argument name=\"panel_c_detail\" default=\"e.g. excess-air ratio λ = 1.4\"}"
      },
      {
        "id": "(d)",
        "condition_label": "{argument name=\"panel_d_label\" default=\"Condition D\"}",
        "condition_detail": "{argument name=\"panel_d_detail\" default=\"e.g. excess-air ratio λ = 1.6\"}"
      }
    ]
  },
  "panel_style": {
    "frame": "thin border 1px #1F2937 OR clean axis lines without outer frame, applied identically to all panels",
    "label_position": "(a) (b) (c) (d) at top-left of each panel, bold sans-serif, 11pt",
    "condition_label_position": "centered above each panel OR inside each panel top-right, identical position across all panels",
    "axis_labels": "shared if possible; if shown, identical font size, identical tick density across panels",
    "internal_titles": "AVOID per-panel decorative titles; rely on (a)(b)(c)(d) + condition label only"
  },
  "shared_legend": {
    "enabled": "{argument name=\"shared_legend_enabled\" default=\"true\"}",
    "position": "{argument name=\"shared_legend_position\" default=\"right-of-grid\"}",
    "rule": "single legend / colorbar shared across ALL panels; never give each panel its own legend with different range",
    "colorbar_range": "{argument name=\"colorbar_range\" default=\"qualitative-low-to-high\"}",
    "colorbar_range_rule": "if user provided a numerical range, use it; otherwise render as a qualitative gradient labeled 'low -> high' with NO fabricated numerical ticks"
  },
  "color_logic": {
    "rule": "≤ 3 main colors total; if a sequential colormap is used, choose a perceptually uniform low-saturation engineering colormap (e.g. viridis-like, blue-to-orange, gray-to-deep-blue); apply the SAME colormap and SAME range to every panel",
    "must_print_grayscale_readable": true
  },
  "data_authenticity": {
    "user_provided_real_data": "{argument name=\"has_real_data\" default=\"false\"}",
    "rule_when_false": "render the panels as QUALITATIVE schematics: smooth gradient fields, generic shapes, no numerical tick labels on the colorbar, no specific values in axes; explicitly avoid the visual impression of a real dataset",
    "rule_when_true": "use the user-provided values; never extrapolate, interpolate, or invent additional values"
  },
  "constraints": {
    "must_keep": [
      "all panels identical size, identical aspect, identical position scheme",
      "shared color logic and shared legend across all panels",
      "white background, no gradient backdrop, no decorative pattern",
      "(a)(b)(c)(d) labels in identical position and identical style across all panels",
      "only sans-serif typography, identical font family across all panels",
      "the figure should look like it came from a results section of an engineering or science journal"
    ],
    "avoid": [
      "different colormap or different color range per panel",
      "different chart type per panel (e.g. mixing bar and line)",
      "decorative panel titles, hero panel that visually dominates the rest",
      "saturated brand colors, neon, vivid gradients",
      "3D effects, drop shadows, glossy fills, lens flare",
      "fabricated numerical tick values, fabricated colorbar ranges, fabricated isolines",
      "marketing-poster aesthetics, infographic-collage aesthetics",
      "watermarks, copyright stamps"
    ]
  }
}
```

### Parameter strategy

- **Ask-first**: `panel_count`, `panel_type` (all panels the same type), `has_real_data`
- **Defaultable**: `aspect_ratio`, `grid_layout` (2×2 is most common), `shared_legend_enabled` (true)
- **Randomizable**: the wording of each condition's `*_detail` (academic polish when the user gives the control variable name)

### Auto-fill strategy

- If the user does not say whether there is real data -> **must confirm first**: when `has_real_data` = false, the whole figure uses qualitative rendering
- If the user gives different conditions but not the specific value per panel -> use placeholder phrases in condition_detail (e.g. `λ = X1`); **do not invent numbers**
- If the user gives a panel count but row × col does not match -> automatically pick the closest square grid (2×2 / 2×3 / 3×3)
- If the user says "Chinese paper / defense" -> switch labels to Chinese + PingFang / Source Han Sans fonts

## Variant 1: horizontal 1×N (suited to narrow-panel comparison)

```json
{
  "type": "Horizontal 1×N multi-condition comparison",
  "modify": {
    "layout": "rows = 1, cols = N (N ≤ 4 recommended)",
    "use_case": "Panels contain narrow bar charts / narrow line charts better spread horizontally; or the paper's two-column layout needs a single horizontal row"
  }
}
```

Applicable to: horizontal comparison in single-column / two-column paper formats.

## Variant 2: row-column two-factor matrix (M×N)

```json
{
  "type": "Two-factor matrix comparison",
  "modify": {
    "layout": "rows = M (different levels of one factor), cols = N (different levels of another factor)",
    "rule": "Write the column-factor label on the top row and the row-factor label on the leftmost column; the internal panel styles are strictly consistent",
    "use_case": "Two independent variables vary simultaneously (e.g. temperature × moisture content, or time × concentration)"
  }
}
```

Applicable to: result presentation of two-factor experimental designs, orthogonal test result visualization.

## Variant 3: qualitative field-map rendering (no real data)

```json
{
  "type": "Qualitative field-map multi-condition comparison",
  "modify": {
    "panel_type": "contour-field",
    "data_authenticity": {
      "user_provided_real_data": false,
      "rule": "render smooth qualitative gradient fields with NO numerical tick labels and NO specific isoline values; the colorbar shows 'low -> high' as a qualitative scale only",
      "intent": "visually communicate 'higher temperature in panel (b)' without claiming any specific value"
    },
    "use_case": "Used when data are not yet available at the defense / proposal stage and the research approach needs to be explained first"
  }
}
```

Applicable to: schematic result comparison, methodology explanation stage.

## Things to avoid

- Using a different colormap / different range per panel -> directly destroys comparability
- Drawing isolines / color-scale ticks with specific values when there is no real data (**fabricated data is strictly prohibited**)
- Making one panel visually heavier than the others (a "main figure + auxiliary figures" structure is not allowed)
- Adding an independent decorative title to each panel
- Mixing different chart types (bar / line / contour) in the same comparison figure
- Using saturated brand colors or neon gradients
- Misapplying the "comparison method" logic (rows = samples × columns = methods) to this template (use `qualitative-comparison-grid.md` instead)
- Adding watermarks / journal logos / device brand marks
