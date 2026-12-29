# plan.md template (single planning file)

Phase 2 produces **only one** `plan/plan.md`, four sections: **Brief / Outline / Theme / Assets**. **No HTML written directly.** After writing, the main agent inline runs the 5-item self-check (see "Plan self-check" in `review-checklist.md`), fixes `plan/plan.md` itself per the verdict, **does not spawn a SubAgent and writes no review file**, then proceeds to Checkpoint 1.

> Why merged: of the earlier four files (editorial-brief / outline / theme-decision / asset-plan), only "retention ratio / target language / section anchors / theme id" were actually read across phases. Merged into one, the main agent maintains it more easily, and Section subagents only need to open plan.md and find their own section in the "Outline" section.

---

## Full `plan/plan.md` template

```markdown
# Plan

## Brief

- Target reader: <who reads it, with what question>
- Target language: <follows source language (default) / specified language>. If specified and differs from the source: source language <X> → target <Y>; the factual base is the translated `source/source.<lang>.md` (idiomatic, translationese removed)
- Article type: <longform / full-report / tutorial / explainer / dialogue / review / essay / interactive-explainer / briefing / visual-essay>
- Retention ratio: <X%> (default follows the type standard: longform=100% · tutorial=90% · full-report=80% ·
  explainer=80% · dialogue=80% · review=70% · essay=70% · briefing=50% · visual-essay=40% ·
  **interactive-explainer=~25% (special case · see below)**; if the user deviates from the standard, write the actual value and add a line "non-standard combo · notes", reminding the main agent to manually adjust the body/visual ratio while writing each section)
- **interactive-explainer special note**: this ratio means something different from other types — not "75% cut from the source", but "sentences / paragraphs taken directly from the source make up about 25% of the finished piece"; the remaining 75% is AI-newly-created guidance text + interactive demos + try-it-yourself + understanding verification around the core knowledge points. Essentially a **content rebuild**, not content compression.
- Must-keep information: <sections / tables / code / data / quotations, listed item by item; point to specific positions in source.md>
- May-cut information: <repetition / tangents / outdated content; each with a reason>
- Tone: <restrained analysis / publishing narrative / decision report / teaching>
- Main viewpoints: <1-3 judgments the reader should remember>
- Reading goal: <what the reader can do / know after reading>
- Layout width: <narrow / regular / wide / full> (default regular, see layout.md)
- TOC: <on / off> (default on)
- Image strategy: <none / user-assets / placeholders / ai-generated>
- Cover: <On (default) / Off>. If On, write one composition idea + selected cover template (A text-left image-right / B large type over image / C text-top image-bottom / D geometric collage / E minimal frame) + what the main visual uses (e.g., "SVG cache-hit-rate curve" / "Bauhaus three-color block").
  Details in `references/cover.md`. One sentence suffices at the Brief stage; the formal visual is finalized in Phase 4 First Spread when replacing `article/Cover.tsx`.

## Outline

- Hero: <title character / subtitle / meta: date·source·author>
- Lead: <lede framing the topic, 1-2 sentences>
- Summary: <whether needed; conclusion first / TL;DR>

### Sections

1. <number NN> <title>
   - Retained information: <which passages of source.md, to what extent>
   - Components needed: <Section body + whether Aside/Quote/Table/CodeBlock/Formula/Image>
   - Raw needed: <yes/no; if yes, which argument it serves, expression purpose>
2. ...

- Ending style: <Conclusion / action items / whitespace close>

## Theme

- Selected theme: <tufte / press / ...>
- Reason: <why it, in light of source material type / tone / image strategy>
- Conflict with source material: <if any, how handled; if none, write "none">
- Performance suggestions under current density: <how to adjust body / Raw / image ratio; may cite theme-profiles/<id>.md>

## Assets

> This section goes with "Brief / image strategy". One sentence suffices in `none` mode.

- Strategy: <none / user-assets / placeholders / ai-generated>
- One-sentence note: <why this strategy; Raw always exists, not discussed here>

### Per-image plan (only needed in user-assets / placeholders / ai-generated modes)

List for each image:

- Position: <Hero background / after Section 02 / ...>
- Passage or argument served: <...>
- Purpose: <establish character / explain mechanism / provide evidence / ...>
- Theme: <selected theme>
- Style / composition: <...>
- Forbidden: <3D icon / neon gradient / SaaS stock photo / smiling office people / ...>
- Source: <user-assets file path / placeholders description / ai-generated prompt>
- Backup prompt (ai-generated mode): <...>
```

---

## Template usage notes

- **Outline is the section anchor**: Section subagents (under dev mode B) read this section to find their own section. Each section starts with `<number NN> <title>`; the number must match the final `article/sections/NN-*.tsx`.
- The **must-keep / may-cut** lists are not decoration; the **Section Reviewer verifies** whether the retention ratio was honored.
- **The Theme section need not be long**: 3-5 sentences usually suffice. Handling the conflict is the real value of this section.
- **The Assets section is very short in `none` mode**: one sentence noting "no external images; body + Raw + tables carry the expression" suffices; no per-image plan needed.

## Relationship to other references

- Article type selection: see `article-types.md` → `article-types/<type>.md`.
- Retention ratio: see `information-density.md`.
- Theme selection: see `theme-selection.md`; the conclusion lands in the **Theme** section of this template.
- Layout width / TOC: see `layout.md`; the conclusion lands in the **Brief** section.
- Four image sources / ai-generated prompt principles: see `asset-policy.md`; the conclusion lands in the **Assets** section.
- Cover (book-style cover image: 3:4 on screen / first PDF page): see `cover.md`; the conclusion lands in the "Cover" line of the **Brief** section; the formal visual is finalized in Phase 4 First Spread when writing `article/Cover.tsx`.
- Self-check checklist: see "Plan self-check (5 items)" in `review-checklist.md`.
