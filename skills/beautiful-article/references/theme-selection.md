# Theme selection

The theme handles **aesthetic character, typographic language, image style, Raw style, code / formula style**. It is neither a CSS skin nor an information-density rule.

> CSS is for the browser to read; the theme profile is for the AI to read.

- **The component library owns the runtime theme**: CSS tokens, `ThemeProvider` registration, actual rendering. Registered runtime theme ids are in `src/theme/ThemeProvider.tsx` (currently: `tufte`, `press`).
- **The skill owns the theme authoring profile**: `theme-profiles/index.json` + `<id>.md`, guiding the AI on how to choose and use themes.

## Selection flow

1. Read `theme-profiles/index.json` for each theme's `bestFor` / `mood`.
2. Per the content type / tone of `source.md`, pick 1-2 recommendations from the `bestFor` matches:
   - Technical / evidence / data-led → `tufte`.
   - Narrative / commentary / publishing / product notes → `press`.
3. Read the selected theme's `theme-profiles/<id>.md` (authority before writing / images / Raw / code).
4. Record the choice + reason in the **Theme** section of `plan/plan.md` (see `plan-template.md`).

## Density and Theme are decoupled

A theme profile may give "performance suggestions for different information densities", but **must not write them as constraints**. Example:

- `tufte + 100% longform`: restrained longform, data evidence, Raw illuminating key concepts.
- `tufte + 40% visual-essay`: still valid; Raw leans toward diagram / evidence, low decoration.
- `press + 100% longform`: a deep publishing article works.
- `press + 40% briefing`: stronger editorial rhythm and image-text whitespace.

## Theme selection self-checks

- Does the theme match the article type?
- Under the current information density, how should the body / Raw / image ratio be adjusted?
- Can Raw arise naturally under this theme? Does the image strategy fit the theme?
- Is there a conflict between the theme and the source material? (Conflicts must be explained in the Theme section of `plan/plan.md`.)
- Does the runtime theme id actually exist in the component library? Does the Skill profile exist?

## Constraints on adding a theme

A new theme must satisfy **all** of:

1. The component library has the runtime theme CSS and `ThemeProvider` registration (`src/theme/themes/<id>/`).
2. The skill has the corresponding `theme-profiles/<id>.md`.
3. `theme-profiles/index.json` is bound to the correct runtime theme id.

- Skill profile only, no component-library runtime theme → candidate only, not usable for formal generation.
- Component-library runtime theme only, no Skill profile → the Agent may not proactively recommend it.
