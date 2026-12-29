# Live-Action Process Flow / Equipment Wear / Operation Process Board Template

This file is used to generate multi-step operation process boards with live-action / character-level cinematic photo texture. Common scenarios:

- Equipment wear / armor assembly / uniform change process
- Craft operations / makeup / experiments / workshop steps
- Training / martial arts / fitness action breakdown
- Equipment repair / assembly / startup process
- Character cosplay / prop wear process
- Any visual manual where "step 1 → step N, each step one live-action cinematic image + number + description"

Characteristics (differences from existing/new templates):

| Template | Nature |
|---|---|
| `recipe-process-flowchart.md` (existing) | Recipe process (hand-drawn / illustration style) |
| `pose-reference-sheet.md` (new) | Pose dictionary (N isolated poses of the same character, no narrative order) |
| `cinematic-storyboard-grid.md` (new) | Film storyboard (continuous narrative, event/emotion) |
| `product-tvc-storyboard.md` (new) | Commercial TVC storyboard (product-centered) |
| **This template** (new) | **Live-action / character cinematic process board** (step-centered + sequence + equipment state change) |

**Key difference**: every sub-image in this template is a "live-action / cinematic still of the same character at a different step", emphasizing the **change in equipment state / operating posture from step 1 to N**, with a step number + step title + step description.

## Applicable Scope

- Equipment wear process (armor / tactical gear / cosplay)
- Craft operation process (coffee brewing / makeup / experiment)
- Training breakdown (martial arts / fitness / dance technique)
- Equipment startup / repair / assembly process
- Ceremony / dress code process

## When to Use

- The user mentions "equipment / wear / process flow / step board / operation breakdown / process board"
- The subject is the **same live-action character** or **same object** undergoing an **ordered state change**
- Wants **live-action / cinematic realistic texture** (not hand-drawn / line art)
- Every step needs an image + step number + step description text

Do not use:

- Recipe / tutorial line-art flow → use `recipe-process-flowchart.md`
- Pose / action dictionary (no order) → use `pose-reference-sheet.md`
- Film narrative storyboard (narrative over steps) → use `cinematic-storyboard-grid.md`
- Commercial TVC (product-centered) → use `product-tvc-storyboard.md`

## Priority Order for Missing Information

1. Process theme (what process? equipment / makeup / operation / training)
2. Character description (gender / age / hairstyle / outfit / key identifying features)
3. Step count (recommend 4 / 6 / 8 / 9) + grid (2×3 / 3×2 / 3×3 / 2×4)
4. Per-step title + brief description (equipment state / action description)
5. Style (**cinematic live-action / tokusatsu / fashion editorial / workshop documentary / tutorial screenshot**)
6. Language (language for titles / captions: Japanese / Chinese / English)
7. Environment (workshop / makeup room / gym / lab / outdoors)
8. Aspect ratio (landscape 16:9 board / portrait 4:5 manual / 1:1 social media)

## Main Template: 3×2 = 6-Step Live-Action Cinematic Equipment Wear Board (tokusatsu-style example)

📖 Description

Landscape 16:9 large image, 2 rows × 3 columns, 6 panels total. Top title banner + 6 step panels (each with a red numbered square + step title + step caption) + bottom slogan banner. Every panel is a live-action cinematic still of the same character; equipment state progresses by step.

📝 Prompt

