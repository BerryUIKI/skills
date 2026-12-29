# JSON Prompt Template Specification

This document is the overall methodology document for the `gpt-image-2` skill. All later concrete template files should follow the rules here as closely as possible.

It does not provide a complete template for one specific visual scenario; instead it defines:

- How templates should be organized
- How fields should be designed
- How parameters are classified as "ask-first / default / random"
- How to ask when information is missing
- How to distill reusable structured JSON templates from cases

---

# 1. When to use a JSON template

Use a JSON template rather than writing a full natural-language prompt directly whenever the task meets any of the following conditions:

1. The image has many elements
2. The image contains multiple functional areas
3. Structures such as UI / product cards / comment section / legend / annotations / headers and footers are needed
4. Multiple variants need to be supported
5. The "user-specified / default value / random generation" three modes need to be supported
6. The result is likely to be reused, expanded, or debugged later

Typical use cases:

- E-commerce live-stream UI mockup
- Product exploded-view poster
- Hand-drawn city map
- Explainer slides
- High-information-density explanatory figure

Scenarios where a JSON template should not be forced:

- Very simple single-subject image
- No complex layout or multi-area structure
- The user just wants to quickly try a lightweight visual direction

---

# 2. Directory rules for references

`references/` must use:

- Level 1: category directories
- Level 2: per-template Markdown files

For example:

```text
references/
  ui-mockups/
    live-commerce-ui.md
    social-interface-mockup.md
  product-visuals/
    exploded-view-poster.md
```

Do not keep using:

- One big file per major category
- One file per source
- One flat, uncategorized file per case

Benefits of the directory tree:

- Precise lookup
- Easy to extend
- Templates do not pollute each other
- Each template file can be written completely

---

# 3. Standard structure of a single template file

Each concrete template file should follow this structure:

```markdown
# Template name

## Applicable scope

## When to use

## Priority order for asking about missing information

## Main template

📖 Description

📝 Prompt
```json
{ ... }
```

### Parameter strategy

### Auto-fill strategy

### Variation approach

## Variant 1

## Variant 2

## Things to avoid
```

Notes:

- The `main template` must come first
- Variant templates build on top of the main template
- Parameter strategy, auto-fill strategy, and things to avoid must not be omitted

---

# 4. Recommended skeleton for JSON templates

Most templates are recommended to start from this skeleton:

```json
{
  "type": "template type",
  "goal": "image purpose",
  "subject": {},
  "scene": {},
  "layout": {},
  "style": {},
  "details": {},
  "constraints": {}
}
```

## Field responsibilities

### `type`

The template type name, for example:

- Live-stream UI mockup
- Product exploded-view poster
- Hand-drawn map infographic

### `goal`

What the image will ultimately be used for, for example:

- E-commerce live-stream screenshot mockup
- Brand key visual poster
- Travel guide map
- High-information-density explainer figure

### `subject`

The main subject content, for example:

- Person
- Product
- City
- Character
- Illustration protagonist

### `scene`

Scene, background, environment, atmosphere.

### `layout`

How the image areas are organized; applies to:

- Posters
- UI
- Maps
- Slides
- Multi-area structure diagrams

### `style`

Style, rendering, materials, color tendency, lighting.

### `details`

Used to hold local details, for example:

- Product selling points
- Callout labels
- Comment content
- Legend elements
- Footer copy

### `constraints`

Used to make explicit:

- What must appear
- What must be avoided
- What the final result should resemble, and what it should not resemble

---

# 5. Suggested scenario-specific fields

Different categories can extend different structures.

## 5.1 UI Mockups

It is recommended to additionally use:

```json
{
  "ui_overlay": {
    "top_header": {},
    "chat_area": {},
    "gift_area": {},
    "product_card": {},
    "bottom_bar": {}
  }
}
```

## 5.2 Product Visuals

It is recommended to additionally use:

```json
{
  "header": {},
  "centerpiece": {},
  "callout_labels": {},
  "footer": {},
  "component_layers": []
}
```

## 5.3 Maps & Infographics

It is recommended to additionally use:

```json
{
  "title_section": {},
  "sections": [],
  "legend": {},
  "centerpiece": {},
  "extras": {}
}
```

## 5.4 Slides & Visual Docs

It is recommended to additionally use:

