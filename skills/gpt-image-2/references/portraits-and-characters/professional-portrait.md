# Professional Portrait Template

This file is used to generate "professional-level / business-level / LinkedIn-level" portrait visuals:

- Professional headshots
- LinkedIn profile image
- Company website team page
- Media interview illustrations
- Personal brand hero image

Characteristics:

- Clean background
- Professional lighting
- Natural expression
- Emphasis on trustworthiness
- Premium feel comes from "restraint" rather than "ornamentation"

## Applicable Scenarios

- Business headshots
- Company website team photos
- LinkedIn / public speaking photos
- Media interview illustrations

## When to Use

- The user mentions "professional headshot / LinkedIn / business portrait / company website photo"
- The visual should look credible, professional, and restrained

Do not use:

- Founder editorial feature shoot (use `founder-portrait.md`)
- VTuber / virtual host (use `virtual-host.md`)
- Character three-view turnaround (use `character-sheet.md`)

## Priority Order for Asking for Missing Information

1. Gender / age group / ethnicity
2. Industry / profession (affects clothing and background)
3. Style: classic business / modern casual / creative industry
4. Composition: bust shot / half-body
5. Background: solid color / office environment / natural light
6. Expression: smile / natural / formal

## Main Template: Modern Business Professional Portrait

📖 Description

One professional portrait overall; subject is a bust shot, clean background, natural light or soft studio light, natural expression, ready for use as a LinkedIn profile image.

📝 Prompt

```json
{
  "type": "Modern business professional portrait",
  "goal": "Generate a professional portrait ready for LinkedIn profile image / company website team page / media interview illustration",
  "subject": {
    "gender": "{argument name=\"gender\" default=\"East Asian man\"}",
    "age_range": "{argument name=\"age range\" default=\"30-40 years old\"}",
    "appearance": "{argument name=\"appearance\" default=\"short neat hair, thin-frame glasses\"}",
    "outfit": "{argument name=\"outfit\" default=\"dark blue blazer + light gray shirt, no tie\"}"
  },
  "expression": {
    "mood": "{argument name=\"mood\" default=\"natural smile, steady gaze\"}",
    "gaze": "{argument name=\"gaze\" default=\"looking at the camera\"}"
  },
  "composition": {
    "shot": "{argument name=\"shot\" default=\"bust shot\"}",
    "framing": "{argument name=\"framing\" default=\"subject centered slightly left, one third left for background\"}"
  },
  "background": {
    "type": "{argument name=\"background\" default=\"light gray gradient + slightly blurred office environment\"}",
    "depth_of_field": "{argument name=\"dof\" default=\"shallow depth of field\"}"
  },
  "lighting": {
    "key_light": "{argument name=\"key light\" default=\"45° soft light\"}",
    "fill_light": "{argument name=\"fill light\" default=\"weak fill from the right\"}",
    "rim_light": "{argument name=\"rim light\" default=\"no obvious rim light\"}",
    "color_temp": "{argument name=\"color temp\" default=\"naturally warm\"}"
  },
  "style": {
    "rendering": "high-resolution portrait photography + natural skin texture",
    "post_processing": "restrained retouching, preserving pores and natural texture"
  },
  "constraints": {
    "must_keep": [
      "Natural, not stiff posture",
      "Focused eyes",
      "Realistic skin texture without over-retouching",
      "Attire matching the industry"
    ],
    "avoid": [
      "Exaggerated special-effects lighting",
      "Filtered fake skin",
      "Brand logos appearing",
      "Background elements overpowering the subject"
    ]
  }
}
```

### Parameter Strategy

- Must ask: gender, age, industry, composition
- Can default: background, lighting, post-processing
- Can randomize: glasses style, accessories

### Auto-Completion Strategy

- Attire decided automatically by industry (finance = suit; tech = casual shirt; creative = black T + jacket)
- Expression defaults to "natural smile"
- Background defaults to "light gray gradient + blurred environment"

## Variant 1: Outdoor Natural-Light Portrait

📝 Prompt

```json
{
  "type": "Outdoor natural-light professional portrait",
  "background": {
    "type": "{argument name=\"outdoor scene\" default=\"blurred green park background\"}"
  },
  "lighting": {
    "key_light": "natural front light",
    "color_temp": "warm golden hour"
  },
  "constraints": {
    "must_feel": "Natural, approachable, life-like"
  }
}
```

## Variant 2: Solid-Background Studio Shot

📝 Prompt

```json
{
  "type": "Studio professional portrait",
  "background": {
    "type": "{argument name=\"backdrop\" default=\"neutral gray backdrop paper\"}",
    "depth_of_field": "none"
  },
  "lighting": {
    "key_light": "butterfly light",
    "fill_light": "symmetric soft fill"
  },
  "constraints": {
    "must_feel": "Magazine feature grade"
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "Professional portrait auto-completion template",
  "mode": "auto-fill",
  "rule": "The user gives industry + gender + age; attire / lighting / background are decided automatically",
  "constraints": {
    "must_feel": "Ready to swap in as a LinkedIn profile image"
  }
}
```

## Pitfalls to Avoid

- Do not over-retouch; skin texture must be preserved
- Do not use overly saturated filters
- Do not let recognizable third-party logos appear in the background
- Do not let attire clearly mismatch the industry
- Do not use exaggerated dramatic lighting (unless explicitly requested)
