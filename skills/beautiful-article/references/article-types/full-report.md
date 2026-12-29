# Article Type · full-report

Research report, formal analysis, technical assessment, annual review, survey report. The source material has, or can be reorganized into, the "executive summary + key findings + data + risks + recommendations" skeleton.

- **Recommended retention**: 80% (a reported presentation after digesting the raw material; cut redundant derivation, further reading, appendix details; keep the **executive summary / key findings / data / risks / recommendations** quartet intact). If the user's source material is the report itself and needs 100% archival, override to 100% and record it as a "non-standard combo" in the Brief section of `plan/plan.md`.
- **Typical structure**: `Hero` (title + report period / scope / author / organization) → `Summary` (**executive summary / key conclusion first, required**) → `Section`: background and method → key findings → data and evidence → risks and limitations → recommendations and next steps → `Conclusion` (core conclusion restated + decision recommendations). **`TOC` must be on**.
- **Component choice**: `Summary` holds "key conclusions + key data" (quick readers grasp the core in 30 seconds); `Table` carries data / comparisons; `RiskList` / `Decision` / `Tradeoff` carry risks and tradeoffs; `CodeBlock` / `Formula` carry technical evidence; `ActionList` holds the recommendation list; the body carries the argumentation.
- **Raw boundary**: data charts, trends, comparison matrices, risk heat maps, dependencies and the like use the Raw free layer (HTML / CSS charts and matrices, light interaction, SVG / canvas on demand); **keep the evidence feel, low decoration** — avoid show-stealing animation and mood gradients.
- **Image tendency**: `none` or real data charts / report screenshots (`tufte` style); **avoid mood images / visuals that interrupt reading**. If there are product screenshots, they must serve a specific conclusion.
- **Theme tendency**: `tufte` (data), `knuth` (academic), `vignelli` (neutral spec / standardized report), `fuller` (system design / RFC style).
- **Self-checks**:
  - Can the conclusion be grasped within 30 seconds at the article start?
  - Are data / risks / recommendations complete and traceable (which findings does each recommendation point to)?
  - Does it read like a **formal report** rather than a marketing page or long essay?
  - Are `Table` / `RiskList` / `Decision` used because the content genuinely has that structure, or forced in to "look professional"?

> **When not to use full-report**:
>
> - Source material is a continuous argument / narrative longform → `longform`.
> - The user wants a decision summary "for the boss" rather than a full report → `briefing`.
> - Reviewing a specific PR / proposal / incident → `review`.
