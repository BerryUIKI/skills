# Proposal / Defense / Presentation Research Overview Figure Template

This file generates "research overview figures for thesis proposal defense opening pages / paper presentation opening pages / group meeting introductory pages":

- Research framework diagram for a master's / doctoral proposal defense opening page
- Overview figure for mid-term / final defense opening pages
- Introductory page for group meetings / academic presentation slides
- Research overview for a Lab homepage / project introduction

Characteristics:

- High-level, easy to read, suited to one PPT page
- 5 core modules: background / objective / research module 1 / research module 2 / expected outcome
- White background, low-saturation engineering colors, ≤3 primary colors; **paper-figure feel rather than a business consulting pitch deck**
- Text refined to phrases; text walls are prohibited

## Applicable scope

- Proposal / mid-term / defense opening pages (academic presentations)
- Group meeting intro page / project presentation / Lab meeting cover
- Research framework diagram for a project initiation document (academic style)
- "Current research" section on a faculty personal page / Lab homepage

## When to use

- The user mentions "proposal / defense / overview figure / research framework / PPT opening page / intro page / lab homepage"
- The user wants an "academic defense PPT opening page style, formal and restrained, engineering-oriented, not a consulting pitch style"
- The user can already provide around 5 core modules

Do not use:

- The user wants a "journal submission Graphical Abstract" -> use `academic-figures/graphical-abstract.md`
- The user wants a "method pipeline" -> use `academic-figures/method-pipeline-overview.md`
- The user wants a "business / investor pitch cover" -> use `slides-and-visual-docs/visual-report-page.md`
- The user wants a "brand key visual poster" -> use `poster-and-campaigns/brand-poster.md`

## Priority order for asking about missing information

1. Project / research topic (written in the title area)
2. Defense type (proposal / mid-term / final / group meeting / initiation) — determines tone and module composition
3. Naming of the 5 core modules (defaults: background / objective / research content 1 / research content 2 / expected outcome)
4. Whether a main viewpoint / key question is needed (strongly recommended; written below the background module)
5. Whether a simplified schematic of the research object is needed (particle / device / process / system)
6. Label language (Chinese / English / bilingual; Chinese defenses are usually Chinese-primary, with an optional English subtitle)
7. Aspect ratio (default 16:9 for PPT; 4:3 for older PPT templates)

## Main template: three top-to-bottom layers + five-module research overview

📖 Description

The whole image is divided into three layers: topic on top + core modules in the middle + result orientation at the bottom. The middle layer contains 4-5 research content modules, presenting an academic layout with clear hierarchy and strict alignment; **absolutely not like a business pitch PPT**.

📝 Prompt

