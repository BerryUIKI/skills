# Article Type · interactive-explainer

Rebuilds a long technical article / paper / system design doc into a "learn it by playing" learning page whose main carrier is **interactive animation**. Reference paths: 3blue1brown's visualizations, distill.pub's adjustable-parameter machine learning explanations, Bartosz Ciechanowski's (ciechanow.ski) "playable hardware principles" pages.

> **Key difference from explainer**:
>
> - `explainer`: **body is the main body**, Raw is an auxiliary illustration. The reader finishes reading and "knows it".
> - `interactive-explainer`: **Raw is the main body**, body text is short guidance and definitions. The reader finishes interacting and "can use it".

- **Recommended retention**: ~25% (**note: this percentage does not mean "75% cut from the source", but "sentences / paragraphs taken directly from the source make up only about 25% of the finished piece"**. The essence of this type is a **content rebuild** — from the source, **excerpt only** the key definitions, formulas, data, constraints, and pitfalls of the core knowledge points; the remaining 75% is **newly created** by the AI around those points: guidance text, intuitive explanations, interactive demos, try-it-yourself, understanding verification. The source's narrative setup, historical background, case expansion, and extended discussion are **all discarded**, replaced by interaction. **Do not treat this as "an explainer with 50% cut"** — that neither teaches thoroughly nor serves the reason this type exists.
- **Typical structure**:
  - `Hero` (one-sentence positioning: what this page lets you learn / play with)
  - `Lead` (prerequisites: 1-2 sentences noting what background you need and what you can do after playing)
  - Optional `Summary` (lists N core knowledge points as a roadmap)
  - Multiple **Concept Sections**, one core knowledge point each, in a three-part internal structure:
    1. **Definition / intuition**: 1-3 body paragraphs + one `Aside tone="principle"` lifting out a one-sentence intuition.
    2. **Interactive demo** (Raw main body): real-time visualization of animation / sliders / drag / state switching / parameter changes.
    3. **Try it yourself / verify understanding** (Raw interaction): let the reader try a boundary / counterexample / application scenario; optionally a folded "answer reveal".
  - `Conclusion` (connected review of knowledge points + when to use / avoid + further reading).
- **Component choice**:
  - Body text **short**: the body per section usually totals no more than 200-400 words;
  - `Aside tone="principle"` marks definitions, key intuitions, pitfalls;
  - `Detail` / `Tabs` fold secondary details, answers, derivation;
  - `Quote` cites source / paper punchlines;
  - Use `Table` / `CodeBlock` sparingly (if present, it must serve one specific interactive demo; no full-page code);
  - `Raw` is the protagonist.
- **Raw boundary (core · required reading)**:
  - **Each Raw must serve one specific knowledge point**; decorative showing-off is not allowed.
  - **Interactivity first**: sliders / drag / switch / input box / step button; let the user **change a quantity** and **see the result in real time**. Deeper than "watching an animation".
  - **State visible**: current parameters, current values, current stage must be explicitly visible; do not hide them inside the animation.
  - **Resettable**: each interaction has a "reset" or "restore initial values", encouraging repeated tries.
  - **Style follows tokens**: color / font / spacing use `--ra-*`, no wild CSS.
  - **Error examples are equally valuable**: let the user drag to a position "where it breaks", with one line explaining "why it breaks here".
- **Image tendency**: `none` first (interaction carries more information than images); a few `placeholders` (theory diagram / screenshot); avoid `ai-generated` (mood images interrupt the learning rhythm).
- **Theme tendency**: `tufte` (restrained + data feel, suited to ML / algorithm visualization), `shannon` (dark engineering feel, suited to system / hardware interaction demos), `knuth` (academic restraint, suited to paper rebuild); avoid lively palettes like `freddie` / `sottsass` (they make the interaction look like a game rather than learning).
- **Self-checks**:
  - After playing, can the reader **truly use** this concept, rather than only "heard of it / seen it"?
  - Does each interaction serve one specific knowledge point? Any Raw that shows off but teaches nothing?
  - For sections without interaction: is interaction genuinely not needed, or was it lazily skipped? (This is the key question for judging whether this type has gone off track.)
  - Can it be operated on mobile? Many sliders / drags / complex SVGs do not work on mobile — the Plan stage must already decide "drop mobile interaction" vs. "provide a mobile alternative display".
  - After deleting all Raw, is the remaining body too thin? If too thin, the Raw has not carried the information — supplement it inside the Raw or right next to it.
  - Is the share of "sentences / paragraphs directly from the source" really at the ~25% order of magnitude? Too high (>40%) means you are "cutting an explainer" rather than rebuilding; too low (<10%) means the core knowledge points are not explained clearly.
  - **Core knowledge point selection is justified**: can you say in one sentence why the N points kept on this page are these N? Picking a few at random is the beginning of this type going off track.

> **When not to use interactive-explainer**:
>
> - Source material is narrative / opinion / commentary (→ essay).
> - Source material is step-based operations (→ tutorial; steps have sequential dependencies, not parallel knowledge points).
> - Source material is a data report (→ full-report; conclusion matters more than interaction).
> - You do not plan to write genuinely operable Raw (→ explainer is enough; don't fake interactive).