```json
{
  "page_type": "",
  "information_density": "",
  "headline_system": {},
  "visual_blocks": [],
  "annotation_style": {}
}
```

## 5.5 Storyboards & Sequences (cinematic storyboards / TVC / process boards / comics)

Applies to visuals that output multiple panels in an N×M grid for "one narrative / one process / one set of actions". The subcategories differ greatly in fields; field suggestions are given per subcategory:

### 5.5.1 Film / short-film cinematic storyboard (e.g. `cinematic-storyboard-grid.md`)

```json
{
  "subject": { "primary": "", "secondary": "", "mood": "", "style": "", "aspect_ratio_per_panel": "" },
  "vehicle_or_actor": { "design": "", "scale": "" },
  "layout": {
    "grid": { "rows": 0, "columns": 0, "count": 0 },
    "sheet_aspect_ratio": "",
    "panel_borders": "",
    "sections": [{ "position": "row x col y", "description": "" }],
    "continuity": "(required) explicitly declare that the N panels form a continuous narrative / the same hero / the same mood"
  },
  "lighting": { "primary": "", "secondary": "", "accents": "" },
  "environment": { "location": "", "weather": "", "threat": "" }
}
```

Field experience:

- `sections` must be an array, listing every shot **strictly in row-major order** (do not let the model arrange freely)
- `continuity` is the key field for this subcategory; **required**
- Each shot description must include the three elements "shot size + subject action + lighting / mood"
- Mix long / medium / close / POV shots; do not use all close-ups or all long shots

### 5.5.2 Commercial TVC storyboard (e.g. `product-tvc-storyboard.md`)

```json
{
  "header": { "title": "", "subtitle_meta": "", "product_name_subtitle": "" },
  "layout": { "grid": { "rows": 0, "columns": 0, "panel_count": 0, "panel_aspect_ratio": "" } },
  "scenes": {
    "count": 0,
    "items": [{ "id": 1, "title_zh": "", "timestamp": "0-2s", "description": "" }]
  }
}
```

Field experience:

- Compared with film storyboards, a `header.product_name_subtitle` + per-shot `timestamp` are mandatory (strong advertising constraints)
- Each shot's `title_zh` is a client-facing short Chinese subtitle (e.g. "setting the scene", "hero close-up", "person and product together")
- `description` must **explicitly include the product**, and the product must look identical across all shots

### 5.5.3 Live-action / character cinematic process board (e.g. `process-photo-board.md`)

```json
{
  "subject": {
    "character": { "gender": "", "age": "", "identity": "", "hair": "", "undersuit": "", "armor_or_outfit": "", "helmet_or_headpiece": "" },
    "environment": { "location": "", "background_elements": "" }
  },
  "layout": {
    "header": { "count": 2, "labels": ["title", "subtitle"], "design": "" },
    "sections": [{ "step_id": 1, "title": "", "position": "", "labels": [], "image": "" }],
    "footer": { "count": 1, "labels": ["slogan"], "design": "" },
    "grid": { "rows": 0, "columns": 0, "panel_count": 0, "panel_borders": "", "number_badges": "" }
  },
  "text_rendering": { "language": "", "font": "", "colors": "" }
}
```

Field experience:

- **Character consistency** relies on isolating all fixed attributes (gender / hair / undersuit) into the independent `subject.character` field
- **State progression** relies on each step's `image` field explicitly describing "what is already worn / what is being done at this point"
- A `number_badges` field is required (step numbers must be instantly recognizable visually)
- Title language (Chinese / Japanese / English) is declared explicitly through `text_rendering.language`

## 5.6 Catalog / Lineup / Character-Variant Poster (multi-card infographic poster)

Applies to visuals where "multiple variants of the same base (character / product / concept) are shown side by side in one poster". Subcategories:

### 5.6.1 Same-character multi-version poster (e.g. `character-catalog-poster.md`)

```json
{
  "subject_overview": "(required) overall theme of the image, e.g. 'Twelve Zodiac Women' catalog",
  "language": "",
  "format": "vertical poster",
  "style": { "overall": "", "rendering": "", "mood": "" },
  "layout": {
    "sections_count": 0,
    "sections": [{
      "title": "",
      "position": "",
      "theme_color": "(required) theme color of this panel; must differ from panel to panel",
      "symbol": "",
      "constellation": "",
      "labels": [],
      "character": { "pose": "", "outfit": "", "background": "" }
    }]
  }
}
```

