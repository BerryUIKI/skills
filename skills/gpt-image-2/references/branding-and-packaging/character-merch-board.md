# Character IP × Merchandise Board Template

This file generates composite visual boards centered on a single anime / VTuber / 2D character, overlaid with brand logo + packaging + merchandise + SNS profile + promotional banner.

Typical uses:

- VTuber debut / anniversary / new project introduction image
- Doujin / personal IP launch promotion image
- 2D brand (candy / bakery / cafe / general store) collaboration image
- One-image collection of character merchandise
- IP room lifestyle goods catalog
- Social media promotion image (one image covering character intro + product teaser + SNS handle)

Characteristics (how it differs from other mascot / brand templates):

| Template | Subject | Focus |
|---|---|---|
| `mascot-brand-kit.md` (existing) | Cartoon mascot | Three views + expressions + applications |
| `full-mascot-brand-doc.md` (new) | Cartoon mascot | 18-module end-to-end design document |
| `brand-identity-board.md` (existing) | Abstract brand | Logo + colors + type + application mockups |
| **This template** (new) | **2D character / VTuber / personal IP** | **Character image + packaging + merchandise + SNS + lifestyle goods** |

## Applicable scope

- VTuber merchandise introduction board
- Personal IP / VUP debut promotion image
- 2D brand × physical product collaboration image
- Character lifestyle / room goods collection
- Doujin circle event publication promotion image

## When to use

- The user mentions "character merchandise / VTuber debut / IP merch board / personal project image"
- The character is anime / 2D / cute style, not an enterprise-grade mascot
- Need "one image showing the complete IP commercial ecosystem" (character + products + SNS + packaging)

Do not use:

- Enterprise / F&B brand mascot complete design document -> use `full-mascot-brand-doc.md`
- Character three views / expressions only -> use `portraits-and-characters/character-sheet.md`
- Single-character single poster -> use `portraits-and-characters/virtual-host.md`
- Pure packaging design -> use `branding-and-packaging/cosmetic-packaging.md`

## Priority order for asking about missing information

1. Character name + one personality description (ask-first; the soul of the image)
2. Theme color + motif (cherry blossoms / ocean / starry sky / candy / rabbit ...)
3. Style tone (**soft cute / gothic dark / cyber / Japanese / fairy tale**)
4. Product categories that must appear (packaged food / stationery / apparel / home goods / digital merch)
5. SNS handle (optional; makes it look more like a real project)
6. Whether to include store / event info (e.g. "4.26 NEW OPEN")

## Main template 1: anime character brand identity + merchandise board (Case 112 style)

📖 Description

One large image containing a header banner + packaging mockup + promotional poster + web banner + SNS profile + merchandise collection, all revolving around the same character.

📝 Prompt

