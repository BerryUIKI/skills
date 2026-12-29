# Short-Video Cover / Stream Thumbnail UI Template

This file is used to generate "short-video cover + UI element" mockups, for example:

- Douyin / Kuaishou / Bilibili / Xiaohongshu video covers
- YouTube / Twitch thumbnails
- VTuber / host stream cover
- Creator show cover
- Social platform short-video cover

Characteristics:

- Large subject, large text, high information hierarchy
- Must have a visible "click incentive"
- Strong overlay of text on person / subject frame

Difference from `live-commerce-ui.md`:

- Live UI: simulates the whole livestream room interface (chat / gifts / products)
- This template: cover layer only, focus on eye-catching title + main visual

## Applicable Scope

- Short-video platform cover
- YouTube / Bilibili / Twitch thumbnail
- Show key visual
- Livestream teaser image
- Course / knowledge video cover

## When to Use

- The user mentions "cover / thumbnail / short-video cover / video first image"
- The user wants a high-CTR visual
- The user gives show name / title / host / topic

Do not use:

- Real livestream room screenshot (use `live-commerce-ui.md`)
- Social post detail page (use `social-interface-mockup.md`)

## Priority Order for Missing Information

1. Platform: Douyin / Kuaishou / Xiaohongshu / Bilibili / YouTube / Twitch
2. Content type: knowledge explainer / lifestyle vlog / gaming / livestream teaser / commercial ad / cute content
3. Main title copy
4. Subject (real person / cartoon / object / abstract key visual)
5. Style: high-contrast eye-catching / soft cute girl / calm minimal / dark mysterious
6. Whether subtitle, bullets, badges are needed

## Main Template: High-Contrast Knowledge Short-Video Cover

📖 Description

Simulates an "explainer / analysis video cover that explains one thing"; subject to the right, large title on the left, with subtitle and bullet points.

📝 Prompt

```json
{
  "type": "short-video explainer cover mockup",
  "goal": "Generate a high-CTR video cover with main title, subtitle, main visual, platform-style small marks",
  "platform": "{argument name=\"platform\" default=\"generic short-video cover\"}",
  "aspect_ratio": "{argument name=\"aspect ratio\" default=\"16:9\"}",
  "background": {
    "color_palette": "{argument name=\"color palette\" default=\"deep blue gradient + highlight yellow\"}",
    "texture": "{argument name=\"texture\" default=\"fine grain + soft light\"}"
  },
  "main_visual": {
    "subject": "{argument name=\"main subject\" default=\"a middle-aged man looking at the camera and pointing to the title on the left\"}",
    "position": "{argument name=\"subject position\" default=\"right 1/3 of frame\"}",
    "expression": "{argument name=\"expression\" default=\"convincing, slightly surprised\"}"
  },
  "title_block": {
    "main_title": "{argument name=\"main title\" default=\"99% of People Don't Know These ChatGPT Tricks\"}",
    "title_style": "{argument name=\"title style\" default=\"white background black bold sans + partial highlight yellow outline\"}",
    "sub_title": "{argument name=\"sub title\" default=\"One trick for 10x efficiency\"}",
    "bullet_points": {
      "count": "{argument name=\"bullet count\" default=\"3\"}",
      "items": [
        "{argument name=\"bullet 1\" default=\"auto-organize meeting minutes\"}",
        "{argument name=\"bullet 2\" default=\"batch-generate PPT outlines\"}",
        "{argument name=\"bullet 3\" default=\"one-click email templates\"}"
      ]
    }
  },
  "platform_marks": {
    "logo_or_handle": "{argument name=\"creator handle\" default=\"@EfficiencyNerd\"}",
    "duration_label": "{argument name=\"duration\" default=\"06:24\"}"
  },
  "style": {
    "rendering": "cover must look like a real video cover, not an ordinary poster",
    "contrast": "title must be readable from 1 meter away",
    "consistency": "consistent overall style, no style clash"
  },
  "constraints": {
    "must_keep": [
      "main title highest visual weight",
      "main visual and title do not occlude each other",
      "sufficiently high color contrast"
    ],
    "avoid": [
      "title too long causing messy wrapping",
      "subject expression over-exaggerated to a tacky degree",
      "too much small text at corners"
    ]
  }
}
```

