# Local Object Replacement Workflow Template

This file covers editing tasks that "replace one object in the original image with another":

- Replace the coffee cup in the image with a thermos
- Replace the person's T-shirt with a hoodie
- Replace the car logo with another brand
- Swap the pet from a cat to a dog
- Replace something in the background with another object

Characteristics:

- Most of the subject is retained
- Only a precise local replacement
- Surrounding lighting / shadows need to adapt
- Coordinate with a mask when necessary

## Applicable scope

- Single-object replacement
- Multi-object replacement
- Precise replacement with a mask

## When to use

- The user provides the original image (REFERENCE_0) + something to swap
- The user wants everything else untouched except the replaced object

Do not use:

- Swapping the whole background (use `background-replacement.md`)
- Only deleting something (use `object-removal.md`)
- Product / portrait retouching (use `product-retouching.md` / `portrait-local-edit.md`)

## Priority order for asking about missing information

1. The object to replace in the original image
2. What to replace it with
3. Whether a mask is provided
4. Whether shadows / reflections need regenerating after replacement
5. Whether to preserve the replaced object's size / position

## Main template: single-object replacement

📖 Description

Precisely replace one object; keep the rest of the frame as much as possible.

📝 Prompt

```text
Based on REFERENCE_0, replace {argument name="original object" default="the white ceramic coffee cup on the table"} with {argument name="replacement object" default="a same-sized stainless steel thermos, matte silver, with the simple brand word 'AURORA' on the body"}.
Preserve the position, lighting, shadows, and composition of every other element in the original image; modify only the replaced object itself.
Regenerate shadows, reflections, and material for the new object consistent with the original lighting direction.
Do not change the other people, table, or background.
```

### Parameter strategy

- Ask-first: original object, replacement object
- Defaultable: whether shadows need regenerating
- Randomizable: secondary details of the replacement object

### Auto-fill strategy

- Default preserve the original object's size and position
- Default regenerate shadows
- When the material is unspecified by the user, choose by reasonable analogy

## Variant 1: precise replacement with a mask

📝 Prompt

```text
Based on REFERENCE_0, using the region marked in REFERENCE_1 (mask), precisely replace {argument name="object to replace" default="the person's white T-shirt"} with {argument name="new object" default="a dark blue long-sleeve hoodie printed with 'AURORA' on the chest"}.
Modify only the masked region; every other region must be preserved pixel-perfectly;
generate folds and shadows for the new clothing consistent with the original lighting;
keep the person's body shape and pose completely unchanged.
```

## Variant 2: batch object replacement

📝 Prompt

```text
Based on REFERENCE_0, replace all {argument name="original objects" default="wooden chairs"} in the frame with {argument name="replacement objects" default="beige plastic chairs"}.
Keep each chair's position, angle, and placement unchanged;
generate shadows for the new chairs consistent with the original lighting direction;
do not modify the tables, walls, lamps, or people.
```

## Variant 3: auto-fill mode

📝 Prompt

```text
Based on REFERENCE_0, replace {argument name="object" default="the main foreground object"} with a same-function version in a more modern visual style; decide the material and palette automatically, but keep the position and size consistent.
```

## Things to avoid

- Changing the original object's position / proportions after replacement (unless the user allows)
- Replacement object lighting direction inconsistent with the original image
- Casually modifying other unrelated elements
- Replacement object material looking "pasted on"
- Without a mask, pretending the replacement is precise (note that edges may shift slightly)
