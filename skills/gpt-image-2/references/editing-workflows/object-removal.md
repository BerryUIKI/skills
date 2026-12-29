# Clutter Removal Workflow Template

This file covers editing tasks that "remove something from the image while keeping the rest of the frame":

- Remove passersby / onlookers
- Remove watermarks / logos (non-copyright scenarios only)
- Remove redundant props
- Remove stray lines / cables
- Remove blemishes from the frame

Characteristics:

- No replacement with a new object is needed
- The removed region must be filled in naturally
- Coordinate with a mask when necessary
- Must not affect the subject

## Applicable scope

- Single clutter removal
- Multi clutter removal
- Large-area removal (cables / wires)
- Local blemish removal

## When to use

- The user provides the original image (REFERENCE_0) + something to remove
- The user wants a cleaner frame

Do not use:

- Replacing with a new object (use `local-object-replacement.md`)
- Swapping the whole background (use `background-replacement.md`)

## Priority order for asking about missing information

1. Object to remove
2. Whether a mask is provided
3. What the removed region should be filled with after removal (background continuation / clean solid base)
4. Whether shadows / reflections are affected

## Main template: single clutter removal

📖 Description

Precisely remove one object; fill the original region naturally with the surrounding environment.

📝 Prompt

```text
Based on REFERENCE_0, remove {argument name="object to remove" default="the passerby in the background"} from the frame.
The removed region should continue naturally with the surrounding environment ({argument name="fill description" default="the street ground, wall, and distant buildings"}) so it looks as if it never existed;
preserve the subject, lighting direction, shadows, and composition;
do not modify other people, objects, or text.
```

### Parameter strategy

- Ask-first: object to remove, fill type
- Defaultable: keep the subject
- Randomizable: inpainting details

### Auto-fill strategy

- Default infer the fill from the surrounding environment
- Default preserve all shadow directions

## Variant 1: masked removal

📝 Prompt

```text
Based on REFERENCE_0, use the region marked in REFERENCE_1 (mask) as the removal region; replace that region's content naturally with a continuation of the surrounding environment;
modify only the masked region; preserve everything outside the mask pixel-perfectly;
do not leave recognizable seams or texture jumps in the filled region.
```

## Variant 2: batch removal (e.g. cables / onlookers)

📝 Prompt

```text
Based on REFERENCE_0, remove all {argument name="objects to remove" default="power lines in the sky / passersby on the street"} from the frame.
The removed regions should continue naturally with the corresponding background (sky / ground / buildings);
preserve the subject, lighting, shadows, and composition.
```

## Variant 3: auto-fill mode

📝 Prompt

```text
Based on REFERENCE_0, automatically identify and remove clutter that distracts from the subject (e.g. passersby, cables, bottles and jars, water stains);
preserve the subject and composition; fill the background naturally.
```

## Things to avoid

- Removing the subject along with it
- Changing the lighting direction (shadows must be preserved after removal)
- Leaving the filled region with a "smear / repeated texture" feel
- Without a mask, tell the user only best-effort results are possible (the result may differ slightly)
- Do not remove copyright-protected logos / watermarks (unless the user is the lawful owner)