```json
{
  "type": "brand identity and merchandise design board",
  "goal": "Generate a complete brand launch board centered on a single anime character, usable as a character debut, anniversary project, or IP launch promotion image",
  "theme": {
    "color_palette": "{argument name=\"theme color\" default=\"pastel pink\"} and white",
    "motif": "{argument name=\"motif\" default=\"cherry blossoms\"} and pink hearts",
    "vibe": "{argument name=\"vibe\" default=\"sweet, soft, dreamy, idol-debut energy\"}"
  },
  "character": {
    "name": "{argument name=\"character name\" default=\"Yuon Chii\"}",
    "subname": "{argument name=\"character subtext\" default=\"yuonchii\"}",
    "description": "{argument name=\"character description\" default=\"anime girl with short brown bob hair, pink eyes, wearing a white hoodie, gentle smile\"}",
    "personality": "{argument name=\"personality\" default=\"healing type, gentle, loves sweets\"}"
  },
  "branding": {
    "main_logo": "{argument name=\"main logo text\" default=\"Yuon Chii\"}",
    "sub_logo": "{argument name=\"sub logo text\" default=\"yuonchii\"}",
    "social_handle": "{argument name=\"social handle\" default=\"@yuonchii\"}"
  },
  "layout": {
    "format": "single large composite board, vertical poster orientation",
    "aspect_ratio": "{argument name=\"aspect ratio\" default=\"3:4 portrait\"}",
    "background": "{argument name=\"background\" default=\"clean white with soft pink gradient corners and tiny doodles\"}",
    "sections": [
      {
        "type": "header banner",
        "position": "top",
        "elements": ["large main logo", "small sub logo beneath", "cherry blossom decorative graphics", "character portrait on the right"]
      },
      {
        "type": "product packaging",
        "position": "middle left",
        "elements": [
          "1 square box with heart-shaped transparent window showing {argument name=\"packaging filling\" default=\"pink heart candies\"} inside",
          "character illustration printed on the box front",
          "2 individual candy / product wrappers placed beside the box",
          "5 scattered {argument name=\"scattered item\" default=\"heart candies\"} around the packaging"
        ]
      },
      {
        "type": "promotional poster",
        "position": "middle right",
        "elements": [
          "character portrait centered",
          "{argument name=\"poster prop\" default=\"heart-shaped candy bowl\"}",
          "main logo at the top",
          "{argument name=\"event tag\" default=\"4.26 NEW OPEN\"} text",
          "social handle text"
        ]
      },
      {
        "type": "horizontal web banner",
        "position": "lower middle",
        "elements": ["main logo on the left", "{argument name=\"motif\" default=\"cherry blossoms\"} graphics filling the middle", "character portrait on the right", "thin tagline below"]
      },
      {
        "type": "social media profile mockup",
        "position": "bottom left",
        "elements": [
          "header / cover image with logo and motif",
          "1 circular profile picture (character close-up)",
          "handle text '{argument name=\"social handle\" default=\"@yuonchii\"}'",
          "1 follow button (filled accent color)",
          "mock bio: 2-3 lines of character introduction"
        ]
      },
      {
        "type": "merchandise collection",
        "position": "bottom right",
        "count": 9,
        "items": [
          "{argument name=\"merch 1\" default=\"1 white t-shirt with logo\"}",
          "{argument name=\"merch 2\" default=\"1 white mug with character\"}",
          "{argument name=\"merch 3\" default=\"4 round pin badges\"}",
          "{argument name=\"merch 4\" default=\"1 acrylic keychain\"}",
          "{argument name=\"merch 5\" default=\"2 candy packets\"}"
        ]
      }
    ]
  },
  "global_style": {
    "rendering": "polished anime-illustration style for the character + photorealistic product mockups for packaging / merchandise + clean editorial layout for SNS / banner",
    "typography": "main logo in cute display font; SNS / body in clean sans-serif; small handwritten accents",
    "consistency": "the same character appearance used in EVERY section without drift",
    "panel_density": "moderate; each section breathes with consistent margin"
  },
  "constraints": {
    "must_keep": [
      "the character image is fully consistent across all sections (hair style / colors / expression base)",
      "logo / SNS handle spelling unified",
      "each section has a clear boundary and does not overflow into another",
      "packaging / merchandise look like real objects rather than pasted collages"
    ],
    "avoid": [
      "changing the character's hair color / outfit base color across sections",
      "merchandise looking like copies of the same item (there should be material differences: ceramic / cotton / acrylic / paper)",
      "the SNS profile region not looking like a real social platform UI",
      "the header logo font size squeezed by surrounding decorations until hard to read"
    ]
  }
}
```

### Parameter strategy

- **Ask-first**: character name, character description, theme color, motif
- **Defaultable**: merch 1-5 (recommended categories automatically by vibe), aspect ratio
- **Randomizable**: scattered item / poster prop (automatic by motif), bio copy

### Auto-fill strategy

- When the user only says "VTuber debut promotion image" + character image: automatically pair with pink cherry-blossom / blue ocean / purple starry-sky motif
- If the user does not specify merchandise: default 9-piece set (T-shirt / mug / 4 badges / keychain / 2 packets)
- If the user does not mention store info: the SNS profile region does not emphasize "NEW OPEN", instead "PROFILE"

## Main template 2: character room-goods lifestyle product collection (Case 167 style)

📖 Description

Not emphasizing debut / brand launch, but "what kind of room life this character likes": 6 home goods items + character + concept explanation arranged on one image.

📝 Prompt

