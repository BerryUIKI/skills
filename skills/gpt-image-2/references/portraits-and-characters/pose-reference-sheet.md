# Pose / Action Reference Sheet N×N Template

This file is used to generate a pure reference sheet / action dictionary of "the same person / character appearing in different poses / actions / combat / dance poses within an N×N grid".

Typical uses:

- Dance / hip-hop / combat pose choreography reference
- Quick pose lookup for character animators / comic artists
- Fitness / yoga / martial arts pose dictionary
- Fashion photoshoot pose inspiration library
- Game character action reference sheet
- Pose control reference set for AI video / downstream generation

Characteristics (how this differs from existing portraits templates):

| Template | Focus |
|---|---|
| `character-sheet.md` (existing) | The "complete design" of one character (three-view + expressions + costumes + accessories) |
| `avatars-and-profile/character-grid-portrait.md` (existing) | n×n character grid (multiple professions / multiple dynasties) |
| **This template** (new) | **Pure action dictionary of N different poses / actions / dance poses for the same character** |

**Core distinction**: this template keeps the costume, character, and style unchanged; only the pose changes — every cell's difference lies entirely in body language.

## Applicable Scenarios

- 4×4 / 4×5 / 5×5 pose lookup sheets
- Dance / combat / fitness / fashion pose dictionaries
- Animator / comic artist / coach reference
- AI pose control dataset source images

## When to Use

- The user mentions "pose reference / pose sheet / action reference sheet / choreography / fitness / combat moves"
- Wants N different poses of the same character
- Used as teaching / reference / input for downstream generation

Do not use:

- Complete character design (three-view + expressions + costumes) → use `character-sheet.md`
- Multiple professions / dynasties portraits → use `avatars-and-profile/character-grid-portrait.md`
- Comic storyboard / story → use `storyboards-and-sequences/four-panel-comic.md`
- Live-action storyboard (with product / commercial ad) → use `storyboards-and-sequences/product-tvc-storyboard.md`

## Priority Order for Asking for Missing Information

1. Number of poses (16 by default; common 9 / 12 / 16 / 20 / 25)
2. Character gender + body type + hairstyle + costume (**must be fixed and shared across all panels**)
3. Render style (**photorealistic / grayscale 3D sculpture / anime line art / minimal flat**)
4. Pose theme (**hip-hop / combat / fashion / yoga / fitness / generic actions**)
5. Whether each cell needs numbering / annotations / direction arrows
6. Background (seamless white by default) + lighting (soft studio by default)
7. Aspect ratio (1:1 contact sheet / 16:9 landscape by default)

## Main Template: 4×4 = 16-Cell Pose Reference Sheet (Photorealistic Style)

📖 Description

A clean studio contact sheet, no background, full body in frame, each pose independent but character / costume / camera distance strictly consistent.

📝 Prompt

