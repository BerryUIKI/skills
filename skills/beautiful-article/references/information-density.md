# Information density

Information density (information retention ratio) decides the **body-to-visual-block ratio, the scale for content tradeoffs, and section depth**.

**Relationship with article type**: in theory the two are independent; in practice they are tightly bound — each article type carries a standard retention ratio (see table below). Plan Checkpoint 1 collects the "retention ratio" bundled into the semantic "article type" option, avoiding pseudo-combos like `longform + 20%` (see the note at the top of `article-types.md` for details). It is recorded in the Brief section of `plan/plan.md` as a non-standard combo **only when the user explicitly refines** (e.g., "longform but only 60%").

Default: **100% information retention** (following the default type `longform`).

## Information density levels

| Retention | Recommended article type | Suited to | Expression character |
|---|---|---|---|
| 100% | longform | Full archival, source-level deep reading | Longform led, Raw enhancement, complete sections and details |
| 80-90% | tutorial / full-report / explainer / dialogue | Teaching steps / digested report / concept explanation / compiled dialogue | Cut redundancy but keep the main argument, steps, dialogue |
| 60-70% | review / essay | Engineering review / opinion commentary | Keep core evidence, argument, key findings |
| ~50% | briefing | For decision makers | Keep conclusion + key evidence + actions; visual ratio rises |
| 40% | visual-essay | Sharing, communication, image-and-text showcase | Highest visual-block share, shorter text, emphasis on rhythm |
| **~25% (excerpt from source)** | interactive-explainer | Getting a concept by playing (Raw interaction as main carrier) | **Special case: the percentage means something different** — not "cut 75%", but "sentences / paragraphs taken directly from the source make up about 25% of the finished piece"; the remaining 75% is AI-newly-created guidance text + interactive demos + try-it-yourself + understanding verification around the core knowledge points |
| 20% | one-page teaser / cover-style expression | Lead-in reading, cover | Keep only the core viewpoint and the most powerful material (any registered type + 20% is a "non-standard combo" and must be noted in plan.md) |

## Information density and component / visual ratio

| Retention | Body ratio | Raw / image ratio | Component strategy |
|---|---|---|---|
| 100% | High | Medium-low | Longform led, Raw illuminates key concepts |
| 80% | Medium-high | Medium | One visual enhancement per section |
| 60% | Medium | Medium-high | Key points structured, visuals aid understanding |
| 40% | Medium-low | High | Stronger image-text rhythm, but still an article |
| 20% | Low | High | Close to a visual essay; no details retained |

## Relationship of the three dimensions

```text
Article type = structural decision
Information density = content retention decision   ← practically bound to the type (each type has a standard ratio); decoupled only when the user refines
Theme        = aesthetic character decision       ← fully decoupled from the previous two
```

- Theme is **fully decoupled** from type / density: any theme works under any type + density (the performance strategy differs only).
- Type and density are **bound in practice**: see the combined question in SKILL.md Phase 3; explicit decoupling only for "non-standard" combos.

## Plan Checkpoint required questions

1. Article type (with standard retention ratio) — see SKILL.md Phase 3; one of the 4 required questions.
2. Is editing allowed to cut, reorganize, or rewrite tone? — allowed by default; stated in the opening note.
3. Which information must be kept 100%? — write into the "must-keep information" list in the Brief section.
4. Which content may be compressed or removed? — write into the "may-cut information" list in the Brief section.
