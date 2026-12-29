# Article Type · dialogue

Dialogue / Q&A / interview / podcast transcript / AMA / panel. Any content form where "multiple speakers take turns".

- **Recommended retention**: 80% (cut redundant filler / repetition / pleasantries; keep the substance; do not delete viewpoints or alter tone).
- **Typical structure**: `Hero` (topic + guests + host + date / source) → `Lead` (background / why this conversation) → multiple `Section`s, one topic or question each, with speaker attribution in the body and abundant `Quote`s to carry the conversational rhythm → optional `Summary` with a "key-points digest" at the start or end → `Conclusion` (takeaways / further reading).
- **Component choice**:
  - **Attribute the speaker at the start of each paragraph** in the body (e.g., `**A**: …` / `**Host**: …`) so readers do not get confused;
  - Use `Quote` abundantly — lift out the guest's punchlines, verbatim remarks, key definitions;
  - `Aside tone="principle"` marks definitions / data / concept explanations;
  - `Summary` puts "3-5 key viewpoints" at the start so quick readers also get the essence;
  - Use `Table` / `CodeBlock` sparingly (dialogue rarely has structured technical content; when code appears, place it verbatim per the guest's original words);
  - `Detail` folds optional extensions / notes.
- **Raw boundary**: Raw may be used for a **topic map** (section navigation / timeline), **key concept visualization** (a Raw diagram wherever the guest explains a mechanism), or **punchline cards**; no decorative bullet-curtain / animated avatars.
- **Image tendency**: `user-assets` (guest headshots / on-site photos / screenshots mentioned) or `none` (plain-text dialogue); few `ai-generated` mood images.
- **Theme tendency**: `press` (publisher-editorial feel, suits long conversations / interviews), `bodoni` (magazine-style profile), `freddie` (lively podcast feel).
- **Self-checks**:
  - Is speaker attribution clear, so readers never wonder "who said that"?
  - Is the conversational rhythm preserved? Has it been compressed into a "single-voice summary"?
  - Can key viewpoints be grasped from the Summary within 30 seconds?
  - After cutting, has the guest's original meaning been rewritten / misrepresented?
  - Do speaker labels stay clear on mobile?

> **Future extension**: if the reacticle component library adds dedicated dialogue components such as `Dialogue` / `Speaker`, this type should prefer them. The current implementation works with `Quote` + explicit in-body labels.