```json
{
  "type": "{argument name=\"theme type\" default=\"Japanese sci-fi armor dressing-process infographic\"}",
  "goal": "Generate a cinematic live-action process board starring the same character, showing equipment/operation changes progressing step by step",
  "style": "{argument name=\"overall style\" default=\"cinematic live-action tokusatsu-inspired promotional board, realistic industrial lighting, polished metal surfaces, sharp photographic detail\"}",
  "theme": "{argument name=\"process theme\" default=\"manual pre-battle suit-up sequence for a female hero in a red, silver, black, and blue protector suit\"}",
  "subject": {
    "character": {
      "gender": "{argument name=\"gender\" default=\"female\"}",
      "age": "{argument name=\"age\" default=\"young adult\"}",
      "identity": "{argument name=\"identity\" default=\"helmetless heroine during assembly, face intentionally obscured or anonymized in every unhelmeted panel\"}",
      "hair": "{argument name=\"hair\" default=\"dark brown to black hair tied in a high ponytail with bangs\"}",
      "undersuit": "{argument name=\"undersuit\" default=\"glossy black skintight inner suit with silver chest panel and white neck ring\"}",
      "armor_or_outfit": "{argument name=\"armor description\" default=\"retro-futuristic protector armor with red shoulder and arm plates, silver breastplate and torso plating, circular blue chest core, red waist unit, white gloves, red forearm guards with yellow stripe accents\"}",
      "helmet_or_headpiece": "{argument name=\"helmet description\" default=\"round red-and-silver helmet with black visor\"}"
    },
    "environment": {
      "location": "{argument name=\"location\" default=\"high-tech industrial hangar or armor bay\"}",
      "background_elements": "{argument name=\"background elements\" default=\"metal framework, robotic equipment, tool benches, armor racks, computer monitors, workshop lighting, bay corridor marked BAY-07 in final panel\"}"
    }
  },
  "layout": {
    "header": {
      "count": 2,
      "labels": [
        "{argument name=\"header title\" default=\"Soljanne Suit Manual Dressing Process\"}",
        "{argument name=\"header subtitle\" default=\"Manually putting on the dedicated protector suit 'Soljanne' before battle. Securely attach every unit and boot the system.\"}"
      ],
      "design": "wide black-to-red gradient banner across top, large bold white headline text, diagonal red accent stripe"
    },
    "sections": [
      {
        "step_id": 1,
        "title": "{argument name=\"step 1 title\" default=\"1 Inner Suit Check\"}",
        "position": "top-left",
        "labels": ["{argument name=\"step 1 caption\" default=\"Check the sensors and connectors on each part. Final check of physical condition before battle.\"}"],
        "image": "{argument name=\"step 1 image\" default=\"three-quarter view of the heroine in only the black glossy inner suit, looking down while checking or tightening a wrist connector\"}"
      },
      {
        "step_id": 2,
        "title": "{argument name=\"step 2 title\" default=\"2 Chest and Shoulder Armor Attachment\"}",
        "position": "top-center",
        "labels": ["{argument name=\"step 2 caption\" default=\"Attach the chest unit and shoulder protectors. Connect the connectors and lock them in place.\"}"],
        "image": "{argument name=\"step 2 image\" default=\"mid shot with chest armor and red shoulder plates installed, heroine fastening the front torso area with both hands\"}"
      },
      {
        "step_id": 3,
        "title": "{argument name=\"step 3 title\" default=\"3 Waist Unit and Belt Securing\"}",
        "position": "top-right",
        "labels": ["{argument name=\"step 3 caption\" default=\"Attach the waist unit, check the locks on each part, and verify movement of the articulation points.\"}"],
        "image": "{argument name=\"step 3 image\" default=\"mid shot with torso armor completed, heroine tightening or checking the waist belt and side locks\"}"
      },
      {
        "step_id": 4,
        "title": "{argument name=\"step 4 title\" default=\"4 Helmet Preparation\"}",
        "position": "bottom-left",
        "labels": ["{argument name=\"step 4 caption\" default=\"Check the helmet visor and internal system. Confirm sync with the headset.\"}"],
        "image": "{argument name=\"step 4 image\" default=\"heroine holding the red helmet in both hands at chest height, showing the glossy black visor\"}"
      },
      {
        "step_id": 5,
        "title": "{argument name=\"step 5 title\" default=\"5 Helmet Attachment and System Boot\"}",
        "position": "bottom-center",
        "labels": ["{argument name=\"step 5 caption\" default=\"Put on the helmet and lock the connector directly above. The full-body system boots and the chest core lights up.\"}"],
        "image": "{argument name=\"step 5 image\" default=\"heroine placing the helmet onto her head with both hands; blue chest core glowing brightly\"}"
      },
      {
        "step_id": 6,
        "title": "{argument name=\"step 6 title\" default=\"6 Suiting Complete\"}",
        "position": "bottom-right",
        "labels": ["{argument name=\"step 6 caption\" default=\"Final check of all systems, then into battle mode. Soljanne, ready for deployment!\"}"],
        "image": "{argument name=\"step 6 image\" default=\"full-body frontal hero pose in a futuristic corridor, fully suited with helmet on, arms relaxed at sides\"}"
      }
    ],
    "footer": {
      "count": 1,
      "labels": ["{argument name=\"footer slogan\" default=\"Each attachment protects life and unlocks power. Soljanne's battle begins here.\"}"],
      "design": "dark red cinematic footer strip with centered white slogan"
    },
    "grid": {
      "rows": 2,
      "columns": 3,
      "panel_count": 6,
      "panel_borders": "thin white dividers",
      "number_badges": "red square badges with white numerals 1-6 placed at the corner of each panel"
    }
  },
  "text_rendering": {
    "language": "{argument name=\"language\" default=\"Japanese\"}",
    "font": "{argument name=\"font style\" default=\"bold sans-serif headline with smaller sans-serif body text\"}",
    "colors": "{argument name=\"text color scheme\" default=\"white text on black, red, and white info bars; red numbered squares with white numerals\"}"
  },
  "composition": "{argument name=\"composition\" default=\"16:9 wide infographic board, six equal photo panels arranged in a 3-by-2 grid, each panel captioned below with a red numbered box from 1 to 6\"}",
  "lighting": "{argument name=\"lighting\" default=\"moody workshop lighting with metallic reflections and red accent lights, realistic shadows, cinematic sci-fi atmosphere\"}",
  "constraints": {
    "must_keep": [
      "same character (appearance / build / undersuit) consistent across all panels",
      "equipment state explicitly progresses each step (what was worn → what is added)",
      "each panel has a clear number + step title + brief caption",
      "title language, font, and palette kept unified",
      "overall 16:9 board layout neatly aligned",
      "unified lighting / color grading / environment texture"
    ],
    "avoid": [
      "character face / hairstyle / build drifting across panels",
      "non-progressive equipment state (step 4 more fully armored than step 5)",
      "missing number / title / caption",
      "turning the board into a pose dictionary (no narrative link between panels)",
      "turning the board into a comic / adding speech bubbles",
      "environment / lighting / filter style inconsistent across panels"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: theme (what process), character (description), 6 step titles + captions + images (progressive in order), language
- **Can default**: style, environment, composition, lighting, grid
- **Can randomize**: footer slogan, background detail (unless user specifies)

### Auto-fill Strategy

- Given a one-liner "want a 6-step equipment wear process", auto-split into 6 steps following "undersuit → upper body → lower body → head preparation → headgear on → full body complete"
- Given "6-step coffee brewing", auto-split into "grind → weigh → boil water → bloom → pour → serve"
- Given "6-step makeup", auto-split into "base → concealer → eye makeup → blush → lip color → setting"
- Language unspecified → default to the user's conversation language

## Variant 1: 3×3 = 9-Step Vertical Manual (4:5 / 9:16)

📝 Prompt

```json
{
  "type": "9-step process manual board, vertical poster",
  "layout": { "rows": 3, "columns": 3, "panel_count": 9, "aspect_ratio": "4:5 or 9:16 vertical" },
  "use_case": "more detailed step manual / Xiaohongshu / official account vertical post / tutorial cover"
}
```

### When to Choose This Variant

- More than 6 steps (e.g., detailed 9-step tutorial)
- Portrait needed (social media / mobile reading)
- Tutorial content

## Variant 2: 2×4 = 8-Step Horizontal (for training breakdown / martial arts moves)

📝 Prompt

```json
{
  "type": "8-step technical breakdown board, horizontal banner",
  "layout": { "rows": 2, "columns": 4, "panel_count": 8, "aspect_ratio": "16:9 ultra-wide" },
  "use_case": "martial arts moves / fitness action breakdown / dance technique / gymnastics"
}
```

### When to Choose This Variant

- Horizontal narrative more natural (move left → right, move by move)
- Step count 8
- Wider display width needed

## Variant 3: 4-Step Minimal Process (for simple equipment / beginner tutorial)

📝 Prompt

```json
{
  "type": "4-step minimal process board",
  "layout": { "rows": 2, "columns": 2, "panel_count": 4, "aspect_ratio": "1:1" },
  "use_case": "minimal beginner tutorial / simple equipment / short 4-step process"
}
```

### When to Choose This Variant

- Process has only 4 steps
- 1:1 suits Instagram / Xiaohongshu covers
- Wants clean and simple

## Variant 4: Fashion Editorial Texture (non-tokusatsu)

📝 Prompt

```json
{
  "type": "fashion editorial multi-step lookbook board",
  "style_override": {
    "rendering": "high-end fashion photography, soft beauty light, magazine editorial spread",
    "lighting": "softbox key light + rim light, clean shadow",
    "background": "seamless studio backdrop or minimal location"
  },
  "use_case": "outfit styling steps / makeup tutorial / fashion lookbook"
}
```

### When to Choose This Variant

- Fashion editorial aesthetic needed
- Theme is clothing / makeup / beauty
- No sci-fi / industrial feel needed

## Pitfalls to Avoid

- ❌ Character appearance drifts across panels (**must emphasize character consistency**)
- ❌ Non-progressive equipment state (must explicitly layer by step)
- ❌ Missing number / title / caption
- ❌ Turning the board into a pose dictionary (use `pose-reference-sheet.md`)
- ❌ Turning the board into a comic / adding speech bubbles
- ❌ Environment / lighting / filter style inconsistent across panels
- ❌ Letting the model freely generate steps (each step's title + caption + shot description must be explicitly listed)
- ❌ Generating real-person lookalike photos without face masking / blurring (**follow identity privacy constraints**)