```json
{
  "type": "Academic research overview figure (research overview / framework figure for thesis defense)",
  "goal": "Generate a research overview figure ready for the opening page of a proposal defense / paper presentation PPT: formal and restrained, white background, engineering palette, clear paper-figure feel, absolutely no business pitch feel",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"16:9\"}",
    "background": "pure white #FFFFFF",
    "outer_padding": "60px around the diagram",
    "render_quality": "vector-clean look, anti-aliased edges, sharp text"
  },
  "title_block": {
    "main_title": "{argument name=\"main_title\" default=\"Research Overview\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"e.g. thesis topic in one short phrase\"}",
    "occasion_label": "{argument name=\"occasion_label\" default=\"Thesis Proposal Defense\"}",
    "position": "top-center, main_title in bold sans-serif 18-22pt, subtitle in regular 12-14pt below, occasion_label in italic gray 10pt at top-right"
  },
  "background_section": {
    "label": "{argument name=\"background_label\" default=\"Background & Problem\"}",
    "summary": "{argument name=\"background_summary\" default=\"a short phrase stating why this matters and what gap exists\"}",
    "key_question": "{argument name=\"key_question\" default=\"a single research question, expressed as one sentence ≤ 18 words\"}",
    "position": "upper-middle band, full width, visually anchored as 'context'"
  },
  "objective_section": {
    "label": "{argument name=\"objective_label\" default=\"Objective\"}",
    "summary": "{argument name=\"objective_summary\" default=\"a short phrase stating the research goal\"}",
    "position": "directly below background, narrower than background, centered"
  },
  "research_modules": {
    "count": "{argument name=\"module_count\" default=\"3\"}",
    "items": [
      {
        "id": "RM1",
        "name": "{argument name=\"module_1_name\" default=\"Characterization\"}",
        "summary": "{argument name=\"module_1_summary\" default=\"a short phrase stating what is studied / measured\"}",
        "method_hint": "{argument name=\"module_1_method\" default=\"thermogravimetric analysis\"}"
      },
      {
        "id": "RM2",
        "name": "{argument name=\"module_2_name\" default=\"Modeling\"}",
        "summary": "{argument name=\"module_2_summary\" default=\"a short phrase stating the modeling / simulation focus\"}",
        "method_hint": "{argument name=\"module_2_method\" default=\"CFD combustion model\"}"
      },
      {
        "id": "RM3",
        "name": "{argument name=\"module_3_name\" default=\"Optimization\"}",
        "summary": "{argument name=\"module_3_summary\" default=\"a short phrase stating optimization or application focus\"}",
        "method_hint": "{argument name=\"module_3_method\" default=\"parameter sweep + emission analysis\"}"
      }
    ],
    "layout": "horizontal row of equal-width modules in the central band, all modules identical size and identical style"
  },
  "expected_outcome_section": {
    "label": "{argument name=\"outcome_label\" default=\"Expected Outcomes\"}",
    "items": "{argument name=\"outcome_items\" default=\"3-4 short phrases listing deliverables, e.g. 'kinetics database', 'optimized operating window', 'engineering recommendations'\"}",
    "position": "bottom band, full width, visually distinct from research_modules but stylistically consistent"
  },
  "module_block_style": {
    "shape": "rounded rectangle (corner radius ~8px) OR stage label + thin underline",
    "size_per_module": "all modules identical size, vertically aligned",
    "fill": "very light tint (e.g. #F1F5F9, #ECFEFF) — at most 2 different tints; modules of the same role share the same tint",
    "border": "1.2px solid #334155",
    "title_text": "module name in bold sans-serif (PingFang SC / Source Han Sans for CJK; Inter / Helvetica / Arial for english), 13-14pt",
    "summary_text": "single phrase, 10-11pt regular, 1-2 lines max, no period",
    "method_hint_text": "italic gray 9-10pt, below summary"
  },
  "connectors": {
    "style": "thin arrows (1.2px) with simple triangle arrowheads, dark gray #334155",
    "rule": "vertical flow background -> objective -> modules -> outcomes; modules are horizontally parallel (no inter-module arrows unless logically required)",
    "decoration": "none; no curved arcs, no dashed unless explicitly indicating a feedback loop"
  },
  "color_palette": {
    "rule": "≤ 3 main colors total, drawn from a low-saturation engineering set: deep blue #1E3A8A / slate blue #3B82F6 / charcoal #1F2937; allow ONE low-saturation accent (e.g. amber #F59E0B) for the outcome band only if user signaled emphasis",
    "must_print_grayscale_readable": true
  },
  "typography": {
    "language": "{argument name=\"language\" default=\"chinese\"}",
    "rule": "chinese -> PingFang SC / Source Han Sans; english -> Inter / Helvetica / Arial; bilingual -> primary line larger, secondary line smaller and gray",
    "consistency": "all module titles identical size; all summaries identical size; never mix serif and sans-serif"
  },
  "constraints": {
    "must_keep": [
      "all research modules identical size, vertically aligned, equal weight",
      "white background, no gradient, no decorative pattern",
      "language and font consistent across the entire figure",
      "summaries are short phrases, never full paragraphs",
      "the figure must look like the cover slide of an academic defense, not a corporate roadmap or pitch deck",
      "color palette ≤ 3 main colors, must remain readable in grayscale print"
    ],
    "avoid": [
      "consulting / pitch-deck aesthetics, brand campaign aesthetics",
      "decorative icons, emoji, mascots, hand-drawn wobble",
      "3D rendering, glossy fills, lens flare, drop shadow blocks",
      "stock-photo backgrounds, photographic hero images",
      "fabricated quantitative claims (no '+30% efficiency', '150 samples' unless user provided them)",
      "saturated brand colors, neon, vivid gradients",
      "dense text walls; no module summary should exceed 2 lines",
      "watermarks, copyright stamps, university / lab logos unless explicitly requested"
    ]
  }
}
```