```json
{
  "type": "pose reference sheet",
  "goal": "Generate a pure action reference sheet with N different poses of the same character, usable for choreography / animation / fitness / AI pose control reference",
  "subject": {
    "theme": "{argument name=\"pose theme\" default=\"hip-hop dance and combat-ready movement chart\"}",
    "character": {
      "count": 1,
      "gender_presentation": "{argument name=\"gender\" default=\"female\"}",
      "age_appearance": "{argument name=\"age\" default=\"young adult\"}",
      "body_type": "{argument name=\"body type\" default=\"fit athletic dancer\"}",
      "skin_tone": "{argument name=\"skin tone\" default=\"light tan\"}",
      "hair": {
        "color": "{argument name=\"hair color\" default=\"black\"}",
        "style": "{argument name=\"hair style\" default=\"high ponytail with loose strands\"}"
      },
      "outfit": {
        "count": 5,
        "items": [
          "{argument name=\"outfit top\" default=\"white sports bra or cropped athletic top\"}",
          "{argument name=\"outfit bottom\" default=\"baggy purple jogger pants\"}",
          "{argument name=\"outfit shoes\" default=\"white chunky sneakers\"}",
          "{argument name=\"outfit accessory 1\" default=\"purple wristbands or forearm bands on both arms\"}",
          "{argument name=\"outfit accessory 2\" default=\"small hoop earrings\"}"
        ]
      }
    }
  },
  "style": {
    "image_type": "{argument name=\"render style\" default=\"photorealistic studio pose sheet\"}",
    "lighting": "{argument name=\"lighting\" default=\"clean even studio lighting\"}",
    "background": "{argument name=\"background\" default=\"plain light gray to white seamless backdrop\"}",
    "camera": "{argument name=\"camera\" default=\"full-body framing, straight-on view, consistent distance\"}",
    "rendering": "{argument name=\"rendering\" default=\"sharp realistic anatomy, dynamic motion, slight shadow under feet\"}",
    "face": "{argument name=\"face treatment\" default=\"intentionally blurred or obscured\"}"
  },
  "layout": {
    "grid": {
      "rows": "{argument name=\"rows\" default=\"4\"}",
      "columns": "{argument name=\"columns\" default=\"4\"}",
      "count": "{argument name=\"panel count\" default=\"16\"}"
    },
    "numbering": {
      "count": "{argument name=\"panel count\" default=\"16\"}",
      "labels": ["1","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16"],
      "position": "top-left corner of each cell"
    },
    "cell_borders": "thin black divider lines between all panels",
    "aspect_ratio": "{argument name=\"aspect ratio\" default=\"1:1\"}"
  },
  "poses": {
    "count": 16,
    "items": [
      { "label": "1", "description": "{argument name=\"pose 1\" default=\"wide low squat, knees bent outward, torso angled slightly left, both arms extended loosely in a defensive dance stance\"}" },
      { "label": "2", "description": "{argument name=\"pose 2\" default=\"deep side lunge to the left, left arm pointing straight left, right hand near the head, energetic directional pose\"}" },
      { "label": "3", "description": "{argument name=\"pose 3\" default=\"low crouch with one hand touching the floor, one knee bent under the body, opposite arm extended horizontally\"}" },
      { "label": "4", "description": "{argument name=\"pose 4\" default=\"upright one-leg balance, left knee lifted high, both arms spread outward for rhythm and balance\"}" },
      { "label": "5", "description": "{argument name=\"pose 5\" default=\"similar one-leg raised pose with the other leg supporting, arms stretched outward in a lighter dance variation\"}" },
      { "label": "6", "description": "{argument name=\"pose 6\" default=\"very wide grounded squat, torso pitched forward, one hand reaching toward the floor between the legs, other arm extended back\"}" },
      { "label": "7", "description": "{argument name=\"pose 7\" default=\"dramatic standing back arch, chest lifted upward, hips forward, both arms opened behind and to the sides\"}" },
      { "label": "8", "description": "{argument name=\"pose 8\" default=\"small jump or suspended squat, both feet off the floor, knees bent, arms spread wide symmetrically\"}" },
      { "label": "9", "description": "{argument name=\"pose 9\" default=\"floor-supported seated lean, one hand planted behind, one arm reaching diagonally upward, legs bent to one side\"}" },
      { "label": "10", "description": "{argument name=\"pose 10\" default=\"front-facing balance with one knee raised to hip height, one arm bent in guard position and the other extended sideways\"}" },
      { "label": "11", "description": "{argument name=\"pose 11\" default=\"deep lateral stance, feet far apart, knees bent, both hands raised open near shoulder level like a ready combat pose\"}" },
      { "label": "12", "description": "{argument name=\"pose 12\" default=\"low side lunge split, one hand planted on the floor, the other arm reaching vertically overhead, torso arched upward\"}" },
      { "label": "13", "description": "{argument name=\"pose 13\" default=\"standing backward lean with relaxed bent knees, chest up, arms hanging loosely behind in a groove pose\"}" },
      { "label": "14", "description": "{argument name=\"pose 14\" default=\"compact twisting crouch, weight low over bent legs, torso rotated, one arm pulled in and the other extended outward\"}" },
      { "label": "15", "description": "{argument name=\"pose 15\" default=\"very wide side lunge stretch, one hand to the floor near the front foot, opposite arm reaching diagonally overhead\"}" },
      { "label": "16", "description": "{argument name=\"pose 16\" default=\"one-leg lifted pose with knee high, one hand behind the head and the other arm extended forward, confident finishing stance\"}" }
    ]
  },
  "composition": "show the same person in all 16 panels with consistent outfit and scale, centered within each frame, designed like a movement library or choreography reference chart",
  "constraints": {
    "must_keep": [
      "Character identical across the 16 panels (face / body type / hairstyle / costume / shoes)",
      "Full body in frame in every cell, consistent camera distance",
      "Each pose recognizable and clearly distinct",
      "Number 1-16 clear in the top-left of each cell",
      "Correct body proportions (no limb distortion)"
    ],
    "avoid": [
      "All 16 poses standing → must mix squat / lunge / floor / jump / arabesque",
      "Costume / accessories changing across panels",
      "Full-body framing cropped at head or feet",
      "Limb distortion / extra hands / extra feet",
      "Facial expressions overpowering the sheet (the pose should be the focus, not the expression)"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: pose count, character description (gender + body type + hairstyle + costume), render style
- **Can default**: concrete descriptions of poses 1-16 (diverse poses generated automatically by theme)
- **Can randomize**: face treatment, shadow direction

### Auto-Completion Strategy

- User only says "16-cell dance pose" → use the template's default 16-pose combination (already mixed squat / lunge / floor / balance / jump / backbend)
- User gives a theme (hip-hop / combat / fashion) → adjust the pose description style automatically
- User gives a reference person → fill all character fields with details from the reference image

## Variant 1: 4×4 Grayscale 3D Sculpture Style (with Direction Arrows)

Suitable for Korean dance choreography / combat movement teaching, derived from the Case 130 style.

📝 Prompt

```text
[STYLE]
monochromatic grayscale illustration, 3D rendered character, clean instructional reference sheet,
white background, comic-style cell grid layout, technical diagram aesthetic

