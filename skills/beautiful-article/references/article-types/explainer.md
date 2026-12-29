# Article Type · explainer

Explains a mechanism / system / concept / algorithm / protocol. After reading, the reader **truly understands** what this thing is about, why it is this way, and when to use / avoid it.

- **Recommended retention**: 80% (keep the main mechanism and key details; cut repetition / tangents / historical background; keep all "key intuitions" and "pitfalls").
- **Typical structure**: `Hero` → `Lead` (why you should understand this / the cost of not understanding it) → `Section`: problem → mechanism → diagrams → examples → common pitfalls → when to use / avoid → `Conclusion`.
- **Component choice**: the body explains the mechanism (**body still the main body**; do not split into a card pile); `Aside tone="principle"` highlights the "key intuition / one-sentence essence / pitfall"; `CodeBlock` gives concrete examples; `Table` compares options / variants; `Detail` / `Tabs` fold secondary details and deep derivation; `Quote` cites the original paper / spec.
- **Raw boundary**: **explanatory visuals encouraged** — mechanism flows, state changes, data flows, concept relationships may use the Raw free layer (HTML layout / light interaction / animation / SVG on demand), making abstract concepts visible and comparable; each block **serves one specific mechanism point**. Raw is auxiliary, not the main body — if you find Raw carrying the main information and the body turning into figure captions, consider `interactive-explainer`.
- **Image tendency**: explanatory visuals first (Raw — interaction / layout / animation / SVG all allowed); `user-assets` when real interface / system screenshots are needed; few mood images.
- **Theme tendency**: `tufte` (technical / data), `shannon` (system / engineering), `knuth` (academic), `freddie` / `bayer` (lively, beginner-facing), `fuller` (system design / protocol).
- **Self-checks**:
  - After reading, does the reader **truly understand** the mechanism (not just "know it exists")?
  - Do the diagrams serve understanding, or are they decoration? Would cutting them affect understanding?
  - Are common pitfalls covered (the 2-3 most likely traps)?
  - Is "when to use / avoid" clear? This is the key difference between explainer and longform.
  - If a long technical article could lose 20% and still explain itself clearly, prefer explainer; use `longform` for source-level archival.

> **When not to use explainer**:
>
> - Readers need to **learn by doing** (Raw as main carrier) → `interactive-explainer`.
> - Readers need to **follow along and build something** → `tutorial`.
> - Source material is a full paper / report-level argument → `longform` / `full-report`.