Field experience:

- Each section must have its own `theme_color` + `symbol` + `motif`, otherwise the model will render them as the same image
- The `character` subfields keep the same base (face shape / body type / hair color), changing only outfit / pose / background
- `subject_overview` is the key prompt for the model to understand "why these panels belong together"

### 5.6.2 Product lineup comparison poster (e.g. `lineup-comparison-poster.md`)

```json
{
  "subject": "(required) one-sentence description containing 'lineup chart / catalog board / comparison poster'",
  "branding": { "headline": "", "signature": "", "seals": [] },
  "palette": { "background": "", "highlights": [] },
  "layout": {
    "header": { "elements": [{ "type": "legend", "title": "", "labels": [] }] },
    "sections": [{ "title": "row N tier name", "labels": [] }]
  },
  "content_grid": "explicitly state how many SKUs per row and what each SKU card looks like",
  "visual_details": "details that make SKUs differ from one another, such as materials / reflections / prints / accessories"
}
```

Field experience:

- A `legend`-type element is required (tier key / icon key / style key), otherwise the poster loses its "comparison" meaning
- The `content_grid` field must explicitly give "N SKUs per row + in-row ordering logic (by price / color / era)"
- SKU count is usually 12-36; too few does not look like a lineup, too many and each one gets blurred

## 5.7 Day-trip Itinerary Map (left itinerary card + right painted map, split poster)

Applies to "day trip split posters" (e.g. `itinerary-day-trip-map.md`):

```json
{
  "destination": { "name": "", "duration": "1 day", "theme": "" },
  "headline": { "main": "", "tagline": "", "divider": "" },
  "style": { "overall": "", "left_panel_look": "", "right_panel_look": "", "color_palette": "", "atmosphere": "" },
  "layout": {
    "format": "vertical 2:3 poster, split into two equal vertical columns",
    "left_panel": { "type": "itinerary card", "header": [], "stop_count": 5, "stop_design": [], "border": "" },
    "right_panel": { "type": "painted map scene", "background": "", "path": "", "marker_design": "", "compass_rose": "", "stats_box": "" },
    "alignment_rule": "(required) left and right numbering / names / order must be strictly aligned"
  },
  "stops": {
    "count": 5,
    "items": [{ "number": 1, "name": "", "time": "", "description": "", "left_vignette": "", "right_scene": "" }]
  },
  "footer_box": { "compass_rose": "", "stats_box": { "design": "", "stats": [] } }
}
```

Field experience:

- `alignment_rule` **required**, otherwise the two columns easily fall out of alignment
- Each stop carries dual visuals: `left_vignette` (small card illustration) + `right_scene` (large map scene)
- `stops.count` is recommended at 5-7; too few does not look like an itinerary, too many and the cards cannot fit
- `language` defaults to the official language of the destination (Taiwan -> Traditional Chinese, Kyoto -> Japanese)

## 5.8 Multi-Grid Ad Banner Set (multi-industry mixed ad banner grid)

Applies to "one image showing N independent industry / theme banners at once" (e.g. `ad-banner-multi-grid.md`):

```json
{
  "language": "",
  "layout": {
    "structure": "2x2 / 3x3 grid of equal quadrants",
    "gutter": "",
    "overall_aspect_ratio": "",
    "panel_aspect_ratio": "",
    "quadrants": [{
      "position": "top-left",
      "theme": "(required) industry / theme of this cell, e.g. 'Travel' / 'Skincare'",
      "subject": "",
      "elements": [],
      "text_labels": [],
      "style": "(required) visual style of this cell, different from the other cells"
    }]
  },
  "global_style": "elements unified across all cells (e.g. unified font / unified border)",
  "constraints": { "must_keep": ["each cell's content is independent and has no narrative connection to the others"] }
}
```

Field experience:

- The `quadrants` array is **required**; each cell must specify its own `theme` + `style`
- `global_style` is for the "unified feel" (e.g. unified font), but **do not** let all cells share a subject
- Difference from `cinematic-storyboard-grid`: this template **emphasizes no narrative connection between panels**; each cell is an independent finished piece
- Difference from `banner-grid-2x2` (existing): this template is **multi-industry / multi-theme**, while the existing one is multiple creatives for the same brand

