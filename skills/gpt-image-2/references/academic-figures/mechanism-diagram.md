# Mechanism Diagram Template

This file generates an "academic mechanism diagram / causal chain / transformation pathway / evolution mechanism figure":

- Mechanism / mechanism analysis figure in a paper body
- Reaction / transformation / degradation pathway diagram
- Causal chain / multi-stage evolution diagram
- Mechanism explanation page for defense slides

Characteristics:

- Central object + multi-stage transformation pathway + result region
- Stage-based annotation (drying -> pyrolysis -> combustion -> oxidation -> emission, or a similar causal sequence)
- White background + engineering low-saturation palette (mainly deep blue / slate blue / charcoal; at most one low-saturation warm color as a high-temperature / risk highlight)
- Restrained academic style; **absolutely not a marketing illustration or popular-science poster**

## Applicable scope

- Mechanism schematics for combustion / chemical reaction / catalysis / degradation / aging / corrosion / attenuation, etc.
- Pathway diagrams for biology / medicine / drug action / molecular interaction, etc. (academic style, not popular-science illustration)
- Material phase transition / damage evolution / failure pathway
- Causal chain analysis diagram / evolution pathway diagram

## When to use

- The user mentions "mechanism / reaction pathway / transformation / evolution / causality / pathway / failure pathway"
- The user wants a "mechanism figure from a paper, not a popular-science illustration or a marketing image"
- The user can already give the stage order or transformation relationships

Do not use:

- The user wants a "method pipeline / system overview" -> use `academic-figures/method-pipeline-overview.md`
- The user wants an "experimental setup / test system" -> use `academic-figures/scientific-schematic.md`
- The user wants a "business process / decision diagram" -> use `technical-diagrams/flowchart-decision.md`
- The user wants "teaching steps, warm illustration feel" -> use `infographics/step-by-step-infographic.md`

## Priority order for asking about missing information

1. Overall name of the mechanism / phenomenon (written in the title or caption)
2. What the central research object is (particle / molecule / device / tissue / reaction system)
3. Stage order (3-6 stages recommended; consider grouping if more than 6)
4. Per stage: stage name + minimal description of the dominant process (phrased)
5. Whether there are branches / parallel paths / feedback loops
6. Whether local emphasis such as high-temperature zone / risk zone / key reaction zone needs to be marked
7. Label language (Chinese / English / bilingual; paper figures are usually English)
8. Aspect ratio (default horizontal 16:9; 4:3 is also common for mechanism diagrams)

## Main template: central object + multi-stage transformation + result region

📖 Description

The center is a simplified schematic of the research object (particle / molecular structure / device / reaction system), surrounded by a "staged transformation pathway": from the initial state through several intermediate mechanism stages to the final result region. All connections are expressed in restrained academic-style arrows; dramatic effects are prohibited (no flames, no thick smoke, no glare).

📝 Prompt

