# Background Replacement Workflow Template

This file covers editing tasks that "replace the background of an image with a new background", corresponding to the script `scripts/edit.js`.

Suited scenarios:

- Product image background swap (white background -> lifestyle scene / studio / outdoor)
- Portrait background swap (cluttered -> clean studio backdrop)
- Old photo background refresh
- Unifying background style across cross-category assets

## Applicable scope

- Single-subject image background swap
- Subject unchanged / only the background changes
- Subject edges clear / identifiable

## When to use

- The user provides the original image (REFERENCE_0) + one line like "switch to an XX background"
- The user wants the subject kept in place and only the background changed
- The user wants a unified background across multiple images

Do not use:

- The subject itself needs modification (use `local-object-replacement.md`)
- Only removing something (use `object-removal.md`)
- The product itself needs retouching (use `product-retouching.md`)

## Priority order for asking about missing information

1. Original image description / what the subject is
2. New background: scene / tone / lighting
3. Whether to keep the original lighting direction
4. Whether shadows / reflections need to be regenerated
5. Output aspect ratio (keep original / adjust)

## Main template: product image background swap

📖 Description

Input one subject image; output an image where the subject is retained and the background is swapped to the specified scene.

📝 Prompt

```text
Based on REFERENCE_0, preserve the form, proportions, label, and material of {argument name="subject" default="the white pump bottle in the center of the frame"}, and replace only the background with {argument name="new background" default="a wooden dressing table in morning sunlight, soft light coming in through the left window, the background slightly blurred, background elements include a glass of water, a few white petals, and a folded beige towel"}.
Regenerate shadows and reflections consistent with the new background so the subject looks truly present in the new scene.
Do not modify the subject's own colors, text, shape, or material.
Render style: {argument name="render style" default="high-resolution commercial photography, realistic grain, shallow depth of field, sharp subject, naturally blurred background"}.
Output aspect ratio: {argument name="aspect ratio" default="keep the original image proportions"}.
```

### Parameter strategy

- Ask-first: original subject, new background description
- Defaultable: render style, ratio
- Randomizable: small background prop details

### Auto-fill strategy

- Industry-based automatic background choice: cosmetics -> dressing table; food -> dining table; electronics -> minimalist desk
- Default keep the original aspect ratio
- Default regenerate shadows

## Variant 1: portrait studio backdrop swap

📝 Prompt

```text
Based on REFERENCE_0, preserve the pose, expression, clothing, and facial features of {argument name="subject" default="the person in the frame"}, and replace only the background with {argument name="studio backdrop" default="neutral gray backdrop paper"}.
Regenerate soft-light shadows consistent with the new background; do not change the person's appearance, skin tone, or clothing color.
Render style: {argument name="render style" default="studio portrait photography, soft light, natural skin texture"}.
```

## Variant 2: product image outdoor scene swap

📝 Prompt

```text
Based on REFERENCE_0, preserve {argument name="subject" default="the product in the center of the frame"}, and replace the background with {argument name="outdoor scene" default="a seaside wooden boardwalk, warm dusk light, blurred distant waves"}.
Keep all product labels and material details; regenerate shadows for the product consistent with the outdoor light direction.
Do not let the product color shift too strongly under the light (keep the brand color).
```

## Variant 3: auto-fill mode

📝 Prompt

```text
Based on REFERENCE_0, keep the subject; automatically choose the most fitting of three backgrounds - clean studio / natural scene / minimalist indoor - and replace the background with it.
Keep the original aspect ratio; regenerate natural shadows for the subject.
```

## Things to avoid

- Modifying the subject itself (unless the user allows)
- Lighting direction inconsistent with the subject's original illumination
- Too many background elements distracting attention
- Visible cutout artifacts along the subject edges
- Modifying text / labels on the subject
