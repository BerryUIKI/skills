# Math / Concept Morph (concept-morph)

> One object undergoes a traceable transformation, letting abstract relationships show through in motion.
> References (learn the grammar only): 3Blue1Brown math visualization, dynamic geometric proofs, Manim's object correspondence idea.

## Essence / What it is not

- Essence: morphing carries the reasoning. The viewer sees both before and after shapes, and knows which points, lengths, areas, values, or relationships are preserved through the change.
- Difference from data motion: the focus is correspondence between concepts, not a display of a group of numbers; arbitrary contour deformation that can't explain a relationship counts only as abstract graphic.

## Identifying signals: pick 2–3 per piece

| Signal | What it looks like | Suitable topics |
|---|---|---|
| Corresponding points preserved | Same group of points keeps color and identity before and after transform | mapping, coordinate transform |
| Invariant | One height, area, or distance stays clear | geometry, conservation |
| Formula linked to figure | Symbols and figure objects share semantic color | math, physics |
| Guides explained first | Projections, perpendiculars, trajectories explain the next morph | derivation, measurement |
| Rearrangement without adding/removing | Small pieces move but count and area verifiable | combinatorics, area proof |
| Single-parameter control | Angle or ratio changes continuously, result follows | functions, system response |
| Local highlight | Only the item currently understood stands out | multi-variable problem |
| Reverse demonstration | Transform reversibly returns to start | equivalence |
| Limit process | Blocks refine gradually, finite approximation explicit | calculus, approximation |
| Counterexample perturbation | Change one condition, let the law fail | boundary, assumption |

Rules: pick 2–3 by topic, at least one not in the cliché. State first what to prove or explain, then choose the transform.

## The most cliché version of this style

- Picture: black ground colorful lines, floating formulas, circle turning square, plus unrelated particles and camera rotation.
- Sound: ethereal piano accompanies every reveal; every transform sounds the same whoosh.
- Brief states what each morph preserves and what changes. When keeping black-ground colorful lines, make it hold through content accuracy and traceable correspondence.

## Fit

- Purpose: math and science explainer, abstract mechanism explanation, conceptual relationships, algorithm principle.
- Content: topics with clear mappings between objects, where motion can reduce comprehension steps.
- With units, axes, probability, or approximation, the basis must be marked clearly; a 15-second demo can't pass as a full proof.

## Technical route

- Exact geometry: Canvas, SVG, or Manim; build math objects in the data layer first, then generate graphics. For heavy typography, consider self-hosted KaTeX, MathJax output.
- D3 scales, d3-shape can assist coordinates and curves; Three.js suits topics genuinely with 3D relationships.
- Paper.js, Flubber help organize outlines, but auto-interpolation doesn't guarantee semantic correctness. You must decide point correspondence, direction, closure points, and count changes yourself.
- Parameters, camera, and formulas evaluate from the same timeline, supporting reconstruction at any moment. Pre-extract special and boundary values; check derivation matches the drawing.
- Thin lines favor higher `--dpr`; `--subframes 1–2` suffices. Check whether motion blur drowns the correspondence when small points move fast.

## Material and rendering

- Craft basis: this is a diagram for thinking, no need to pretend to be matter. Build accurate geometry first, then distinguish main object, guides, and text by line weight, layer, and color.
- Main object outline clear; auxiliary grid fainter; low-contrast background lines mustn't compete with zero axes.
- Corresponding-point diameter must be recognizable at final viewing size; tiny marks may use a brief scale-up instead of permanent glow.
- The morph uses the same sampling set. Closure-curve seams and coincident points need explanation; a point can't appear out of thin air when splitting.
- Key readings aren't stuck on moving curves. Leave an independent annotation area with short leaders making correspondence explicit.

## Palette

Examples show the idea only, don't copy.

