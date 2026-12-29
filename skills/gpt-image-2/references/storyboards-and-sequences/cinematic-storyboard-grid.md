# Cinematic Narrative Storyboard Contact Sheet Template

This file is used to generate film storyboards where a continuous narrative / emotional / event sequence drives 9-15 cinematic stills laid out in an N×M grid.

Typical uses:

- Visual proposals for shorts / concept films / pitch trailers
- Shot list reference for AI video generation (Sora / Runway / Pika)
- Comic / animation / game cinematic cutscene proposals
- Concept visuals for film investment decks
- A one-image answer to "what would this story look like filmed?"
- Any genre: sci-fi / battle / disaster / romance / mystery

Characteristics (differences from existing storyboard templates):

| Template | Nature |
|---|---|
| `four-panel-comic.md` (existing) | Comic 4-panel / gag / twist |
| `manga-spread-page.md` (existing) | Manga spread (irregular panels) |
| `recipe-process-flowchart.md` (existing) | Process diagram (recipe / tutorial) |
| `product-tvc-storyboard.md` (new) | **Commercial ad TVC storyboard (product-centered)** |
| **This template** (new) | **Film / short / concept film narrative storyboard** (event / emotion / story-centered) |

**Key difference**: every panel in this template is a "cinematic still of film quality"; it does not emphasize product / commerce, but rather "what happens this second + how the shot is framed + what the emotion is".

## Applicable Scope

- Film / short / animation cinematic storyboards
- AI video shot lists
- Pitch trailer visual proposals
- Concept film storyboards (sci-fi / battle / disaster / romance / mystery)

## When to Use

- The user mentions "film storyboard / cinematic storyboard / short film shot list / concept film shot list"
- The subject is event / emotion / story, not a product / commercial ad
- Wants a "cinematic" feel rather than a "comic" / "advertising" feel

Do not use:

- Commercial TVC storyboard (with product) → use `product-tvc-storyboard.md`
- Comic storyboard (with speech bubbles / inner monologue) → use `four-panel-comic.md` / `manga-spread-page.md`
- Recipe / tutorial process → use `recipe-process-flowchart.md`
- Live-action process flow / equipment wear → use `process-photo-board.md`

## Priority Order for Missing Information

1. Story / main line (one-paragraph: who + where + what happens + ending)
2. Genre (**sci-fi / disaster / battle / romance / mystery / western / film noir**)
3. Shot count (9 / 12 / 15) + grid (3×3 / 3×4 / 3×5 / 4×4)
4. Emotion curve (**rise → build → climax → fall / sustained tension / calm that bursts**)
5. Style (**photoreal / oil-paint texture / anime film feel / black-and-white film / retro 70s**)
6. Color tone (determines the color grading of the whole shot set)
7. Aspect ratio (per panel 16:9 / 21:9 cinematic widescreen; whole sheet 1:1 contact sheet or 4:5 / 16:9)

## Main Template: 3×4 = 12-Shot Cinematic Storyboard Contact Sheet (sci-fi example)

📖 Description

12 independent cinematic stills narrating one continuous event (e.g., a spacecraft descending into a gas giant); each panel stands alone as a cinematic concept image, with consistent mood / lighting / palette across the whole set.

📝 Prompt