```json
{
  "type": "pastel lifestyle poster / character room-goods feature sheet",
  "goal": "Generate a magazine-style catalog image featuring the character as spokesperson and showing the room-goods they love, suited to SNS sharing / product teaser / personal project",
  "theme": "{argument name=\"theme\" default=\"soft dreamy lavender jellyfish aesthetic\"}",
  "style": "{argument name=\"style\" default=\"Japanese cute editorial graphic, airy white background, pastel lilac palette, delicate handwritten notes, sparkles and tiny doodles, soft product photography mixed with magazine layout\"}",
  "subject": {
    "character": {
      "name": "{argument name=\"character name\" default=\"Kurage-chan\"}",
      "appearance": "{argument name=\"character appearance\" default=\"young woman with a short platinum-blonde bob haircut, wearing a fluffy pale-lavender zip hoodie over a white inner top, shown from chest up on the lower right, face intentionally obscured with a plain beige rectangle\"}"
    }
  },
  "layout": {
    "orientation": "vertical poster",
    "background": "clean white with faint pastel doodles of stars, bubbles, tiny jellyfish, and musical notes",
    "sections": [
      { "title": "header", "position": "top", "elements": ["speech bubble intro", "main title", "small subtitle GOODS", "horizontal lavender ribbon tagline", "round badge on the top right"] },
      { "title": "featured goods grid", "position": "upper and middle left", "count": 6, "labels": ["{argument name=\"goods 1\" default=\"swaying jellyfish lamp\"}", "{argument name=\"goods 2\" default=\"jellyfish dream-bed linen\"}", "{argument name=\"goods 3\" default=\"jellyfish shell mirror\"}", "{argument name=\"goods 4\" default=\"jellyfish gradient mug\"}", "{argument name=\"goods 5\" default=\"jellyfish heart-flutter storage box\"}", "{argument name=\"goods 6\" default=\"jellyfish fluffy mat\"}"] },
      { "title": "side handwritten note", "position": "upper right", "labels": ["{argument name=\"side note\" default=\"Come relax together in Kurage-chan's room too, everyone ♡♡\"}"] },
      { "title": "room concept box", "position": "lower left", "labels": ["{argument name=\"concept title\" default=\"Kurage-chan's room design essentials\"}"] },
      { "title": "pick up circle", "position": "lower center-left", "labels": ["Pick up!"] }
    ]
  },
  "product_images": {
    "count": 6,
    "items": [
      { "name": "{argument name=\"goods 1\" default=\"swaying jellyfish lamp\"}", "description": "small translucent jellyfish-shaped lamp on a white base, glowing softly in pale blue-lavender" },
      { "name": "{argument name=\"goods 2\" default=\"jellyfish dream-bed linen\"}", "description": "plush pastel-lavender bed with fluffy comforter and pillows, dreamy cozy bedroom styling" },
      { "name": "{argument name=\"goods 3\" default=\"jellyfish shell mirror\"}", "description": "small tabletop mirror with a puffy shell-like pastel-lilac frame and rounded base" },
      { "name": "{argument name=\"goods 4\" default=\"jellyfish gradient mug\"}", "description": "ceramic mug with lavender-to-pink gradient and a simple jellyfish illustration" },
      { "name": "{argument name=\"goods 5\" default=\"jellyfish heart-flutter storage box\"}", "description": "pastel storage box holding cosmetics and small bottles, decorated with a jellyfish emblem" },
      { "name": "{argument name=\"goods 6\" default=\"jellyfish fluffy mat\"}", "description": "small fluffy cloud-like or jellyfish-like mat in pale lavender and white" }
    ]
  },
  "text_elements": {
    "main_title": "{argument name=\"headline text\" default=\"Kurage-chan's Room Items\"}",
    "tagline": "{argument name=\"tagline\" default=\"Welcome to my fluffy, sweet, slightly dreamlike room ♡\"}",
    "concept_points": {
      "count": 3,
      "items": [
        "{argument name=\"concept 1\" default=\"Colors unified in white and lavender!\"}",
        "{argument name=\"concept 2\" default=\"into a soft space that gathers light\"}",
        "{argument name=\"concept 3\" default=\"I treasure a space where I can be myself, surrounded by friendly things ♡\"}"
      ]
    },
    "product_blurbs": "each product has a short handwritten description in a cute casual font beside or below the image"
  },
  "composition": "the poster is left-heavy with product cards and text, while the character portrait occupies the lower right third, slightly overlapping the layout",
  "color_palette": ["white", "pastel lavender", "soft lilac", "pale gray-violet", "touches of pastel blue-pink gradient"],
  "constraints": {
    "must_keep": [
      "6 products in a unified style (same color family + similar texture tendency)",
      "the character appears in a fixed position without overpowering the subject",
      "overall like a refined catalog shareable on SNS"
    ],
    "avoid": [
      "products stacked in a disorderly way with no grid",
      "too many font kinds (Japanese handwriting + one title font is enough)",
      "drawing the character too large so it takes over"
    ]
  }
}
```

### When to choose this variant

- The project is a "what's in my room" / "IP matching goods" type of project
- Emphasis on atmosphere / lifestyle over commerce / debut
- Suited to SNS sharing; no logo system / packaging mockup needed

## Main template 3: minimal version (character + 4-6 pieces of merch + logo)

For scenarios with limited resources that only need a single IP launch announcement.

📝 Prompt

```json
{
  "type": "minimal character merch announcement",
  "sections": [
    "top: large main logo + character close-up",
    "middle: 4-6 merchandise items in a grid",
    "bottom: SNS handle + release date + 1 line tagline"
  ],
  "vibe": "{argument name=\"vibe\" default=\"clean, premium, focus on products\"}",
  "merch_count": 6,
  "must_keep": ["unified product photography texture", "logo and SNS handle spelling consistent"]
}
```

### When to choose this variant

- No time for 6-8 sections
- Only want to emphasize "character + merchandise + launch time"
- Want a "clean minimal" style rather than an "information explosion" style

## Things to avoid

- ❌ Changing the character's hair style / colors / outfit base across sections -> the image immediately no longer looks like "the same IP"
- ❌ Drawing the 6 products as copies of the same item -> there must be differences in material / shape / use
- ❌ Inconsistent logo fonts between the header and web banner
- ❌ The SNS profile follow button clashing with the character IP primary color
- ❌ Perspective errors in merchandise mockups (e.g. mug ellipse flattened, T-shirt folds unnatural)
- ❌ The packaging mockup "transparent window" drawn as a plain paste-on rather than real refraction
- ❌ ≥5 primary tones in the whole image -> IP consistency is lost; keep to 2-3 primary colors + 1-2 accents
