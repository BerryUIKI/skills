# Article Type · longform

Full longform, archival, deep reading. This is the **default type**. The source material is a continuous argument / narrative / survey, and the user wants source-level retention.

- **Recommended retention**: 100% (keep the source's key content; only obvious repeated paragraphs and information-free transition sentences may be deleted).
- **Typical structure**: `Hero` → `Lead` (lede framing the topic) → optional `Summary` (TL;DR / conclusion first) → multiple `Section`s (`Subsection` when needed) → Raw enhancement at key concepts → `Conclusion`. Long articles (>10 subsections or estimated reading >15 minutes) enable the `TOC`.
- **Component choice**: body paragraphs are the **absolute main body** and should occupy most of the article; `Aside` highlights key intuitions / historical notes / opposing views; `Quote` cites maxims or verbatim remarks; `Table` carries two-dimensional data; technical content uses `CodeBlock` / `Formula`. **Do not split continuous paragraphs into a card pile** — the card pile is the most common distorted form of longform.
- **Raw boundary**: insert Raw free layers at key concepts, data trends, mechanisms (light interaction / custom layout / animation / SVG on demand), giving the longform rhythm and breathing room; each block serves a specific passage and uses `--ra-*` tokens. Raw **is enhancement, not the main body** — if Raw starts carrying the main information, you should consider `explainer` or `interactive-explainer`.
- **Image tendency**: `none` / `placeholders` first; technical / evidence-led pieces may use real data charts (`tufte` style); narrative pieces may add a few `press`-style mood images.
- **Theme tendency**: `tufte` (technical / evidence), `knuth` (academic / paper), `press` (narrative / survey), `bodoni` (column / feature).
- **Self-checks**:
  - Is the body still the absolute main body? No paragraphs split into a card pile?
  - Do sections connect naturally? Does the reader finish one and naturally want to read the next?
  - Does Raw illuminate key concepts, or interrupt the reading rhythm?
  - Does 100% information read like a refined longform (rather than a raw source dump)?
  - Does the longform have a `TOC` + `Summary` to help readers locate things?

> **When not to use longform**:
>
> - Source material is a digested report (executive summary + risks + recommendations quartet) → `full-report`.
> - Source material explains a mechanism / concept and can lose 20% → `explainer`.
> - Source material is a paper / longform but you want an interactive learning page → `interactive-explainer`.
> - For busy readers / decision making → `briefing`.