```json
{
  "type": "cinematic storyboard contact sheet",
  "goal": "Generate a 12-shot storyboard where every shot is a complete cinematic still, the whole set telling one continuous narrative",
  "subject": {
    "primary": "{argument name=\"primary subject\" default=\"a small futuristic spacecraft descending into a massive gas giant storm system\"}",
    "secondary": "{argument name=\"secondary subject\" default=\"an enormous leviathan-like silhouette hidden within the clouds\"}",
    "mood": "{argument name=\"mood\" default=\"oppressive, catastrophic, awe-struck, high tension, cosmic dread\"}",
    "style": "{argument name=\"cinematic style\" default=\"photorealistic cinematic concept art with dark sci-fi realism, volumetric storm clouds, strong contrast, amber and black palette with occasional cold blue lightning\"}",
    "aspect_ratio_per_panel": "{argument name=\"per-panel ratio\" default=\"16:9\"}"
  },
  "vehicle_or_actor": {
    "design": "{argument name=\"hero design\" default=\"compact armored deep-atmosphere ship with 3 bright rear engines, angular industrial hull, worn metallic panels\"}",
    "scale": "{argument name=\"scale relation\" default=\"tiny compared to the planet and creature\"}"
  },
  "layout": {
    "grid": {
      "rows": "{argument name=\"rows\" default=\"3\"}",
      "columns": "{argument name=\"columns\" default=\"4\"}",
      "count": "{argument name=\"panel count\" default=\"12\"}"
    },
    "sheet_aspect_ratio": "{argument name=\"sheet ratio\" default=\"16:9 contact sheet\"}",
    "panel_borders": "thin white dividers, generous gutter",
    "sections": [
      { "position": "row 1 col 1", "description": "{argument name=\"shot 1\" default=\"wide exterior shot of the ship entering the upper atmosphere of a colossal gas giant at extreme speed, glowing clouds streaked with fire and friction around the vessel, curved planetary horizon visible\"}" },
      { "position": "row 1 col 2", "description": "{argument name=\"shot 2\" default=\"cockpit POV, dark interior filled with red and cyan holographic instruments, forward visibility collapsing into turbulent storm layers and electrical haze\"}" },
      { "position": "row 1 col 3", "description": "{argument name=\"shot 3\" default=\"exterior mid-wide shot of the ship diving into a gigantic rotating cloud funnel, surrounded by violent spiraling storm structure\"}" },
      { "position": "row 1 col 4", "description": "{argument name=\"shot 4\" default=\"extreme close exterior of the ship hull as bright lightning strikes dangerously close, white electric energy crawling across the metal surface\"}" },
      { "position": "row 2 col 1", "description": "{argument name=\"shot 5\" default=\"dashboard warning screen in red, showing a critical systems failure interface with 4 warning lines and 1 large percentage readout: WARNING / ENGINES COMPROMISED / THRUST FLUCTUATION / GRAVITY SPIKE DETECTED / DESCENT RATE -453%\"}" },
      { "position": "row 2 col 2", "description": "{argument name=\"shot 6\" default=\"rear three-quarter exterior of the ship fighting turbulence inside dense storm clouds, engines burning hard while the craft barely holds course\"}" },
      { "position": "row 2 col 3", "description": "{argument name=\"shot 7\" default=\"massive circular disturbance forming in the clouds like an eye or maw, entire storm systems displaced by something huge moving beneath\"}" },
      { "position": "row 2 col 4", "description": "{argument name=\"shot 8\" default=\"second cockpit view with radar-like navigation display and red alert text, pilot making a blind evasive maneuver through lightning-filled darkness\"}" },
      { "position": "row 3 col 1", "description": "{argument name=\"shot 9\" default=\"first reveal of the colossal creature shape rising near the ship, black organic surface and immense curved anatomy emerging from darkness, ship tiny at lower left\"}" },
      { "position": "row 3 col 2", "description": "{argument name=\"shot 10\" default=\"spiral descent shot, ship caught inside a vortex tunnel of clouds, spinning downward with engines flaring as it struggles to recover\"}" },
      { "position": "row 3 col 3", "description": "{argument name=\"shot 11\" default=\"sudden breakthrough into a calm void, minimal composition, ship flying in eerie silence through dark open space with soft mist and no visible storm around it\"}" },
      { "position": "row 3 col 4", "description": "{argument name=\"shot 12\" default=\"final reveal, gigantic leviathan fully emerging behind or beside the ship in cleared space, backlit by a pale circular storm opening, enormous open maw-like silhouette dwarfing the craft\"}" }
    ],
    "continuity": "all 12 panels depict one continuous narrative sequence with consistent hero design, color grading, and mood arc"
  },
  "lighting": {
    "primary": "{argument name=\"primary light\" default=\"glowing amber storm light\"}",
    "secondary": "{argument name=\"secondary light\" default=\"red cockpit interface glow\"}",
    "accents": "{argument name=\"accent light\" default=\"blue-white lightning and engine exhaust\"}"
  },
  "environment": {
    "location": "{argument name=\"location\" default=\"inside the upper and middle storm layers of a gigantic gas giant\"}",
    "weather": "{argument name=\"weather\" default=\"violent turbulence, electrical storms, vortex funnels, cloud walls, pressure chaos\"}",
    "threat": "{argument name=\"threat / tension\" default=\"no safe zone, repeated near-failure, unknown colossal presence driving the storm\"}"
  },
  "constraints": {
    "must_keep": [
      "the 12 panels must present one continuous narrative (not 12 random images)",
      "hero (craft / character) appearance consistent across all panels",
      "unified overall color grading / mood",
      "mixed shot rhythm (wide / medium / close-up / POV / low angle / high angle)",
      "at least 1 reveal / climax shot (e.g., the last panel)"
    ],
    "avoid": [
      "all 12 panels the same shot type (e.g., all close-ups)",
      "hero appearance drift",
      "inconsistent color grading (one panel warm-lit, one cold-lit with no reason)",
      "shot descriptions disconnected from the main story",
      "drawing the storyboard as a comic / adding speech bubbles (these are film stills, not comics)"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: primary subject, mood, cinematic style, brief descriptions of the 12 shots
- **Can default**: lighting, environment, aspect ratio
- **Can randomize**: specific angle per shot (auto-generate a mix of wide/POV/CU by main line)

### Auto-fill Strategy

- Given a one-line story outline, auto-split into 12 shots (following the "entry → mid → escalation → climax → reveal" structure)
- Mood unspecified → auto by genre (sci-fi = oppressive; romance = warm; battle = tense; mystery = cold)
- Shot type unspecified → auto-mix 4 wide / 4 medium / 2 CU / 2 POV

## Variant 1: 3×3 = 9-Shot Short Film Rhythm (for 1-2 min shorts)

📝 Prompt

```json
{
  "type": "9-shot short film storyboard",
  "layout": { "rows": 3, "columns": 3, "count": 9 },
  "narrative_arc": ["1 establish", "2-3 inciting", "4-5 escalation", "6 turn", "7-8 climax", "9 resolve / cliffhanger"],
  "use_case": "1-2 min short / concept film / long TikTok video"
}
```

### When to Choose This Variant

- Shorter story / tighter pace
- 12 shots not needed
- Suitable for short / short-video proposals

## Variant 2: 4×4 = 16-Shot Epic Set Piece (for battle / disaster / long sequence)

📝 Prompt

```json
{
  "type": "16-shot epic sequence storyboard",
  "layout": { "rows": 4, "columns": 4, "count": 16 },
  "narrative_arc_extended": [
    "1-2 setup",
    "3-5 build",
    "6-8 first wave",
    "9 mid-climax",
    "10-12 second wave",
    "13-14 final climax",
    "15-16 aftermath"
  ],
  "use_case": "large battle set piece / disaster film / epic sequence"
}
```

### When to Choose This Variant

- More shots needed for complex narrative
- Epic / battle / disaster genre
- Accept lower per-panel detail

## Variant 3: Black-and-White Film / Vintage Film Texture

📝 Prompt

```json
{
  "type": "black-and-white noir storyboard contact sheet",
  "style_override": {
    "rendering": "high-contrast black and white film still, deep shadows, grain texture, 1940s noir cinematography",
    "lighting": "venetian blind shadows, hard side light, smoke",
    "framing": "tight closeups, dutch angles, low POV"
  },
  "use_case": "mystery / film noir / retro crime genre"
}
```

### When to Choose This Variant

- Black-and-white / noir genre
- Wants vintage film texture
- Emphasizes light-shadow / geometric composition

## Pitfalls to Avoid

- ❌ Story broken between panels (must be continuous narrative)
- ❌ Hero appearance drift
- ❌ Inconsistent color grading (one panel warm, one cold)
- ❌ All same shot type (must mix wide / medium / close / POV / high-low angle)
- ❌ Drawing as comic / adding speech bubbles
- ❌ Stuffing ad products into a film storyboard (use `product-tvc-storyboard.md` instead)
- ❌ Last panel not a reveal / climax / cliffhanger (film storyboards need a clear closing shot)
- ❌ Letting the model freely generate 12 shots (each shot's description must be explicitly listed to keep narrative coherence)