## 5.9 Full Brand / Mascot Doc (18+ module large-scale brand identity end-to-end document)

Applies to "one image overviewing the entire end-to-end process of a brand / mascot, from DNA to deployment" (e.g. `full-mascot-brand-doc.md`):

```json
{
  "brand": { "name": "", "industry": "", "primary_colors": [], "voice": "" },
  "character": { "description": "", "rendering_style": "" },
  "layout": {
    "grid": "3 columns by 6 rows",
    "panel_count": 18,
    "sections": [
      { "id": "01", "title": "01 BRAND DNA ANALYSIS", "elements": [] },
      { "id": "02", "title": "02 CONCEPT MOODBOARD", "elements": [] }
    ]
  }
}
```

Field experience:

- The `sections` array **explicitly lists 18 modules**, each with its own `id` + `title` + `elements`
- Module `id` uses two-digit numbering (01-18) so the visual reads as a "table of contents"
- Each module's `elements` must explicitly list "what is drawn in this cell" (sketch / 3D / color palette / application scene)
- Difference from `mascot-brand-kit` (existing): this template is the **end-to-end document** (18-24 panels), while the existing one is the **simplified kit** (6-9 panels)

---

# 6. Parameter design rules

For every template field, judge which of the following categories it belongs to.

## 6.1 Core parameters (ask first)

Their absence significantly affects the result; ask the user first.

Common examples:

- Who the subject is
- What the product name is
- What the city name is
- What the theme is
- Whether it is a real photo or a text description
- What the platform style is

## 6.2 Defaultable parameters

After they are missing, a default can be used first without breaking the template.

Common examples:

- Background color
- Secondary button copy
- Ordinary decorative elements
- Generic lighting words
- Conventional color tendency

## 6.3 Randomizable parameters

Auto-fill is allowed, but generated reasonably within the style range.

Common examples:

- Passerby nicknames
- Secondary chat messages
- Gift messages
- Small decorative elements
- Secondary background content

---

# 7. Parameter writing conventions

Variables use the following format uniformly:

```text
{argument name="host name" default="Elon Musk"}
```

Recommended rules:

- `name`: concise and clear
- `default`: give a working default value
- If a field will often be randomized later, still give a reasonable default value first

Do not use:

- Ambiguous parameter names
- Fields with no default value that are not ask-first either

---

# 8. Asking strategy for missing information

## 8.1 General principles

Questions must be:

- Precise
- Few in number
- Centered only on the template's key fields
- Not vague

## 8.2 General priority

Judge whether to ask in the following order:

1. What is the subject source
2. What is the image purpose
3. What is the core object / product / theme
4. Is auto-filling missing information allowed
5. Are there elements that must be kept or must be avoided

## 8.3 Live-stream UI example

Do not ask:

- "What feel do you want?"

Prefer to ask:

- Who is the streamer?
- A real photo, a celebrity name, a character description, or random generation?
- What is the product name?
- Is the product price specified?
- Am I allowed to auto-fill comments and gift messages?

## 8.4 Film / TVC storyboard example

Do not ask:

- "What story do you want?"

Prefer to ask:

- One-sentence story: who + where + what happens + what is the ending?
- What genre? (sci-fi / disaster / combat / romance / mystery / film noir)
- Number of shots? (9 / 12 / 16) + grid (3×3 / 3×4 / 4×4)
- Emotional curve: setup -> rise -> climax -> fall / constant tension / calm eruption?
- Style: photoreal / oil painting / anime cinematic / black-and-white / vintage film?
- (TVC only) What is the product? Brand name / selling point / duration / aspect ratio?

## 8.5 Process board / gear donning / tutorial board example

Do not ask:

- "How many images do you want?"

Prefer to ask:

- What is the process theme? (gear / makeup / operation / training / repair)
- Who is the protagonist? (gender / age / key identifying features / whether facial privacy protection is needed)
- Number of steps? (4 / 6 / 8 / 9) + grid
- Per step: "title + brief description + gear state / operation action at that point"
- Style: cinematic live-action / fashion editorial / tokusatsu special-effects / workshop documentary?
- Text language (language used for titles / captions)?

## 8.6 Character multi-version catalog poster example

Do not ask:

- "What character do you want to draw?"