### Parameter Strategy

- Must ask: main title, subject, platform, style
- Can default: subtitle, badges, small labels
- Can randomize: bullet order and wording, but strongly tied to topic

### Auto-fill Strategy

- Do not fabricate an empty main title; must ask
- If subtitle missing, auto-fill a "number + verb" sentence
- Bullet points must be ≤ 4
- Subject expression defaults to "convincing + slightly surprised"

## Variant 1: Cute VTuber / Host Teaser Cover

📝 Prompt

```json
{
  "type": "VTuber / host teaser cover",
  "style": "anime, high-contrast cute pink palette, sparkle, heart, star decorations",
  "character": {
    "description": "{argument name=\"character description\" default=\"anime girl with brown hair in double buns, amber eyes, gentle smile\"}",
    "outfit": "{argument name=\"outfit\" default=\"pink kimono + white maid apron, cherry blossom hair accessory\"}",
    "pose": "{argument name=\"pose\" default=\"holding a pink microphone decorated with flowers\"}"
  },
  "layout": {
    "background": "{argument name=\"background\" default=\"pink gradient + sparkle + hearts + bows\"}",
    "text_sections": [
      {
        "type": "top ribbon",
        "text": "{argument name=\"top ribbon\" default=\"Going live tonight, let's chat~\"}"
      },
      {
        "type": "main title",
        "text": "{argument name=\"main title\" default=\"Talk Stream\"}",
        "decorations": "three large peach illustrations around"
      },
      {
        "type": "middle ribbon",
        "text": "{argument name=\"middle ribbon\" default=\"Want to spend a fun time with everyone♡\"}"
      },
      {
        "type": "bottom bullets",
        "items": [
          "newcomer-friendly",
          "gift return",
          "ROMO"
        ]
      },
      {
        "type": "bottom speech bubble",
        "text": "Comments very welcome♪ let's chat more"
      }
    ]
  },
  "constraints": {
    "must_feel": "like a real host teaser cover, not fan art"
  }
}
```

## Variant 2: Unboxing / Review Video Cover

📝 Prompt

```json
{
  "type": "unboxing review video cover",
  "platform": "{argument name=\"platform\" default=\"YouTube\"}",
  "aspect_ratio": "16:9",
  "main_visual": {
    "subject": "{argument name=\"main product\" default=\"an unopened tech product box\"}",
    "host": "{argument name=\"host description\" default=\"host half-body on the left, exaggerated surprised expression\"}",
    "extras": ["glowing lines around the box", "suspense of partially torn packaging"]
  },
  "title_block": {
    "main_title": "{argument name=\"main title\" default=\"First on the web! I unboxed it\"}",
    "sub_title": "{argument name=\"sub title\" default=\"Is it really worth the price?\"}",
    "label_badge": "{argument name=\"badge\" default=\"Exclusive\"}"
  },
  "constraints": {
    "must_feel": "strong incentive + strong curiosity"
  }
}
```

## Variant 3: Auto-fill Mode

📝 Prompt

```json
{
  "type": "Short-video cover auto-fill template",
  "mode": "auto-fill",
  "rule": "when the user gives only a topic, auto-fill main title, subtitle, subject, style, palette, while keeping the three cover elements: main title, main visual, strong contrast",
  "constraints": {
    "must_feel": "like a gripping cover on a real video platform"
  }
}
```

## Pitfalls to Avoid

- Do not let the title fill the whole frame (must leave room for the main visual)
- Title color must not be too close to background; must be high contrast
- Do not cram more than 2 lines of subtitle into one cover
- Do not let title text largely occlude the subject's face
- Do not mix UI elements from multiple platforms (e.g., YouTube red play button + Douyin watermark)
- Do not stack emoji in "knowledge explainer" covers
