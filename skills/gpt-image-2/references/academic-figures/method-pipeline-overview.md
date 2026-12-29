# Paper Method Pipeline Overview Figure Template

This file generates "the overview figure at the front of a paper's method section":

- First figure of the method section in a top-conference paper (CVPR / NeurIPS / ICLR / ACL / SIGGRAPH, etc.)
- System overview / pipeline figure
- Framework concept figure for a survey paper
- Experimental setup / data flow overview
- Method overview for defense slides

Characteristics:

- 3-6 horizontal stage blocks
- Clear directed data flow between stages
- Each stage has: stage name + simplified illustration + input / output sub-label
- White or light-gray background overall, black or dark-gray primary lines
- Publication fonts (Helvetica / Inter / Arial), restrained auxiliary colors
- **Minimal, geometrically precise, readable in single-color print**

## Applicable scope

- Paper method overview / framework figure
- Survey paper pipeline overview
- System overview figure ("our method has 4 steps: ...")
- Data flow / signal flow overview
- Experimental process overview

## When to use

- The user mentions "paper / method / pipeline / framework / overview / survey / top conference / arXiv"
- The user wants a "minimal, white-background, black-line, geometrically precise overview figure like a CVPR paper"
- The user already has concrete stage descriptions

Do not use:

- The user wants a "neural network architecture diagram" (layer blocks + tensor shape) -> use `academic-figures/neural-network-architecture.md`
- The user wants a "concept / principle schematic" (high-freedom scientific illustration) -> use `academic-figures/scientific-schematic.md`
- The user wants a "step tutorial" (illustrative, warm) -> use `infographics/step-by-step-infographic.md`
- The user wants an "engineering system architecture diagram" (dark + semi-transparent color blocks) -> use `technical-diagrams/system-architecture.md`
- The user wants a "business process diagram" -> use `technical-diagrams/flowchart-decision.md`

## Priority order for asking about missing information

1. Overall name of the method / system (written in the figure title or caption)
2. Number of stages (3-6 recommended; consider layering if more than 6)
3. Per stage: name + main operation + input + output
4. Data form (image / text / point cloud / audio / multimodal) — determines the simplified illustration inside the stage
5. Whether there are skip connections / feedback loops / branches
6. Aspect ratio (horizontal 16:9 or 2:1, fitting a two-column paper format)
7. Whether English labels are needed (paper figures are usually English)

## Main template: horizontal N-stage method pipeline figure

📖 Description

The whole image flows horizontally: starting from the leftmost input, proceeding through 3-6 rectangle / rounded-rectangle stage blocks, each containing a simplified illustration + stage name + input/output sub-label, connected by arrows, with the result output at the far right. Overall restrained, strictly aligned, geometrically precise.

📝 Prompt

