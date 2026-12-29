# Portrait Local Edit Workflow Template

This file covers editing tasks that "make local modifications to a portrait image":

- Modify hairstyle / hair color
- Modify clothing color / style
- Modify glasses / accessories
- Modify makeup
- Modify expression (mild)

Characteristics:

- The person's identity must be preserved (face shape / facial proportions)
- Local modifications only
- Coordinate with a mask when necessary
- The scene is not modified

## Applicable scope

- Portrait local edits
- Clothing / accessory edits
- Makeup edits
- Hairstyle / hair color edits

## When to use

- The user provides a portrait + wants to modify one local area
- The user wants to keep the "same person" feel

Do not use:

- Swapping the whole background (use `background-replacement.md`)
- Replacing with another object / item (use `local-object-replacement.md`)
- Deleting something (use `object-removal.md`)

## Priority order for asking about missing information

1. Area to modify (hairstyle / clothing / makeup / accessory)
2. Description of the desired result after modification
3. Whether a mask is provided
4. Whether to preserve expression / pose
5. Whether to adjust the lighting

## Main template: hairstyle / hair color edit

📖 Description

Preserve the person's identity and composition; modify only the hairstyle / hair color.

📝 Prompt

```text
Based on REFERENCE_0, preserve the person's face shape, facial proportions, skin tone, expression, pose, clothing, and background, and modify only the hairstyle / hair color to:
{argument name="new hair description" default="shoulder-length short hair + natural black + slight soft waves"}.
The new hairstyle's shadows, reflections, and hairline must be consistent with the original lighting direction;
do not modify identity features (eye shape, mouth shape, nose, ears);
do not modify the background.
```

### Parameter strategy

- Ask-first: area to modify, desired result
- Defaultable: preserve identity, preserve background, preserve lighting
- Randomizable: hair strand details

### Auto-fill strategy

- Default preserve the person's identity
- Default preserve composition and lighting
- Default make local modifications only, leaving everything else untouched

## Variant 1: clothing edit

📝 Prompt

```text
Based on REFERENCE_0, preserve the person's face, hairstyle, pose, expression, and background, and modify only the clothing to:
{argument name="new outfit description" default="beige long-sleeve shirt + khaki blazer"};
the new clothing's folds and shadows must be consistent with the original lighting direction;
do not modify identity features;
do not modify the background.
```

## Variant 2: makeup edit

📝 Prompt

```text
Based on REFERENCE_0, preserve the person's identity and composition, and modify only the makeup to:
{argument name="new makeup description" default="matte nude lip + brown-toned eyeshadow + natural blush"};
preserve skin tone, skin texture details, and facial feature shapes;
do not let the makeup look too heavy or mismatched with the skin tone;
do not modify the background.
```

## Variant 3: accessory edit / addition

📝 Prompt

```text
Based on REFERENCE_0, preserve the person's identity and composition, and add / modify the accessory to:
{argument name="accessory description" default="a pair of thin metal-rimmed round glasses"};
the accessory's angle and shadows must be consistent with the original lighting direction;
do not modify other body parts;
do not modify the background.
```

## Variant 4: auto-fill mode

📝 Prompt

```text
Based on REFERENCE_0, give the person a mild style upgrade (any one of hairstyle / makeup / clothing); automatically judge the most currently mismatched area and fix it;
keep the person's identity unchanged;
keep the background unchanged.
```

## Things to avoid

- Modifying facial features to the point of a face swap
- Modified local area's lighting direction inconsistent with the original image
- Casually modifying the background and skin tone along the way
- Makeup heavy enough to look like "filter fake skin"
- Without a mask, tell the user the result may deviate slightly
- Do not modify gender / racial features unless the user requests it
