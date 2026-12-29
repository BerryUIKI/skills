# Review checklist and Reviewers

> Core purpose of this file: **make each node do the right thing the right way** — don't spawn the wrong SubAgent, don't write the wrong file. Spawning SubAgents or writing review files unnecessarily is the #1 performance problem. Full rules: the "Hard quality-check protocol" section of SKILL.md.

## Per-phase QC approach (iron rules)

| Phase | QC approach | Artifact |
|---|---|---|
| **Phase 1 Source (default)** | Main agent inline 5-item checklist (see `source-to-markdown.md`) | No file |
| Phase 1 Source (complex/low-confidence only) | Source Reviewer SubAgent (diff against `original.*`) | `review/source-review.md` |
| **Phase 2 Plan / before Checkpoint 1** | **Main agent inline self-check (SubAgent forbidden)** | **No file** |
| **Phase 4 First Spread / before Checkpoint 2** | First Spread Reviewer SubAgent | `review/first-spread-review.md` |
| **Phase 5 per Section** | Section Reviewer SubAgent | **Returns pass/fail + fix points by message, no file written** |
| **Phase 6 Final / before Checkpoint 3** | Editorial + Visual + Technical Reviewer SubAgents | `review/final-review.md` |

After receiving a verdict, **fix the output according to the fail items first, then report to the user**. Reporting raw conclusions without fixing = violation.

---

## Plan self-check (Phase 2 → Checkpoint 1 · main agent inline · 5 items)

After writing `plan/plan.md`, check these 5 items **in place** and fix `plan/plan.md` itself per the verdict (do not write a new file):

1. **Brief / Outline self-consistency**: the retention ratio and each section's "retained information" add up; the Outline smuggles in nothing the Brief did not promise, and omits nothing the Brief must keep.
2. **Information tradeoffs justified**: every "may-cut" item has a reason (repetition / tangent / outdated); every "must-keep" item points to a specific passage / table / code in source.md.
3. **No over-componentization**: each section's "components needed" does not frame everything into Aside / Quote / Table; body remains the main body (prose-first, see `component-policy.md`).
4. **Raw / images have a purpose**: every position marked "Raw needed" or "Image needed" in the Outline can state in one sentence which argument / expression purpose it serves; it is not decoration.
5. **Section numbering reasonable**: Outline sections are continuous and monotonic (01 / 02 / 03 …); subsection prefixes align to the parent section (chapter 08 can only have 8.1 / 8.2 beneath it, not 5.1).

> **Never spawn a SubAgent at this step**: the content is small and context is warm; a cold-start SubAgent would be slower.

---

## First Spread self-check checklist (Phase 4 → before Checkpoint 2 · SubAgent)

The SubAgent reads `article/Article.tsx`, `article/sections/01-*.tsx`, `article/Cover.tsx` (if any), `plan/plan.md`, and the selected theme `theme-profiles/<id>.md`, checks against the checklist, and writes `review/first-spread-review.md`:

- **Cover** (if on · 5 self-checks in `cover.md`): combines text and image, faithful to the theme (only `--ra-*` tokens), faithful to content (cover visual matches the body gist), proportions adapt (no misplacement on screen 3:4 or first PDF page), and does not repeat Hero content?
- Does the hero look like an article, not a landing page? Does the reader immediately know what the article solves?
- Does the first section have reading rhythm? Does Raw serve understanding? Do images serve expression? Readable on mobile?
- Is the theme character right? Is the layout width appropriate?
- Does the code build (`npm run dev` clean), with no red errors in the browser console?

Prompt template:

```text
Act as First Spread Reviewer. Read article/Cover.tsx (if any), article/Article.tsx,
article/sections/01-*.tsx, plan/plan.md, theme-profiles/<id>.md, references/cover.md
(if there is a cover), and check item by item against the First Spread self-check checklist. Write the verdict into
review/first-spread-review.md (pass / fail + evidence + must-fix items + rewrite suggestions).
Do not change files for me, and do not give generic praise.
```

