# Neural Network Architecture Diagram Template

This file generates "the kind of neural network architecture diagram seen in papers":

- Transformer / Encoder-Decoder architecture diagram
- U-Net / FPN / multi-scale network architecture
- GAN / Diffusion / VAE architecture
- Attention mechanism schematic
- Custom model architecture diagram

Characteristics:

- Multiple layer blocks arranged along the data flow (horizontal or vertical)
- Each layer block has: layer name + tensor shape annotation (H × W × C)
- Skip / residual / attention connections are clear
- Colors encode different layer types (Conv / Attention / FC / Norm)
- Publication-grade, restrained white background

## Applicable scope

- Model architecture figure in a paper
- Survey paper framework
- Model introduction page for defense slides
- Network schematic in teaching slides

## When to use

- The user mentions "network architecture / model architecture / Transformer / U-Net / GAN / Diffusion / VAE"
- The user wants "clear hierarchy, standard tensor shapes, skip connections at a glance"
- The user wants a "paper style, white background, color-coded layer types"

Do not use:

- The user wants a "method pipeline overview" (multi-stage business flow) -> use `academic-figures/method-pipeline-overview.md`
- The user wants a "system architecture diagram" (frontend + backend + DB) -> use `technical-diagrams/system-architecture.md`
- The user wants a "data flow / ER diagram" -> use `technical-diagrams/er-diagram.md`
- The user wants a "concept schematic / attention visualization" (high freedom) -> use `academic-figures/scientific-schematic.md`

## Priority order for asking about missing information

1. Model type (Encoder-Decoder / U-Net / Transformer / GAN / Diffusion / custom)
2. Backbone network layers / type per layer (e.g. "6-layer Transformer encoder + 6-layer decoder + 8-head attention")
3. Tensor shape (input resolution / channel count / sequence length)
4. Whether there are skip connections / residual / cross-attention
5. Whether there are multi-task / multi-head outputs
6. Whether Chinese labels are needed (paper figures are usually English)
7. Aspect ratio (horizontal 16:9 / 2:1, fitting a two-column paper)

## Main template: Transformer / Encoder-Decoder architecture diagram

📖 Description

The whole image flows horizontally: left input embedding -> multiple encoder blocks -> cross-attention -> multiple decoder blocks -> right output head. Each layer block is annotated with its layer type and tensor shape; skip connections use curved dashed lines.

📝 Prompt

```json
{
  "type": "Neural network architecture diagram (neural network architecture diagram)",
  "goal": "Generate a paper-grade network architecture diagram: clear hierarchy, tensor shape annotations, distinct skip connections, readable in single-color print",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"16:9\"}",
    "background": "white #FFFFFF",
    "outer_padding": "60px"
  },
  "model_meta": {
    "name": "{argument name=\"model_name\" default=\"Our Transformer\"}",
    "input_spec": "{argument name=\"input_spec\" default=\"Input Image: 224×224×3\"}",
    "output_spec": "{argument name=\"output_spec\" default=\"Class Logits: 1000\"}"
  },
  "layer_groups": {
    "rule": "use color-coded blocks per layer type — keep palette ≤ 5 muted academic colors",
    "color_legend": [
      { "type": "Embedding / PatchEmbed", "fill": "#E0E7FF", "border": "#6366F1" },
      { "type": "Self-Attention", "fill": "#FEE2E2", "border": "#DC2626" },
      { "type": "Cross-Attention", "fill": "#FEF3C7", "border": "#D97706" },
      { "type": "Feed Forward / MLP", "fill": "#D1FAE5", "border": "#059669" },
      { "type": "Norm / Residual", "fill": "#F3F4F6", "border": "#6B7280" }
    ]
  },
  "layers": {
    "count": "{argument name=\"layer_count\" default=\"8\"}",
    "items": [
      { "id": "L1", "type": "Embedding / PatchEmbed", "name": "Patch Embed", "shape": "196×768" },
      { "id": "L2", "type": "Norm / Residual", "name": "LayerNorm", "shape": "196×768" },
      { "id": "L3", "type": "Self-Attention", "name": "Multi-head Self-Attn (×8)", "shape": "196×768", "annotation": "× N=6 (encoder)" },
      { "id": "L4", "type": "Feed Forward / MLP", "name": "FFN", "shape": "196×768" },
      { "id": "L5", "type": "Cross-Attention", "name": "Cross-Attn", "shape": "K×768" },
      { "id": "L6", "type": "Self-Attention", "name": "Decoder Self-Attn", "shape": "K×768", "annotation": "× N=6 (decoder)" },
      { "id": "L7", "type": "Feed Forward / MLP", "name": "FFN", "shape": "K×768" },
      { "id": "L8", "type": "Norm / Residual", "name": "Output Head (Linear)", "shape": "K×C" }
    ]
  },
  "block_style": {
    "shape": "rounded rectangle (corner radius 4-6px)",
    "size_rule": "blocks of same layer type share identical width and height; visually grouped",
    "border": "1.2px solid (use the type's border color)",
    "fill": "use the type's fill color (very light tint)",
    "label_text": "layer name on first line (sans-serif bold 10-11pt) + tensor shape on second line (monospace italic 9pt)",
    "annotation_text": "if 'annotation' present (e.g. '× N=6'), draw it as a curly brace with label on the right side of the repeated block"
  },
  "connections": {
    "main_flow": {
      "style": "thin black solid arrows (1.2px), horizontal left -> right",
      "arrowhead": "small filled triangle"
    },
    "residual": {
      "enabled": "{argument name=\"residual_enabled\" default=\"true\"}",
      "style": "curved dashed arrow arcing above the main flow, label '+' near join",
      "rule": "draw residual from input of attention block to its output"
    },
    "cross_attention": {
      "enabled": "{argument name=\"cross_attention_enabled\" default=\"true\"}",
      "style": "horizontal arrow from encoder side feeding into decoder cross-attn, label 'K, V'",
      "rule": "encoder output is shown as K, V input to decoder cross-attn"
    }
  },
  "extras": {
    "show_param_count": {
      "enabled": "{argument name=\"show_params\" default=\"false\"}",
      "rule": "if true, add parameter count below each major group (e.g. '85M params')"
    },
    "highlight_novelty": {
      "enabled": "{argument name=\"highlight_novelty\" default=\"true\"}",
      "rule": "if true, surround the user's contributed module with a thicker dashed orange border + label 'Ours' / 'Novel'"
    }
  },
  "constraints": {
    "must_keep": [
      "tensor shapes are accurate and labeled in monospace font",
      "color encodes layer type consistently across the figure",
      "all layers of the same type have identical block size",
      "white background, no gradient, no decoration",
      "all labels in English by default (or all Chinese if explicitly requested), no mixing",
      "must remain readable when printed in grayscale (rely on shape and label, not color alone)",
      "novel contribution (if any) is clearly marked"
    ],
    "avoid": [
      "3D extruded blocks, drop shadows, glossy fills",
      "rainbow palette (>5 colors)",
      "cartoon icons, emoji",
      "freeform 'art-style' blobs instead of crisp rectangles",
      "tensor shapes typeset in proportional font",
      "arrows crossing through blocks",
      "missing tensor shape labels (the figure is then useless for paper review)",
      "unlabeled cross-attention (must say K, V)"
    ]
  }
}
```

