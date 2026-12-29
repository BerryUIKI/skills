---
name: beautiful-article
description: "Edits and designs user-provided source material (web URL / PDF / DOCX / Markdown / plain text / screenshots / pasted notes) into a beautiful, offline-openable and shareable **single-file HTML web article**. Built on the reacticle component protocol: instead of hand-writing bare HTML/CSS, use semantic components plus a theme-constrained Raw free layer; proceeds through a small harness flow of source → plan → checkpoint confirmations → build → final review → repair, defaulting to a longform article with 100% information retention. Trigger scenarios: turn a URL/PDF/DOCX/article into a web article / longform / briefing / explainer / visual essay / tutorial / review post-mortem / proposal analysis, via phrases like 'render this as a beautiful web article / make this into a web article / produce a shareable HTML longform / reacticle article'. Produces articles only; no backends, forms, dashboards, product prototypes, or generic web apps."
---

# Beautiful Article

## Background principles

The more complex AI-generated content gets, the more the output medium matters. HTML's value is that it raises information density, visual clarity, shareability, and interactivity all at once: tables, SVG, CSS, code snippets, adjustable controls, and copy/export buttons let readers do more than just "finish reading" — they can compare, locate, adjust, re-check, and keep reusing the material. Beautiful Article turns dry, linear, hard-to-digest text material into a single-file web article with a more beautiful visual experience, a clearer reading rhythm, and easier review and sharing.


## Boundaries (decide first whether this skill applies)

- The final deliverable is a **single HTML article**, not a web app.
- The article may have a `Raw` free layer (arbitrary HTML / CSS / JS / React: interaction, layout and typography, animation, small tools,
  SVG / canvas diagrams as needed), but it **must serve reading, explanation, argument, pacing, or aesthetics**.
- **Does not** generate: backends, forms, drag-and-drop workbenches, full dashboards, product prototypes, or generic web apps.
- Information density is confirmed by the user; **100% information retention** by default, producing a longform-style web article.

If the user wants an application rather than an article, stop and clarify; do not enter this skill.

---

## Workflow overview

```
Phase 0  Intake            Decide whether this skill applies + tentative article type
   ▼
Phase 1  Source → Markdown URL/PDF/DOCX/MD/text → source.md + extraction-notes.md
         └ Main agent inline 5-item checklist self-check (escalate to a SubAgent only for complex/low-confidence sources)
   ▼
Phase 2  Editorial Planning one plan.md (four sections: Brief / Outline / Theme / Assets)
         └ Main agent inline self-check (no SubAgent, no review file)
   ▼
Phase 3  Plan Checkpoint   ★Checkpoint 1, must stop. Confirm 5 items one by one: article type (with standard retention ratio) / theme / layout / image mode / cover
   ▼
Phase 4  First Spread      Hero + first section + one signature visual (scaffold created here)
         └ First Spread Reviewer SubAgent (writes review/first-spread-review.md)
         └ ★Checkpoint 2, must stop. Confirm 2 items one by one: acceptance verdict / dev mode A/B
   ▼
Phase 5  Full Article Build Build the full web article (single agent by default; split by Section if very long)
         └ Section Reviewer SubAgent (returns pass/fail by message; no review file needed)
   ▼
Phase 6  Final Review      Editorial / Visual / Technical three-perspective final review (writes review/final-review.md)
   ▼
Phase 7  Repair            Minimal-slice fixes; write repair-log.md only if there are repairs
   ▼
Phase 8  Delivery          ★Checkpoint 3, must stop. Confirm delivery decision one by one → deliver article.html + a short editorial note
```

