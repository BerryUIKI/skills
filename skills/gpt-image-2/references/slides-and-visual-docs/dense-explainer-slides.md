# High-Density Explainer Slide Template

This file is used to generate high-density slide visuals that explain a topic on a single page, inspired by:

- Japanese Kasumigaseki-style government slides
- Simple, cozy Irasutoya-style illustrations
- Business consulting one-pager summaries
- Academic poster one-page layouts

Characteristics:

- Very high information density
- Title area + multiple sections + multiple diagram blocks
- Restrained palette (≤ 3 colors)
- Mix of text + icons + small illustrations

## Applicable Scope

- Single-page explainer slides
- Open course / training / talk single-page handouts
- Self-media long-image cover pages
- Company one-pager proposal overviews

## When to Use

- The user mentions "explainer slides / high-density page / explain on one page / policy style / Irasutoya style"
- The user wants large amounts of text to coexist with illustrations
- The user wants a single image to carry the information

Do not use:

- The user wants a policy announcement style (use `policy-style-slide.md`)
- The user wants a business report (use `visual-report-page.md`)
- The user wants an educational diagram (use `educational-diagram-slide.md`)

## Priority Order for Missing Information

1. Topic
2. Style preference: cozy illustration / rigorous government / academic / consulting
3. Information density (medium / high / very high)
4. Number of sections (3-6)
5. Whether English / Japanese / bilingual text is needed
6. Whether a central main illustration is needed

## Main Template: Irasutoya × Kasumigaseki Hybrid Slides

📖 Description

A single slide page with main title + subtitle + multiple sections + simple illustrations + necessary diagrams.

📝 Prompt

```json
{
  "type": "High-density explainer slide",
  "goal": "Generate a high-density slide usable as an explainer courseware / official account long-image cover / training handout",
  "style": {
    "format": "{argument name=\"format\" default=\"ponchi-e diagram\"}",
    "blend": "soft cozy Irasutoya illustrations + high information density of Kasumigaseki-style slides",
    "color_palette": "{argument name=\"color palette\" default=\"off-white background + vermilion + dark gray\"}"
  },
  "title_section": {
    "main_title": "{argument name=\"main title\" default=\"The Tale of Momotaro, Fully Illustrated\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"Understand the story in one image\"}",
    "language": "{argument name=\"language\" default=\"Japanese\"}"
  },
  "centerpiece": {
    "enabled": "{argument name=\"centerpiece enabled\" default=\"true\"}",
    "description": "{argument name=\"centerpiece description\" default=\"upper center of the frame; Momotaro standing on a peach, surrounded by a dog, monkey, and pheasant\"}"
  },
  "sections": {
    "count": "{argument name=\"section count\" default=\"5\"}",
    "items": [
      "{argument name=\"section 1\" default=\"Birth: born from a peach\"}",
      "{argument name=\"section 2\" default=\"Growth: a brave and kind boy\"}",
      "{argument name=\"section 3\" default=\"Departure: heading to Onigashima\"}",
      "{argument name=\"section 4\" default=\"Companions: dog / monkey / pheasant\"}",
      "{argument name=\"section 5\" default=\"Victory: defeats the ogres and returns home\"}"
    ],
    "section_block_style": "each section consists of a small illustration + title + 2-3 sentences of explanation"
  },
  "annotations": {
    "style": "thin leader lines + small labels",
    "rule": "leader lines must not cross the central subject"
  },
  "footer": {
    "summary": "{argument name=\"summary\" default=\"Kindness + courage + companions are the core of this story\"}"
  },
  "constraints": {
    "must_keep": [
      "high information density but a clear reading order",
      "central subject as the visual anchor",
      "illustration style and text style consistent",
      "strictly ≤ 3 colors in palette"
    ],
    "avoid": [
      "inconsistent font sizes across sections",
      "overly refined illustrations breaking the unified feel",
      "text filling to the edges with no negative space",
      "awkward mixed English typesetting appearing"
    ]
  }
}
```

### Parameter Strategy

- Must ask: topic, number of sections
- Can default: palette, subtitle, bottom summary sentence
- Can randomize: specific shapes of section illustrations

### Auto-fill Strategy

- Given a topic, automatically decide section splits (recommend 4-6 sections)
- Style defaults to Irasutoya × Kasumigaseki hybrid
- Central subject auto-selected by topic

## Variant 1: Consulting One-Pager

📝 Prompt

```json
{
  "type": "Consulting one-pager slide",
  "style": {
    "color_palette": "deep blue + gray + white",
    "blend": "modern consulting firm style + minimalist icons"
  },
  "title_section": {
    "main_title": "{argument name=\"main title\" default=\"Product Strategy in the AI Era\"}",
    "subtitle": "Strategic thinking explained on one page"
  },
  "sections": {
    "count": 4,
    "items": [
      "Current diagnosis",
      "Core opportunities",
      "Strategy path",
      "Key milestones"
    ]
  },
  "constraints": {
    "must_feel": "rational, restrained, trustworthy"
  }
}
```

## Variant 2: Academic Poster One-Pager

📝 Prompt

```json
{
  "type": "Academic poster one-pager slide",
  "style": {
    "color_palette": "academic blue + beige + black",
    "blend": "academic poster + paper-style layout"
  },
  "title_section": {
    "main_title": "{argument name=\"paper title\" default=\"Image Quality Assessment Based on Multimodal Signals\"}",
    "subtitle": "One-page abstract figure"
  },
  "sections": {
    "items": ["Research question", "Method overview", "Experimental results", "Conclusion and future work"]
  },
  "constraints": {
    "must_feel": "academic, rigorous, submission-ready"
  }
}
```

## Variant 3: Auto-fill Mode

📝 Prompt

```json
{
  "type": "High-density explainer slide auto-fill template",
  "mode": "auto-fill",
  "rule": "Given only a topic, automatically select style, sections, palette, and central subject",
  "constraints": {
    "must_feel": "publication-grade"
  }
}
```

## Pitfalls to Avoid

- Do not let body font size exceed the title
- Do not put more than 6 sections on one page
- Do not make the central subject so large it overshadows other sections
- Do not mix illustration sources from a different style
- Do not put Chinese, English, and Japanese all on one page
