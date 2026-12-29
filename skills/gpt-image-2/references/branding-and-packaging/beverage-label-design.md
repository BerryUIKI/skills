# Beverage / Food Label Design Template

This file generates "label + packaging design" visuals for beverage bottles / food jars / condiment bottles:

- Beverage bottle label design
- Food can label
- Condiment bottle label
- Chinese / Japanese / Western styles of all kinds
- Mixed single-product photography + label design

Characteristics:

- Emphasizes label information (brand name + product name + volume + nutrition label)
- Refined label typography / layout
- Usually includes illustration / graphic elements
- Packaging shot combined with environment
- Emphasizes product tone (healthy / premium / vintage / guochao Chinese trend)

## Applicable scope

- Beverage / food label design
- Condiment packaging
- Guochao / vintage-style beverages

## When to use

- The user mentions "beverage / food / label design / canned / bottled"
- The user wants a complete "packaging + label" design

Do not use:

- Cosmetic packaging (use `cosmetic-packaging.md`)
- Gift box photography (use `product-visuals/packaging-showcase.md`)
- General brand board (use `brand-identity-board.md`)

## Priority order for asking about missing information

1. Brand name + category (tea / coffee / juice / condiment)
2. Style tone (guochao / Japanese / Western modern / vintage)
3. Bottle / can form
4. 1-2 primary colors
5. Whether illustration / graphics are needed
6. Whether nutrition labels / warnings are needed

## Main template: guochao-style beverage label design

📖 Description

One whole image: the subject is a beverage bottle + label design, on an Eastern-style scene background.

📝 Prompt

```json
{
  "type": "Guochao-style beverage bottle label design",
  "goal": "Generate a beverage bottle + label visual usable as a product launch / e-commerce main image",
  "brand": {
    "name": "{argument name=\"brand name\" default=\"Dongfeng Tea House\"}",
    "positioning": "{argument name=\"positioning\" default=\"guochao + modern\"}",
    "product_name": "{argument name=\"product name\" default=\"Morning Oolong\"}",
    "product_subtitle": "{argument name=\"product subtitle\" default=\"OOLONG MORNING\"}",
    "volume": "{argument name=\"volume\" default=\"330ml\"}"
  },
  "bottle": {
    "form": "{argument name=\"bottle form\" default=\"short stout glass bottle + metal cap\"}",
    "material": "{argument name=\"material\" default=\"transparent glass, tea liquor visible\"}"
  },
  "label_design": {
    "style": "{argument name=\"label style\" default=\"ink-wash + gongbi + negative space\"}",
    "primary_color": "{argument name=\"primary color\" default=\"ink green + gold\"}",
    "background_color": "{argument name=\"label bg\" default=\"off-white\"}",
    "illustration": "{argument name=\"illustration\" default=\"gongbi tea hills + distant mountains\"}",
    "typography": "{argument name=\"typography\" default=\"Song-style serif title + English sans\"}",
    "info_strip_bottom": "nutrition facts + volume + ingredients list (small text)"
  },
  "scene": {
    "background": "{argument name=\"background\" default=\"bamboo mat + tea bowl + one green leaf\"}",
    "lighting": "{argument name=\"lighting\" default=\"natural soft light\"}"
  },
  "format": {
    "aspect_ratio": "{argument name=\"aspect ratio\" default=\"4:5\"}",
    "composition": "bottle centered + slightly tilted + label clearly facing the camera"
  },
  "constraints": {
    "must_keep": [
      "unified label style (do not mix ink-wash with American comics)",
      "≤ 2 label fonts",
      "nutrition label / ingredients list readable but not overpowering",
      "realistic bottle material"
    ],
    "avoid": [
      "overcrowded label design",
      "illustration style clashing with text style",
      "background color bright enough to overpower the illustration",
      "typos"
    ]
  }
}
```

### Parameter strategy

- Ask-first: brand name, category, style
- Defaultable: bottle, label, scene
- Randomizable: prop details

### Auto-fill strategy

- When the user gives a "guochao / Japanese / Western modern / vintage" style: decide label illustration + palette + fonts automatically
- Default 4:5 portrait
- Default small-text nutrition label included

## Variant 1: Japanese craft-style condiment bottle

📝 Prompt

```json
{
  "type": "Japanese craft-style condiment bottle",
  "brand": {
    "product_name": "{argument name=\"product\" default=\"Whole Soy Soy Sauce\"}"
  },
  "bottle": {
    "form": "vintage short bottle + wooden stopper"
  },
  "label_design": {
    "style": "Japanese craft + handwritten calligraphy + beige washi paper",
    "primary_color": "dark brown + vermilion seal"
  },
  "scene": {
    "background": "raw wood table + bamboo basket"
  },
  "constraints": {
    "must_feel": "traditional craftsmanship feel"
  }
}
```

## Variant 2: Western modern juice

📝 Prompt

```json
{
  "type": "Western modern juice bottle",
  "brand": {
    "product_name": "COLD-PRESS ORANGE",
    "volume": "350ml"
  },
  "bottle": {
    "form": "tall slim transparent PET bottle"
  },
  "label_design": {
    "style": "modern minimal + large color block + clear nutrition label",
    "primary_color": "bright orange + white"
  },
  "scene": {
    "background": "white acrylic table + halved orange"
  },
  "constraints": {
    "must_feel": "healthy + modern + retail-friendly"
  }
}
```

## Variant 3: auto-fill mode

📝 Prompt

```json
{
  "type": "Beverage / food label auto-fill",
  "mode": "auto-fill",
  "rule": "Given brand + category + style, decide bottle / label / illustration / scene automatically",
  "constraints": {
    "must_feel": "ready to send to the printer"
  }
}
```

## Things to avoid

- Mixing styles (guochao and American comics in the same frame)
- More than 2 label fonts
- Missing nutrition labels / ingredients list (unless it is a mockup)
- Distorted bottle proportions
- Illustration overpowering the brand name to the point it is unrecognizable
- Background color so saturated it overpowers the product
