# Stylized Selfie / Persona Transfer Template

This file generates persona visuals that "transform the person into a specific style based on one reference image (user selfie / public photo)":

- Cosplay selfie style
- Gothic / vintage film / street / graffiti style persona
- Idol portrait / Polaroid style
- Outdoor activity contextual photo (comic convention, basketball court, coffee shop)
- Celebrity / character style transfer

Characteristics:

- Must preserve facial identity based on the reference image (REFERENCE_0)
- Only modify style / makeup / clothing / scene atmosphere
- Single-image output (not a grid / not a sheet)
- Output looks like "another version of you"

## Applicable scope

- Converting a selfie to a certain character / style
- One-click cosplay of any character
- Switching makeup + clothing + scene atmosphere together

## When to use

- The user provides a selfie and wants to transfer its style
- The user describes themselves + the desired style and asks us to generate
- The user wants "my look but in style X"

Do not use:

- Multi-version grid (use `character-grid-portrait.md`)
- Standard professional avatar (use `portraits-and-characters/professional-portrait.md`)
- Founder editorial portrait (use `portraits-and-characters/founder-portrait.md`)
- VTuber / 2D character (use `portraits-and-characters/virtual-host.md`)

## Priority order for asking about missing information

1. Is a reference image (REFERENCE_0) provided? If not, a text description of the person is needed
2. Desired style theme (cosplay / gothic / film / street / idol / celebrity style)
3. Range of clothing / makeup / hairstyle changes
4. Scene background (keep original / new scene)
5. Aspect ratio

## Main template: style-transfer selfie (based on REFERENCE_0)

📖 Description

Preserve the reference person's identity and basic pose, switching the overall style to the specified theme.

📝 Prompt

```text
Based on the person in REFERENCE_0, preserve their face shape, facial proportions, skin tone, and basic pose, and convert the overall style to {argument name="target style" default="traditional goth style"}:
- Hair: {argument name="hair description" default="short black hair + thick blunt bangs"}
- Makeup: {argument name="makeup description" default="dark smoky eye makeup + matte black lips"}
- Outfit: {argument name="outfit description" default="black leather top + silver cross necklace + layered stacking"}
- Accessories: {argument name="accessories" default="nose ring, 2 stud earrings, silver rings"}
- Scene: {argument name="scene description" default="keep the original background"}
- Lighting: {argument name="lighting" default="dramatic side light, high contrast"}

Output style: {argument name="rendering" default="high-resolution realistic photography"}, single portrait image.

Constraints:
- Do not alter the person's identity (face shape and facial proportions must remain recognizable)
- Do not alter gender, age range, or ethnicity
- Makeup may be heavy but not artificial; keep skin texture
- Outfit style unified, not mixed and matched
```

### Parameter strategy

- Ask-first: reference image, target style
- Defaultable: hairstyle, makeup, clothing, accessories
- Randomizable: background details, specific accessory design

### Auto-fill strategy

- When the user gives only one style keyword: automatically expand the four-piece set of hairstyle + makeup + clothing + accessories
- Without a reference image, ask the user to provide one first, or fall back to a pure text description
- Default to keeping the original background unless the style strongly requires a scene change

## Variant 1: cosplay selfie (comic convention / role play)

📝 Prompt

```text
Based on the person in REFERENCE_0 (if no reference image, describe according to {argument name="subject self description" default="young East Asian woman, natural smile"}), convert them into a cosplay selfie of {argument name="character" default="Raiden Shogun from Genshin Impact"},
shooting scene: {argument name="event location" default="Shanghai comic convention venue"};
preserve the person's own facial features so it reads as "them cosplaying this character";
render as a mobile selfie style + on-site atmosphere + natural light.
```

## Variant 2: vintage film / vintage 35mm flash portrait

📝 Prompt

```text
Based on the person in REFERENCE_0, reshoot them as a vintage 35mm flash film portrait:
- Hard shadows from direct flash
- Grainy film texture
- 1990s warm-yellow color cast
- Scene: {argument name="vintage scene" default="street-side billiard room"}
- Natural expression, not deliberately posed
Preserve the original person's identity.
```

## Variant 3: idol portrait / Polaroid collection (single Polaroid form)

📝 Prompt

```text
Based on the person in REFERENCE_0, generate a Polaroid photo:
- Polaroid border (thick white edge, blank area at the bottom for a handwritten label)
- Person centered in frame
- Style: {argument name="polaroid mood" default="Japanese-idol, pure and clean"}
- One handwritten sentence at the Polaroid bottom: '{argument name="caption" default="2026.4.24 weekend"}'
- Overall grain + slight overexposure
```

## Variant 4: auto-fill mode

📝 Prompt

```text
Based on the person in REFERENCE_0, automatically decide the most suitable "premium stylized persona" to convert them into:
- Automatically judge the style theme suited to the person's bearing
- Automatically expand hairstyle / makeup / clothing / scene / lighting
- Do not alter the person's identity features
- Output a single image
```

## Things to avoid

- Altering facial proportions (the most common failure: face swap)
- Altering gender / ethnic features
- Makeup so heavy it becomes "filtered fake skin"
- Changing the background away from the theme
- Pretending to be based on a reference image when there is none (fall back to text-description mode instead)
- Directly cosplaying a real existing copyrighted character name (describe the features rather than naming them)