### Parameter strategy

- **Ask-first**: `main_title`, the naming of the 5 core modules (background / objective / research content 1-N / expected outcome)
- **Defaultable**: `aspect_ratio` (16:9), `background` (white), `color_palette` (deep blue / slate blue / charcoal)
- **Randomizable**: `method_hint` wording (academic polish when the user gives the method name); `occasion_label` (proposal / mid-term / final / group meeting)

### Auto-fill strategy

- If the user gives the topic but no modules -> ask back for 3-4 research modules; **fabricating research content is prohibited**
- If the user's `key_question` exceeds 18 words -> proactively suggest shortening it or splitting it into 2 sub-questions
- If the user gives no expected outcomes -> use placeholder phrases (e.g. "deliverable 1: ...") and mark them for the user to complete
- If the user says "Chinese defense / Chinese PPT" -> `language` defaults to Chinese; main title in Chinese + English subtitle (one size smaller + gray)

## Variant 1: central topic + surrounding modules (radial)

```json
{
  "type": "Central topic + surrounding modules research overview",
  "modify": {
    "layout": "Place a simplified schematic of the research topic / object at the center; arrange 4 research modules in a ring or four quadrants around it; reserve an expected outcome band below",
    "rule": "The central object occupies 25-30% of the image; surrounding modules are equal-sized, evenly spaced, and strictly aligned",
    "use_case": "Suited to system-type / platform-type projects where research modules are parallel rather than sequentially dependent"
  }
}
```

Applicable to: platform-type projects, comprehensive projects, overviews of multiple parallel research directions.

## Variant 2: two-column left-right (left = research content, right = roadmap / timeline)

```json
{
  "type": "Left-right two-column research overview",
  "modify": {
    "layout": "Left column = research content modules (3-4 stacked vertically); right column = timeline / roadmap / milestones (minimal gantt style)",
    "rule": "The left and right columns have a width ratio of about 3:2; the right timeline uses thin lines + node circles, with the month or semester marked next to each node",
    "use_case": "Project plans that, for a proposal defense, need to make clear 'what to do + when to do it'"
  }
}
```

Applicable to: scenarios where a proposal defense or project initiation document needs to include a progress plan.

## Variant 3: minimal version (research modules only, no timeline / no outcome band)

```json
{
  "type": "Minimal research overview",
  "modify": {
    "layout": "Drop the expected_outcome_section and the timeline; keep only title + background/key_question + 3-4 research modules",
    "use_case": "Group meeting intro page or lab meeting cover, where only a quick point of 'what this session will cover' is needed"
  }
}
```

Applicable to: group meetings / Lab meetings / course presentations.

## Things to avoid

- Drawing the research overview in a business consulting pitch style (dark background + large color blocks + brand colors) -> instantly "non-academic"
- Decorating research modules with emoji / business icons / cartoon illustrations
- Writing research modules as full paragraphs, more than 2 lines per module -> visual crowding
- Fabricating specific percentages / data metrics in the "expected outcomes" (**fabricated data is strictly prohibited**)
- Making one research module noticeably larger than the others (they should be equal-weight)
- Decorating the background with saturated / gradient / glass texture
- Imposing school / lab logos or watermarks (unless explicitly requested by the user)
- Cramming a detailed method pipeline figure (use `method-pipeline-overview.md` instead) into the overview