Prefer to ask:

- What is the overall theme? (zodiac / five elements / dynasty / personality type / solar term)
- How many versions in total? (3 / 5 / 6 / 12)
- Per version: "name + theme color + outfit / prop / background"
- Which aspects of the same character base (face shape / body type / hair color) stay unchanged?
- Style: anime / Chinese gongbi / chibi / realistic?

## 8.7 Product lineup comparison poster example

Do not ask:

- "What kind of poster do you want to make?"

Prefer to ask:

- What is the brand / product line name?
- How many SKUs in total? (recommended 12-36)
- What dimension to sort by? (tier / series / era / price)
- Is a legend needed (tier key / icon key / style key)?
- Background tone: luxury dark / vintage kraft paper / industrial minimal?

## 8.8 Day-trip split poster example

Do not ask:

- "Where do you want to go?"

Prefer to ask:

- Destination (scenic area / city / national park name)?
- Headline copy + text language (Chinese / Japanese / English)?
- Number of stops (5-7) + per stop "name + time + one-sentence description + small illustration + large scene"?
- Overall route theme (nature / history / food / photography / pilgrimage)?
- Style: vintage illustration / national park poster / Japanese watercolor / Art Nouveau?
- Footer stats (total distance / steps / estimated time)?

---

# 9. Auto-fill strategy

When the user explicitly indicates:

- "You fill it in"
- "Randomly generate for me"
- "Give me a demo first"

then the following are allowed:

1. Ask only the 1-2 most critical questions
2. Use default values for the remaining fields
3. Or generate reasonably in randomizable fields

Auto-fill must satisfy:

- Does not break subject consistency
- Does not conflict with information the user has already specified
- Does not invent overly absurd secondary elements

---

# 10. Relationship between main template and variant templates

Each template file must contain at least:

1. One main template
2. Several variant templates (optional but recommended)

## Main template

Should be:

- The most general
- The easiest to reuse
- Able to cover most use cases

## Variant templates

Common variants:

- Version where the user provides a reference photo
- Version where the user provides a celebrity name
- Version where the user provides a text description
- Auto-fill version
- Platform-style version
- Strengthened commercial version

Variants should not fully depart from the main template; they should adjust a few fields on top of the main template structure.

---

# 11. Steps to distill templates from reference cases

Reference cases currently come mainly from:

- `skills/gpt-image-2/100+GPT-Image2-prompts.md`

When distilling templates later, strictly follow these steps:

## Step 1: Determine the category first

Classify the case into the correct level-1 directory (consistent with the `SKILL.md` template index):

- ui-mockups
- product-visuals
- maps (no longer called maps-and-infographics)
- slides-and-visual-docs
- poster-and-campaigns
- portraits-and-characters
- scenes-and-illustrations
- editing-workflows
- avatars-and-profile
- storyboards-and-sequences
- grids-and-collages
- branding-and-packaging
- typography-and-text-layout
- assets-and-props
- academic-figures
- infographics
- technical-diagrams

## Step 2: Judge whether it is a new prototype or a variant of an existing prototype

For example:

- VR headset exploded view -> new prototype
- Phone exploded view -> existing prototype variant

## Step 3: Break down fields

Split the case into:

- Subject
- Scene
- Layout
- Style
- Copy
- Constraints

## Step 4: Mark parameter types

Mark each field as:

- Ask-first
- Defaultable
- Randomizable

## Step 5: Write the main template first

Do not write four versions at the start. First write the single most general main template.

## Step 6: Add variants afterward

For example:

- Reference photo version
- Person-name version
- Description version
- Auto-fill version

## Step 7: Add the asking order

Explain which fields should be asked about first in a real conversation.

## Step 8: Add things to avoid

Summarize where this template most often fails.

---

# 12. Template file naming rules

Template file names should satisfy:

- Lowercase letters
- Digits or hyphens
- Express the theme as precisely as possible
- Do not name after the source
- Do not name by sequence number

Correct examples:

- `live-commerce-ui.md`
- `exploded-view-poster.md`
- `food-map.md`

Incorrect examples:

- `template-01.md`
- `youmind-case-1.md`
- `twitter-prompt-4.md`

---

# 13. Per-file implementation checklist (to follow whenever a template is added later)

Whenever a new template file is added hereafter, follow this checklist:

