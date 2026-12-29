# Article type routing

The article type is a **structural decision**; the theme is an **aesthetic decision** (see `theme-selection.md`) — the two are fully decoupled.

**The relationship between article type and information retention ratio** (important): in theory "content retention is an independent decision", but **in practice the two are tightly bound**. Each type carries a standard retention ratio (see the "Recommended retention" column in the table below). Combos like `longform + 20%` / `tutorial + 20%` / `briefing + 100%` are **pseudo-options**: either the type deforms (briefing+100% ≈ full-report) or the content becomes hollow (a longform written as 8 chapters of 2 paragraphs each). So Plan Checkpoint 1 bundles the "retention ratio" into the semantic options of the "article type" (see SKILL.md Phase 3); it is recorded in plan.md as a non-standard combo **only when the user explicitly wants a refined result** (e.g., "longform but only 60%" = a deeply edited longform).

After selecting the type in Phase 2, read the corresponding `article-types/<type>.md` for structure / components / Raw boundaries / image tendency / self-checks. For a **non-standard combo**, record in the Brief section of `plan/plan.md` both "standard X% → user overridden to Y%", and have the main agent manually adjust the body/visual ratio while writing each section (do not copy the default recommendations in article-types/<type>.md verbatim).

| Type | Recommended retention | Use case | Typical structure | Details |
|---|---|---|---|---|
| `longform` | 100% | Full longform, archival, deep reading | Hero / Lead / Summary / multiple Sections / Raw enhancement / Conclusion | `article-types/longform.md` |
| `full-report` | 80% | Research report, formal analysis | Executive summary / background / evidence / data / risks / conclusions | `article-types/full-report.md` |
| `tutorial` | 80-100% | Teaching, steps, onboarding | Goal / steps / examples / exercise / summary | `article-types/tutorial.md` |
| `explainer` | 80% | Explaining a technology, system, concept | Problem / mechanism / diagrams / examples / common pitfalls | `article-types/explainer.md` |
| `dialogue` | 80% | Dialogue / Q&A / interview / podcast / AMA | Hero / guests / multi-topic Sections / key-points summary | `article-types/dialogue.md` |
| `review` | 60-80% | PR / proposal / incident / design review | Background / findings / impact / recommendations / actions | `article-types/review.md` |
| `essay` | 60-80% | Opinion, commentary, narrative | Opening / thesis / examples / turn / close | `article-types/essay.md` |
| `briefing` | 40-60% | Fast judgment for busy readers | Conclusion first / key evidence / tradeoffs / next steps | `article-types/briefing.md` |
| `interactive-explainer` | ~25% (share taken directly from the source; **not "cut 75%"**) | A "learn it by playing" learning page centered on **interactive Raw as the main carrier** (cf. 3blue1brown / distill.pub / ciechanow.ski). Essentially a **content rebuild**: only core knowledge points are excerpted; the rest is newly created by the AI around them | Per knowledge point: definition / interactive demo / try it yourself / verify understanding | `article-types/interactive-explainer.md` |
| `visual-essay` | 20-60% | Showcase, communication, image-and-text led | Little text / large visuals / strong rhythm / short chapters | `article-types/visual-essay.md` |

## Selection tips

- Source material is information-dense and needs full archival → `longform`.
- Source material is a digested report / formal analysis (executive summary + data + risks + recommendations quartet) → `full-report`.
- Need to make a mechanism / concept clear (body text led) → `explainer`.
- **Want readers to "get a concept by playing"** (Raw interaction led, body secondary, interactive demo per knowledge point) → `interactive-explainer`.
- Dialogue / Q&A / interview / podcast transcript / AMA → `dialogue`.
- Reviewing a specific **engineering** PR / proposal / incident / design → `review`.
- Fast judgment for decision makers → `briefing`.
- Opinion output / commentary / product / book / paper review → `essay`.
- Teaching others to get things done (steps + working run-through) → `tutorial`.
- Communication / showcase, image-and-text led → `visual-essay`.

The type only sets the **structural tendency**; it does not lock information density or theme, and the user may override at the Plan Checkpoint.