```json
{
  "type": "Academic paper method pipeline overview figure (method overview figure)",
  "goal": "Generate a pipeline overview figure ready for the front page of a top-conference paper's method section: minimal, white background, geometrically precise, publication-grade readability",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"16:9\"}",
    "background": "pure white #FFFFFF or very light gray #FAFAFA",
    "outer_padding": "60px around the diagram",
    "render_quality": "vector-clean look, anti-aliased edges, sharp text"
  },
  "title_caption": {
    "figure_label": "{argument name=\"figure_label\" default=\"Figure 1.\"}",
    "caption": "{argument name=\"caption\" default=\"Overview of our proposed pipeline.\"}",
    "position": "bottom-center, italic serif or compact sans-serif, smaller font size"
  },
  "input": {
    "label": "{argument name=\"input_label\" default=\"Input Image\"}",
    "thumbnail": "{argument name=\"input_thumbnail\" default=\"a small representative thumbnail (e.g. an RGB image, a text snippet, a point cloud)\"}",
    "position": "leftmost, vertically centered"
  },
  "stages": {
    "count": "{argument name=\"stage_count\" default=\"4\"}",
    "items": [
      {
        "id": "S1",
        "name": "{argument name=\"stage_1_name\" default=\"Feature Extractor\"}",
        "icon_or_glyph": "{argument name=\"stage_1_glyph\" default=\"a stack of 3 small horizontal bars representing CNN feature maps\"}",
        "sub_label": "{argument name=\"stage_1_sub\" default=\"ResNet-50\"}"
      },
      {
        "id": "S2",
        "name": "{argument name=\"stage_2_name\" default=\"Multi-scale Encoder\"}",
        "icon_or_glyph": "{argument name=\"stage_2_glyph\" default=\"a small triangle / pyramid representing multi-scale\"}",
        "sub_label": "{argument name=\"stage_2_sub\" default=\"FPN-style\"}"
      },
      {
        "id": "S3",
        "name": "{argument name=\"stage_3_name\" default=\"Cross-attention Decoder\"}",
        "icon_or_glyph": "{argument name=\"stage_3_glyph\" default=\"two interleaved arrows representing cross-attention\"}",
        "sub_label": "{argument name=\"stage_3_sub\" default=\"Transformer\"}"
      },
      {
        "id": "S4",
        "name": "{argument name=\"stage_4_name\" default=\"Prediction Head\"}",
        "icon_or_glyph": "{argument name=\"stage_4_glyph\" default=\"a small grid representing dense prediction\"}",
        "sub_label": "{argument name=\"stage_4_sub\" default=\"MLP × 2\"}"
      }
    ]
  },
  "output": {
    "label": "{argument name=\"output_label\" default=\"Predicted Mask\"}",
    "thumbnail": "{argument name=\"output_thumbnail\" default=\"a small representative output (e.g. a segmentation mask, a 3D model, a generated image)\"}",
    "position": "rightmost, vertically centered"
  },
  "stage_block_style": {
    "shape": "rounded rectangle (corner radius ~6px)",
    "size_per_stage": "around 120px wide × 80px tall, all stages identical size",
    "fill": "very light tint (e.g. #F1F5F9, #ECFEFF, #FEF9C3) — at most 2 different tints used to group stages by category",
    "border": "1.2px solid dark gray #334155",
    "title_text": "stage name in bold sans-serif (Helvetica / Inter / Arial), 11-12pt, top-center inside block",
    "icon_position": "centered inside block, takes ~50% of block height",
    "sub_label_text": "sub-label in italic gray, below stage name"
  },
  "connectors": {
    "style": "thin black arrows (1.2px) with simple triangle arrowheads",
    "rule": "horizontal flow left -> right; small label above arrow only when carrying intermediate data type (e.g. 'feature map H/4 × W/4 × 256')",
    "skip_connections": {
      "enabled": "{argument name=\"skip_connections\" default=\"false\"}",
      "rule": "if true, draw curved arrows that arc above the main flow with dashed style, label them 'skip' / 'residual'"
    }
  },
  "extras": {
    "loss_branch": {
      "enabled": "{argument name=\"loss_branch_enabled\" default=\"false\"}",
      "label": "{argument name=\"loss_branch_label\" default=\"L = L_cls + λ L_reg\"}",
      "rule": "if enabled, draw a small dashed branch from output back to a 'Loss' box, formula in italic"
    },
    "color_legend": {
      "enabled": "{argument name=\"color_legend_enabled\" default=\"false\"}",
      "rule": "if multiple stage tints are used, add a tiny legend bottom-right explaining each color group"
    }
  },
  "constraints": {
    "must_keep": [
      "all stage blocks identical size and vertically aligned",
      "white or near-white background, no gradient, no decoration",
      "only sans-serif typography, no script / handwritten / display fonts",
      "color palette ≤ 4 colors total, must remain readable in grayscale print",
      "input thumbnail and output thumbnail same size, both have a thin border",
      "arrows must not overlap stage blocks; labels must not collide with arrows",
      "use English labels by default unless user requested otherwise",
      "the figure should look like it came directly from a CVPR / NeurIPS PDF"
    ],
    "avoid": [
      "3D effects, drop shadows, gradients, glossy fills",
      "cartoon icons, emoji, hand-drawn wobble",
      "saturated colors (no neon, no vivid)",
      "Helvetica + serif mixed in same diagram",
      "decorative background patterns / textures",
      "illustrative photo backgrounds inside stage blocks",
      "stage blocks of unequal size or unaligned baselines",
      "Chinese mixed with English labels unless explicitly bilingual"
    ]
  }
}
```

### Parameter strategy

- **Ask-first**: `stage_count`, each stage's name
- **Defaultable**: `aspect_ratio` (16:9), `background` (white), `figure_label` / `caption`, stage block size / color
- **Randomizable**: the specific depiction of each stage's `icon_or_glyph` (inferable when the user does not specify)

### Auto-fill strategy

