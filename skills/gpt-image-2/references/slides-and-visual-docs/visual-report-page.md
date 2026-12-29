# Business Visual Report Page Template

This file is used to generate visual single pages in the style of business reports / investment analysis / growth reviews / OKR overviews:

- Business consulting firm style
- Investment bank / research reports
- Company annual report overviews
- Investor briefings
- Quarterly OKR summaries

Characteristics:

- Data-driven
- Mix of tables + charts + illustrations
- Rigorous layout
- One page conveying one business judgment

## Applicable Scope

- Single-page KPI overviews
- Investor briefing covers
- Report executive summary pages
- Quarterly business review pages

## When to Use

- The user mentions "report / review / investor briefing / KPI / OKR / executive summary"
- The user needs data visualization + business-judgment style

Do not use:

- Government announcement (use `policy-style-slide.md`)
- Explainer courseware (use `dense-explainer-slides.md`)
- Educational diagram (use `educational-diagram-slide.md`)

## Priority Order for Missing Information

1. Report topic (business / quarter / project / company)
2. Key figures (3-5)
3. Key judgment (one-sentence conclusion)
4. Whether a timeline / trend chart is needed
5. Palette: business blue / black-gold / warm gray
6. Whether English / Chinese-English bilingual

## Main Template: Business Report Executive Summary Page

📖 Description

Top: title + report period + logo; middle: KPI cards + small trend chart + one judgment; bottom: source / notes.

📝 Prompt

```json
{
  "type": "Business report executive summary page",
  "goal": "Generate an executive summary visual single page usable for investor briefings, quarterly report covers, or internal OKR reviews",
  "style": {
    "color_palette": "{argument name=\"color palette\" default=\"business blue + gray + white\"}",
    "tone": "{argument name=\"visual tone\" default=\"rational, restrained, trustworthy\"}",
    "typography": "{argument name=\"typography\" default=\"modern sans-serif + bold numerals\"}"
  },
  "header": {
    "company_or_team": "{argument name=\"team name\" default=\"NEX Inc.\"}",
    "report_period": "{argument name=\"period\" default=\"2026 Q1\"}",
    "main_title": "{argument name=\"main title\" default=\"Quarterly Business Review · Executive Summary\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"3 key figures + 1 core judgment\"}"
  },
  "kpi_cards": {
    "count": "{argument name=\"kpi count\" default=\"4\"}",
    "items": [
      {
        "label": "{argument name=\"kpi 1 label\" default=\"Revenue\"}",
        "value": "{argument name=\"kpi 1 value\" default=\"¥1.24B\"}",
        "change": "{argument name=\"kpi 1 change\" default=\"+18% YoY\"}"
      },
      {
        "label": "{argument name=\"kpi 2 label\" default=\"Active users\"}",
        "value": "{argument name=\"kpi 2 value\" default=\"38.2M\"}",
        "change": "{argument name=\"kpi 2 change\" default=\"+22% YoY\"}"
      },
      {
        "label": "{argument name=\"kpi 3 label\" default=\"Gross margin\"}",
        "value": "{argument name=\"kpi 3 value\" default=\"62.1%\"}",
        "change": "{argument name=\"kpi 3 change\" default=\"+3.4 pp\"}"
      },
      {
        "label": "{argument name=\"kpi 4 label\" default=\"NPS\"}",
        "value": "{argument name=\"kpi 4 value\" default=\"62\"}",
        "change": "{argument name=\"kpi 4 change\" default=\"+8\"}"
      }
    ]
  },
  "trend_chart": {
    "enabled": "{argument name=\"trend chart enabled\" default=\"true\"}",
    "type": "{argument name=\"chart type\" default=\"line + area\"}",
    "metric": "{argument name=\"chart metric\" default=\"quarterly revenue\"}",
    "x_axis": "Q1-Q4",
    "y_axis": "¥100M"
  },
  "core_judgment": {
    "headline": "{argument name=\"core judgment\" default=\"Core growth comes from the AI product line; more R&D resources should be invested in Q2\"}"
  },
  "footer": {
    "source": "{argument name=\"source\" default=\"Data source: internal finance system\"}",
    "confidentiality": "{argument name=\"confidentiality\" default=\"Internal material · For discussion only\"}"
  },
  "constraints": {
    "must_keep": [
      "numbers must be the largest and most prominent",
      "trend chart consistent with KPI data",
      "core judgment is a single sentence",
      "minimal palette ≤ 3 colors"
    ],
    "avoid": [
      "overstacked data",
      "decorative illustrations appearing",
      "multiple font families",
      "background too light to read the numbers"
    ]
  }
}
```

### Parameter Strategy

- Must ask: report period, topic, key figures
- Can default: palette, fonts, confidentiality marking
- Can randomize: small decorative elements

### Auto-fill Strategy

- Given only a topic, auto-generate 4 common KPIs (revenue / users / gross margin / NPS)
- Default palette: business blue
- Default core judgment uses the "because X, therefore Y" sentence pattern

## Variant 1: Investor Pitch Cover

📝 Prompt

```json
{
  "type": "Investor pitch cover single page",
  "header": {
    "main_title": "{argument name=\"company\" default=\"NEX Inc.\"}",
    "subtitle": "{argument name=\"tagline\" default=\"Redefining the AI Workflow\"}"
  },
  "kpi_cards": {
    "items": [
      "ARR ¥120M",
      "240% YoY growth",
      "4500+ customers"
    ]
  },
  "core_judgment": {
    "headline": "Now is the best window to raise funding"
  },
  "constraints": {
    "must_feel": "sharp, confident, futuristic"
  }
}
```

## Variant 2: Annual Report Overview Page

📝 Prompt

```json
{
  "type": "Company annual report overview page",
  "header": {
    "main_title": "{argument name=\"year\" default=\"2025 Annual Report\"}",
    "subtitle": "Key achievements of the year + outlook for next year"
  },
  "sections": {
    "items": ["Full-year KPIs", "Key milestones", "Team growth", "Next year's plans"]
  },
  "constraints": {
    "must_feel": "restrained, seasoned"
  }
}
```

## Variant 3: Auto-fill Mode

📝 Prompt

```json
{
  "type": "Business report page auto-fill template",
  "mode": "auto-fill",
  "rule": "Given a business direction + report period, auto-generate KPIs / trend / core judgment",
  "constraints": {
    "must_feel": "ready to send to investors / executives"
  }
}
```

## Pitfalls to Avoid

- Do not cram more than 6 KPIs onto an executive summary page
- Do not let the trend chart contradict the KPIs
- Do not use fancy fonts
- Do not let the core judgment exceed 2 sentences
- Do not make the background color too dark, or the numbers become hard to read
