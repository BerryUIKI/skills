# Bilingual / Multilingual Layout Visual Template

This file is used for "bilingual side-by-side layout visuals such as Chinese-English / Chinese-Japanese":

- Chinese-English bilingual poster
- Chinese-Japanese bilingual science illustration
- Bilingual expo / cultural festival materials
- Cross-cultural brand key visual
- Academic / cultural institution publication cover

Characteristics:

- Two languages side by side (not a plain translation, but a design language)
- Usually one language primary, one secondary / annotation
- Strictly separated fonts (Chinese font for Chinese / English font for English)
- Clear font-size hierarchy
- Emphasis on whitespace and alignment

## Applicable Scope

- Chinese-English / Chinese-Japanese poster
- Cross-cultural brand materials
- Academic / cultural exhibition key visual

## When to Use

- The user mentions "Chinese-English / Chinese-Japanese / bilingual / bilingual"
- The user wants a cultural / academic / premium bilingual visual

Do not use:

- Single-language headline poster (use `title-safe-poster.md`)
- Pure product poster (use `poster-and-packaging/brand-poster.md`)
- Magazine cover (use `poster-and-campaigns/editorial-cover.md`)

## Priority Order for Missing Information

1. Primary language + secondary language
2. Main slogan + subtitle (given in both languages separately)
3. Theme / industry
4. Font style (serif / sans / serif / rounded)
5. 1-2 primary colors
6. Aspect ratio

## Main Template: Chinese-English Bilingual Cultural Poster

📖 Description

One overall image, Chinese primary and English secondary, hierarchy established through a strict layout system.

📝 Prompt

```json
{
  "type": "Chinese-English bilingual cultural poster",
  "goal": "Generate a design-forward Chinese-English bilingual poster for cultural events / exhibitions / brand key visual",
  "languages": {
    "primary": "{argument name=\"primary language\" default=\"Chinese\"}",
    "secondary": "{argument name=\"secondary language\" default=\"English\"}"
  },
  "title_block": {
    "main_zh": "{argument name=\"main title zh\" default=\"Reimagined East\"}",
    "main_en": "{argument name=\"main title en\" default=\"THE ORIENT REIMAGINED\"}",
    "subtitle_zh": "{argument name=\"subtitle zh\" default=\"Contemporary Eastern Aesthetic Exhibition\"}",
    "subtitle_en": "{argument name=\"subtitle en\" default=\"A Contemporary Eastern Aesthetic Exhibition\"}",
    "alignment": "{argument name=\"title alignment\" default=\"top-left aligned\"}",
    "hierarchy_rule": "Chinese main title largest → English main title medium → Chinese subtitle → English subtitle"
  },
  "meta": {
    "date": "{argument name=\"date\" default=\"2026.5.1 - 2026.5.31\"}",
    "venue": "{argument name=\"venue\" default=\"X Art Museum · Shanghai\"}",
    "presenter": "{argument name=\"presenter\" default=\"X CULTURAL FOUNDATION\"}"
  },
  "main_visual": {
    "description": "{argument name=\"main visual\" default=\"Eastern landscape + modern geometric cuts\"}",
    "position": "{argument name=\"main visual position\" default=\"large lower-right area\"}"
  },
  "design": {
    "primary_color": "{argument name=\"primary color\" default=\"#A52A2A cinnabar red\"}",
    "background_color": "{argument name=\"background\" default=\"#F4EEDC aged-paper beige\"}",
    "zh_font": "{argument name=\"zh font\" default=\"Songti / Kaiti / modern serif\"}",
    "en_font": "{argument name=\"en font\" default=\"modern serif (Playfair / Cormorant)\"}",
    "grid": "{argument name=\"grid\" default=\"strict 12-column grid + fine guide lines (hidden in final output)\"}"
  },
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"3:4\"}",
  "constraints": {
    "must_keep": [
      "Chinese and English fonts strictly separated",
      "clear hierarchy: title > subtitle > meta info",
      "ample whitespace",
      "palette ≤ 3 colors"
    ],
    "avoid": [
      "same font for Chinese and English (most common mistake)",
      "translation errors (Chinese and English must be equivalent, not mistranslated)",
      "Chinese and English font-size difference too large or too small",
      "cramming too many elements"
    ]
  }
}
```

### Parameter Strategy

- Must ask: main slogan in both languages, subtitle
- Can default: layout, fonts, colors, grid
- Can randomize: main visual details

### Auto-fill Strategy

- When the user gives a Chinese main slogan, auto-generate English translation + subtitle + meta info
- Default Chinese serif + English serif pairing
- Default 3:4

## Variant 1: Chinese-Japanese Bilingual Design

📝 Prompt

```json
{
  "type": "Chinese-Japanese bilingual design",
  "languages": {
    "primary": "Japanese",
    "secondary": "Chinese"
  },
  "title_block": {
    "main_zh": "{argument name=\"zh\" default=\"Strolling Kyoto\"}",
    "main_en": "{argument name=\"jp\" default=\"Walking through Kyoto\"}"
  },
  "design": {
    "zh_font": "Heiti / Source Han Serif",
    "en_font": "Hiragino Mincho / Source Han Mincho (note: these are Japanese fonts)"
  },
  "constraints": {
    "must_feel": "Japanese magazine feel"
  }
}
```

## Variant 2: Science / Academic Style Bilingual

📝 Prompt

```json
{
  "type": "Science / academic style bilingual poster",
  "title_block": {
    "main_zh": "{argument name=\"main zh\" default=\"Photosynthesis\"}",
    "main_en": "{argument name=\"main en\" default=\"PHOTOSYNTHESIS\"}"
  },
  "main_visual": {
    "description": "diagram + annotation lines"
  },
  "design": {
    "primary_color": "academic deep green",
    "background_color": "white"
  },
  "constraints": {
    "must_feel": "textbook illustration + modern design"
  }
}
```

## Variant 3: Auto-fill Mode

📝 Prompt

```json
{
  "type": "Bilingual layout auto-fill",
  "mode": "auto-fill",
  "rule": "user gives the main slogan in one language; auto-generate the other language + subtitle + meta info + design",
  "constraints": {
    "must_feel": "gallery-ready"
  }
}
```

## Pitfalls to Avoid

- Do not use the same font for Chinese and English
- Do not let Chinese and English translations mismatch / mistranslate
- Do not set Chinese and English at the same size (there should be a primary/secondary hierarchy)
- Do not cram both languages across the whole canvas (keep whitespace)
- Do not mix more than 2 font families (1 Chinese + 1 English is the cap)
- Do not set English in a Songti or Japanese font (mismatch)
