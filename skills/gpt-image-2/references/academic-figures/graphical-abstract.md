# Graphical Abstract Template

This file generates a "journal submission Graphical Abstract / paper graphical abstract / submission cover image":

- Graphical Abstract required as an attachment for journal submissions
- One-image paper overview ("explain the main contribution in one image")
- Research highlights figure for defense opening pages / group meeting opening pages

Characteristics:

- Minimal, compact, 4-part core narrative (problem -> method -> key process -> result)
- Horizontal left-to-right or center-expanded layout
- White background, low-saturation engineering colors, ≤3 primary colors; **looks like a high-quality journal graphical abstract, never like a marketing poster**
- Text refined to phrases; paragraph-style explanations are prohibited

## Applicable scope

- Graphical Abstract required by journal submissions such as Elsevier / ACS / Wiley / Springer / IEEE
- "One-image research overview" at the top of an arXiv / preprint README
- Paper supplementary or highlight figure
- "Research highlights" page for defense / presentations

## When to use

- The user mentions "graphical abstract / graphical summary / submission abstract figure / explain it in one image / highlight figure"
- The user wants a "journal-cover-grade abstract figure, concise and restrained academic style"
- The user can already explain "what this paper did and what it obtained" in 1-2 sentences

Do not use:

- The user wants a "method pipeline overview" -> use `academic-figures/method-pipeline-overview.md`
- The user wants a "proposal / defense opening overview figure" -> use `academic-figures/research-overview-poster.md`
- The user wants a "mechanism / mechanism diagram" -> use `academic-figures/mechanism-diagram.md`
- The user wants a "marketing / brand / magazine cover feel" -> use `poster-and-campaigns/editorial-cover.md`

## Priority order for asking about missing information

1. Research topic (one sentence; written in the title or caption)
2. Target journal or target scenario (determines aspect ratio + primary color; different journals have different preferences)
3. Four core elements: research problem / method or system / key process or mechanism / main result
4. Whether there is a simplified schematic of the "research object" (particle / molecule / device / process)
5. Label language (Chinese / English / bilingual; most journals require English)
6. Aspect ratio (default horizontal 16:9 / 2:1; some journals require square 1:1, confirm first)

## Main template: horizontal 4-segment Graphical Abstract

📖 Description

The whole image flows horizontally: starting from the leftmost "research problem / research object", proceeding to "method / system", "key process / mechanism", and "main result". The four areas have even proportions, text is refined to phrases, the visual hierarchy is clear, and the whole looks like a high-quality engineering-journal abstract figure.

📝 Prompt

```json
{
  "type": "Academic journal Graphical Abstract",
  "goal": "Generate a Graphical Abstract ready for journal submission: minimal, white background, restrained engineering palette, readable in seconds, with absolutely no marketing-poster feel",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"2:1\"}",
    "background": "pure white #FFFFFF",
    "outer_padding": "60px around the diagram",
    "render_quality": "vector-clean look, anti-aliased edges, sharp text, suitable for grayscale print"
  },
  "title_block": {
    "enabled": "{argument name=\"title_block_enabled\" default=\"false\"}",
    "title": "{argument name=\"title\" default=\"\"}",
    "rule": "most journals do not allow titles inside the graphical abstract; enable only when user explicitly requested a title"
  },
  "sections": [
    {
      "id": "P1",
      "role": "Problem",
      "label": "{argument name=\"problem_label\" default=\"Research Problem\"}",
      "summary": "{argument name=\"problem_summary\" default=\"a short phrase stating the gap, e.g. 'unstable combustion under variable moisture'\"}",
      "depiction": "{argument name=\"problem_depiction\" default=\"a minimal line-art sketch of the studied object or scenario\"}"
    },
    {
      "id": "P2",
      "role": "Method",
      "label": "{argument name=\"method_label\" default=\"Method\"}",
      "summary": "{argument name=\"method_summary\" default=\"a short phrase, e.g. 'thermogravimetric + kinetics analysis'\"}",
      "depiction": "{argument name=\"method_depiction\" default=\"a minimal schematic of the analytical or experimental setup\"}"
    },
    {
      "id": "P3",
      "role": "Process",
      "label": "{argument name=\"process_label\" default=\"Key Mechanism\"}",
      "summary": "{argument name=\"process_summary\" default=\"a short phrase, e.g. 'two-stage volatile combustion'\"}",
      "depiction": "{argument name=\"process_depiction\" default=\"a small mechanism strip with 2-3 sub-steps, line-art style\"}"
    },
    {
      "id": "P4",
      "role": "Result",
      "label": "{argument name=\"result_label\" default=\"Outcome\"}",
      "summary": "{argument name=\"result_summary\" default=\"a short phrase, e.g. 'optimized excess-air ratio reduces NOx by ~X%'\"}",
      "depiction": "{argument name=\"result_depiction\" default=\"a minimal qualitative chart sketch (no fabricated numbers) or a result icon (gauge / bar)\"}"
    }
  ],
  "section_block_style": {
    "shape": "implicit columns separated by generous whitespace, NOT four heavy rectangles in a row",
    "header_text": "section label in bold sans-serif, 12-13pt, top-aligned",
    "summary_text": "single phrase, 10pt regular, max 2 lines, no period",
    "depiction_size": "around 35-50% of column height, vertically centered"
  },
  "connectors": {
    "style": "thin arrows (1.2px) with simple triangle arrowheads, dark gray #334155, between adjacent sections only",
    "rule": "no crossing, no curved decorative arcs; arrows convey 'leads to' / 'analyzed by' relationships",
    "label_arrows": "false by default; only add label when the relationship is non-trivial"
  },
  "color_palette": {
    "rule": "≤ 3 main colors total, drawn from a low-saturation engineering set: deep blue #1E3A8A / slate blue #3B82F6 / charcoal #1F2937; allow ONE low-saturation accent (e.g. amber #F59E0B for a heat / risk highlight) only if the user signaled a thermal or risk emphasis",
    "must_print_grayscale_readable": true
  },
  "typography": {
    "language": "{argument name=\"language\" default=\"english\"}",
    "rule": "english -> Inter / Helvetica / Arial; chinese -> PingFang SC / Source Han Sans; bilingual -> english as primary, chinese as smaller secondary line",
    "consistency": "all section headers identical size; all summaries identical size; never mix serif and sans-serif"
  },
  "constraints": {
    "must_keep": [
      "all four sections visually equal-weight, no section dominates",
      "white background, no gradient, no decorative pattern, no photographic background",
      "language matches the target journal (default english)",
      "summaries are short phrases, never full sentences with periods",
      "the figure must look like it could appear on an Elsevier / ACS / IEEE table of contents page",
      "every numerical claim must come from the user; if absent, render qualitatively"
    ],
    "avoid": [
      "marketing-poster aesthetics, brand campaign aesthetics, magazine cover aesthetics",
      "3D effects, drop shadows, gradients, glossy fills, lens flare, motion blur",
      "exaggerated flames, smoke, sparks (even when the topic is combustion)",
      "cartoon mascots, emoji, decorative icons, hand-drawn wobble",
      "stock-photo-style realistic backgrounds",
      "fabricated numbers, percentages, equations, or chart data not provided by the user",
      "saturated colors (no neon, no vivid), more than 3 main colors",
      "watermarks, copyright stamps, vendor logos"
    ]
  }
}
```

