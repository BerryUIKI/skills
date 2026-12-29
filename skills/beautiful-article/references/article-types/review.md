# Article Type · review

**Engineering review**: PR / proposal design / incident post-mortem / architecture / API / security audit. The starting point is reviewing a **specific artifact** and producing opinions and actions.

- **Recommended retention**: 60-80% (keep key findings + evidence + actions; omit irrelevant details / context setup).
- **Typical structure**: `Hero` (object under review + review scope + review date / reviewer) → `Summary` (**conclusion / review verdict first**) → `Section`: background and goals → findings (item by item) → impact assessment → recommendations → action items → `Conclusion` (core judgment + pass / needs fixes / reject).
- **Component choice**: still **prose-first** — the conclusion and findings are explained in body text + `Summary` first. The following are **domain-specific components**, used on demand **only when the content genuinely has that structure**; do not pile them all on just because it is a review:
  - `RiskList`: when there is genuinely a set of risks that need grading.
  - `DiffReview`: when code changes genuinely need line-by-line review; code always uses `CodeBlock`.
  - `Decision` / `Tradeoff`: when there is a real "X vs Y" tradeoff to show.
  - `Incident`: timeline for an incident post-mortem.
  - `ActionList` / `Checkpoint`: when action items / acceptance points genuinely need structure.
- **Raw boundary**: impact-scope diagrams, dependencies, risk heat matrices, call chains, monitoring curves and the like use the Raw free layer (HTML / CSS matrix + heat, light interaction, SVG on demand); **restrained, evidence-first, not stealing the body**.
- **Image tendency**: `user-assets` real screenshots / diffs / monitoring graphs / dashboard screenshots (`tufte` style).
- **Theme tendency**: `tufte` (evidence review), `shannon` (dark engineering / incident post-mortem), `fuller` (system design / RFC review), `vignelli` (neutral spec).
- **Self-checks**:
  - Is the review verdict clear up front at the article start (pass / needs fixes / reject)?
  - Does each finding have **evidence support** (code snippet / screenshot / data / log), rather than gut feel?
  - Are recommendations and action items **executable** (who does / when / how to verify)?
  - Is the starting point a review of a **specific artifact**? If the starting point is "readers need to make a decision", use `briefing`.

> **When not to use review**:
>
> - Evaluating a **product / book / paper / film** (opinion-driven, no "pass / reject" binary judgment) → `essay`.
> - A decision summary for the boss on "should we do X or not" → `briefing`.
> - A full post-event investigation report → `full-report`.