```json
{
  "type": "Academic mechanism diagram (mechanism / pathway figure)",
  "goal": "Generate a mechanism schematic ready to place in an engineering or natural-science paper body: clear causal pathway, restrained academic style, readable in single-color print",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"16:9\"}",
    "background": "pure white #FFFFFF",
    "outer_padding": "60px around the diagram",
    "render_quality": "vector-clean look, anti-aliased edges, sharp text"
  },
  "title_caption": {
    "figure_label": "{argument name=\"figure_label\" default=\"Figure X.\"}",
    "caption": "{argument name=\"caption\" default=\"Schematic of the proposed mechanism.\"}",
    "position": "bottom-center, italic serif or compact sans-serif, smaller font size"
  },
  "central_object": {
    "label": "{argument name=\"object_label\" default=\"Biomass particle\"}",
    "depiction": "{argument name=\"object_depiction\" default=\"a simplified cross-sectional sketch of a porous biomass particle, line-art style, no photo realism\"}",
    "position": "horizontally centered, occupying roughly 25-35% of canvas width",
    "style": "thin line-art / engineering schematic, no 3D, no shading, no hyperreal texture"
  },
  "stages": {
    "count": "{argument name=\"stage_count\" default=\"5\"}",
    "items": [
      {
        "id": "M1",
        "name": "{argument name=\"stage_1_name\" default=\"Drying\"}",
        "summary": "{argument name=\"stage_1_summary\" default=\"moisture evaporation under heating\"}",
        "highlight": "{argument name=\"stage_1_highlight\" default=\"none\"}"
      },
      {
        "id": "M2",
        "name": "{argument name=\"stage_2_name\" default=\"Pyrolysis\"}",
        "summary": "{argument name=\"stage_2_summary\" default=\"thermal decomposition releasing volatiles\"}",
        "highlight": "{argument name=\"stage_2_highlight\" default=\"reaction zone\"}"
      },
      {
        "id": "M3",
        "name": "{argument name=\"stage_3_name\" default=\"Volatile Combustion\"}",
        "summary": "{argument name=\"stage_3_summary\" default=\"gas-phase combustion of released volatiles\"}",
        "highlight": "{argument name=\"stage_3_highlight\" default=\"high-temperature region\"}"
      },
      {
        "id": "M4",
        "name": "{argument name=\"stage_4_name\" default=\"Char Oxidation\"}",
        "summary": "{argument name=\"stage_4_summary\" default=\"surface oxidation of the remaining char\"}",
        "highlight": "{argument name=\"stage_4_highlight\" default=\"none\"}"
      },
      {
        "id": "M5",
        "name": "{argument name=\"stage_5_name\" default=\"Emission Formation\"}",
        "summary": "{argument name=\"stage_5_summary\" default=\"formation of NOx, CO, particulate matter\"}",
        "highlight": "{argument name=\"stage_5_highlight\" default=\"emission risk region\"}"
      }
    ]
  },
  "result_region": {
    "enabled": "{argument name=\"result_region_enabled\" default=\"true\"}",
    "label": "{argument name=\"result_region_label\" default=\"Outcome\"}",
    "items": "{argument name=\"result_region_items\" default=\"temperature distribution, combustion efficiency, emission characteristics\"}",
    "position": "rightmost block or bottom-right region, visually separated from stages but stylistically consistent"
  },
  "stage_block_style": {
    "shape": "rounded rectangle (corner radius ~6px) OR stage label + leader line directly attached to the central object",
    "size_per_stage": "consistent across all stages",
    "fill": "very light tint (e.g. #F1F5F9, #ECFEFF) — at most 2 different tints; use a low-saturation warm tint (e.g. #FEF3C7) only for stages whose 'highlight' is non-none",
    "border": "1.2px solid dark gray #334155",
    "title_text": "stage name in bold sans-serif (Helvetica / Inter / Arial / PingFang / Source Han Sans for CJK), 11-12pt",
    "summary_text": "single phrase, 9-10pt regular, no full sentence, no period"
  },
  "connectors": {
    "style": "thin arrows (1.2px) with simple triangle arrowheads, dark gray #334155",
    "rule": "connect stages in causal / temporal order, no crossing, no decorative curves; only label arrows when carrying a named quantity (e.g. 'heat flux', 'O2', 'volatiles')",
    "feedback_loop": {
      "enabled": "{argument name=\"feedback_loop\" default=\"false\"}",
      "rule": "if true, add one curved dashed arrow looping back, labeled e.g. 'self-propagating heat'"
    }
  },
  "highlight_strategy": {
    "rule": "for stages whose 'highlight' is non-none, apply ONLY a subtle low-saturation tint background (e.g. #FEF3C7 for high-temperature; #FEE2E2 for emission risk). NEVER use flames, smoke, glow, lens flare, or 3D heat-map effects",
    "max_highlighted_stages": 2
  },
  "constraints": {
    "must_keep": [
      "central object visually anchors the figure; stages radiate or flow outward in a stable reading order",
      "white background, no gradient, no decorative pattern",
      "color palette ≤ 3 main colors, must remain readable in grayscale print",
      "only sans-serif typography, no script / handwritten / display fonts",
      "stage labels are short phrases, never full sentences",
      "the figure must look like it came from a journal article, not a popular-science illustration",
      "all arrows aligned, no crossings unless the mechanism genuinely requires it"
    ],
    "avoid": [
      "exaggerated flames, smoke, sparks, glow, lens flare, motion blur",
      "3D rendering, metallic highlights, glossy fills",
      "cartoon mascots, emoji, decorative icons, hand-drawn wobble",
      "photo-realistic photography of equipment, products, or scenery",
      "marketing poster aesthetics, magazine cover aesthetics",
      "fabricated numbers, equations, or chemical formulas not provided by the user",
      "saturated brand-style colors (no neon, no vivid)",
      "watermarks, copyright stamps, vendor logos"
    ]
  }
}
```

