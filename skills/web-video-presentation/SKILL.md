---
name: web-video-presentation
description: Turn an article or a spoken script into a click-driven 16:9 web presentation that "looks like a video", with optional synthesized voiceover audio. Workflow: source article -> produce the voiceover script + outline development plan in one pass -> one-time alignment with the user on 5 items (script / outline / theme / assets / development mode) -> web development (per-chapter / sequential / parallel) -> optional audio synthesis (provider-agnostic: built-in MiniMax mmx-cli + OpenAI TTS, swappable for ElevenLabs / edge-tts / Azure / your own TTS). The outline plans only pacing and information density, not animation — animation is designed on the fly during chapter development following the PRINCIPLES + ANTI-AI rules. Each click advances one beat of the voiceover script; each step owns the whole screen; the progress bar stays hidden by default and appears only on hover. Use cases: making videos on the web (a dynamic PPT that doesn't look like a PPT), turning a script / article into an interactive explainer, screen-recorded tutorials for Bilibili / YouTube / WeChat Channels, cinematic product / talk demos. This Skill captures a design methodology + collaboration flow — it is not tied to any particular style / font / color — so it can be reused for any theme and aesthetic.
---

# Web Video Presentation

Turn an article or a spoken script, step by step, into a screen-recordable
"web page disguised as a video", with optional synthesized voiceover audio.
Deliverable = a Vite + React + TS project + chapter-split audio files.

## Use cases

- "I have a script / an article, help me turn it into a video" — voiceover-driven content
- Want to make a "dynamic PPT"
- 16:9 landscape screen recording, big type, whitespace, every screen needs motion
- Teaching / product demo / keynote that wants a cinematic feel
- Bilibili / YouTube / Douyin video content

This Skill is centered on the methodology + collaboration flow. The scaffold
template provides tokens and primitives, but every aesthetic decision (palette,
typeface, motion character) should be redesigned for your own subject — do not
copy it verbatim.

---

## Workflow overview

```
Phase 1   Content writing
   1.1  Identify the user input
   1.2  Produce script.md + outline.md in one pass
        (voiceover script + development plan)
   ▼
[Checkpoint Plan]      ← Must stop. Align on 5 items in one pass:
                         script / outline / theme / assets / development mode
   ▼
Phase 2   Web development
   2.1  Scaffold (with the selected theme)
   2.2  Chapter 1 = main thread + complete version (mandatory anchor)
        ▼
        [Hard gate] User reviews Chapter 1 ← cannot skip
        ▼
   2.3  Chapters 2~N (per selected mode: A per-chapter / B sequential / C parallel)
   ▼
[Checkpoint Audio]     ← Must stop. Whether to synthesize audio
   ▼
Phase 3   Audio synthesis (optional)
   ▼
Phase 4   Screen recording + post-production
```

Working directory convention (the agent creates / edits under the user's current
directory):

```
my-video/
├── article.md          # Always present when the user supplied a source — do NOT delete! Source of on-screen content during development
├── script.md           # Always present: platform-adapted voiceover script in the source language (drives the beats)
├── outline.md          # Always present: development plan (chapter split + per-step content + information pool)
└── presentation/       # Vite + React + TS project produced by the scaffold
    ├── src/chapters/<NN>-<id>/
    │   ├── <Chapter>.tsx     # Visual implementation
    │   ├── <Chapter>.css
    │   └── narrations.ts     # ★ Single source of truth for step count + voiceover text
    ├── scripts/
    │   ├── extract-narrations.ts   # Scans all narrations.ts -> audio-segments.json
    │   ├── synthesize-audio.sh     # Provider-agnostic runner (loops segments)
    │   └── tts-providers/          # One .sh per provider (2 built in)
    │       ├── README.md           # Three-function contract + 5 ready-made snippets (11labs / edge-tts / say / azure / gcloud)
    │       ├── minimax.sh          # Default provider, uses mmx-cli
    │       └── openai.sh           # Built-in OpenAI TTS (curl + OPENAI_API_KEY)
    ├── audio-segments.json         # Produced by extract (review before synthesis)
    └── public/audio/<id>/<N>.mp3   # Optional: synthesized audio
```

> **Key point**: `narrations.ts` is the single source of truth for the step
> count and audio synthesis. The largest N appearing in `if (step === N)` in
> the chapter `.tsx` must be +1 equal to `narrations.length`. This guarantees
> the 5 places (script / outline / chapter code / chapters.ts / audio files)
> never drift apart.

---

## Hard self-check protocol (applied throughout the Skill)

For each of the three deliverables below, after completion you **must** run
self-check -> fix -> report / proceed:

| Deliverable | Self-check checklist source |
|---|---|
| `script.md` | [`SCRIPT-STYLE.md`](references/SCRIPT-STYLE.md) three-layer self-check (form / voice / read aloud) |
| `outline.md` | [`OUTLINE-FORMAT.md`](references/OUTLINE-FORMAT.md) self-check |
| Single chapter implementation complete | [`CHAPTER-CRAFT.md`](references/CHAPTER-CRAFT.md) completion checklist |

**Execution order** (falling back by capability, **prefer the most isolated
option**):

1. **Agent Teams (best)**: spin up a separate reviewer agent, give it the
   "deliverable file path + corresponding checklist + key context", and have it
   verify item by item and **report conclusions strictly** (which items pass /
   which fail + evidence + rewrite suggestions).
2. **subAgent (second best)**: if there is no Teams capability but subagents
   can be spawned, use a subagent to run the same flow.
3. **Self-check (fallback)**: if the current agent has neither capability,
   verify item by item yourself **strictly** — a quick glance is not allowed to
   pass.

**Iron rule**: after getting the conclusions, **first fix the deliverable
according to the failing items**, then report to the user "done + self-check
conclusions + what was changed". **Reporting the raw conclusions without
fixing = violation**.

---

## File reading guide per phase

Different phases read different files. **In long sessions the agent tends to
forget the principles**, especially Phase 2.4 "implement a single chapter",
which repeats N times — each time go back over the core constraints.

| Phase | Required reading (every time) | One-time / on-demand |
|---|---|---|
| Phase 1.1-1.2 content writing | `references/SCRIPT-STYLE.md` + `references/OUTLINE-FORMAT.md` + `article.md` (user's source, if any) | — |
| **Checkpoint Plan theme selection** | — | Read all `themes/*/theme.json` dynamically (list + `bestFor` recommendation + `descriptionZh`); `references/THEMES.md` (when the user wants to understand the theme system) |
| Phase 2.1 scaffold | — | Read this section of SKILL.md once |
| **Phase 2.4 implement a chapter (xN times, invoked by 2.2 / 2.3)** | **`references/CHAPTER-CRAFT.md`** single entry — Part 0 ten principles / Part 1 five opening questions / Part 2 relation -> action decision tree / Part 3 visual toolbox / Part 4 duration reference / Part 5 anti-AI tell anti-patterns / Part 6 hard code rules (**including the mandatory narrations.ts constraint**) / Part 7 completion checklist / Part 8 feedback quick reference + the current theme's `themes/<id>/theme.json` + the current chapter's outline.md section + **the `article.md` section for this chapter** + asset list | `references/EXAMPLES/` (structural sketches, not templates to copy); `references/THEMES.md` full token contract |
| Phase 3 audio synthesis | `references/AUDIO.md` (narrations.ts -> segments.json -> any provider flow, built-in minimax + openai) | `templates/scripts/tts-providers/README.md` (when switching provider / bringing your own TTS) |
| Phase 4 recording + post | `references/RECORDING.md` (includes `?auto=1` auto recording) | — |
| Select / create / switch theme | — | `references/THEMES.md` |

> **Read only the single `CHAPTER-CRAFT.md` when writing a chapter.** The ten
> principles / opening self-prompting / decision tree / anti-AI-tell anti-patterns
> / completion checklist are all merged into this one entry. `EXAMPLES/` is
> **not required reading** — design freely from content first; only flip to it
> when stuck (copy the "form" by anchor, do not copy it verbatim).

---

## Phase 1 — Content writing (one pass)

### 1.1 Identify the user input

| What the user gives | What to do |
|---|---|
| Source article (formal prose / blog post / paper / blog) | Produce `script.md` + `outline.md` in one pass (1.2), pass Checkpoint Plan |
| Direct voiceover script / video script | Save as `script.md`, produce `outline.md` in one pass (simplified 1.2), pass Checkpoint Plan |
| Nothing at all, just "help me make a video on topic X" | **Ask back**: first provide a source excerpt or outline. The Skill does not invent content for the user |

### 1.2 Produce script.md + outline.md in one pass

**Both deliverables are completed in one thinking pass**:

1. **Generate `script.md`**: follow the rules in
   [`references/SCRIPT-STYLE.md`](references/SCRIPT-STYLE.md) to convert the
   article into a platform-adapted voiceover script in the source language.
   **Keep `article.md` and do not delete it** — it is the detail source for the
   outline's information pool and the chapter implementation visuals (dual-source
   principle).
2. **Generate `outline.md`**: follow the rules in
   [`references/OUTLINE-FORMAT.md`](references/OUTLINE-FORMAT.md) to split
   chapters + split steps + extract an **information pool** in the opening
   section of each chapter.

**Outline boundaries (key)**:

| The outline must state | The outline must NOT state |
|---|---|
| Chapter split / step count per chapter / estimated time | Specific animation type (blur clear / wipe / spring) |
| On-screen content per step (hero / data / slogan / list item) | CSS implementation means (filter / SVG / clip-path) |
| Chapter-level **information pool**: numbers / quotes / cases / tags extracted from the article | Duration values (no ~2.5s / 80~120ms) |
| Step-level relation-name prefix (optional hint such as "contrast comparison" / "progressive list" / "punchline") | Micro-motion such as persistent subtle motion / stagger offsets |

> **Why the outline does not state animation**: hardcoding animation reduces the
> chapter agent to a translator. Leaving room lets the chapter agent freely
> design at the opening of each step following the "content-driven decision
> tree" in [`CHAPTER-CRAFT.md`](references/CHAPTER-CRAFT.md), which is what
> produces a real video feel. See Part 0 principle 7 in
> [`CHAPTER-CRAFT.md`](references/CHAPTER-CRAFT.md).

**After saving, run the self-check before entering Checkpoint Plan**: per the
"Hard self-check protocol" above, run it for `script.md` / `outline.md`
respectively (prefer Agent Teams -> subAgent -> self-check), fix everything per
the conclusions, then enter Checkpoint Plan.

---

## Checkpoint Plan — one-pass alignment on 5 items (**hard gate**)

After `script.md` + `outline.md` are written, you must stop. **The user confirms
5 items at this single gate**:

### Prep work the agent does here

1. Read all `themes/*/theme.json` to get `nameZh` / `descriptionZh` / `bestFor`
   / `mood` — **do not hardcode the list**
2. Based on the content type / keywords / tone of `script.md`, **proactively**
   pick 2~3 **best-matching recommendations** from the themes (matching the
   `bestFor` field)
3. Scan the "asset list" section at the end of `outline.md`

### Summary template (skeleton; the agent fills it in)

```
Content plan written; deliverables:
  📄 article.md     {kept if the user supplied a source}
  📄 script.md      {X} chars / ~{T} minutes
  📄 outline.md     {N} chapters / {M} steps + per-chapter information pool + asset list at the end

Chapter overview:
  1. <id>     <chapter title>    <S> steps ~<T>s
  2. ...

Now align on 5 items in one pass:

  1. Does the script (script.md) need changes?
     You can edit the file directly, or tell me the direction verbally.

  2. Does the development plan (outline.md) need changes? Focus on:
     - Whether the chapter split / step count / estimated time are reasonable (reasonable = 30~60s per chapter)
     - Whether each step's on-screen content is clear
     - Whether the opening "information pool" of each chapter has enough article detail to hang visuals on
     - Whether the asset list at the end is complete

  3. Which theme? My recommendations:
     ★ <recommendation 1: nameZh (id)> — because <bestFor match>; <descriptionZh summary>
     ★ <recommendation 2 / 3>
     Other options: <remaining themes, nameZh + one line>
     I can also build a new theme for you (see references/THEMES.md).

  4. How to prepare real assets? Rough look at the images this video needs: <rough list>
     a) I'll pick from <existing asset path>   b) You provide them   c) All placeholders

  5. Which development mode?

     **Regardless of mode, Chapter 1 must be completed on the main thread + reviewed by the user** (mandatory anchor).
     The difference starts at Chapter 2:

     A) Default · per-chapter confirmation (recommended)
        Pause for review after each chapter -> controllable risk / steadiest pace
     B) Sequential development after Chapter 1 (no parallelism)
        Chapters 2~N completed sequentially on the main thread, reviewed all together at the end -> medium speed / fits agents that don't support parallelism
     C) Parallel development after Chapter 1 (subagent)
        Chapters 2~N done in parallel with subagents -> fastest / user controls parallelism (how many chapters at a time)
        ⚠️ Style will vary between chapters (expected; theme constraints keep it safe)
```

After receiving feedback:
- Script / outline changes: edit the files directly, then ping once when done (or
  describe the changes verbally for the agent to make)
- **The theme must be explicit** before entering Phase 2. If the user says "you
  pick the theme", take your first recommendation, **tell the user what you
  picked and why**, and give them a chance to reverse it
- Mode selected -> enter Phase 2

---

## Phase 2 — Web development

### 2.1 Scaffold

```bash
bash <path-to-web-video-presentation>/scripts/scaffold.sh \
  ./presentation \
  --theme=<theme id selected by the user>

bash <path-to-web-video-presentation>/scripts/scaffold.sh --list-themes
```

> Custom theme -> first follow the "Create a new theme" flow in
> [`references/THEMES.md`](references/THEMES.md) to make a `themes/<my-theme>/`,
> then use `--theme=<my-theme>`.

The scaffold ships with a `01-example` demo. **Delete it** before writing the
first real chapter:

```bash
rm -rf presentation/src/chapters/01-example
```

And remove the import and array entry for `EXAMPLE_CHAPTER` in
`presentation/src/registry/chapters.ts`.

### 2.2 Chapter 1 — main thread + mandatory review

**Core**: Chapter 1 = a complete version done in one pass (pacing + visuals +
real assets all present). **There is no "skeleton version" concept** — the first
chapter must be a sample the **user can review directly**.

Why Chapter 1 must be on the main thread:

- It is the first landing of this guidance from
  [`CHAPTER-CRAFT.md`](references/CHAPTER-CRAFT.md) under the **current theme +
  current subject**
- If the guidance has blind spots / the theme colors / font tokens fall short,
  Chapter 1 will definitely expose them — at that point human feedback can fix
  the guidance / adjust the theme, **early fixes cost the least**
- Later chapters (sequential or parallel) all reference Chapter 1's code
  patterns, so Chapter 1 = the "style anchor" of this project (chapters need
  not be identical to each other, but a single chapter must be complete and
  convincing on its own)

**After finishing Chapter 1 you must stop** and wait for user review:

```
Chapter 1 <id> is done; the dev server is running at localhost:5173.

Review focus:
  □ Is the visual character right? Does it match the expectations of <theme nameZh>?
  □ Is the pacing right? Any steps too fast / too slow / too thin on content?
  □ Is the content-driven animation in place? Or are some steps mindless entrance animations?
  □ Dual-source principle: does the screen have details the voiceover doesn't read but the article can support?
  □ Anti-AI tell check: any purple-pink gradient / rounded colored borders / fake illustration / emoji?

Tell me the issues and I'll fix them targeted. When OK, say "continue" and I'll do Chapter 2 onward in the selected mode.
```

### 2.3 Chapters 2~N — per the selected mode

**Common rule across all modes**: each chapter is developed independently per
[`CHAPTER-CRAFT.md`](references/CHAPTER-CRAFT.md). **Chapters are not required
to be fully identical** — the theme colors / font tokens keep the visual
unified as a baseline; animation / pacing / visual demos are left to each
chapter's free design, which is the intended design expectation.

#### Mode A · default · per-chapter confirmation

Chapter 2 done -> pause for review -> OK -> Chapter 3 -> pause -> ... -> Chapter
N. **Each chapter is reviewed independently**, issues fixed anytime, **lowest
risk, steadiest pace**. **This is the default when the user does not specify a
mode**.

#### Mode B · sequential development after Chapter 1

Chapter 2 -> Chapter 3 -> ... -> Chapter N **completed sequentially on the main
thread, reviewed all together at the end**. Medium speed; fits environments
where the agent does not support parallel tasks.

#### Mode C · parallel development after Chapter 1 (subagent)

Use subagents to complete Chapters 2~N in parallel; maximum parallelism is
controlled by the user ("4 chapters at a time" / "2 chapters at a time").
**Fastest, but style will vary between chapters** — this is expected, because:

1. Each subagent cannot see the other subagents' output and cannot align mechanically
2. Chapter code is physically separated (one folder per chapter / its own CSS
   prefix) and won't break each other
3. Theme tokens keep the visual unified as a baseline (color / font / hero
   numbers / cards / divider character / decoration), so the character won't
   drift
4. **Inconsistent style = the breathing feel of a hand-made video** (multiple
   voices / multiple viewpoints)

The parallel subagent prompt must include:

- The current chapter's outline section (including the information pool)
- The path to `references/CHAPTER-CRAFT.md` (**single required reading** —
  visual demo requirements + progressive reveal + dual-source principle +
  anti-AI tell + code red lines + completion checklist all in this one file)
- The current theme's `descriptionZh` / `mood` / `bestFor` from `theme.json`
  (reference the character only; animation / duration / font size / emoji are
  freely decided by the chapter agent)
- **Chapter 1's code as a "code style" reference** (not a "visual copy target")
- Hard rules: independent CSS prefix per chapter (`.cd-` / `.mg-` / `.pm-` /
  ...); do not modify `chapters.ts`; run `npx tsc --noEmit` when done

**Important**: whichever mode is chosen, **the user can switch modes midway at
any time**. After Chapter 1 is OK, the user can say "do the rest in parallel" /
"do the rest per-chapter" — either works.

### 2.4 Implement a chapter (mandatory for every chapter)

Detailed guidance in [`references/CHAPTER-CRAFT.md`](references/CHAPTER-CRAFT.md)
— **single required entry**, covering: visual demo requirements / progressive
reveal / content selection / dual-source principle / basic video-demo
aesthetics / anti-AI tell / code red lines / completion checklist.

**Core points** (detailed in CHAPTER-CRAFT.md):

- **Every chapter must have a CSS / SVG / Canvas / JS visual demo**; pure-text chapters are banned
- **Progressive reveal**: lists must be 1 item = 1 step; showing everything at once is banned
- **Dual-source principle**: pacing follows the voiceover script (order must not
  change); details go back to the source article (information pool + this
  chapter's article section)
- **Run the completion checklist item by item**; if something falls short, go
  back and fix — per the "Hard self-check protocol" above (prefer Agent Teams ->
  subAgent -> self-check); **report the chapter delivery to the user only after
  fixing**

### 2.5 Bump STORAGE_KEY after major changes

After changing `chapters.ts` (adding / deleting / reordering chapters, or a
change in some chapter's `narrations.ts` length), **bump** the `STORAGE_KEY` in
`presentation/src/hooks/useStepper.ts` (e.g. `v4` -> `v5`) to avoid the
persisted cursor landing on a non-existent step.

---

## Checkpoint Audio — whether to synthesize audio (**hard gate**)

After Phase 2 ends, stop and ask the user:

```
Web page done, {N} chapters {M} steps, dev server running at localhost:5173.

Want to synthesize audio for a "auto-play recording"?
  ✓ Synthesize -> scan all chapters' narrations.ts to produce audio-segments.json,
     call the TTS provider to synthesize one mp3 per step into public/audio/.
     After synthesis, ?auto=1 mode lets you record in one take (audio and video are naturally in sync).
     Two built-in providers:
       • minimax (mmx-cli)    — default, stable Chinese voices
       • openai  (OPENAI_API_KEY) — curl-based, most already have a key
     Other backends (ElevenLabs / edge-tts free / macOS say offline /
     Azure / Google) have ready-made snippets in scripts/tts-providers/README.md.
  ✗ No synthesis -> skip Phase 3, go straight to Phase 4 with manual recording + post voiceover.
```

Synthesize -> Phase 3. No synthesis -> straight to Phase 4.

---

## Phase 3 — Audio synthesis (optional)

Detailed flow in [`references/AUDIO.md`](references/AUDIO.md). Short version:

```bash
cd presentation
npm run extract-narrations   # Scan all narrations.ts -> audio-segments.json
# Let the user glance over audio-segments.json to confirm the text is right
npm run synthesize-audio                       # Default minimax provider, incremental
# Or use the built-in openai (needs OPENAI_API_KEY):
PRESENTATION_TTS=openai npm run synthesize-audio
# Or custom: write a scripts/tts-providers/<name>.sh, see README.md in that directory
```

After synthesis, tell the user: output location / total segment count / which
segments have abnormal duration (too long = split that step; too short = thin
copy) — give one last chance to calibrate the pacing. Then enter Phase 4.

---

## Phase 4 — Recording + post-production

See [`references/RECORDING.md`](references/RECORDING.md). Two paths:

| Scenario | Recommended path |
|---|---|
| Phase 3 synthesized audio | **Auto mode one-take recording**: open `localhost:5173/?auto=1` in the browser -> press SPACE -> the whole piece plays through automatically -> stop recording -> trim head and tail, done; **no post audio alignment needed** |
| Phase 3 skipped | Default Manual mode: advance by clicking -> voiceover in any post-editing tool |

> The agent **proactively tells the user** the suitable recording path after
> Phase 3 / Checkpoint Audio.

---

## Ten principles (one-line list)

Full expansion in [`references/CHAPTER-CRAFT.md`](references/CHAPTER-CRAFT.md)
Part 0 — **look there when writing chapters**; the list below is just an index.

| # | Principle | One line |
|---|---|---|
| 1 | Fixed 16:9 stage | Content at 1920x1080 + transform scale, no responsive layout |
| 2 | Global step counter | Chapters are pure functions of step, no timers |
| 3 | Each step owns the whole screen | `if (step === N) return <FullScene />` |
| 4 | Voiceover beat = step | One beat = one step = one focused idea |
| 5 | Hidden corner controls | Progress bar / pager at opacity 0 by default |
| 6 | Stage has no chrome | No header / footer / page number / brand bar |
| 7 | **Content-driven animation** | First find the intrinsic action; entrance animation only as a fallback; use persistent subtle motion sparingly |
| 8 | Multi-item progressive reveal | 1 item = 1 step; banning a synchronized stagger of N items |
| 9 | One theme throughout | Do not flip surface colors between chapters; **color / font go through tokens**; other scales are free per chapter |
| 10 | Dual-source principle | script sets the beats; **article sets the visual density** (landed in the information pool) |

---

## Common user feedback quick reference

Simplified table in [`references/CHAPTER-CRAFT.md`](references/CHAPTER-CRAFT.md)
Part 8 "Common feedback quick reference". **Key**: first locate which layer it
is (pacing / visual / content / code), then change the smallest slice; **do not
redo the whole chapter**.

---

## Related resources

Labeled by "when to read" to avoid reading everything at once:

| File | When to read | Content |
|---|---|---|
| [`references/SCRIPT-STYLE.md`](references/SCRIPT-STYLE.md) | Required reading in Phase 1.2 | Article -> voiceover script rules, platform variants |
| [`references/OUTLINE-FORMAT.md`](references/OUTLINE-FORMAT.md) | Required reading in Phase 1.2 | outline.md field spec, naming conventions, chapter split, information pool |
| [`references/CHAPTER-CRAFT.md`](references/CHAPTER-CRAFT.md) | **Phase 2.4 single required entry per chapter** | Part 0 ten principles / Part 1 five opening questions / Part 2 relation -> action decision tree / Part 3 visual toolbox / Part 4 duration / Part 5 anti-AI-tell anti-patterns / Part 6 hard code rules / Part 7 completion checklist / Part 8 feedback quick reference |
| [`references/EXAMPLES/`](references/EXAMPLES/) | **Optional** — look at structure | Chapter structural sketches (hook / list-reveal / case-tech-review); **not templates to copy** |
| [`references/THEMES.md`](references/THEMES.md) | When selecting / creating / switching a theme | Full token contract + built-in theme list + creation flow |
| [`references/AUDIO.md`](references/AUDIO.md) | Read only in Phase 3 | Provider-agnostic audio synthesis flow, built-in minimax usage, provider switch path, troubleshooting |
| [`templates/scripts/tts-providers/README.md`](templates/scripts/tts-providers/README.md) | When switching / adding a TTS provider | Three-function contract + 2 built-in (minimax / openai) + 5 ready-made snippets (ElevenLabs / edge-tts / macOS say / Azure / Google) |
| [`references/RECORDING.md`](references/RECORDING.md) | Read only in Phase 4 | Recording tools + post-production composition |
| [`themes/`](themes) | Browse at Checkpoint Plan / Phase 1.2 | Built-in themes (each with `theme.json` + `tokens.css`) |
| [`scripts/scaffold.sh`](scripts/scaffold.sh) | Run once in Phase 2.1 | One-click project scaffold |