1. Determine the level-1 category directory
2. Determine whether the file name is precise enough
3. Judge whether it is a new prototype or an existing prototype variant
4. Write `applicable scope`
5. Write `when to use`
6. Write `priority order for asking about missing information`
7. Write the main template JSON
8. Write the parameter strategy
9. Write the auto-fill strategy
10. Write the variation approach
11. Write things to avoid
12. If it belongs to a new template topic, update the `SKILL.md` index accordingly

---

# 14. Phase 1: references directory tree restructuring

## Goal

Upgrade `references/` from a flat structure to a directory tree.

## Task breakdown

### 1. Create level-1 category directories

Create empty directories:

- `references/ui-mockups/`
- `references/product-visuals/`
- `references/maps-and-infographics/`
- `references/slides-and-visual-docs/`
- `references/poster-and-campaigns/`
- `references/portraits-and-characters/`
- `references/scenes-and-illustrations/`
- `references/editing-workflows/`
- `references/branding-and-packaging/`
- `references/typography-and-text-layout/`
- `references/storyboards-and-sequences/`
- `references/assets-and-props/`

### 2. Migrate the existing live-stream template

Migrate the existing live-stream template to:

- `references/ui-mockups/live-commerce-ui.md`

### 3. Update `SKILL.md`

Change the original flat index into:

- Level-1 categories
- Level-2 specific template files

### 4. Clean up old path references

Delete old flat references file path references.

## Phase completion criteria

- The references directory tree is created
- The existing live-stream template has been migrated to `ui-mockups/`
- The `SKILL.md` index is in sync

---

# 15. Phase 2: Template methodology upgrade

## Goal

Upgrade `prompt-writing.md` into the master specification for all later templates.

## Task breakdown

### 1. Complete the directory rules

Make explicit that references must be a directory tree.

### 2. Complete the single-template-file specification

Make explicit which sections a template file must contain internally.

### 3. Complete the JSON field design standard

Including:

- General fields
- Category-specific fields
- Field responsibilities

### 4. Complete the parameter classification rules

Including:

- Core parameters
- Defaultable parameters
- Randomizable parameters

### 5. Complete the asking and auto-fill strategy

Including:

- Question priority
- When auto-fill is allowed
- How to avoid unnecessary questions

### 6. Complete the case distillation process

The full steps from reference case to JSON template.

## Phase completion criteria

- `prompt-writing.md` can be used standalone as the "master template design specification"

---

# 16. Upcoming phases preview (main tasks only)

## Phase 3: Build out `ui-mockups/`

Priority files:

- `live-commerce-ui.md`
- `social-interface-mockup.md`
- `product-card-overlay.md`

## Phase 4: Build out `product-visuals/`

Priority files:

- `exploded-view-poster.md`
- `white-background-product.md`
- `premium-studio-product.md`

## Phase 5: Build out `maps-and-infographics/`

Priority files:

- `food-map.md`
- `travel-route-map.md`
- `illustrated-city-map.md`

## Phase 6: Build out `slides-and-visual-docs/`

Priority files:

- `dense-explainer-slides.md`
- `policy-style-slide.md`
- `visual-report-page.md`

## Phase 7: Expand common visual categories

- poster-and-campaigns
- portraits-and-characters
- scenes-and-illustrations
- editing-workflows

## Phase 8: Expand advanced categories

- branding-and-packaging
- typography-and-text-layout
- storyboards-and-sequences
- assets-and-props

---

# 17. Recommended near-term execution order

Given the current situation, proceed strictly in the following order:

1. Complete Phase 1: restructure references into a directory tree
2. Complete Phase 2: upgrade `prompt-writing.md`
3. Complete Phase 3: build out `ui-mockups/`
4. Complete Phase 4: build out `product-visuals/`
5. Complete Phase 5: build out `maps-and-infographics/`
6. Complete Phase 6: build out `slides-and-visual-docs/`
7. Then move on to expanding other categories

---

# 18. Conclusion

This skill must not grow later by "continuously adding cases", but rather by:

- First setting the directory tree
- Then setting the template specification
- Then making individual template files
- Then adding parameter and asking strategies
- Finally continuously expanding cases

Only this way can you later guide me to improve this skill against a stable roadmap, instead of deciding the structure over and over each time.
