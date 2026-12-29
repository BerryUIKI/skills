# 18+ Module Mascot End-to-End Brand Design Document Template

This file generates visuals that "flatten a complete design document — from mascot DNA analysis to deployed applications — onto one oversized canvas."

Typical uses:

- Brand book / IP guideline proposal image from a design agency to a client
- Designer portfolio cover (one image showing the complete design process)
- "Design rationale" board before IP launch
- Teaching example: the full process of "a mascot from concept to deployment"
- Capability showcase image for bids / pitches

Characteristics (how it differs from the existing `mascot-brand-kit.md`):

| Dimension | `mascot-brand-kit.md` (existing) | This template (new) |
|---|---|---|
| Module count | 4-6 blocks | **18-24 modules** |
| Perspective | Main figure + three views + expressions + applications | **DNA analysis -> moodboard -> exploration sketches -> line art -> 3D -> colors -> materials -> design system -> digital applications -> physical applications -> final art** |
| Use | IP intro page / merchandise catalog | **Complete brand book / design proposal / bid document** |
| Render density | Medium | Very high (close to assembling full pages of a brand book PDF) |

## Applicable scope

- 18+ module mascot end-to-end design document
- Complete brand book / IP guideline one-image overview
- Design agency bid / proposal hero image
- "Design process visualization" teaching board

## When to use

- The user mentions "complete brand design process / brand guideline / IP design book"
- The user wants something showing the "design derivation process", not just the result
- The client needs one image covering the whole chain "DNA -> sketch -> line art -> 3D -> application"

Do not use:

- Only an IP image collection -> use `branding-and-packaging/mascot-brand-kit.md`
- Only general brand identity (logo / colors / type / applications) -> use `branding-and-packaging/brand-identity-board.md`
- Single-character three views / expressions -> use `portraits-and-characters/character-sheet.md`
- IP merchandise image -> use `branding-and-packaging/character-merch-board.md`

## Priority order for asking about missing information

1. Brand / IP name + industry (tea / education / digital / cultural creative ...)
2. Mascot main form (animal / humanoid / skeuomorphic / food / abstract)
3. Primary + secondary colors (defaulted by industry if unspecified)
4. Rendering style (**3D Pixar realistic cartoon / flat 2D / chibi / anthropomorphic**)
5. Module density (18 / 24 / custom list)
6. Application scenarios that must appear (plush toy / packaging / app icon / storefront / etc.)

## Main template: 18-module mascot end-to-end brand design document

📖 Description

3 columns × 6 rows = 18 equal-sized modules, each a self-contained design stage. Overall it looks like shrinking each page of an 18-page brand book PDF into one cell and assembling them into one large image.

📝 Prompt