- Dark ink board: background `#17252D` / main object `#73D0C3` / parameter `#F2BB68`.
- White paper geometry: background `#F5F3ED` / main object `#285D75` / contrast `#B74A58`.
- Deep purple-blue: background `#25273D` / main object `#D6DFC2` / special value `#DE997D`.

Assign color by object identity. Value mapping uses an explanatory continuous scale; role mapping uses discrete colors, can't switch colors midway for looks. When distinguishing only by red/green, add shape or text marks.

## Type

Formulas: STIX Two Math, Latin Modern Math; body Source Han Sans, DM Sans; verify license and self-host. Formulas must set superscripts, brackets, fractions correctly; direct Canvas text suits short formulas, complex formulas should be pre-typeset. Main conclusions more prominent than coordinate small text, readable at mobile size.

## Motion

- When explaining relationships, keep the traceable smooth transform; parameter readings must match real parameters.
- Geometry value changes don't use springs that may overshoot, unless overshoot is itself the system content.
- Establish the start state, highlight corresponding points, then transform, finally leave reading time. Speed decided by comprehension load.
- When changing dimension, topology, or object count, must show splitting, copying, projection steps; arbitrary fading can't be called a mathematical derivation.

## How the picture stays alive

- When an observation cycle is needed, let one parameter run slowly, other background stays stable.
- Pause at special values so viewers can compare points, formulas, readings.
- Conclusion still-dominant. Guides that finished their task may exit; don't let multiple scanline groups keep grabbing attention.

## Shot grammar

| Camera movement | What it expresses | Suitable content |
|---|---|---|
| Fixed coordinate system | Observe the variable's own change | functions, mapping |
| Pan continuing to unfold | Same object extends to a new representation | expansion, sequence |
| Local zoom at correspondence | See special values or error clearly | limit, boundary |
| Controlled 3D rotation | Reveal occluded structure | solid geometry |
| Pull back to common coordinates | Compare before/after relationships | induction, summary |

## Sound palette

Tier 1 suits low-density electric piano, soft wood tones, sustained pure tones, and parameter-change SFX; need real piano, choose tier 2. When pitch maps to a value, state the mapping rule clearly; otherwise use sound only for phrasing and key nodes.

Groove: no-beat phrasing, slight asymmetric pulse, or slow single chords. One sound cue each at transform start and completion; during voiceover, avoid melody competing with formula reading.

## Native techniques

- Same batch of points moves from one coordinate representation to another: suited to mapping (classic).
- Small pieces rearrange without overlap, revealing area or count equivalence: suited to geometry and combinatorics.
- One guide line extends into the next figure's axis: suited to connecting measurement to a function.
- Fix one invariant, change only another dimension: suited to isolating influencing factors.
- After demonstrating the positive case, lightly change the assumption, making the counterexample visible: suited to stating conditions for validity.

## Variation space

- Structure: from intuition figure to formula; trace geometry back from formula; compare two representations and find the common quantity.
- Opening: one special value; two figures that look unrelated; one directly observable change.
- Ending: correspondence holds on one screen; reverse to start; leave one verifiable new parameter.

## Pitfalls

- Outline smooth but points mismatched: check start, direction, point count, correspondence rule before interpolating.
- Rotation or scale secretly changes the comparison basis: unify coordinates and units, or show conversion explicitly.
- Sampled segments mixed with mathematically continuous curve: state discrete approximation and error; don't fake a completed limit.
- Colors change meaning after formula switch: object, symbol, legend share one semantic mapping.
- Changing before the opening is recognized: leave pauses for start/end states, reduce objects moving at once.
- Only three still frames verified: midway may cross, invert, run off boundary; must watch consecutive frames and check special values.
- Closure curve's parameter head and tail coincide, but on unfold treated as one point: clarify the parameter seam; merge annotation when coincident, follow respective endpoints after splitting.
- Corresponding points close together midway, annotations still all stuck: keep point color, temporarily retract text in crowded stage, settle on stable axis at final state.