After receiving the verdict, the main agent **fixes fail items first**, then proceeds to Checkpoint 2.

---

## Section self-check checklist (Phase 5 per Section · SubAgent · message return)

The SubAgent reads the corresponding `sections/<NN>-*.tsx`, this section's passage in `plan/plan.md`, and the corresponding content of `source/source.md`, checks against the checklist, and **returns the verdict by message**:

- Is this section's outline task done?
- Does it match the Brief retention ratio? Is must-keep information not lost?
- Does it connect with preceding and following sections? No duplication or contradiction?
- No over-componentization? Sufficient body?
- Do Raw and images have a clear purpose?
- **This section's numbering self-consistent**: `Section index` equals the `<NN>` assigned by the main agent; each `Subsection` prefix equals `<NN>` (e.g., if `<NN>=08`, subsections are 8.1 / 8.2, **not** 5.1).

Prompt template:

```text
Act as Section Reviewer. Read article/sections/<NN>-*.tsx, this section's passage in plan/plan.md,
corresponding content of source/source.md, theme-profiles/<id>.md.
Check item by item against the Section self-check checklist, and **return directly by message**:
- First line: pass / fail
- If fail: list fix points (with line numbers / code snippet evidence)
Do not write any review file. Do not change files for me. Do not give generic praise.
```

After receiving fail items, the main agent **fixes the corresponding section file directly**, then reports this section's delivery.

---

## Phase 6 final review, three perspectives (SubAgent · writes `review/final-review.md`)

**Editorial Reviewer** (article quality, information tradeoffs, structure)

- It is still an article, not a web app.
- Retention ratio matches the Brief; must-keep information is not lost.
- Language matches the Brief: unified target language throughout, idiomatic, no translationese, no residual source-language fragments (captions / quotations / terms count too).
- No vague titles, card piles, or over-summarizing.

**Visual Reviewer** (theme, Raw, images, mobile)

- Theme character consistent; Raw has no wild styles (all via `--ra-*` tokens).
- Images match the theme and context, do not steal the body's show, and are not redundant with Raw.
- No obvious AI flavor: decorative visuals, purple-pink gradients, rounded colored cards, fake illustrations, emoji decoration.
- Readable on desktop and mobile, with no text overflow / occlusion / blank anomalies.

**Technical Reviewer** (build, console, code / formulas, accessibility, numbering)

- `npm run html` builds; `article/article.html` opens and shares.
- No console errors; code / formula highlighting matches the theme.
- Images have alt text, links work, heading levels reasonable.
- **Section numbering self-consistent across the whole article** (`index` is a hand-written string; the component neither auto-numbers nor validates):
  - `Section` numbers continuous and monotonic: `01 / 02 / 03 …`, no skips, duplicates, or wrong order.
  - Each `Subsection` prefix equals its parent `Section` number: chapter 08 has `8.1 / 8.2`; `5.1` must never appear.
  - Numbers agree across the left TOC, the `plan/plan.md` Outline section order, and the article itself.
  - Copy down the rendered (or TOC) number of each `Section` / `Subsection` one by one and compare; **do not rely on code order alone** — under parallel mode (dev mode B), subagents cannot see their place in the whole article and are most likely to err here.

Prompt template:

```text
Act as the <Editorial / Visual / Technical> Reviewer. Read plan/plan.md, source/source.md,
article/Article.tsx and all article/sections/*.tsx, theme-profiles/<id>.md.
Check item by item against this perspective's final-review checklist, and append the verdict to the
"<perspective>" section of review/final-review.md (pass / fail + evidence + must-fix items + rewrite suggestions).
Do not change files for me, do not give generic praise.
```

The three perspectives may spawn SubAgents in parallel; after collecting verdicts, the main agent repairs fail items in minimal slices (see `repair-policy.md`).