### Parameter strategy

- **Ask-first**: `object_label` / `object_depiction`, stage names, stage order
- **Defaultable**: `aspect_ratio` (16:9), `background` (white), `figure_label` / `caption`, palette tints
- **Randomizable**: the wording of each stage's `summary` (academic polish when the user gives the gist), whether `highlight` is enabled (defaults to none when unspecified)

### Auto-fill strategy

- If the user gives a phenomenon name + stage count but no per-stage details -> ask back; **fabricating non-existent physical / chemical processes is prohibited**
- If the user gives stage names but no summaries -> complete with academic phrases (keep ≤6 words)
- If the user does not say whether there is a feedback loop -> default to `feedback_loop: false`
- If the user says "Chinese paper / defense" -> switch labels to Chinese + PingFang / Source Han Sans fonts

## Variant 1: left -> center -> right three-segment causal chain

```json
{
  "type": "Three-segment causal chain mechanism diagram",
  "modify": {
    "layout": "Left = initial conditions / trigger factors; center = multi-stage transformation mechanism; right = final result / characterization",
    "rule": "Separate the three segments with wider whitespace gaps (visual grouping), but keep unified stroke and fonts; the left and right sides are refined to ≤4 items each",
    "use_case": "Mechanism diagrams that need a clear distinction between 'cause -> process -> result', e.g. 'biomass combustion -> multi-stage reaction -> emissions and residual char'"
  }
}
```

Applicable to: combustion / reaction engineering, degradation and aging, damage evolution, clinical causal pathways (academic style).

## Variant 2: circular / self-propagating mechanism

```json
{
  "type": "Circular self-propagating mechanism diagram",
  "modify": {
    "layout": "Arrange stages in a ring; arrows follow the ring clockwise; write the loop's driving force or key intermediate product at the center",
    "annotation": "Pick 1-2 arrows on the ring and mark them with a dashed style, labeled 'positive feedback' / 'self-propagating'",
    "use_case": "Positive feedback mechanisms, autocatalytic reactions, chronic degradation cycles"
  }
}
```

Applicable to: autocatalysis, chain reactions, thermal runaway, chronic inflammation pathways.

## Variant 3: multi-branch competing pathways

```json
{
  "type": "Multi-branch competing mechanism diagram",
  "modify": {
    "layout": "The central object splits outward into 2-3 parallel paths, each representing a competing mechanism; their ends connect to different result regions",
    "annotation": "Mark the controlling condition at the start of each path (temperature / O2 partial pressure / pH, etc.)",
    "use_case": "Comparison-type mechanism diagrams that express 'the same precursor follows different mechanisms under different conditions'"
  }
}
```

Applicable to: pathway-selective reactions, phase separation, reaction-dominant mechanisms across different temperature ranges.

## Things to avoid

- Using rendered flames / thick smoke / explosions / glare to "look professional" -> instantly degrades into a marketing illustration
- Uneven stage block sizes, inconsistent font sizes, mixing serif and sans-serif fonts
- Using emoji or cartoon icons as stage depictions
- Replacing the restrained engineering palette with saturated / neon / gradient backgrounds
- Cramming non-existent chemical equations, physical constants, or temperature values into the figure (**fabricated data is strictly prohibited**)
- Drawing the "mechanism schematic" as a full equipment cross-section (use `scientific-schematic.md` instead)
- Mixing comparison / multi-condition results (use `multi-condition-comparison.md` instead) into the mechanism diagram
