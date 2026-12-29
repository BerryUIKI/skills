# Legend-Dense Infographic Template

This file is used to generate explainer / educational infographics with "many legends / many annotations / high information density":

- Medical causal-chain infographics
- Process-flow infographics
- History / culture explanation infographics
- Device / species anatomy diagrams
- Complex system structure diagrams

Characteristics:

- A central subject (human body / device / concept diagram)
- Numbered blocks distributed around it
- Each block consists of "number + title + icon + sub-items"
- Bilingual Chinese-English / parallel multilingual text
- Extremely high information volume but a rigorous layout

## Applicable Scenarios

- Medical explainers
- Fashion / design process flows
- Evolution / phylogeny / historical timeline graphics
- Device anatomy diagrams
- Cross-disciplinary system diagrams

## When to Use

- The user mentions "causal chain / evolution diagram / system diagram / anatomy diagram / process diagram / infographic"
- The user wants one image to explain an entire system
- The user wants bilingual Chinese and English

Do not use:

- The user wants "explainer slides" (use `slides-and-visual-docs/dense-explainer-slides.md`)
- The user wants a map (use the maps series)
- The user wants a presentation slide (use `policy-style-slide.md`)

## Priority Order for Asking for Missing Information

1. Topic (condition / process / concept)
2. Main title + English subtitle
3. Number of sections (8-14 recommended)
4. Central centerpiece
5. Color family (medical red-blue / natural green / tech blue / beige book)
6. Whether bilingual

## Main Template: High-Density Causal-Chain Infographic

📖 Description

A transparent / half-sectioned subject in the center, surrounded by 8-14 numbered information blocks. Each block is made of a small icon + title + sub-items, with a closing sentence at the bottom.

📝 Prompt

```json
{
  "type": "High-density causal-chain infographic poster",
  "goal": "Generate a polished explainer / educational / instructional infographic, usable as a single-page PDF main image, a long-form social post cover, or a hospital / school promotional graphic",
  "style": {
    "aesthetic": "{argument name=\"aesthetic\" default=\"highly detailed anatomy / engineering-drawing style + clean structured layout + scientific schematic feel\"}",
    "color_palette": "{argument name=\"color palette\" default=\"medical red, medical blue, beige, anatomical flesh tone\"}",
    "language": "{argument name=\"language\" default=\"Bilingual English + Chinese\"}"
  },
  "header": {
    "main_title_cn": "{argument name=\"main title cn\" default=\"The Causal Chain of Diabetes\"}",
    "main_title_en": "{argument name=\"main title en\" default=\"THE CAUSAL CHAIN OF DIABETES\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"From insulin failure, to high blood sugar, to whole-body damage\"}"
  },
  "centerpiece": {
    "description": "{argument name=\"centerpiece description\" default=\"Transparent human body showing the circulatory system and internal organs\"}",
    "highlight": "{argument name=\"highlight color\" default=\"red highlighted pathway\"}"
  },
  "sections": {
    "count": "{argument name=\"section count\" default=\"14\"}",
    "items": [
      "01 Glucose enters the body",
      "02 Pancreas and insulin",
      "03 Normal insulin action",
      "04 Insulin resistance: the Type 2 pathway begins",
      "05 The liver keeps releasing glucose",
      "06 Beta-cell exhaustion: from compensation to failure",
      "07 The Type 1 diabetes branch",
      "08 High blood sugar and blood chemistry",
      "09 High blood sugar damages tissues",
      "10 Acute metabolic consequences",
      "11 Microvascular complications",
      "12 Macrovascular complications",
      "13 Long-term cost to organ systems",
      "14 Failure of the regulatory system"
    ]
  },
  "section_block_style": {
    "components": ["number", "Chinese title", "English title", "1-3 icons", "short description ≤ 2 lines"],
    "alignment": "radial around the central subject, or two side columns"
  },
  "footer": {
    "core_message": "{argument name=\"core message\" default=\"Diabetes is not a single onset event, but the long-term accumulation of metabolic imbalance\"}",
    "core_message_en": "{argument name=\"core message en\" default=\"Diabetes is not a single event — it is the accumulation of metabolic imbalance.\"}"
  },
  "constraints": {
    "must_keep": [
      "The central subject serves as the visual anchor",
      "Section numbers consecutive",
      "Chinese and English appear together, but not in the same font size",
      "Legends / annotation lines do not cross"
    ],
    "avoid": [
      "Inconsistent information block sizes",
      "Overly decorative icons",
      "Inconsistent line breaks between Chinese and English",
      "Overall too bright / too dark for readability"
    ]
  }
}
```

### Parameter Strategy

- Must ask: topic, main title, section count, centerpiece
- Can default: color family, English title, closing sentence
- Can randomize: the specific design of section icons

### Auto-Completion Strategy

- When the user only gives a topic: automatically decide 8-14 sections and provide English titles
- Centerpiece chosen automatically by topic (medicine → human body; process → equipment cross-section; evolution → timeline; history → protagonist silhouette)
- Color family picks default colors by topic

## Variant 1: Oriental Manuscript Style Infographic

📝 Prompt

```json
{
  "type": "Oriental manuscript-style infographic",
  "header": {
    "main_title": "{argument name=\"main title\" default=\"The Fundamental Differences Among Confucianism, Buddhism, and Taoism\"}"
  },
  "style": {
    "aesthetic": "ancient manuscript + ink-wash lines + low-saturation digital watercolor",
    "color_palette": "sage green, pale gold, off-white",
    "background": "aged beige parchment with worn edges"
  },
  "centerpiece": {
    "description": "A vertical egg-shaped layered structure in the center, from top to bottom: Buddhism, Taoism, Confucianism"
  },
  "sections": {
    "items": ["Buddhism / person and self", "Taoism / person and all things", "Confucianism / person and person"]
  },
  "constraints": {
    "must_feel": "Classical, restrained, scholarly"
  }
}
```

## Variant 2: Evolution Timeline Infographic

📝 Prompt

```json
{
  "type": "Evolution timeline infographic",
  "header": {
    "main_title": "{argument name=\"main title\" default=\"Human Evolution\"}"
  },
  "centerpiece": {
    "description": "A winding stone staircase with 25 numbered steps, each showing one life form",
    "highlight": "The end is a glowing cosmic silhouette with a question mark"
  },
  "sections": {
    "items": [
      "L0 Single-cell life",
      "L1 Multicellular organisms",
      "L2 Animal kingdom",
      "L3 Chordates",
      "L4 The land revolution",
      "L5 Mammals",
      "L6 Hominid evolution",
      "L7 Homo sapiens era"
    ]
  },
  "extras": ["Top-right legend of acquired / lost traits", "Bottom timeline of key evolutionary milestones"],
  "constraints": {
    "must_feel": "Strong scholarly feel, visually striking"
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "High-density infographic auto-completion template",
  "mode": "auto-fill",
  "rule": "The user gives a topic and domain; sections, centerpiece, palette, and English translation are decided automatically",
  "constraints": {
    "must_feel": "Publication-grade"
  }
}
```

## Pitfalls to Avoid

- Fewer than 6 sections looks thin; more than 16 looks overcrowded
- Do not make Chinese and English titles the same size
- Do not pile all sections on one side; they must surround the center
- Do not let lines cross and create reading confusion
- Do not turn the infographic into a pure text poster (icons + centerpiece are required)
- Do not use more than 4 main colors overall