- If the user gives the method name and "I have 4 stages" but not what each stage is -> ask back (algorithm details must not be invented)
- If the user gives stage names but no sub_label -> leave blank or infer automatically (fill in a typical option such as "ResNet-50" when inferable)
- If the user does not say whether there are skip connections -> default to `skip_connections: false`
- If the user does not say whether there is a loss -> default to `loss_branch: false` (add only when the user explicitly wants a training pipeline)
- If the user says "Chinese paper" / "defense" -> switch labels to Chinese + PingFang / Source Han Sans fonts

## Variant 1: two-row multi-branch pipeline

```json
{
  "type": "Two-row multi-branch pipeline figure",
  "modify": {
    "layout": "Stages flow in parallel on two rows; they converge in the middle through a fusion block",
    "use_case": "Multimodal fusion methods (e.g. visual + text, or RGB + depth)",
    "rule": "The top row processes one modality, the bottom row another; they finally converge at a central fusion block before the output"
  }
}
```

Applicable to: multimodal, two-stream networks, teacher-student methods.

## Variant 2: training + inference two-pipeline comparison

```json
{
  "type": "Training vs Inference comparison pipeline figure",
  "modify": {
    "layout": "Two rows: top row 'Training Phase' (with loss, ground-truth input, gradient backflow); bottom row 'Inference Phase' (forward only, lightweight)",
    "annotation": "Mark 'Training' / 'Inference' on the left with a brace",
    "use_case": "Methods that need to clearly distinguish training and inference pipelines"
  }
}
```

Applicable to: knowledge distillation, self-supervised pretraining, semi-supervised methods.

## Variant 3: iterative / recurrent pipeline

```json
{
  "type": "Iterative / recurrent pipeline figure",
  "modify": {
    "layout": "Stages are horizontal, but the last stage has a curved arrow back to the second stage, forming a loop",
    "annotation": "Mark 'iterate × N' or 'until convergence' on the loop arrow",
    "use_case": "Iterative optimization, diffusion denoising, diffusion model timestep flow"
  }
}
```

Applicable to: diffusion models, iterative refinement methods, energy-based models.

## Variant 4: engineering research roadmap (left / center / right three-segment)

```json
{
  "type": "Engineering research roadmap (engineering research roadmap)",
  "modify": {
    "layout": "Left / center / right three segments: left = research object and background (simplified line sketch), center = multi-step analysis pathway (4-7 academic modules), right = output and result orientation (3-4 phrasal conclusion directions)",
    "rule": "The three segments have a width ratio of about 2:5:2; the left and right sides use academic phrases + simplified line sketches; commercial icons / photorealistic renders / flame-and-smoke effects are prohibited; the center analysis-pathway modules are uniform in size, strictly aligned, with concise connections",
    "tone": "Closer to an engineering paper figure that blends a high-quality Graphical Abstract with a method roadmap; not an office flowchart box, nor a commercial poster",
    "stage_naming_examples_for_engineering": [
      "fuel / material characterization",
      "kinetics / thermodynamics analysis",
      "experimental setup OR numerical model",
      "boundary / operating condition design",
      "process simulation or experiment",
      "field / behavior evaluation",
      "emission / performance analysis"
    ],
    "color_palette": "deep blue / slate blue / charcoal as main; one low-saturation amber accent for high-temperature or risk modules ONLY when user signaled it; ≤ 3 main colors total",
    "data_authenticity": "if no real data is provided, do NOT invent equations, kinetic constants, temperature values, emission factors, or chart numbers; render module summaries as qualitative phrases only",
    "use_case": "Proposal defenses, survey papers, and Methods section first figures for engineering directions such as energy and power / combustion / thermal engineering / environmental engineering / materials / chemical engineering; differs from the horizontal stage-block structure of CS/CV pipelines"
  }
}
```

Applicable to: research roadmap and high-quality Graphical Abstract blending needs in engineering directions such as energy and power, combustion, thermal engineering, environmental engineering, chemical engineering, and materials; CS/CV/ML types should prefer the main template.

## Things to avoid

- Gradients / drop shadows / glass texture -> instantly "PPT style" rather than paper style
- Stage blocks of unequal size / uneven heights
- Using emoji / cartoon icons as stage glyphs
- Using Comic Sans / handwriting as title fonts
- More than 4 colors or overly high saturation
- Noticeably different resolutions for input and output thumbnails
- Arrows crossing stage blocks or colliding with labels
- Mixing Chinese and English labels (unless explicitly bilingual)
- Drawing "comparison methods" on the same pipeline (use `qualitative-comparison-grid.md` instead)
- Cramming network-layer details (kernel sizes, activation functions) into the pipeline figure (that belongs to `neural-network-architecture.md`)
