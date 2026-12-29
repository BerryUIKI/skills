# Image and asset strategy

Images must serve the article, not decoration. Phase 2 writes the image strategy and per-image plan into the **Assets** section of `plan/plan.md` (see `plan-template.md`); **no separate `asset-plan.md` file is produced**.

## Orthogonal to Raw: the image strategy governs Image only, not Raw (iron rule)

**The image strategy = whether to use external `Image`, and which source to use. It is fully orthogonal to `Raw`, not an either/or:**

- **`Raw` always exists**: it is the default expressiveness layer of every article (arbitrary HTML / CSS / JS / React: interaction, custom layout and typography, animation, small tools, and SVG / canvas diagrams on demand); it is unaffected by the image strategy and never needs the user to "turn it on".
- **`Image` is an independent optional overlay**: whether to use it and which source to use are decided by the image strategy.
- Choosing `none` **does not mean** "replace Image with Raw" — it only means "no external images"; `Raw` is used as usual.

> Don't frame this as "Image vs Raw". The correct mental model: "Raw is always there; whether Image is used and from which source is explicitly chosen by the user at the Plan Checkpoint."

## Four source modes (Image only)

| Mode | Description | Suited to |
|---|---|---|
| `user-assets` | User provides screenshots / photos / charts / asset directory | Product articles, code review, real reports |
| `placeholders` | Placeholder images or image slots used first | User supplies assets later |
| `ai-generated` | AI generates image prompts per article and theme | Visual essays, concept explainers, cover images |
| `none` | No external images (Raw free layer / tables unaffected, used as usual) | tufte style, technical analysis, evidence-led articles |

**AI images are not generated proactively**: `ai-generated` must be explicitly chosen by the user. But even choosing `none` does not affect `Raw`.

## Asset Checkpoint required question (inside the Plan Checkpoint · the user must choose; no pass-by-default)

The image mode is a **required option** and may not be swept over with a default value. First state in one sentence that "Raw is used as usual", then have the user explicitly choose one of the four **Image** sources:

```text
Image mode (this item decides only whether to use an external Image; the Raw free layer — interaction / layout / animation / diagrams — is unaffected and used as usual).
Please choose one of the following four:
- none: no external images; rely on body + Raw + tables (recommended for technical / evidence-led articles).
- user-assets: you provide an asset directory or screenshots, and I layout from them.
- placeholders: placeholders first; I note in the Assets section of plan.md what each image should be replaced with.
- ai-generated: I draft image prompts first, and generate images only after your confirmation.
My recommendation: <strategy>, reason: <one sentence>. Do you confirm or switch to another?
```

## ai-generated prompt principles

When `ai-generated` is chosen, **do not casually generate images directly**; first list each image in the Assets section of `plan/plan.md`:
position · passage / argument it serves · purpose · theme style · composition · forbidden items · prompt · backup prompt.

Example:

```text
Image 01
Position: Hero background
Purpose: establish a "technical publication" character; does not explain a specific mechanism
Theme: press
Style: warm editorial still life, paper texture, low saturation
Forbidden: 3D icon, neon gradient, SaaS stock photo, smiling office people
Prompt: Warm editorial photograph of a desk with annotated technical notes,
printed code snippets, a graphite pencil, soft morning light, low saturation,
refined book-publishing mood, no screens, no logos.
```

## Image self-check (per image)

- Does it serve a specific position in the article? Does it match the media style of the selected theme `theme-profiles/<id>.md`?
- Is it not pure decoration? Does it not steal the body's show? Is it not redundant with what Raw expresses?
- Does it have a caption / source / alt text?

The image self-check is folded into the Plan self-check (one of the 5: "Raw / images have a purpose") — completed inline by the main agent; **no separate Asset Reviewer SubAgent is spawned**. See the Plan self-check section of `review-checklist.md` for details.
