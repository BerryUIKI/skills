# Policy / Government-Style Slide Template

This file is used to generate visual pages in the style of government announcements / policy explainers / public outreach:

- Government policy explainers
- One-page industry whitepaper summaries
- Public service explanations
- Regulation change explanations
- Notice / announcement key visuals

Characteristics:

- Rigorous and restrained
- Large official-looking main title
- Clear information blocks
- Steady palette (deep blue / deep red / deep green + beige)
- Restrained decoration, not noisy

## Applicable Scope

- Policy explainer graphics
- Government announcement key visuals
- Industry whitepaper summary graphics
- Regulation change explainer graphics
- Poster-style public outreach slides

## When to Use

- The user mentions "policy explainer / government announcement / whitepaper / public outreach / rigorous explanation"
- The user wants visuals that look "authoritative, serious, non-entertaining"

Do not use:

- The user wants explainer courseware (use `dense-explainer-slides.md`)
- The user wants a business report (use `visual-report-page.md`)
- The user wants an educational diagram (use `educational-diagram-slide.md`)

## Priority Order for Missing Information

1. Topic (policy name / announcement name / regulation name)
2. Issuing body / publishing organization
3. Core content sections (3-5)
4. Key figures or dates
5. Palette: government red / government blue / government green / neutral gray
6. Whether a QR code / contact info is needed

## Main Template: Policy Explainer One-Pager Slide

📖 Description

Overall page: official logo / agency name + main title + subtitle at top; multiple explanatory blocks + highlighted figures in the middle; source / QR code / release date at the bottom.

📝 Prompt

```json
{
  "type": "Policy explainer one-pager slide",
  "goal": "Generate a rigorous, authoritative visual page usable for government announcements / policy explainers",
  "style": {
    "color_palette": "{argument name=\"color palette\" default=\"government red + off-white + dark gray\"}",
    "tone": "{argument name=\"visual tone\" default=\"rigorous, restrained, official\"}",
    "typography": "{argument name=\"typography\" default=\"large Source Han Serif title + Source Han Sans body\"}"
  },
  "header": {
    "agency_name": "{argument name=\"agency name\" default=\"The State Bureau of X\"}",
    "agency_logo": "{argument name=\"agency logo\" default=\"national emblem / agency emblem\"}",
    "main_title": "{argument name=\"main title\" default=\"Guiding Opinions on Promoting High-Quality Development of the X Industry\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"Key policy points explained\"}",
    "release_date": "{argument name=\"release date\" default=\"April 24, 2026\"}"
  },
  "sections": {
    "count": "{argument name=\"section count\" default=\"5\"}",
    "items": [
      "{argument name=\"section 1\" default=\"Policy background\"}",
      "{argument name=\"section 2\" default=\"Main objectives\"}",
      "{argument name=\"section 3\" default=\"Key tasks\"}",
      "{argument name=\"section 4\" default=\"Safeguard measures\"}",
      "{argument name=\"section 5\" default=\"Implementation timeline\"}"
    ],
    "section_block_style": "number + title + 2-3 lines of explanation, optionally with a small icon"
  },
  "highlight_numbers": {
    "enabled": "{argument name=\"highlight numbers enabled\" default=\"true\"}",
    "items": [
      "{argument name=\"key number 1\" default=\"5 key tasks\"}",
      "{argument name=\"key number 2\" default=\"3-year implementation cycle\"}",
      "{argument name=\"key number 3\" default=\"covers 28 fields\"}"
    ]
  },
  "footer": {
    "source": "{argument name=\"source\" default=\"Source: link to the full official document\"}",
    "qr_code": "{argument name=\"qr code\" default=\"QR code in the bottom right: view the original policy text\"}"
  },
  "constraints": {
    "must_keep": [
      "main title has the largest font size",
      "agency logo and name must appear and be legible",
      "restrained palette ≤ 3 colors",
      "highlighted figures visually prominent but not flashy"
    ],
    "avoid": [
      "entertaining fonts appearing",
      "overly cartoonish illustrations",
      "brand advertising elements appearing",
      "oversaturated colors"
    ]
  }
}
```

### Parameter Strategy

- Must ask: policy name, agency, sections
- Can default: palette, font scheme, footer info
- Can randomize: decorative small icons

### Auto-fill Strategy

- Default sections follow the five-part structure: background / objectives / tasks / safeguards / timeline
- Default palette: government red + off-white + dark gray
- Default agency styling kept generic to avoid impersonating a real institution

## Variant 1: Public Outreach Poster Slide

📝 Prompt

```json
{
  "type": "Public outreach poster slide",
  "header": {
    "main_title": "{argument name=\"main title\" default=\"Waste Sorting for All: Start with Me\"}",
    "subtitle": "Authoritative guide + action handbook"
  },
  "centerpiece": {
    "description": "{argument name=\"centerpiece\" default=\"four waste bins + simple sorting icons\"}"
  },
  "sections": {
    "items": [
      "Recyclables",
      "Kitchen waste",
      "Hazardous waste",
      "Other waste"
    ]
  },
  "constraints": {
    "must_feel": "public-service, clear, easy to understand"
  }
}
```

## Variant 2: Whitepaper Summary Slide

📝 Prompt

```json
{
  "type": "Industry whitepaper summary slide",
  "header": {
    "main_title": "{argument name=\"report name\" default=\"2026 X Industry Development Whitepaper\"}"
  },
  "sections": {
    "items": ["Market overview", "Trend insights", "Key data", "Future outlook"]
  },
  "highlight_numbers": {
    "enabled": true,
    "items": ["market size ¥1.2 trillion", "18% CAGR", "4500+ active companies"]
  },
  "constraints": {
    "must_feel": "professional, ready for public release"
  }
}
```

## Variant 3: Auto-fill Mode

📝 Prompt

```json
{
  "type": "Policy-style slide auto-fill template",
  "mode": "auto-fill",
  "rule": "Given a topic, automatically select agency styling, section splits, and palette",
  "constraints": {
    "must_feel": "authoritative, restrained, distributable"
  }
}
```

## Pitfalls to Avoid

- Do not impersonate any real institution's logo
- Do not use entertaining fonts (brush script, cartoon type except for special occasions)
- Do not let illustrations distract
- Do not use more than 3 primary colors
- Do not make body line spacing so tight it cannot be read
- Do not add too many marketing cards to a policy-style slide