Workspace layout (created by the scaffold; these files are the skill's long-term memory, **do not rely on chat context alone to remember decisions**):

```text
<workspace>/
  source/   original.*  source.md  source.<lang>.md (when translation is needed)  extraction-notes.md
  plan/     plan.md                                    # single planning file: four sections Brief / Outline / Theme / Assets
  article/  Cover.tsx (default)  Article.tsx  sections/  raw-blocks/  assets/  article.html (deliverable)
  review/   first-spread-review.md  final-review.md   # only these two are regular deliverables
            source-review.md (complex sources only)  repair-log.md (only when there are repairs)
  index.html  package.json  vite.config.ts  tsconfig*.json   (build harness)
```

---

## Hard quality-check protocol (applies throughout the skill)

**The quality-check approach differs by node — not every check needs a SubAgent, and not every check needs a file.**
Spawning SubAgents or writing files unnecessarily is the #1 performance trap; follow the table strictly:

| Node | Check approach | Artifact | Why |
|---|---|---|---|
| **Phase 1 Source (default)** | Main agent inline 5-item checklist | No file | The main agent has to read through source.md anyway |
| Phase 1 Source (complex/low-confidence only) | Source Reviewer SubAgent (diff against `original.*`) | `review/source-review.md` | Silent loss can only be caught by a diff |
| **Phase 2 Plan / before Checkpoint 1** | **Main agent inline self-check (SubAgent forbidden)** | **No file** | The plan is a text decision 200–400 lines long; context is warm, so a cold-start SubAgent would be slower |
| **Phase 4 First Spread / before Checkpoint 2** | First Spread Reviewer SubAgent | `review/first-spread-review.md` | The hero sets the tone; a second independent pair of eyes makes it safer |
| **Phase 5 per Section** | Section Reviewer SubAgent | **Returns pass/fail + fix points by message (no file)** | An article may have 5–15 sections; nobody re-reads N review files |
| **Phase 6 Final / before Checkpoint 3** | Editorial + Visual + Technical Reviewer SubAgents | `review/final-review.md` | Part of the deliverable; worth archiving |

**Iron rules:**

1. **Plan Checkpoint (Phase 2 → Checkpoint 1): SubAgent QC is forbidden.** After the main agent writes plan.md, it checks **in place** against the 5-item checklist (Plan self-check section in `references/review-checklist.md`), fixes `plan/plan.md` per the verdict, **must not write any review file**, then proceeds to Checkpoint 1.
2. First Spread / Final must use SubAgents (at these nodes SubAgent value > overhead); only if no SubAgent environment is detected does the main agent backfill, noting "no SubAgent environment, main-agent fallback" at the top of the file.
3. The Section Reviewer uses a SubAgent, but **the return value is a message** (pass / fail + fix points); on fail, the main agent fixes directly, **do not let the SubAgent write `review/section-NN-review.md` files**.
4. After receiving any QC verdict: **fix the output according to the fail items first, then report "done + self-check verdict + what changed"**. Reporting raw conclusions without fixing = violation.
5. **Decision-collection rule · no silent defaults on the user's behalf**: at every checkpoint (1 / 2 / 3), every decision needing user confirmation **must be listed independently and wait for the user's reply**. The agent **may recommend** ("I recommend X because …"), but **cannot say "I went ahead with X, tell me if it's wrong"** — that deprives the user of the choice.
   - **Preferred**: if the environment has an `AskQuestion` tool, send each decision as a separate question (one call may carry multiple questions); the user confirms each via selection cards.
   - **Otherwise**: stop and **list every question numbered** in the message (each question its own paragraph, stating the recommended option + reason + alternatives), clearly say "I'll wait for your item-by-item reply before continuing", and **do not continue any subsequent work**.
   - **Never**: bundle multiple decisions into one "all approved by my recommendation / all OK?" yes/no question; do not default straight to the next step after a "one-line recommendation".

Checklists and SubAgent prompt templates for each node are in `references/review-checklist.md`.

---

## Per-phase file reading guide (progressive loading; don't read everything at once)

| Phase | Required reading | Consult on demand |
|---|---|---|
| Phase 0 Intake | `references/harness.md` | —— |
| Phase 1 Source→MD | `references/source-to-markdown.md` | `scripts/source-to-markdown-markitdown.py` · `scripts/source-to-markdown.py` |
| Phase 2 Planning | `references/article-types.md` · `references/information-density.md` · `references/plan-template.md` · `references/theme-selection.md` · `references/layout.md` · `references/asset-policy.md` · `references/cover.md` (cover composition ideas) | `references/article-types/<type>.md` · `theme-profiles/*.md` |
| Phase 4 First Spread / Phase 5 Build (revisit per section) | `references/section-build.md` · `references/component-policy.md` · `references/raw-policy.md` · selected theme `theme-profiles/<id>.md` · **cover: `references/cover.md`** | `references/scaffold.md` (once, when setting up the project) · `references/html-output.md` |
| Phase 6/7 Review & Repair | `references/review-checklist.md` · `references/repair-policy.md` | —— |
| Phase 8 Delivery | `references/html-output.md` | `references/pdf-output.md` (only if the user chooses PDF export) |

> **In long sessions agents easily forget the principles** — Phase 5 repeatedly implements N sections; **revisit** `component-policy.md` + `raw-policy.md` + the current theme's `theme-profiles/<id>.md` **before starting each time**.

---

## Phase 0 —— Intake

Decide whether this skill applies, and give a tentative article type and output mode (single HTML by default).

| What the user provides | What to do |
|---|---|
| One or more source items (URL/PDF/DOCX/MD/text/screenshot) | Proceed to Phase 1 |
| Only says "make me an X article" with no source | **Ask back**: request source material or an outline first. The skill does not invent content out of thin air for the user |
| Clearly wants an app / tool / dashboard | Stop and clarify; do not enter this skill |

**Capture the target language**: record the user's **desired final article language** at the outset (e.g., if they say "in Chinese" / "make an English version").

- **Language specified** → record it under "target language" in the Brief section of `plan/plan.md`. If it differs from the source language, Phase 1 first produces an **idiomatic translated** source, and later writing is based on the translation (see Phase 1).
- **Not specified** → by default the **final article language follows the source language**; no translation.

Self-check: does the user want an **article** or a **web app**? Is full information needed? Should more material be requested first? **Has the user specified a final language? Does it match the source language?**

---

## Phase 1 —— Source → Markdown

Normalize any input into `source/source.md`, writing uncertain items into `source/extraction-notes.md`. Rules and per-input handling are in `references/source-to-markdown.md`; use the MarkItDown main path or the lightweight fallback script for PDF/DOCX/HTML extraction.

After writing to disk, the **main agent inline self-checks** (the 5-item checklist in `references/source-to-markdown.md`), fixes per verdict before Phase 2; **only when `extraction-notes.md` marks a low-confidence / complex source** does it escalate to a standalone Source Reviewer SubAgent that does a diff check against `original.*` (writing `review/source-review.md`).

**Language handling (right after extraction)**: determine the language of `source.md`.

- **Target language not specified**, or **matches the source** → no translation; write later directly from `source.md`; final article language = source language.
- **Target language specified and differs from the source** → first produce an **idiomatic translation** `source/source.<lang>.md` (e.g., `source.zh.md` / `source.en.md`) as the **factual base** for Phase 2 and onward; keep the original `source.md` for reference. Translation requirements: **use idiomatic target language, remove translationese** (restructure sentences per target-language conventions, no word-for-word rendering, no stiff foreign syntax / stacked passives / foreign punctuation); keep terms / numbers / code / formulas / quotations accurate; keep structure and information retention ratio unchanged. Note the translation in `extraction-notes.md`.

---

## Phase 2 —— Editorial Planning

Form an editorial plan; **do not write HTML directly**. **Produce only one `plan/plan.md`** (four sections: Brief / Outline / Theme / Assets); template in `references/plan-template.md`:

- **Brief**: target reader / article type / information retention ratio / must-keep / may-cut / tone / main points / reading goal / target language / layout width / TOC / image strategy.
- **Outline**: Hero / Lead / Summary / Section list / which information each section keeps / whether each section needs Raw·Table·CodeBlock·Formula·Image / ending style.
- **Theme**: chosen theme + reason + conflict notes (see `references/theme-selection.md`).
- **Assets**: image strategy and per-image plan (see `references/asset-policy.md`; in `none` mode one sentence suffices for this section).

Article type routing is in `references/article-types.md`; information density and component ratios in `references/information-density.md`.

**Self-check method · strict constraint**: after writing `plan/plan.md`, the **main agent inline** checks against the 5-item Plan self-check list (Plan self-check section in `references/review-checklist.md`), fixes `plan/plan.md` per verdict, then **proceeds directly to Checkpoint 1; SubAgents forbidden, `review/plan-review.md` forbidden**.

---

## Phase 3 —— Plan Checkpoint (★hard node · Checkpoint 1, must stop)

**Iron rule: no silent defaults on the user's behalf. Every decision must be listed independently and wait for the user's reply.**

You may recommend ("I recommend X because …"), but **cannot** say "I've already picked X for you; tell me if it's wrong" — that smuggles the default past the user and deprives them of the choice.

**Collection method (pick one per environment):**

- **Preferred, the `AskQuestion` tool**: send each item as a separate question (one call may carry multiple questions); the user confirms via selection cards.
- **No `AskQuestion` tool**: stop and **list every question numbered + its own paragraph + recommendation + reason + alternatives** in the message, clearly say "I'll wait for your item-by-item reply before continuing", and **do not continue any subsequent work**.

Either way: each **independent decision** maps to **one independent question**; **do not bundle into an "all OK?" yes/no**.

**The 5 items requiring independent confirmation** (all required):

| # | Decision | Options (semantic labels · with standard retention ratio) | Notes |
|---|---|---|---|
| 1 | **Article type** (retention ratio bundled in) | Full longform / archival `longform · ~100%` / research report / formal analysis `full-report · ~80%` / how-to steps / onboarding guide `tutorial · ~90%` / concept / system explainer `explainer · ~80%` / dialogue / interview / podcast `dialogue · ~80%` / PR / proposal / post-mortem review `review · ~70%` / opinion / commentary / narrative `essay · ~70%` / interactive learning / getting a concept clear `interactive-explainer · ~25% excerpt + 75% AI rebuild` / decision summary / for busy readers `briefing · ~50%` / image-and-text / showcase `visual-essay · ~40%` | AI recommends one with a one-line reason. **The ratio is already bound to the type option**, so it is not a separate question (otherwise pseudo-combos like `longform + 20%` appear). To deviate from the standard, the user overrides with one free-text sentence ("I want longform + 60%"); see "How to deviate from the standard" below. |
| 2 | **Theme** | tufte / press / other registered themes (read `theme-profiles/index.json`) | AI recommends one with a one-line reason |
| 3 | **Layout width** | narrow / regular / wide / full | AI recommends one; default `regular` |
| 4 | **Image mode** (required · no "pass by default") | none / user-assets / placeholders / ai-generated | One sentence: "decides only whether to use external `Image`; `Raw` is unaffected" |
| 5 | **Cover** (3:4 book-style cover image above the TOC + body) | On (default) / Off | AI recommends "On" with one composition idea (which main visual + which cover template A/B/C/D/E). `briefing` / `dialogue` may recommend "Off". See `references/cover.md` for details. |

**TOC on by default**: since it is a single toggle and almost every article should have it, the opening message of the Plan Checkpoint can note it in one line: "TOC on by default; tell me if you want it off" — **no separate question needed**.

**Items already on defaults that need no separate question** (still state in the opening note "tell me if you want to change it", giving the user a chance to back out; do not hide them entirely):

- Final article language: follows the source language (unless the user already specified it earlier / translation is already done).
- Whether editing may cut, reorganize, or rewrite tone: allowed by default (executed per the retention ratio above).
- Whether to review a first-spread sample first: it is produced first by default (this is Phase 4).
- TOC: on by default.

If the user says "you decide" on theme, take your first recommendation, but **still list it alongside other candidates** in the options, marked "default · AI recommended", leaving room to back out; do not skip the theme question.

**How to deviate from the standard retention ratio**: every article type carries a recommended retention ratio (see table above). In most cases the standard suffices. If the user wants a refined result (e.g., "longform but only 60%" → a deeply edited longform), have the user write one free-text sentence after the opening note: "I want <type> + <X%>" as an override. After receiving it, record in the Brief section of `plan/plan.md`: "type / standard retention / user overridden to X%", and remind the user this is a "non-standard combo" — such combos require the main agent to manually adjust the body/visual ratio while writing each section.

**Plan Checkpoint opening message template (send one short note before collecting decisions):**

```
plan/plan.md is written (self-check passed). I will confirm 5 items with you one by one: article type / theme / layout width / image mode / cover.

My recommendations are below for reference (I won't choose for you):
- Type: <X> (with standard retention <Y%>. Reason: …)
- Theme: <theme> (Reason: …)
- Layout width: <width> (Reason: …)
- Image mode: <strategy> (Reason: …)
- Cover: On / Off (Reason: …; if On, composition idea: …)

Defaults you can override: language follows the source; editing cuts/reorgs allowed; TOC on; a first-spread sample will follow next.
If you want to deviate from the type's standard retention, tell me the exact percentage after answering below (e.g., "longform but only 60%").

Please confirm each item below.
```

After sending this note, **immediately** send 5 questions via AskQuestion (or, in a no-tool environment, list the 5 questions numbered and stop for a reply). **Proceed to Phase 4 only after all 5 replies are in**; if the user gave a "non-standard retention ratio" in free text, confirm the AI has recorded it in `plan/plan.md` before Phase 4.

---

## Phase 4 —— First Spread (the article's "chapter one acceptance")

First produce "cover (if on) + hero + first section + one signature visual". **The scaffold creates the workspace here**:

```bash
# Cover on by default
bash <path-to-beautiful-article>/scripts/scaffold.sh ./my-article --theme=<id>
# Cover · Off chosen at Checkpoint 1
bash <path-to-beautiful-article>/scripts/scaffold.sh ./my-article --theme=<id> --no-cover
bash <path-to-beautiful-article>/scripts/scaffold.sh --list-themes
```

It creates a Vite + React + TS workspace (installing the latest published `reacticle` from npm) + `source/ plan/ review/` memory directories + the assembler `article/Article.tsx` + one sample section component (+ default `article/Cover.tsx`, unless `--no-cover`). See `references/scaffold.md` for details.

The hero (Hero / Lead) goes into the assembler `article/Article.tsx`; **the first Section must be a standalone component** `article/sections/01-*.tsx` (the code anchor for later parallel work; see `references/section-build.md`). The **cover** (if on) replaces the `<CoverPlaceholder />` in `article/Cover.tsx` with a text-and-image composition tailored to the theme + article gist; **do not touch the shell (3:4 container + print pagination)**. Cover design guide: `references/cover.md`. Preview with `npm run dev`. It determines title character / type size / content density / Raw style / image approach / whether the theme fits.

**After the first Section is done, create the First Spread Reviewer SubAgent per the hard QC protocol**, writing `review/first-spread-review.md` (**including the 5 cover self-checks**, see `references/cover.md`); proceed to Checkpoint 2 only after fixes.

---

## Checkpoint 2 · First Spread (★hard node, must stop)

Have the user accept the hero + first Section and **choose the later dev mode**. The Checkpoint 1 decision-collection iron rule applies equally: **two items confirmed independently, no bundling; prefer AskQuestion, otherwise list numbered and stop for a reply**.

First send a short message:

```
The hero + first Section are done; preview on localhost via npm run dev.
The QC verdict is in review/first-spread-review.md (fail items fixed; list what was changed).
Please confirm two items independently: 1) acceptance verdict 2) later dev mode.
```

Then send **two independent questions** via AskQuestion (or list two numbered questions and stop for a reply):

1. **Acceptance verdict** — options: `Pass · proceed to full build` / `Local fixes · I'll send another message saying what to change` / `Theme or layout unsuitable · return to Checkpoint 1`.
2. **Later dev mode** — options: `A · single-agent sequential (default · most stable · most consistent style)` / `B · multi-agent parallel (fastest · slight style variation)`.

**Do not bundle these into "pass + A, OK?"** — the user may "pass acceptance but want B", or vice versa. Proceed to Phase 5 after both replies are in.

---

## Phase 5 —— Full Article Build

Build the full article per the dev mode chosen at Checkpoint 2. Details: `references/section-build.md` + `references/component-policy.md` + `references/raw-policy.md`.

**Iron rule · every Section must be a standalone component file** (`article/sections/NN-*.tsx`); **writing multiple Sections directly into one component is strictly forbidden**. `article/Article.tsx` is only the **assembler**: it imports and orders the Sections, owned by the **main agent**. Large Raw blocks are likewise isolated into `article/raw-blocks/NN-*.tsx`. File-level isolation is the precondition for multi-agent parallelism.

Dev mode (chosen at Checkpoint 2):

- **A · single-agent sequential (default)**: the main agent writes each `sections/NN-*.tsx` in order; most stable, most consistent style.
- **B · multi-agent parallel**: subagents **each own one** `sections/NN-*.tsx` file and develop in parallel; the **main agent owns merging and stability** — maintaining `Article.tsx` imports and order, running `npm run typecheck` / `build`, backing up theme/style consistency, resolving conflicts. Subagent prompt template: `references/section-build.md`.

Other principles: body text is the main body; all Raw uses `--ra-*` theme tokens, wild styles forbidden; 100% retention centers on a longform structure, with Raw / images as enhancement; low information density may raise the visual-block ratio, but it must still be an **article in form**.

After each Section is completed, a **Section Reviewer SubAgent** **must** run per the hard QC protocol: whether the outline task is done / whether retention ratio matches / whether it connects with neighbors / whether it is over-componentized / whether there is enough body text / whether Raw and images have a clear purpose / whether section numbering is self-consistent.

**The SubAgent returns pass/fail + fix points by message** (one-line OK on pass; list fix points on fail); **do not write `review/section-NN-review.md` files**. After receiving fail items, the main agent **fixes the corresponding section file directly**, then reports this section's delivery.

---

## Phase 6 —— Final Review (three-perspective final review)

Accept from three perspectives — reader / theme / technical — producing `review/final-review.md` + a fix list. Full hard checklist in `references/review-checklist.md`. Recommended three reviewers (at least one independent SubAgent when Teams are unavailable):

1. **Editorial Reviewer**: article quality, information tradeoffs, structure.
2. **Visual Reviewer**: theme, Raw, images, mobile.
3. **Technical Reviewer**: build, console, code / formulas, accessibility.

Core red lines: it is still an article (not an app) · retention ratio matches the Plan · must-keep information is not lost · theme character consistent · Raw has no wild styles · no obvious AI flavor · readable on desktop + mobile · HTML builds, opens, and shares.

---

## Phase 7 —— Repair (minimal slices)

Fix in the smallest units; rules in `references/repair-policy.md`. **Forbidden**: rewriting the whole article after one feedback point / changing the confirmed article structure to fix visuals / deleting content the user specified as must-keep to compress information. **Write** `review/repair-log.md` **only if there are repairs** (not written if no repairs / one-pass).

---

## Checkpoint 3 · Final (★delivery confirmation)

After final-review fixes, **stop** and let the user independently confirm the delivery decision (do not skip with "I'm going to export HTML now; this will be fine"). Prefer AskQuestion; otherwise list questions numbered in the message and stop for a reply.

- **Delivery decision** — options: `Pass · export HTML for delivery` / `Pass · export HTML + PDF together` / `Still local fixes · I'll list exactly what to fix` / `Pause for now · I want to look again`.

There is only this one decision, but **still proactively stop and ask**; do not silently default to exporting HTML.

---

## Phase 8 —— Delivery

Build and deliver (commands in `references/html-output.md`):

- `article/article.html` (self-contained single page, CSS + JS inlined, opens offline) — **main deliverable**.
- **Optional** `article/article.pdf`: generated only if Checkpoint 3 chose `Pass · export HTML + PDF together`. Command:
  ```bash
  bash <path-to-beautiful-article>/scripts/html-to-pdf.sh
  ```
  The script detects an installed chromium-family browser, injects `@media print` overrides (TOC collapses from a two-column grid to a vertical layout, TOC occupies the first page), and prints headless. Zero npm dependencies. Details / troubleshooting: `references/pdf-output.md`.
- Short editorial note: article type / retention ratio / theme / image strategy / main editorial tradeoffs.

---

## Default policies

- Output single HTML; article type `longform`; retention 100%.
- Language: if **unspecified**, **follows the source language**; if **specified and differs from source**, first produce an idiomatic translation `source/source.<lang>.md`, then write from it (de-translationese, see Phase 1).
- Theme: `tufte` for technical / evidence-first, `press` for narrative / commentary (recommended per source material).
- Layout: width default `regular`, **TOC on by default** (decoupled from theme; see `references/layout.md`; both confirmed at checkpoint).
- Images: **image mode is a required Checkpoint 1 option** (`none` / `user-assets` / `placeholders` / `ai-generated`); it decides only whether external `Image` is used; **AI images are not generated proactively**.
- Raw: **orthogonal to images, always on by default**; encouraged to use more, but must serve specific passages and use theme tokens. Choosing `none` does not affect Raw.
- Self-check: **Plan inline self-check (no SubAgent, no file)**; **First Spread and Final use SubAgents + write files**; **Section uses SubAgent + message return (no file)**. See the "Hard quality-check protocol" section for details.
- Decision collection: Checkpoints 1 / 2 / 3 — **each item confirmed independently, no silent defaults on the user's behalf**. Recommendations allowed, skipping forbidden. Prefer the `AskQuestion` tool (one independent question per item); without the tool, stop and list questions numbered for the user's reply.
- Repair: minimal slices; write `review/repair-log.md` only if there are repairs.
- **Colophon · cannot be removed**: the scaffold ships a colophon Raw block at the end of `article/Article.tsx` (`Made with [beautiful-article](github repo) · <theme> theme`, low-contrast small text, theme-token adaptive). **Every article must keep it**; deletion forbidden, moving it next to the Hero or floating it into a corner forbidden. When switching themes, update in sync both the theme name in the colophon and the `<ThemeProvider theme="...">` in `main.tsx`.
- **Cover · on by default · must combine text and image**: the scaffold creates, by default in `article/Cover.tsx`, a book-style cover image shell that is **3:4 on screen + occupies the first PDF page**, plus a placeholder (`--no-cover` disables it). The cover sits above the TOC + Hero + body and stands alone. In Phase 4 First Spread, the main agent replaces `<CoverPlaceholder />` with an image + text composition tailored to the **theme + article gist**. **Hard constraints**: shell ratio / print pagination fixed; must have visual element + text; only `--ra-*` tokens; no remote images; do not repeat Hero content. **Visual techniques are fully open**: SVG / CSS / Canvas / complex React components / any mix, the Agent's choice; whatever works well. See `references/cover.md` (5 self-checks + 5 composition templates + per-theme cover starting points). PDF export automatically makes the cover occupy the first page and starts the TOC on page 2.
- **PDF export · optional**: the main deliverable is always `article/article.html`. **Only if** Checkpoint 3 chose "Pass · export HTML + PDF together", run `bash <skill>/scripts/html-to-pdf.sh` to produce `article/article.pdf`; otherwise leave it alone. Do not default-export for the user. Details: `references/pdf-output.md`.

---

## Success criteria

- It is **first and foremost an article**.
- Final article language matches the user's intent (unspecified = follows source; specified = unified target language throughout, idiomatic, no translationese, no residual source-language fragments).
- The user-confirmed information density is respected; key source content is not accidentally lost.
- Theme character consistent; images and Raw serve reading.
- The page is more worth reading than Markdown; the HTML opens and shares directly.
- At 40% information it reads like an edited article, not a watered-down summary; at 100% like a refined longform, not a raw source dump.

---

## Related resources (annotated with "when to read")

| File | When to read | Content |
|---|---|---|
| `references/harness.md` | Phase 0 | The skill's harness perspective, six questions, state-file conventions |
| `references/source-to-markdown.md` | Phase 1 | Per-input rules for source.md, extraction self-check, script usage |
| `references/article-types.md` | Phase 2 | Article type routing overview (with per-type links) |
| `references/article-types/<type>.md` | Phase 2, after the type is selected | Single-type structure / components / Raw boundaries / image tendency / self-check |
| `references/information-density.md` | Phase 2 | Information density levels, relationship to component / visual ratios |
| `references/plan-template.md` | Phase 2 | Single `plan/plan.md` template (Brief / Outline / Theme / Assets four sections) and how to write it |
| `references/theme-selection.md` | Phase 2 | Theme selection, density/theme decoupling, new-theme constraints |
| `references/layout.md` | Phase 2 / Checkpoint | Layout: width modes (decoupled from theme) + TOC, confirmation and usage |
| `references/asset-policy.md` | Phase 2 | Four image sources, AI image prompt principles, image self-checks |
| `references/cover.md` | Phase 2 / Phase 4, when writing the cover | Book-style cover design guide (3:4 on screen / first PDF page): hard constraints, fully open visual techniques, composition templates, per-theme cover starting points, 5 self-checks |
| `references/section-build.md` | Phase 4/5 | One-section-one-file rule, single/multi-agent modes, parallel subagent prompts, main-agent merge |
| `references/component-policy.md` | Phase 4/5, per section | reacticle component protocol, prose-first, information density and component ratios |
| `references/raw-policy.md` | Phase 4/5, per section | Raw allow / deny list, token-driven, Raw self-checks |
| `references/html-output.md` | Build / delivery | dev / build / single-file HTML commands and artifacts |
| `references/pdf-output.md` | Phase 8 Delivery, when the user chooses PDF export | `html-to-pdf.sh` usage, TOC pagination principles, Raw behavior in PDF, troubleshooting |
| `references/review-checklist.md` | Phase 6 | Per-phase Reviewer checklists and prompt templates |
| `references/repair-policy.md` | Phase 7 | Minimal-slice repair table |
| `references/scaffold.md` | Phase 4, when setting up the project | What the scaffold does, usage, workspace layout, switching themes |
| `theme-profiles/index.json` + `*.md` | Phase 2 theme selection / Phase 5 writing | Theme authoring profile (for the AI to read, not CSS) |
| `scripts/scaffold.sh` | Phase 4, run once | One-click article workspace bootstrap |
| `scripts/html-to-pdf.sh` | Phase 8 Delivery, only when the user chooses PDF | HTML → PDF (headless browser + injected print CSS, zero npm dependencies) |
| `scripts/pdf-print-overrides.css` | When editing PDF styles | `@media print` overrides injected into `<head>` by `html-to-pdf.sh`: A) TOC collapses to vertical layout; B) pagination behavior (undo `.ra-section` atomization, no orphan headings, widow control, etc.); C) cover occupies the first page |
| `scripts/source-to-markdown-markitdown.py` | Phase 1 | MarkItDown main path, suited to complex PDF / DOCX / HTML |
| `scripts/source-to-markdown.py` | Phase 1 | Lightweight fallback, suited to Markdown / TXT / simple HTML or when MarkItDown is unavailable |
