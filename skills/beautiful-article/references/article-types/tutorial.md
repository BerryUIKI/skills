# Article Type · tutorial

Teaching, steps, onboarding guide, installation and configuration, migration handbook. Content readers can **follow along** and get working.

- **Recommended retention**: 80-100% (**steps cannot be lost**, otherwise the reader cannot follow; only lengthy background, optional deep extensions, and "why" paragraphs that do not affect a working run-through may be cut).
- **Typical structure**: `Hero` → `Lead` (what you can do after learning / prerequisites / estimated time) → optional `Summary` (bird's-eye view of the whole path) → `Section`: one stage per section; within a section = goal → steps (step by step) → example → acceptance point → common pitfalls → optional `Section`: exercise / extension → `Conclusion` (summary + what to learn next).
- **Component choice**: `CodeBlock` gives the code for each step (**faithful, copy-runnable**); `ActionList` / `Checkpoint` list steps and acceptance points; `Aside tone="warning"` marks pitfalls / cautions; `Detail` folds optional deep explanations / alternatives; `Table` lists parameters / options / configuration items; `Tabs` gives multi-platform / multi-language side-by-side examples.
- **Raw boundary**: flow charts, state changes (before / after), UI step diagrams, command before/after comparisons use the Raw free layer (HTML step layout / light interaction / SVG on demand), making steps visible and comparable. **Not every step needs a Raw** — skip it where code + screenshots explain things clearly.
- **Image tendency**: `user-assets` first (**real screenshots** of every key step); pure command-line tutorials may use `none`.
- **Theme tendency**: `vignelli` (neutral spec / documentation feel), `freddie` (lively onboarding), `fuller` (system configuration / RFC style), `tufte` (dense technical tutorial).
- **Self-checks**:
  - Following along, can it **really** get working? No skipped steps / no "ellipsis …" faking code?
  - Are steps complete and ordered? Does each step have an acceptance point (how do you know this step worked)?
  - Is the code **directly copy-runnable**? No missing imports / no missing environment notes?
  - Are common pitfalls marked (version mismatch / insufficient permissions / platform differences)?
  - Do code blocks scroll horizontally without overflow on mobile?

> **When not to use tutorial**:
>
> - Source material explains a mechanism, not an operation → `explainer`.
> - Readers should **get it** rather than **build it** → `interactive-explainer`.
> - Source material is API documentation / full spec → use `longform` + strong TOC; a tutorial is not suited to a reference manual.