[LAYOUT]
4x4 grid layout, 16 panels total, each panel separated by thin black border lines,
numbered cells from 1 to 16, consistent panel size

[CHARACTER]
{argument name="character" default="young female dancer, athletic build, ponytail hairstyle, crop top and baggy pants, sneakers"}, same character in all panels

[PANEL STRUCTURE - per cell]
top-left: bold number badge + {argument name="title" default="Korean title text"}
center: full-body character pose illustration
bottom-left: {argument name="description" default="Korean description text (3-4 lines)"}
overlay: directional arrows indicating movement direction

[ARROWS / MOTION INDICATORS]
curved arrows, straight arrows, circular rotation indicators,
placed around the character to show movement flow and direction

[RENDERING STYLE]
high detail 3D sculpt style, soft studio lighting, subtle shadows,
no color, grayscale shading, clean linework, game concept art quality

[NEGATIVE]
no background scenery, no color tones, no extra characters,
no cluttered backgrounds
```

### When to Choose This Variant

- Want a "teaching manual" feel
- Need clear direction arrows
- Grayscale 3D sculpture feel (not photorealistic)

## Variant 2: 5×5 = 25-Cell Large Action Dictionary

📝 Prompt

```json
{
  "type": "expanded pose reference sheet 25-panel",
  "layout": { "rows": 5, "columns": 5, "count": 25 },
  "must_keep": ["Cell details shrink, but poses remain recognizable", "Suitable for contact sheet / 16:10 landscape"],
  "use_case": "Animator / choreography / pose AI dataset"
}
```

### When to Choose This Variant

- Need more pose samples
- Accept lower per-cell detail
- Suited as a dataset / library

## Variant 3: 3×3 = 9-Cell Refined Hero Pose Collection (Higher Detail Per Cell)

📝 Prompt

```json
{
  "type": "hero pose collection 9-panel",
  "layout": { "rows": 3, "columns": 3, "count": 9 },
  "rendering_quality_per_panel": "increase detail since fewer panels",
  "use_case": "Fashion photoshoot pose inspiration / model reference / poster hero pose library"
}
```

### When to Choose This Variant

- Used as fashion / model shoot pose inspiration
- Each cell needs a higher finish level
- Quantity of poses not the priority

## Pitfalls to Avoid

- ❌ Costume drift across the 16 panels → fatal error
- ❌ All 16 poses standing or all squatting → lack of action variety
- ❌ Missing or out-of-order numbering
- ❌ Full-body framing cropped (head / feet)
- ❌ Extra hands / feet / twisted joints
- ❌ Abstract backgrounds for realistic poses (keep a seamless solid color)
- ❌ Facial expressions overpowering the sheet (use blurred / neutral face treatment)
- ❌ Reusing the default "hip-hop" pose combination for a "yoga" theme directly (replace pose 1-16 descriptions)
- ❌ Letting the model generate N poses freely (each cell's pose description must be listed explicitly)
