# Product Retouching Workflow Template

This file covers editing tasks that "retouch the product on top of the original image":

- Improve product image texture
- Repair blemishes / scratches
- Adjust gloss / reflections
- Enhance label / sharpen text
- Reorganize shadows / reflections

Characteristics:

- The subject (product) is retained
- The focus is "texture upgrade", not "replacement"
- No forced background swap
- Product form and text are not modified

## Applicable scope

- Product image texture upgrade
- Blemish repair
- Lighting redo
- Label / text sharpening

## When to use

- The user provides the original image (REFERENCE_0) + wants the product to look more premium
- The user wants to keep the scene and only upgrade the texture

Do not use:

- Swapping the whole background (use `background-replacement.md`)
- Replacing the product with another product (use `local-object-replacement.md`)
- Regenerating a white-background main image (redraw with `product-visuals/white-background-product.md`)

## Priority order for asking about missing information

1. Original product description
2. Aspect to strengthen (texture / gloss / label / shadows)
3. Whether to remove blemishes
4. Whether to keep the background
5. Whether to output a before/after comparison

## Main template: product texture upgrade

📖 Description

Keep the original product and scene; upgrade only the product itself's texture (more translucent / glossier / clearer label / more premium).

📝 Prompt

```text
Based on REFERENCE_0, preserve the shape, proportions, label content, and scene background of {argument name="product" default="the white pump bottle"} in the frame, and upgrade the product itself's texture:
- improve the texture of {argument name="enhancement focus" default="the bottle's gloss and subtle reflections"};
- repair {argument name="defect to fix" default="the light scratches and dirty spots on the bottle"};
- make {argument name="label sharpening" default="the text and logo on the front label"} sharper and clearer;
- keep shadows and reflections consistent in direction with the original, but more refined;
- do not modify the product's color, text, or material type;
- do not replace the background.
Render style: {argument name="render style" default="high-end commercial product photography + magazine-grade retouching"}.
```

### Parameter strategy

- Ask-first: aspect to strengthen
- Defaultable: keep background, keep text, keep colors
- Randomizable: shadow softness

### Auto-fill strategy

- Default improve gloss + repair blemishes + sharpen label
- When intensity is unspecified, treat it as a "restrained upgrade"
- Do not touch the brand color

## Variant 1: label / text sharpening

📝 Prompt

```text
Based on REFERENCE_0, sharpen and clarify only the text on the product label in the frame:
- preserve all text content, letter spacing, and font;
- do not modify other parts of the bottle;
- do not modify the background.
```

## Variant 2: shadow / reflection redo

📝 Prompt

```text
Based on REFERENCE_0, keep the product itself, and regenerate a more refined {argument name="shadow type" default="soft bottom shadow + subtle reflection"}:
- shadow direction consistent with the original lighting;
- reflection strength restrained, not stealing attention;
- do not modify the product itself;
- do not modify the background.
```

## Variant 3: auto-fill mode

📝 Prompt

```text
Based on REFERENCE_0, give the product an overall texture upgrade; decide the upgrade focus automatically (gloss / label / shadows / edges);
keep the product's original identity, raising it by one grade overall.
```

## Things to avoid

- Modifying product text (especially the brand name)
- Gloss upgrade turning into a "plastic feel"
- Regenerating the background (unless the user allows)
- Shadow direction drifting
- Exaggerated color adjustments to the product
