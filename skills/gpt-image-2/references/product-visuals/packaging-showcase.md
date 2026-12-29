# Packaging Showcase Template

This file is used to generate showcase images where "the product packaging itself" is the visual subject:

- Gift box packaging + contents
- Single product outer box + angle combinations
- Series product packaging collection
- Limited-edition gift box teardown visual
- Set contents arranged for opening

How it differs from the "brand packaging system" templates under `branding-and-packaging/`:

- This template: single product / single gift box as the visual center, focus on the "ready-to-use" product image
- branding-and-packaging: leans toward "brand packaging design system" visuals, may include multiple SKUs, spec pages

How it differs from `white-background-product.md`:

- White-background main image: the single product itself
- Packaging showcase: box + bottles / cards / manuals / souvenirs after opening

## Applicable Scenarios

- Gift box showcase
- Limited-edition set promotional image
- Holiday promotion main image
- Beauty set / food gift pack / digital set
- Contents arrangement image
- Holiday gift box main image

## When to Use

- The user mentions "gift box / set / packaging / unboxing image / set box main image"
- The outer box + contents should be shown together
- The packaging design itself should be highlighted

Do not use:

- The user only wants a single-product white-background main image (use `white-background-product.md`)
- The user wants a scene-based image (use `lifestyle-product-scene.md`)
- The user wants an exploded view (use `exploded-view-poster.md`)

## Priority Order for Asking for Missing Information

1. Package type: paper box / tin box / wooden box / cloth bag / gift box / simple box
2. Contents: how many, what each is
3. Brand name / series name
4. Style: premium minimal / festive / light-luxury vintage / cute playful / guochao Oriental
5. Main color + secondary color
6. Whether to show the opened state

## Main Template: Gift Box Open + Contents Showcase

📖 Description

The subject is an opened gift box, contents arranged in order inside or beside the box, against a clean surface in the same color tone.

📝 Prompt

```json
{
  "type": "Gift box packaging showcase",
  "goal": "Generate a gift box showcase combining product introduction and holiday spirit, including outer box + contents + brand information layer",
  "package": {
    "type": "{argument name=\"package type\" default=\"rigid paper gift box, open state\"}",
    "shape": "{argument name=\"package shape\" default=\"rectangular\"}",
    "exterior_color": "{argument name=\"exterior color\" default=\"deep green + gold-foil logo\"}",
    "interior_color": "{argument name=\"interior color\" default=\"cream-white velvet lining\"}",
    "logo": "{argument name=\"package logo\" default=\"gold brand wordmark\"}",
    "ribbon": "{argument name=\"ribbon\" default=\"deep green ribbon\"}"
  },
  "contents": {
    "count": "{argument name=\"content count\" default=\"4\"}",
    "items": [
      "{argument name=\"content item 1\" default=\"main product glass bottle\"}",
      "{argument name=\"content item 2\" default=\"sample sachets x 2\"}",
      "{argument name=\"content item 3\" default=\"brand card + usage instructions\"}",
      "{argument name=\"content item 4\" default=\"metal spoon / accessory\"}"
    ],
    "arrangement": "{argument name=\"content arrangement\" default=\"contents symmetrically arranged inside the box, main product slightly forward and emphasized\"}"
  },
  "scene": {
    "background_surface": "{argument name=\"background surface\" default=\"cream-white matte stone surface\"}",
    "background_color_tone": "{argument name=\"background tone\" default=\"off-white + deep green accents\"}",
    "extra_decorations": [
      "{argument name=\"deco 1\" default=\"scattered small plant leaves\"}",
      "{argument name=\"deco 2\" default=\"none\"}"
    ]
  },
  "lighting": {
    "key_light": "{argument name=\"key light\" default=\"45° top soft light\"}",
    "fill_light": "{argument name=\"fill light\" default=\"even ambient fill\"}"
  },
  "text_overlay": {
    "enabled": "{argument name=\"text overlay enabled\" default=\"true\"}",
    "brand": "{argument name=\"brand name\" default=\"NORINE\"}",
    "headline": "{argument name=\"headline\" default=\"A gift for the days that matter\"}",
    "subline": "{argument name=\"subline\" default=\"Limited Edition · 2026 Holiday\"}",
    "position": "top-left or top-right of the frame, clean typography"
  },
  "style": {
    "rendering": "high-resolution commercial product photography, realistic content texture, packaging material clearly recognizable",
    "consistency": "Unified palette and materials, restrained and uncluttered"
  },
  "constraints": {
    "must_keep": [
      "Outer box recognizable + logo legible",
      "Contents clearly countable",
      "Lid opening angle natural and comfortable",
      "Text position not competing with the subject"
    ],
    "avoid": [
      "Contents squeezed together and hard to distinguish",
      "Irregular box shape",
      "Light swallowing the gold-foil logo completely",
      "People / models / hands appearing"
    ]
  }
}
```

