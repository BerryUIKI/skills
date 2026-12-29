# `outline.md` format spec

The deliverable file for video chapter planning. **The user can edit it
directly**, so the format must be human-friendly (Markdown, not JSON / YAML).

!Important: after reading this file, continue reading the whole of
[`CHAPTER-CRAFT.md`](CHAPTER-CRAFT.md) to understand the real requirements for
the web visuals, before starting to write the outline.

> ## ⚠️ The outline is a development plan, not a visual plan
>
> The outline plans only **pacing + content + information density**:
>
> - Chapter split / step count per chapter / estimated time per step
> - On-screen content per step (hero / slogan / data / list item)
> - Chapter-level **information pool** (numbers / quotes / cases / tags extracted
>   from the article)
>
> **The step count in the outline is an initial estimate.** The final step count
> follows the chapter's `narrations.ts` at implementation time — the latter is
> both the step-count source and the audio synthesis source (see
> [`CHAPTER-CRAFT.md`](CHAPTER-CRAFT.md) "Minimal constraints at the code layer"
> + [`AUDIO.md`](AUDIO.md)). If the implemented chapter step count disagrees
> with the outline, just sync the outline back; there is no need to insist on a
> perfect match.

> **Required reading before writing the outline** (dual-source principle,
> [CHAPTER-CRAFT.md Part 0 principle 10](CHAPTER-CRAFT.md#dual-sources-pacing-follows-the-script-details-go-back-to-the-source-article)):
>
> - **`script.md`** — sets the **beats**: split by `---`, 1~2 steps per beat with
>   estimated time
> - **`article.md`** (if any) — sets the **on-screen information density**:
>   extract the **information pool** in the opening section of each chapter

---

## Abstract example (see the format)

````markdown
# Video Outline

> **Theme**: `<theme-id>` (selected at Checkpoint Plan) — <one-line style description>
> **Total duration**: about <T> min <S> sec (voiceover ~<X> chars / 4 chars per second)
> **Chapter count**: <N> chapters / <M> steps

---

## 1. <chapter-id> — <chapter title> (<S> steps · ~<T>s)

**Information pool** (the chapter agent hangs corner tags / subtitles / pull-quotes / mono cues as needed):
- <type: number / quote / source / case / glossary / date / comparison / ...>: <content> — <source article §X / Lxx>
- ...

**Development plan**:

- step 1 (~Ts) — <on-screen content>
- ...

Voiceover excerpt:
> <1~3 excerpt lines, mapped to the full text in script.md>

---

## 2. <chapter-id> — ...
````

> **About duration**: the outline **only** writes the `(~Ts)` voiceover estimate
> per step (for audio-video alignment); **never** writes animation duration /
> stagger offset / keyframe values. Those are decided at chapter development time
> ([`CHAPTER-CRAFT.md`](CHAPTER-CRAFT.md) Part 3 duration reference).

> **Want a concrete example**:
> - Hook-style opening structure -> [`EXAMPLES/hook-chapter/`](EXAMPLES/hook-chapter/)
> - List-style chapter structure -> [`EXAMPLES/list-reveal/`](EXAMPLES/list-reveal/)
> - Tech review style (hands-on / comparison / benchmarks) -> [`EXAMPLES/case-tech-review/`](EXAMPLES/case-tech-review/)

---

## Field conventions

### Top metadata block

Use a blockquote (`>`) so the overall scale can be scanned at a glance:

| Field | Required | Description |
|---|---|---|
| **Theme** | ✓ | Must be selected at Checkpoint Plan. The chapter agent follows the theme color / font tokens at implementation; animation / pacing / visual demos are freely designed per chapter |
| **Total duration** | ✓ | Estimated voiceover duration (Chinese ~250 chars / minute) |
| **Chapter count** | ✓ | `N chapters / M steps` |

### Chapter title: `## N. <id> — <title> (<S> steps · ~<T>s)`

| Part | Rule |
|---|---|
| `N` | 1-indexed order, aligned with the registration order in `chapters.ts` |
| `<id>` | **lowercase + hyphens**. Becomes the React `key` / folder name (`src/chapters/0N-<id>/`) / audio subdirectory (`public/audio/<id>/`) |
| `<title>` | Human-readable title. **Does not** enter the React code |
| `<S> steps` | Total step count for the chapter |
| `~<T>s` | Estimated total voiceover time for the chapter (Chinese ~4 chars/sec) |

Valid ids: `coldopen`, `hook`, `why-good`, `why-good-text-render`.
Invalid: `why_good` (use hyphens), `Hook` (lowercase), `chapter-one` (must be
Latin characters).

### Opening "information pool" of each chapter (**core implementation of the dual-source principle**)

Each chapter lists the detail set extracted from `article.md` independently,
**so the chapter agent can draw on it as needed** when implementing each step's
screen — it may hang as a bottom-right mono corner tag / small subtitle /
pull-quote / data overlay.

#### Information pool entry format

```
- <type>: <concrete content> — <source article §X / Lxx or brief note>
```

> **No article (user supplied the script directly)**: the information pool
> degrades to "proactively design on-screen information density" — rely on
> numbers / comparisons / metadata so the screen is denser than the voiceover.
> You may list a "screen decoration element pool" rather than an "article
> extraction pool".

### Step list: **1 line per step**

```
- step N (~Ts) — <on-screen content>
```

| Rule | Reason |
|---|---|
| `step N` 1-indexed | At implementation the agent writes `if (step === N - 1) ...` (mind the zero-based offset) |
| **`(~Ts)`** required | Estimated from the matching script.md voiceover segment's char count / 4 (Chinese ~4 chars/sec). Range 3~10s |
| **On-screen content** | One sentence describing what is on the stage at this step: hero / slogan / data / decoration element. **<= 1 line**; anything more should be split into steps |
| **No animation** | Hardcoding = turning the agent into a translator (see the top box of this file) |
| **No duration values / stagger offsets** | These are decided at chapter development time |
| **No implementation means** | The filter / SVG / Canvas choice is left to the chapter agent |


### Voiceover excerpt (end of each chapter, optional but recommended)

Condense 1~3 lines; **not the full script**, for the chapter planning stage to
check "what this chapter is about". The full text goes back to `script.md`. An
`outline.md` chapter = the passage in `script.md` between two clear topic
switches.

> Audio synthesis ([`AUDIO.md`](AUDIO.md)) **goes back to `script.md`** to split
> the full text; it **does not** use the outline excerpt.

---

## Naming rules quick reference

| Object | Rule | Example |
|---|---|---|
| Chapter id | Lowercase + hyphens | `coldopen`, `why-good` |
| Chapter folder | `0N-<id>` | `src/chapters/01-coldopen/` |
| Chapter component | PascalCase | `Coldopen.tsx`, `WhyGood.tsx` |
| Chapter CSS class prefix | Chapter abbreviation (avoid cross-chapter clashes) | `.cd-` / `.wg-` / `.mg-` |
| Audio subdirectory | `<id>/` | `public/audio/coldopen/` |
| Audio file | `<step-N>.mp3` (1-indexed) | `public/audio/coldopen/1.mp3` |

---

## Rules of thumb for chapter splitting

- **3~8 steps per chapter.** Fewer than 3 is too thin; more than 8 and viewers
  forget what the chapter is about
- **Total duration / 30 seconds** ≈ chapter count (about 30~60 seconds per
  chapter)
- **One chapter = one focused topic.** "Why it's strong + how to use it" is two
  chapters, not one
- **Chapter boundary = where the presenter changes tone / topic in the script.**
  When reading `script.md`, wherever you instinctively want to "clear your
  throat and move to the next passage" is the chapter boundary
- **Slow-pace / long-take style topics** (midnight-press / cinematic opening)
  may go down to 2~3 steps per chapter; **information-dense** (tech review /
  comparison tables) may widen to 8~10 steps per chapter

---

## Asset list (end of outline.md)

```markdown
## Asset list

### 1. coldopen
- ✓ <asset 1 description> (<in-place path>)
- ⚠️ <asset 2 description> (to be provided)
- ⚠️ <asset 3 description> (to be provided)

---

## Self-check (mandatory after writing the outline; cannot skip)

> ⚠️ **Hard process**: after writing the outline you **must** run the self-check
> -> revise -> submit three steps. **Writing it and going straight to Checkpoint
> Plan for user alignment is banned.**
>
> **Execution order** (falling back by capability):
>
> 1. **Prefer Agent Teams**: spin up an independent reviewer agent, pass it
>    `outline.md` + this section's checklist + the `script.md` / `article.md`
>    paths, and have it **verify item by item + produce conclusions** (which fail
>    + evidence).
> 2. **Then subAgent**: if the current agent has no Teams but can spawn a
>    subagent, use a subagent for the same flow.
> 3. **Neither**: verify yourself **strictly item by item**.
>
> After getting the conclusions, **first fix the outline per the failing items,
> then enter Checkpoint Plan**.

- [ ] Every step is a **single on-screen content description**, with no "animation" line / "means" line
- [ ] No step states a specific milliseconds / seconds count (except the `(~Ts)` voiceover estimate)
- [ ] The opening section of each chapter has an "information pool" block with at least 3 article extraction entries, **each carrying a source annotation** (`— source article §X / Lxx`) — without the annotation the chapter agent can't go back to the source
- [ ] **The sum of all step `(~Ts)` ≈ the total duration declared at the top** (margin < 10%) — a mismatch means the pacing plan is off
- [ ] Chapter split follows the "3~8 steps / 30~60s one focused topic" rule of thumb
- [ ] The end "asset list" is split by chapter, clearly marked ✓ / ⚠️
- [ ] The script contains no titles, numbers, or other non-voiceover content; only normally readable human content

Take a look after writing: **is the outline clean enough that the chapter agent
can start immediately from it, while still leaving design room**? Yes = passes.
If even you feel it's "too empty, the agent won't know what animation to pick",
