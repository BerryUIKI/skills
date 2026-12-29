# Founder / Editorial Cover Portrait Template

This file is used to generate editorial cover-portrait level imagery for "founders / executives / industry figures":

- Business magazine interview illustrations
- Startup media covers
- Founder hero image (funding / IPO news)
- Industry figure close-ups
- Personal brand feature shoot

Characteristics:

- Dramatic lighting
- Strong "personal presence"
- High contrast / high narrative feel
- Usually vertical 3:4 / 4:5
- Space reserved for title or pull quote

## Applicable Scenarios

- Business / startup magazine interviews
- Company website founder feature shoot
- Industry figure close-ups
- Personal brand hero image

## When to Use

- The user mentions "founder feature shoot / magazine interview / executive portrait / editorial cover / personal-presence portrait"
- The visual should be highly narrative, with a "the person is the story" feel

Do not use:

- Ordinary business headshot (use `professional-portrait.md`)
- VTuber (use `virtual-host.md`)
- Character design (use `character-sheet.md`)

## Priority Order for Asking for Missing Information

1. Identity / industry
2. Gender / age
3. Style: black-and-white literary / industrial / innovator / classical business
4. Composition: environmental portrait / close-up / half-body
5. Palette / lighting tone
6. Whether a title space needs to be reserved

## Main Template: Editorial Founder Portrait

📖 Description

A vertical portrait overall; subject is half-body or environmental portrait, dramatic side lighting, strong narrative, with a reserved title space.

📝 Prompt

```json
{
  "type": "Editorial cover-grade founder portrait",
  "goal": "Generate an editorial cover portrait ready for business magazine / startup media interview illustration / company website founder hero image",
  "subject": {
    "identity": "{argument name=\"identity\" default=\"CEO and founder of an AI company\"}",
    "gender": "{argument name=\"gender\" default=\"East Asian man\"}",
    "age_range": "{argument name=\"age range\" default=\"35-45 years old\"}",
    "appearance": "{argument name=\"appearance\" default=\"neat hair, composed expression\"}",
    "outfit": "{argument name=\"outfit\" default=\"dark turtleneck knit + long coat\"}"
  },
  "composition": {
    "shot": "{argument name=\"shot\" default=\"environmental portrait + half-body\"}",
    "framing": "{argument name=\"framing\" default=\"subject at one third of the frame, two thirds of the background left for the environment\"}",
    "title_safe_area": "{argument name=\"title safe area\" default=\"title space reserved in the top-right of the frame\"}"
  },
  "environment": {
    "location": "{argument name=\"location\" default=\"modern office space, floor-to-ceiling windows + minimalist furniture\"}",
    "depth": "{argument name=\"depth\" default=\"shallow depth of field, blurred background\"}"
  },
  "lighting": {
    "style": "{argument name=\"lighting style\" default=\"dramatic side light\"}",
    "key_light": "{argument name=\"key light\" default=\"large area of natural window light\"}",
    "fill_light": "{argument name=\"fill light\" default=\"shadow areas retain detail\"}",
    "color_temp": "{argument name=\"color temp\" default=\"slightly cool\"}"
  },
  "expression": {
    "mood": "{argument name=\"mood\" default=\"calm, contemplative\"}",
    "gaze": "{argument name=\"gaze\" default=\"slightly off-camera, looking into the distance\"}"
  },
  "style": {
    "rendering": "high-resolution portrait photography + magazine post-processing",
    "tone": "slightly dark tone + high contrast + slight grain",
    "color_palette": "{argument name=\"color palette\" default=\"cool gray + ink black + warm skin tone\"}"
  },
  "constraints": {
    "must_keep": [
      "Expression with a sense of story",
      "Unified lighting direction",
      "Composition leaves title space",
      "Overall restrained, not entertainment-oriented"
    ],
    "avoid": [
      "Logos and brand elements appearing",
      "Over-the-top dramatic lighting",
      "Saturated filters",
      "Environment overpowering the subject"
    ]
  }
}
```

### Parameter Strategy

- Must ask: identity, gender, age, environment
- Can default: tone, lighting, composition
- Can randomize: environmental furniture details

### Auto-Completion Strategy

- Environment chosen automatically by industry (finance = marble lobby; tech = minimalist office; manufacturing = factory floor; creative = studio)
- Lighting defaults to window light + dramatic side light
- Title space defaults to top-right

## Variant 1: Black-and-White Literary Founder Portrait

📝 Prompt

```json
{
  "type": "Black-and-white literary founder portrait",
  "style": {
    "rendering": "high-contrast black and white + grain",
    "color_palette": "pure black and white"
  },
  "lighting": {
    "style": "hard light + strong shadows"
  },
  "constraints": {
    "must_feel": "Timeless, story-driven, literary"
  }
}
```

## Variant 2: Industrial / Factory-Background Founder

📝 Prompt

```json
{
  "type": "Industrial-background founder portrait",
  "environment": {
    "location": "{argument name=\"factory\" default=\"behind the production line, robotic arms blurred\"}"
  },
  "lighting": {
    "style": "industrial cool light + localized warm light"
  },
  "constraints": {
    "must_feel": "Hardcore, manufacturing-oriented, trustworthy"
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "Founder feature shoot auto-completion template",
  "mode": "auto-fill",
  "rule": "The user gives industry + person name / gender; environment, style, and lighting are decided automatically",
  "constraints": {
    "must_feel": "Ready for a business magazine cover"
  }
}
```

## Pitfalls to Avoid

- Do not place the face squarely in the center (editorial shoots avoid stiff composition)
- Do not let real brand logos appear in the background
- Do not over-retouch (skin texture must be preserved)
- Do not let lighting become dramatic enough to feel like makeup
- Do not ignore the title whitespace