### Parameter Strategy

- Must ask: package type, content composition, brand name, main color
- Can default: ribbon, lining color, decoration
- Can randomize: small decorative items (within the palette)

### Auto-Completion Strategy

- Beauty gift box defaults: cream-white lining + gold logo + glass bottle as main product
- Holiday food gift box defaults: wooden box or kraft paper + red ribbon + multiple small sachet contents
- Digital gift box defaults: black rigid box + gray foam lining + main unit + accessories
- Slogan defaults to a "Limited Edition / Holiday / Anniversary" closing phrase

## Variant 1: Festive Holiday Gift Box

📝 Prompt

```json
{
  "type": "Festive holiday gift box showcase",
  "package": {
    "type": "rigid paper gift box, open state",
    "exterior_color": "{argument name=\"exterior color\" default=\"Chinese red + gold foil\"}",
    "interior_color": "gold velvet lining",
    "ribbon": "gold bow"
  },
  "contents": {
    "items": [
      "{argument name=\"content 1\" default=\"red gift bags x 2\"}",
      "{argument name=\"content 2\" default=\"main gift (food / tea / craft)\"}",
      "{argument name=\"content 3\" default=\"blessing greeting card\"}"
    ]
  },
  "scene": {
    "background_surface": "glossy gold or deep red velvet",
    "extra_decorations": ["scattered gold beads", "plum blossom branch accents"]
  },
  "constraints": {
    "must_feel": "Festive solemnity, Oriental celebration"
  }
}
```

## Variant 2: Minimal Light-Luxury Gift Box

📝 Prompt

```json
{
  "type": "Minimal light-luxury gift box showcase",
  "package": {
    "type": "matte rigid paper gift box",
    "exterior_color": "cream white + thin gray line",
    "interior_color": "dark gray velvet",
    "logo": "debossed brand wordmark + minimal gold foil"
  },
  "contents": {
    "items": [
      "{argument name=\"content 1\" default=\"main glass bottle\"}",
      "{argument name=\"content 2\" default=\"accessory / info card\"}"
    ]
  },
  "scene": {
    "background_surface": "warm gray matte stone slab",
    "extra_decorations": []
  },
  "constraints": {
    "must_feel": "Restrained, dignified"
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "Packaging showcase auto-completion template",
  "mode": "auto-fill",
  "rule": "The user gives category and brand; package type, content composition, palette, and decoration are decided automatically, but the packaging must remain the visual center",
  "constraints": {
    "must_feel": "Ready to use as a brand website or e-commerce page hero"
  }
}
```

## Pitfalls to Avoid

- Over 6 contents starts to look cluttered; 3-5 recommended
- Do not stuff all contents back into the box; at least one half-exposed or placed forward
- Do not use a strong reflective metal surface as background (it makes the foil logo hard to read)
- Do not pack in logos other than the brand
- Do not let the gift box look cheap, like an opened shipping carton
- Do not use an overly saturated colored background that distorts the box's colors