### Parameter strategy

- **Ask-first**: `layer_count`, each layer's `type` and `shape`
- **Defaultable**: `aspect_ratio` (16:9), `background` (white), `color_legend` (default 5-category palette), `block_style`
- **Randomizable**: exact font size / padding per line inside blocks, annotation placement

### Auto-fill strategy

- If the user says "I use a Transformer" but gives no details -> ask back for key parameters (layer count, head count, hidden dimension, sequence length); do not invent model scale
- If the user says "U-Net" -> automatically use the contracting + expansive two-arm layout variant (see Variant 1)
- If the user does not say whether there are residuals -> default to `residual_enabled: true` (most modern networks have them)
- If the user does not say whether there is novelty -> default to `highlight_novelty: true` (paper figures usually mark their own contribution)
- If the user does not mention parameter count -> default to `show_params: false` (unless the user references a model-scale comparison)

## Variant 1: U-Net / FPN two-arm architecture

```json
{
  "type": "U-Net / FPN two-arm architecture diagram",
  "modify": {
    "layout": "U-shape: left arm downsampling (contracting path) + central bottleneck + right arm upsampling (expansive path), with horizontal skip connections between matching layers",
    "annotation": "Mark skips with horizontal dashed arrows; depict feature-map spatial dimension changes with narrowing / widening rectangles"
  }
}
```

Applicable to: U-Net, FPN, HRNet, all encoder-decoder segmentation networks.

## Variant 2: GAN / Diffusion dual-network adversarial / multi-step inference

```json
{
  "type": "GAN / Diffusion architecture diagram",
  "modify": {
    "layout_gan": "Generator on top (noise -> image) + Discriminator below (image -> real/fake), with the generated image shared as input to D",
    "layout_diffusion": "Horizontal timestep sequence t=T -> t=0; each timestep is the same U-Net instance, marked with the 't' embedding condition"
  }
}
```

Applicable to: GAN family, diffusion models, score-based models.

## Variant 3: Multi-task / Multi-head output

```json
{
  "type": "Multi-task / multi-head output architecture diagram",
  "modify": {
    "layout": "Shared backbone at center -> branching to 2-4 task heads on the right (e.g. classification head / regression head / segmentation head)",
    "annotation": "Mark the corresponding loss function and weight λ next to each head"
  }
}
```

Applicable to: multi-task learning, detection + segmentation, auxiliary supervision.

## Things to avoid

- Missing or carelessly written tensor shapes -> the figure's core information is lost
- Gradients / stacked 3D cubes -> looks like a PPT, not a paper
- ≥6 colors -> layer-type semantics are lost
- Missing residual / cross-attention annotations (if present in the architecture) -> misleads readers
- Using Comic Sans / handwriting fonts
- Skip-connection arrows crossing through layer blocks
- Inconsistent block sizes for the same layer type
- Mixing Chinese and English labels
- Drawing "training loss" into the architecture diagram (it belongs in a separate training figure or a caption)
- Cramming a specific hyperparameter table into the architecture diagram (it belongs in a table, not the figure)