### Parameter strategy

- **Ask-first**: the 4 `*_summary` fields (problem / method / key process / result) must yield at least a phrase
- **Defaultable**: `aspect_ratio` (2:1), `background` (white), `color_palette` (deep blue / slate blue / charcoal)
- **Randomizable**: the specific depiction shape of each section's `*_depiction` (inferable when the user gives an object/method name; otherwise ask back)

### Auto-fill strategy

- If the user gives only the topic without the 4 segments -> ask back for the 4 summaries; **fabricating research content is prohibited**
- If the user gives a qualitative contribution without numbers -> use number-free expressions such as `qualitatively shows` / `consistently reduces`
- If the user gives numbers (e.g. "NOx reduced by 18%") -> write `~18%` directly; do not fabricate other metrics
- If the user says "Chinese journal / Chinese abstract figure" -> switch to Chinese + PingFang / Source Han Sans fonts

## Variant 1: Hub-and-spoke

```json
{
  "type": "Hub-and-spoke Graphical Abstract",
  "modify": {
    "layout": "Place a simplified schematic of the research object / core system at the center, radiating 3-4 sectors outward; each sector represents one core element (one of problem, method, mechanism, result)",
    "rule": "Sectors are visually equal-weight and separated by thin lines; the central object occupies 30-40% of the image",
    "use_case": "Suited to system-type research, platform-type research, or multimodal contributions that are hard to narrate linearly"
  }
}
```

Applicable to: comprehensive research, systematic contributions (e.g. a new platform, a new framework).

## Variant 2: Square 1:1 (required by some journals)

```json
{
  "type": "Square Graphical Abstract",
  "modify": {
    "aspect_ratio": "1:1",
    "layout": "2×2 grid: top-left = problem / object, top-right = method, bottom-left = key process, bottom-right = result",
    "rule": "The four quadrants are strictly equal-sized and aligned; a uniform gap separates them; arrows follow a Z-shaped path P1 -> P2 -> P3 -> P4",
    "use_case": "Some journals such as ACS / Wiley require a square Graphical Abstract"
  }
}
```

Applicable to: journals whose submission requires a square aspect ratio.

## Variant 3: Portrait (social media / preprint card)

```json
{
  "type": "Portrait Graphical Abstract",
  "modify": {
    "aspect_ratio": "3:4",
    "layout": "Top-to-bottom four segments: Problem -> Method -> Mechanism -> Outcome",
    "rule": "Compact width; each segment keeps breathing room; suited to mobile or Twitter / LinkedIn card previews",
    "use_case": "Used for social-media promotion of preprints and Lab homepage highlight cards"
  }
}
```

Applicable to: research promotion outside submission, while still retaining the restrained academic style.

## Things to avoid

- Drawing the Graphical Abstract as a "compressed full paper" — cramming in every method step, every formula, and every result
- Any form of gradient / glass texture / glow / 3D -> instantly looks like a marketing image
- Randomly mixing Chinese and English labels (unless bilingual is explicitly requested)
- Drawing bar charts / line charts with specific values when there is no real data (**fabricated data is strictly prohibited**; qualitative presentation only)
- Using saturated brand colors or neon colors — journal abstract figures should keep low-saturation engineering colors
- Rendering the research object as a surreal 3D render (the academic style calls for a simplified line sketch)
- Adding journal logos / watermarks / labels such as "submitted to ..."
