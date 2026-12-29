# Harness perspective

The focus of this skill is not a "prompt" but a small harness. It answers six questions:

| Harness part | Problem this skill solves | Design means |
|---|---|---|
| Context management | What the model actually sees | Raw source unified into `source.md`; references read in stages |
| Tool system | What inputs / outputs can be handled | URL / PDF / DOCX / Markdown / screenshots / image assets / local build / browser check |
| Execution orchestration | What to do next | Phased phases, checkpoints, first-spread sample, full build, acceptance repair |
| State and memory | How decisions persist across steps | `source.md`, `plan/plan.md` (Brief/Outline/Theme/Assets combined in one), `review/first-spread-review.md`, `review/final-review.md` |
| Evaluation and observation | How to know whether the article is good | Plan: main-agent inline self-check; First Spread / Final: SubAgent + written file; Section: SubAgent + message return |
| Constraints and recovery | How to fix after going off track | Minimal-slice repair; blind full-article rewrite forbidden |

## State files are long-term memory

The agent **should not rely on chat context to remember key decisions**. Cross-phase decisions are persisted to the files below — about 5 fewer than the earlier version:

```text
source/source.md             # unified source material (original language, factual base)
source/source.<lang>.md      # only when translation is needed: idiomatic translation, the factual base for later writing
source/extraction-notes.md   # extraction risks / losses / to supplement / language and translation notes
plan/plan.md                 # single planning file: Brief / Outline / Theme / Assets combined in one
review/first-spread-review.md  # First Spread SubAgent verdict (basis for hero acceptance)
review/final-review.md         # three-perspective final-review verdict (part of the deliverable)
review/source-review.md        # only for complex / low-confidence sources
review/repair-log.md           # only when there are repairs
```

In a long session, if unsure about a confirmed decision, **re-read these files**; do not reinvent from memory.

## One-sentence positioning

> Beautiful Article edits and designs source material into a beautiful web article; it is first an **article**, not a web app. Interaction, Raw, and images all serve reading.
