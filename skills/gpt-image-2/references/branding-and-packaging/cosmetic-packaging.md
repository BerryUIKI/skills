# Cosmetic / Skincare Packaging Template

This file generates packaging design visuals for "cosmetic / skincare bottles, boxes, and sets":

- Single-bottle skincare packaging design
- Cosmetic series set packaging
- Gift box packaging
- Beauty e-commerce main image (with packaging)

Characteristics:

- Emphasizes bottle form + label + material
- Emphasizes material texture (glass / frosted / metal cap)
- Usually includes brand name + product name + volume
- Restrained palette, premium feel
- Single bottle or series display

## Applicable scope

- Skincare / cosmetic packaging design
- Beauty gift box
- Beauty e-commerce main image

## When to use

- The user mentions "skincare / cosmetics / packaging design / bottle"
- The user wants a product packaging visual

Do not use:

- Food / beverage label (use `beverage-label-design.md`)
- Gift box photography (use `product-visuals/packaging-showcase.md`)
- Single-product white-background image (use `product-visuals/white-background-product.md`)

## Priority order for asking about missing information

1. Brand name + style positioning (premium / minimal / literary / Y2K)
2. Product type (serum / cream / cleanser / perfume)
3. Bottle material (glass / frosted glass / PETG / ceramic)
4. 1-2 primary colors
5. Single product / set
6. Volume

## Main template: single-bottle skincare serum packaging design

📖 Description

One whole image: the subject is a skincare serum bottle + outer box, on a clean scene background.

📝 Prompt

```json
{
  "type": "Skincare serum single-bottle packaging design",
  "goal": "Generate a cosmetic packaging visual usable as a product launch main image / packaging proposal / e-commerce main image",
  "brand": {
    "name": "{argument name=\"brand name\" default=\"LUMEN\"}",
    "positioning": "{argument name=\"positioning\" default=\"scientific skincare + minimal\"}"
  },
  "product": {
    "name": "{argument name=\"product name\" default=\"Photon Repair Serum\"}",
    "subtitle": "{argument name=\"product subtitle\" default=\"PHOTON REPAIR SERUM\"}",
    "volume": "{argument name=\"volume\" default=\"30ml\"}",
    "form": "{argument name=\"bottle form\" default=\"cylindrical glass bottle + dropper\"}",
    "key_ingredient": "{argument name=\"ingredient\" default=\"5% niacinamide\"}"
  },
  "design": {
    "bottle_material": "{argument name=\"bottle material\" default=\"frosted transparent glass\"}",
    "label_material": "{argument name=\"label material\" default=\"matte sticker + silver-foil lettering\"}",
    "primary_color": "{argument name=\"primary color\" default=\"#0F4C81 deep blue\"}",
    "accent_color": "{argument name=\"accent color\" default=\"matte silver\"}",
    "typography": "{argument name=\"typography\" default=\"modern sans + small-size Chinese type\"}"
  },
  "outer_box": {
    "enabled": "{argument name=\"outer box\" default=\"true\"}",
    "shape": "{argument name=\"box shape\" default=\"rigid cardboard cube box\"}",
    "finish": "{argument name=\"box finish\" default=\"matte paper + silver-foil logo\"}"
  },
  "scene": {
    "background": "{argument name=\"background\" default=\"off-white silk + soft light\"}",
    "props": "{argument name=\"props\" default=\"one transparent acrylic panel + a few water droplets\"}",
    "lighting": "{argument name=\"lighting\" default=\"premium soft light + top key light\"}"
  },
  "format": {
    "aspect_ratio": "{argument name=\"aspect ratio\" default=\"4:5\"}",
    "composition": "bottle main subject centered slightly right + outer box behind"
  },
  "constraints": {
    "must_keep": [
      "realistic bottle material texture (glass should show reflection and refraction)",
      "clear readable label font",
      "overall palette ≤ 3 colors",
      "premium, restrained"
    ],
    "avoid": [
      "more than 2 label fonts",
      "background bright enough to overpower the product",
      "distorted bottle proportions",
      "cheap plastic feel (unless intentional)"
    ]
  }
}
```

### Parameter strategy

- Ask-first: brand name, product type, bottle form
- Defaultable: material, palette, outer box, scene
- Randomizable: prop details

### Auto-fill strategy

- When the user gives brand positioning + product type: automatically expand bottle / label / palette / scene
- Premium = black-gold / minimal = white-blue / literary = beige wood / Y2K = high saturation
- Default 4:5 portrait

## Variant 1: cosmetic series set

📝 Prompt

```json
{
  "type": "Cosmetic series set",
  "product": {
    "form": "5-piece set (cleanser + toner + serum + cream + sunscreen)"
  },
  "design": {
    "consistency_rule": "the 5 packages follow a strictly unified system: same bottle proportions + same fonts + same palette"
  },
  "scene": {
    "composition": "5 pieces lined up by height + centered"
  },
  "constraints": {
    "must_feel": "set-grade + series recognizability"
  }
}
```

## Variant 2: gift box

📝 Prompt

```json
{
  "type": "Cosmetic gift box",
  "outer_box": {
    "enabled": true,
    "shape": "shallow rectangular gift box (half open)",
    "finish": "velvet wrapping + gold-foil logo + ribbon"
  },
  "scene": {
    "background": "dark background + spotlight"
  },
  "constraints": {
    "must_feel": "holiday / gift-grade"
  }
}
```

## Variant 3: auto-fill mode

📝 Prompt

```json
{
  "type": "Cosmetic packaging auto-fill",
  "mode": "auto-fill",
  "rule": "Given brand + product type + style positioning, decide bottle / label / outer box / scene automatically",
  "constraints": {
    "must_feel": "ready for a product launch event"
  }
}
```

## Things to avoid

- Too large a size difference between product name and volume
- More than 2 label fonts
- Distorted bottle proportions
- Background bright enough to overpower the product
- Brand logo in an inconspicuous position
- A "premium-positioned" product with cheap materials