```json
{
  "type": "18-panel brand identity and character design document",
  "goal": "Generate a large design-document image that completely records the mascot's full process from DNA analysis to deployed applications, usable as a brand book one-image overview or a design proposal hero image",
  "brand": {
    "name": "{argument name=\"brand name\" default=\"Muyang MUYANG TEA\"}",
    "industry": "{argument name=\"industry\" default=\"tea shop\"}",
    "tagline": "{argument name=\"tagline\" default=\"A warm cup, drinking it slowly with you\"}",
    "colors": [
      "{argument name=\"primary color\" default=\"yellow\"}",
      "{argument name=\"secondary color\" default=\"green\"}",
      "white",
      "brown",
      "dark green"
    ]
  },
  "character": {
    "description": "{argument name=\"character description\" default=\"3D rendered cute Shiba Inu mascot wearing a green apron, big sparkly eyes, plush soft body, friendly smile\"}",
    "rendering_style": "{argument name=\"render style\" default=\"Pixar-quality 3D, soft subsurface scattering, glossy plush texture\"}"
  },
  "layout": {
    "grid": "3 columns by 6 rows",
    "panel_count": 18,
    "panel_borders": "thin light-gray dividers, generous white margin between cells",
    "global_typography": "section titles in bilingual English + Chinese, small body text, panel numbers 01-18 prominently labeled",
    "background": "{argument name=\"page background\" default=\"clean off-white paper\"}"
  },
  "sections": [
    {
      "id": "01",
      "title": "01 BRAND DNA ANALYSIS",
      "elements": ["small logo lockup", "5 color swatches with HEX codes", "6 brand keyword icons", "small target audience donut chart"]
    },
    {
      "id": "02",
      "title": "02 CONCEPT MOODBOARD",
      "elements": ["5 inspiration photo references", "4 mood / vibe icons", "1 design equation diagram (e.g. tea + dog + warmth = MUYANG)"]
    },
    {
      "id": "03",
      "title": "03 FORM STUDY",
      "elements": ["4 logo anatomy icons", "4 evolution steps from primitive shape to refined silhouette", "4 final silhouette variants"]
    },
    {
      "id": "04",
      "title": "04 CONCEPT EXPLORATION",
      "elements": ["12 quick line-art character sketches with subtle pose / expression variation"]
    },
    {
      "id": "05",
      "title": "05 REFINED LINE ART",
      "elements": ["3 rows showing front and side line-art with proportion guides, head-body ratio markers, and grid alignment"]
    },
    {
      "id": "06",
      "title": "06 DETAIL REFINEMENT",
      "elements": ["2 large full-body 3D renders with annotation labels", "4 circular close-up callouts (eyes, paw, apron stitch, tail)"]
    },
    {
      "id": "07",
      "title": "07 EXPRESSION SHEET",
      "elements": ["11 3D rendered head expressions: happy, sad, surprised, sleepy, angry, shy, proud, worried, laughing, wink, neutral"]
    },
    {
      "id": "08",
      "title": "08 POSE LIBRARY",
      "elements": ["9 full-body 3D rendered poses: waving, bowing, holding tea, jumping, sitting, sleeping, presenting, running, hugging cup"]
    },
    {
      "id": "09",
      "title": "09 TURNAROUND VIEW",
      "elements": ["5 full-body 3D renders at 0°/45°/90°/135°/180°", "5 matching line-art turnaround views below"]
    },
    {
      "id": "10",
      "title": "10 COLOR DEVELOPMENT",
      "elements": ["5 rows of 5-color palettes (primary, accent, monochrome, seasonal, dark mode)", "short color psychology paragraph"]
    },
    {
      "id": "11",
      "title": "11 MATERIAL SPECIFICATION",
      "elements": ["5 texture swatches (plush, vinyl, ceramic, fabric, plastic)", "property sliders (softness / glossiness / transparency)", "4 manufacturing process icons"]
    },
    {
      "id": "12",
      "title": "12 COLOR APPLICATION",
      "elements": ["4 mascot color variant renders", "2 light-mode and dark-mode renders", "4 contrast rating circles (AAA / AA / A / fail)"]
    },
    {
      "id": "13",
      "title": "13 CONSTRUCTION GUIDE",
      "elements": ["1 line-art geometry construction diagram (with circles / triangles / proportion lines)", "1 grid alignment diagram"]
    },
    {
      "id": "14",
      "title": "14 DESIGN SYSTEM RULES",
      "elements": ["minimum size icons (16px / 24px / 48px)", "clear-space diagram with X-height markers", "4 do/don't usage examples"]
    },
    {
      "id": "15",
      "title": "15 ASSET VARIANTS",
      "elements": ["3 size variants (S / M / L)", "3 line-art variants", "3 simplified flat icon-style heads"]
    },
    {
      "id": "16",
      "title": "16 DIGITAL APPLICATIONS",
      "elements": ["1 app icon mockup", "2 social avatar mockups", "small UI element row (button / loader / badge)", "3-step animation cycle thumbnails"]
    },
    {
      "id": "17",
      "title": "17 PHYSICAL APPLICATIONS",
      "elements": ["1 plush toy mockup", "1 product packaging mockup", "1 merchandise (tote / mug) mockup", "1 storefront / signage mockup"]
    },
    {
      "id": "18",
      "title": "18 FINAL RENDERING",
      "elements": ["1 large hero-size 3D render of mascot in signature pose holding brand product", "logo lockup", "file format / deliverable list"]
    }
  ],
  "global_style": {
    "rendering": "premium design agency presentation board, mixing 3D character renders, line art, photo mockups, charts, and infographic typography",
    "color_tone": "calm, professional, off-white background with brand colors as accents",
    "panel_density": "each panel completely filled but not cluttered; consistent label position (top-left) and small body text",
    "aspect_ratio": "{argument name=\"aspect ratio\" default=\"3:4 portrait poster (e.g. A2 print)\"}"
  },
  "constraints": {
    "must_keep": [
      "18 modules clearly numbered, bilingual titles",
      "the mascot design stays completely consistent across all 3D modules",
      "overall looks like one assembled brand book page, not 18 independent posters",
      "the number of sub-elements per module is precise (11 expressions / 9 poses / 5 turnarounds / etc.)"
    ],
    "avoid": [
      "style drift between modules (one module 3D realistic, another suddenly hand-drawn)",
      "omitting numbers or bilingual titles",
      "drawing expressions / poses / turnarounds as copies of the same pose",
      "application mockups not looking like real objects (e.g. plush looking like a screenshot)"
    ]
  }
}
```

