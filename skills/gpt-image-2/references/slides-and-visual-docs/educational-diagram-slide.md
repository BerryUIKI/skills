# Educational Diagram Slide Template

This file is used to generate teaching visual pages that explain one concept / mechanism / process on a single page:

- Course interior pages
- Textbook diagrams
- Online course screenshots
- Engineering teaching diagrams
- Training manual illustrations

Characteristics:

- Central main illustration + step breakdown
- Restrained text
- Gentle colors
- Readability emphasized
- Suitable for repeated reading

## Applicable Scope

- Concept diagrams
- Mechanism / flow diagrams
- Engineering schematic diagrams
- Textbook interior illustrations

## When to Use

- The user mentions "teaching / course / textbook / concept diagram / mechanism diagram / schematic"
- The user wants to explain "how X works"
- The audience is students / learners, not investors / government

Do not use:

- The user wants explainer courseware (use `dense-explainer-slides.md`)
- The user wants a policy style (use `policy-style-slide.md`)
- The user wants a business report (use `visual-report-page.md`)

## Priority Order for Missing Information

1. Concept / mechanism name
2. Teaching level (primary / secondary / university / professional training)
3. Number of steps (3-7)
4. Whether a central main illustration is needed
5. Style: hand-drawn / cartoon / academic / engineering drawing
6. Color palette

## Main Template: Step-Breakdown Educational Diagram

📖 Description

A single teaching page: main title at top + central main illustration + numbered steps arranged around it + a summary sentence at the bottom.

📝 Prompt

```json
{
  "type": "Educational diagram slide",
  "goal": "Generate an educational diagram that lets learners grasp a concept / mechanism / process at a glance",
  "style": {
    "color_palette": "{argument name=\"color palette\" default=\"soft beige + academic blue + light gray\"}",
    "rendering": "{argument name=\"rendering\" default=\"clear vector illustration + simple fonts\"}"
  },
  "header": {
    "main_title": "{argument name=\"main title\" default=\"How Photosynthesis Works\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"From light to sugar, in seven steps\"}",
    "audience": "{argument name=\"audience\" default=\"secondary school students\"}"
  },
  "centerpiece": {
    "enabled": "{argument name=\"centerpiece enabled\" default=\"true\"}",
    "description": "{argument name=\"centerpiece description\" default=\"cross-section of a complete leaf, with chloroplasts and stomata labeled\"}"
  },
  "steps": {
    "count": "{argument name=\"step count\" default=\"6\"}",
    "items": [
      "{argument name=\"step 1\" default=\"01 Light enters the chloroplast\"}",
      "{argument name=\"step 2\" default=\"02 Water is transported up from the roots\"}",
      "{argument name=\"step 3\" default=\"03 Carbon dioxide enters through the stomata\"}",
      "{argument name=\"step 4\" default=\"04 Light reaction: water splits into hydrogen and oxygen\"}",
      "{argument name=\"step 5\" default=\"05 Dark reaction: CO₂ converted into sugar\"}",
      "{argument name=\"step 6\" default=\"06 Oxygen released, glucose produced\"}"
    ],
    "step_block_style": "number + one sentence + small icon"
  },
  "annotations": {
    "style": "thin leader lines + numbered small labels",
    "rule": "leader lines must not cross"
  },
  "summary_line": "{argument name=\"summary\" default=\"Photosynthesis = light + water + CO₂ → glucose + O₂\"}",
  "constraints": {
    "must_keep": [
      "central main illustration as the visual anchor",
      "continuous, clear step numbering",
      "consistent fonts",
      "≤ 3 primary colors"
    ],
    "avoid": [
      "too many steps to fit on one page",
      "mixed illustration styles",
      "leader lines crossing through the main illustration",
      "too many unexplained technical terms in the body"
    ]
  }
}
```

### Parameter Strategy

- Must ask: concept, teaching level, number of steps
- Can default: style, palette, bottom formula sentence
- Can randomize: specific icon shapes

### Auto-fill Strategy

- Lower teaching level → more cartoonish illustrations, shorter text
- Higher teaching level → more scientific diagrams, more precise text
- Recommend 4-7 steps; split into multiple pages beyond 7

## Variant 1: Engineering Schematic Diagram

📝 Prompt

```json
{
  "type": "Engineering schematic slide",
  "header": {
    "main_title": "{argument name=\"concept\" default=\"How a Four-Stroke Internal Combustion Engine Works\"}"
  },
  "centerpiece": {
    "description": "cylinder cross-section + piston motion"
  },
  "steps": {
    "count": 4,
    "items": ["Intake", "Compression", "Power", "Exhaust"]
  },
  "constraints": {
    "must_feel": "engineering-drawing feel, professional, credible"
  }
}
```

## Variant 2: Early-Children Teaching Diagram

📝 Prompt

```json
{
  "type": "Early-children science teaching slide",
  "header": {
    "main_title": "{argument name=\"concept\" default=\"Why Does It Rain?\"}"
  },
  "style": {
    "color_palette": "pink-orange + sky blue + off-white",
    "rendering": "cute cartoon illustration"
  },
  "steps": {
    "count": 4,
    "items": ["sun heats the water", "water becomes cloud", "clouds get heavy", "rain falls"]
  },
  "constraints": {
    "must_feel": "cute, easy to understand, warm"
  }
}
```

## Variant 3: Auto-fill Mode

📝 Prompt

```json
{
  "type": "Educational diagram auto-fill template",
  "mode": "auto-fill",
  "rule": "Given a concept, automatically decide steps, style, palette, and main illustration",
  "constraints": {
    "must_feel": "ready to drop into a textbook / courseware"
  }
}
```

## Pitfalls to Avoid

- Do not make the concept so academic that primary students cannot follow
- Do not have more than 7 steps
- Do not let illustration and explanatory text clash in style
- Do not show brand advertising in a scientific diagram
- Do not let leader lines cross
- Do not use oversaturated colors that hurt reading comfort
