# Concept / Principle Schematic Template

This file generates "scientific concept / principle / experimental setup" schematics:

- Physics / chemistry / biology experimental apparatus diagram
- Algorithm / mathematics concept schematic (e.g. attention mechanism, manifold, coordinate system)
- Mechanism / pathway / process schematic (cell pathway, chemical reaction)
- Textbook-style principle diagram
- Concept figure in a Nature / Science survey explaining "roughly how our field works"

Characteristics:

- **Extremely high freedom**: every scientific schematic looks different; it cannot be gridded like a pipeline / network
- Minimal white / light-gray background
- Geometrically precise: scales, axes, angles aligned
- Simplified but non-cartoon style (scientific rigor)
- Leader lines + numbering + equations
- Publication fonts (Helvetica / Inter / Computer Modern math equations)

> Design judgment: **this kind of figure has extremely high freedom and rich variation; forcing JSON would constrain the composition instead.** This template uses a mixed form of "structured natural-language prompt + key parameters + examples", keeping constraints in check without locking the composition.

## Applicable scope

- Experimental setup schematic (optics / mechanics / fluid / chemical reactor)
- Biological mechanism / pathway / anatomy schematic
- Algorithm / mathematics concept visualization (attention / convex set / manifold / coordinate transform)
- Physical process schematic (waves / fields / particle trajectories)
- "Field big picture" concept figure in a survey paper

## When to use

- The user mentions "schematic / illustration / schematic diagram / principle diagram / experimental setup / mechanism figure / Nature style / textbook style"
- The user wants "free composition, white background, geometrically precise, academic feel"
- The content is "a single concept / single apparatus / single mechanism" rather than "pipeline / network / multiple methods"

Do not use:

- The user wants a "method pipeline" (multi-stage flow) -> use `academic-figures/method-pipeline-overview.md`
- The user wants a "neural network architecture" -> use `academic-figures/neural-network-architecture.md`
- The user wants a "data chart" -> use `academic-figures/publication-chart.md`
- The user wants a "hand-drawn cartoon schematic" -> use `infographics/hand-drawn-infographic.md`
- The user wants "children's popular science" -> use `scenes-and-illustrations/picture-book-scene.md`

## Priority order for asking about missing information

1. What concept / apparatus / mechanism needs to be explained? (one-sentence definition)
2. What is the subject? (the central core entity — molecule / cell / lens / reactor / matrix / ...)
3. Supporting elements? (leader lines / equations / coordinates / parameters)
4. Style tendency (Nature survey style / textbook style / serious top-conference paper style / BioRender-friendly style)
5. Whether math equation annotations are needed; if so, which ones?
6. Whether bilingual Chinese-English (default English)
7. Aspect ratio (papers commonly use 1:1, 4:3, 16:9)

## Main template: scientific concept / principle schematic (structured natural language)

📖 Description

The whole figure revolves around one central concept / apparatus / mechanism, built from minimal geometric elements + leader lines + equations + simple auxiliary colors, reaching publication-grade clarity and rigor.

📝 Prompt (structured natural-language template)

```
A scientific schematic illustration in the style of {argument name="reference_style" default="a Nature / Science methods figure"}.

CORE CONCEPT
The figure illustrates: {argument name="core_concept" default="how cross-attention works between a query sequence and a key/value sequence"}.

CENTRAL SUBJECT
The visual centerpiece is {argument name="central_subject" default="a 2D matrix grid representing query × key dot products, with arrows feeding in queries from the left and keys from the top"}.

SUPPORTING ELEMENTS
{argument name="supporting_elements" default="(1) a softmax curve diagram on the right showing how raw scores become attention weights; (2) a small inset showing the resulting weighted sum producing the output"}.

Each supporting element is positioned with deliberate spacing and connected to the central subject by thin labeled arrows or leader lines.

ANNOTATIONS
- Use leader lines (thin black, no arrowheads or tiny arrowheads) to label specific parts of the central subject.
- Each label is in {argument name="label_font" default="11pt sans-serif (Helvetica / Inter / Arial)"}.
- {argument name="annotation_count" default="4-6"} labels total — do NOT overcrowd.
- Use lowercase italic letters (a, b, c) for sub-figure labels in the top-left of each panel.

EQUATIONS
{argument name="equations_list" default="Show one or two key equations near the relevant region. Use Computer Modern / serif math font, italic variables. Example: Attn(Q,K,V) = softmax(QK^T / √d_k) V"}

Equations should be small but readable, placed adjacent to the part of the figure they explain (not floating in the corner).

COLOR PALETTE
- Limit total to {argument name="color_count" default="3-4"} muted, academic colors:
  - {argument name="primary_color" default="deep blue #1E3A8A"} — for the central subject
  - {argument name="secondary_color" default="warm orange #D97706"} — for the highlighted / contrasting flow
  - {argument name="neutral_color" default="medium gray #475569"} — for annotation lines and supporting structures
  - white background, near-white shading for sub-regions
- The figure must remain readable when printed in grayscale: rely on shape and labels, not color alone.

LAYOUT
- {argument name="layout_style" default="single-panel, central subject occupies ~60% of the canvas, supporting elements arranged around it"}.
- Generous whitespace (~25% of canvas), rigorous alignment to an invisible grid.
- Aspect ratio: {argument name="aspect_ratio" default="4:3"}.

STYLE ENFORCEMENT
- Crisp vector-clean lines (no anti-aliasing artifacts, no jitter)
- All shapes are geometrically precise (perfect circles, exact angles)
- All text typeset, NEVER hand-drawn lettering
- Background pure white #FFFFFF or very light gray
- NO 3D extrusion, NO drop shadow, NO gradient fill, NO glossy highlight
- NO cartoon characters, NO emoji, NO decorative ornaments
- Should look like it was generated with TikZ / Inkscape / Adobe Illustrator for a peer-reviewed publication

CAPTION (optional, drawn below figure)
{argument name="caption_text" default="Figure 2. Illustration of the cross-attention mechanism. Queries (Q) attend to keys (K) via scaled dot-product, producing attention weights that aggregate values (V)."}
```