### Parameter strategy

- **Ask-first**: brand name + industry, character description, render style, primary/secondary colors
- **Defaultable**: tagline, page background, aspect ratio
- **Randomizable**: the specific 11 / 9 items in the expression / pose library (automatic by IP personality)

### Auto-fill strategy

- When the user only says "mascot" + industry: generate the figure automatically by industry semantics (tea -> Shiba Inu / rabbit; tech -> robot / pixel monster; maternal/infant -> cute beast / cloud figure)
- If the specific 11 expressions / 9 poses are not specified: use the standard sets in the template
- If materials / application scenarios are not specified: default by industry (F&B emphasizes packaging / plush; tech emphasizes app icon / UI)

## Variant 1: 24-module complete IP guideline (suited to large client proposals)

On top of the 18 modules above, add 6 more modules covering deeper dimensions of IP commercialization.

📝 Prompt

```json
{
  "type": "24-panel mascot IP commercialization guideline",
  "extra_sections_after_18": [
    {
      "id": "19",
      "title": "19 CO-BRANDING SCENARIOS",
      "elements": ["4 co-branding mockups (crossover with brands from different industries)"]
    },
    {
      "id": "20",
      "title": "20 SEASONAL VARIATIONS",
      "elements": ["4 holiday variants (Spring Festival / Mid-Autumn / Christmas / Halloween)"]
    },
    {
      "id": "21",
      "title": "21 STICKER PACK",
      "elements": ["16 chibi expression sticker grid"]
    },
    {
      "id": "22",
      "title": "22 MERCH MATRIX",
      "elements": ["6 merchandise categories (plush / stationery / apparel / home goods / digital / food)"]
    },
    {
      "id": "23",
      "title": "23 SOCIAL CONTENT KIT",
      "elements": ["1 official account header image + 1 video cover + 1 Moments nine-grid + 1 live-room background"]
    },
    {
      "id": "24",
      "title": "24 COMMERCIALIZATION ROADMAP",
      "elements": ["timeline with 4 phases: launch / merchandise / co-branding / IP licensing"]
    }
  ]
}
```

### When to choose this variant

- Large client IP pitch
- The proposal needs to show "we not only design but also understand commercialization"
- Want one image to show the complete IP commercial blueprint

## Variant 2: minimal 9-module quick brand kit

For small and medium clients on a budget who do not need the full process but want something richer than a single image.

📝 Prompt

```json
{
  "type": "9-panel quick mascot brand kit",
  "layout": { "grid": "3 columns by 3 rows", "panel_count": 9 },
  "sections": [
    "01 LOGO + COLOR",
    "02 MAIN FIGURE 3D HERO",
    "03 6 EXPRESSIONS",
    "04 4 POSES",
    "05 THREE VIEWS",
    "06 COLOR PALETTE",
    "07 TYPE SPEC",
    "08 APPLICATION MOCKUP (packaging + app icon)",
    "09 FINAL HERO ART"
  ]
}
```

### When to choose this variant

- Limited client budget / tight schedule
- One image = one mini design document (readable at Moments level)
- Produce this version at the trial stage, then upgrade to 18 / 24 modules after the direction is confirmed

## Variant 3: pure design derivation edition (no 3D, all sketches + line art)

For academic / cultural creative / handcraft brands emphasizing "the design thinking process."

📝 Prompt

```json
{
  "type": "18-panel mascot design rationale (sketch-first edition)",
  "rendering_override": "ALL panels in pencil sketch + ink line + watercolor wash; NO 3D renders even in 06/08/09; final panel 18 may upgrade to ink-color illustration",
  "vibe": "designer's working notebook scanned and laid out as a document",
  "extra_visual_elements": ["coffee stain", "tape strips", "handwritten margin notes"]
}
```

### When to choose this variant

- Cultural creative / publishing / handcraft / academic brands
- Want to emphasize "human-designed, with warmth"
- Delivering to independent designers / illustrators' portfolios

## Things to avoid

- ❌ Missing module numbers or disordered order (the 18 modules' numbering is the soul of the template)
- ❌ Mascot design drifting between modules (the same form must be strictly preserved)
- ❌ Imprecise counts of expressions / poses / turnarounds (11 / 9 / 5 are validated visual densities)
- ❌ Drawing the mockup region as a pasted collage rather than a real material render
- ❌ All 18 modules sharing one font size -> hierarchy collapses; section titles must be ≥1.6× the body
- ❌ Overall looking like 18 independent poster pastes -> there should be a shared background + consistent margin + consistent title style
- ❌ Forcing 24 modules when image quality is limited -> per-cell details collapse; 18 modules are recommended as the upper limit