### Parameter strategy

- **Ask-first**: at least a one-sentence description of `core_concept` and `central_subject`
- **Defaultable**: `reference_style` (Nature methods style), `color_count` (3-4), the three-color set (deep blue + orange + gray), `label_font`, `aspect_ratio`
- **Randomizable**: annotation placement angle, leader line routing (should avoid key content), whether equations are enabled

### Auto-fill strategy

- If the user says "I want an attention mechanism schematic" but gives no details -> automatically use the default cross-attention schematic, and ask the user whether a separate self-attention figure is also needed
- If the user gives "optical double-slit interference experiment" -> central_subject = double-slit barrier + screen + incident light, supporting = interference fringes inset + equation d sinθ = mλ
- If the user gives "cell receptor signaling pathway" -> use a BioRender-friendly style: rounded cell membrane + receptor + ligand + internal signal chain
- If the user does not give reference_style: guess by field — CV/ML uses "serious top-conference paper style"; biology uses "BioRender / Nature methods style"; physics uses "textbook + equation style"
- If the user says "no English at all, all Chinese" -> switch label_font to Source Han Sans / Song typeface, keep equations in LaTeX math type

## Variant 1: experimental apparatus schematic (optics / chemistry)

```
Modify the main template:

CENTRAL SUBJECT
A precise schematic of an experimental apparatus, drawn in side view (orthographic projection).

LAYOUT
- Equipment components arranged from left to right along the optical / fluid path:
  light source / reactant inlet -> first optical / chemical element -> second element -> ... -> detector / outlet
- Components shown as simplified geometric primitives:
  - Lasers / lamps: small box with arrows indicating beam direction
  - Lenses: standard biconvex / planoconvex symbol (two arcs)
  - Mirrors: thin angled lines with hatching on the back
  - Reactors: round-bottom flask outline
  - Detectors: rectangular box with diagonal corner stripes
- Beam / fluid path drawn as a thin colored line (e.g. red for light, blue for fluid)

ANNOTATIONS
- Each component labeled with its role and (if relevant) a parameter (e.g. f = 50mm, λ = 532nm)
- Arrows show direction of light / flow

VIBE
Like a JOSA / Optics Letters experimental setup figure, or like a chemistry textbook reaction apparatus.
```

Applicable to: optical experiments, chemical reaction apparatuses, fluid / mechanics apparatuses, semiconductor manufacturing process schematics.

## Variant 2: biological / medical mechanism schematic (BioRender style)

```
Modify the main template:

CENTRAL SUBJECT
A simplified biological structure (cell membrane / cell / tissue / organ / molecule).

STYLE
- BioRender-friendly: rounded organic shapes, slightly stylized but anatomically reasonable
- Color-coded biology palette: warm membrane (peach / coral), cool nucleus / organelles (blue / purple), bright signaling molecules (yellow / green)
- 3D suggestion via subtle shading (single-direction soft shading, no harsh highlights)

ANNOTATIONS
- Each structure labeled with its biological name (italic Latin / standard nomenclature)
- Signaling pathways drawn as arrows with mechanism keywords ("phosphorylation", "binding", "translocation")
- If multi-step, number each step and provide a brief side caption

VIBE
Like a Cell / Nature review pathway figure, balanced between scientific accuracy and visual approachability.
```

Applicable to: molecular biology pathways, cell mechanisms, anatomical schematics, drug action mechanisms.

## Variant 3: mathematics / algorithm concept visualization

```
Modify the main template:

CENTRAL SUBJECT
A mathematical / algorithmic concept rendered as geometry:
- vectors as arrows, matrices as grids, functions as curves, manifolds as surfaces
- coordinate systems with labeled axes (x, y, z), origin marked

STYLE
- Clean TikZ / Asymptote aesthetic
- Heavy use of LaTeX-rendered equations integrated into the figure
- Greek letters and mathematical symbols throughout
- Sparingly use color — usually 2 colors (black + one accent) to highlight what's being discussed

ANNOTATIONS
- Equation snippets next to relevant geometry
- Brief textual descriptions on the side ("optimal transport plan minimizes ...")
- Sub-figure labels (a), (b), (c) for multi-panel concept figures

VIBE
Like a figure from "Convex Optimization" by Boyd, or from a SIGGRAPH technical paper.
```

Applicable to: optimization theory, geometry / topology, probability distributions, signal processing, computer graphics mathematical foundations.

## Things to avoid

- Cartoonish, exaggerated elements -> lose the sense of scientific rigor
- Gradients / glass texture / drop shadow -> looks like a PPT, not a paper
- More than 4 colors / high saturation / neon colors
- Equations in a non-math font (must use italic variables + serif math typeface)
- Mixing Chinese and English typesetting (unless explicitly bilingual)
- Decorative background textures / patterns
- Leader lines crossing the subject / labels colliding
- Using emoji as biology / chemistry element icons
- Cramming multiple unrelated concepts into one figure (they should be split)
- Blurry or low resolution (paper figures must be vector-level crisp)
- Freehand "sketch" feel -> `infographics/hand-drawn-infographic.md` is the right match; this template must be geometrically precise
