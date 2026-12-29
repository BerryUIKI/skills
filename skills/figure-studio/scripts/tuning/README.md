# Evaluation and tuning tools

These tools answer one question: **after reading `SKILL.md`, can the Agent get the figure right on the first try?** The renderer's own correctness is covered by `scripts/test/engine.test.mjs`; what is measured here is the Agent's real trajectory: first-pass `finalize` rate, repair rounds, the most frequent rule codes hit, token usage and duration, and the ability to compare different configurations on the same set of tasks.

| File | Purpose |
|---|---|
| `../../evals/evals.json` | 84 tasks. Each has `prompt`, `expected_output`, `assertions` (human-readable claims), `checks` (machine-decidable checks), `category`, `difficulty`, `lang` |
| `../../evals/files/` | Input materials used by the tasks: service inventories, Mermaid, draw.io, Excalidraw, Archify JSON, before/after diff pairs, incident records, paper excerpts |
| `grade.mjs` | Scores one run; writes a `grading.json` per run directory (skill-creator format) |
| `trace.mjs` | Aggregates a whole run into `benchmark.json` and `benchmark.md` |
| `lib.mjs` | Shared helpers: traverse directories, parse transcripts, read connector bindings from PPTX/draw.io/Excalidraw |

Zero dependencies; runs directly on Node 18+.

## Task distribution

| Category `category` | Count | Content |
|---|---|---|
| `arch` | 17 | Microservices, K8s, multi-region, zero trust, C4; includes full-panorama graphs with 60 and 80 components |
| `repo` | 10 | Draw from the scripts already committed in this repo; `sources` must be verified via `--repo-root`; includes two negative cases: a nonexistent path and a credential-bearing URL |
| `families` | 29 | Sequence, swimlane, data lineage, state machine, ER, class diagram, timeline, trace waterfall (3–4 each), plus tree, mindmap, quadrant |
| `diff` | 5 | `fig diff` change comparison |
| `research` | 13 | Conference/journal method figures, multipanel, thesis, NSFC grayscale roadmap, style lock |
| `social-redraw` | 8 | Hand-drawn social posts (Xiaohongshu / official account), redrawn from Mermaid, draw.io, Excalidraw, Archify legacy figures |

42 Chinese tasks, 40 English. `difficulty` is `easy`, `medium`, or `hard`.

## Running a round

### 1. Prepare the run directory

One directory per task, named `eval-<id>` (also recognized: `eval-<id>-<any suffix>`, `<id>-<name>`, `<name>`). When running several configurations for the same task, use the skill-creator layout:

```text
runs/2026-11-27/
├── eval-1/
│   ├── with_skill/       ← Agent with figure-studio installed
│   │   ├── transcript.jsonl
│   │   ├── rag.fig.json
│   │   └── out/...      ← finalize outputs and receipt
│   ├── without_skill/    ← baseline without the skill
│   └── baseline/         ← comparison configuration for the same task (optional)
└── eval-2/...
```

With only one configuration, put the files directly under `eval-<id>/` (the configuration is recorded as `run`). You can add another `run-1/`, `run-2/` layer for repeated trials.

### 2. Have the Agent work the tasks

Open a new session per task, set the working directory to that task's run directory, copy in the materials listed in `files`, then send the `prompt` verbatim. Headless Claude Code produces a parseable transcript directly:

```bash
cd runs/2026-11-27/eval-1/with_skill
claude -p "$(node -e "console.log(require('<skill>/evals/evals.json').evals.find(e=>e.id===1).prompt)")" \
  --output-format stream-json --verbose > transcript.jsonl
```

- `transcript.jsonl`: stream-json transcript; the result, rule codes, tokens, duration and cost of each `finalize` can be counted precisely.
- `transcript.md`: any plain-text record works; `finalize` success/failure is matched by text pattern, and the summary marks it as approximate.
- `timing.json`: the skill-creator timing file (`total_tokens`, `duration_ms`), used when there is no transcript.

Tasks marked "continue in the same session as eval N" (e.g. 5, 72) must be asked within the previous task's session. `repo` tasks run at the root of this repo (or a copy), where the Agent can run `git rev-parse HEAD`.

You can also batch-run with the skill-creator runner: hand it `evals/evals.json` and place the outputs in the directory layout above.

### 3. Score

```bash
node scripts/tuning/grade.mjs runs/2026-11-27            # all tasks
node scripts/tuning/grade.mjs runs/2026-11-27 --eval 12  # one task only
node scripts/tuning/grade.mjs runs/2026-11-27 --json --no-write
```

Each run directory gets a `grading.json`:

```json
{
  "eval_id": 1, "eval_name": "rag-method-figure-neurips", "config": "with_skill",
  "expectations": [{ "text": "finalize targeted the paper.neurips destination and the receipt status is pass", "passed": true, "evidence": "out/rag.receipt.json: pass journal-plain @ paper.neurips" }],
  "manual": [{ "text": "the reply separates automated checks from a visual review", "reason": "no transcript" }],
  "summary": { "passed": 6, "failed": 0, "total": 6, "pass_rate": 1, "manual": 1 },
  "trace": { "finalizeCalls": 2, "firstFinalize": "fail", "repairRounds": 1, "errorCodes": ["type/below-floor"] }
}
```

- `expectations` hold only machine-decidable claims; `passed` is always a boolean, ready to feed the skill-creator viewer.
- `manual` holds claims that need a human or model judgment (aesthetics, wording, fidelity to the materials), plus checks that could not be decided for lack of a transcript. The skill-creator grader agent can fill these in.

The mapping between assertions and checks lives in `checks[].a` (assertion index); when an assertion carries several checks, all must pass. Check types:

| `type` | What it looks at |
|---|---|
| `no-presentational-fields` | No coordinates, colours, or font sizes in any `*.fig.json` (same rules as the engine) |
| `fig` `figs` `count` `labels` `node` `field` | Structure file: diagram kind, file count, array length, whether text appears, an element's attribute, a field's value |
| `delta-from` | How many ids were added/removed relative to a given base file (follow-up revision tasks) |
| `receipt` `figure` `receipts-same` `no-diagnostic` `diagnostic` | Receipt: whether it passed at a given destination/style; size and font size; whether a set of figures share one style; whether a rule code appears |
| `output` `html-offline` | Whether the artifact exists; whether the HTML loads no external resources |
| `binding` | Unpacks the `.pptx` directly, reads `.drawio` / `.excalidraw`, counts the share of connectors bound at both ends; does not trust the tool's self-report |
| `repo-verified` | The receipt's `repository` block: number of source bindings verified through `--repo-root` |
| `diff` | `*.diff.json`: whether identical, number of changes, count per change kind |
| `transcript` `finalize-calls` | Whether the last reply mentions something; number of `finalize` calls and repair rounds (requires a transcript) |
| `any` `not` | Combinators |

### 4. Aggregate

```bash
node scripts/tuning/trace.mjs runs/2026-11-27
node scripts/tuning/trace.mjs runs/a runs/b --out runs/compare   # compare two rounds; config names are prefixed with the directory name
```

`benchmark.md` reports per configuration:

- **First-pass finalize rate**: the share of runs whose first `finalize` passed. v2 target ≥ 90%.
- **Mean repair rounds**: a call following a failing `finalize` of the same file counts as one round. v2 target ≤ 0.25.
- **Final pass rate**: at least one passing receipt at the end of the run.
- **Automated assertion pass rate**, broken down by category.
- **Top 10 error codes**: error codes from failing `finalize` outputs plus those in the final receipts. This is the main basis for tuning `SKILL.md` and engine defaults.
- Mean tokens, duration, total cost (counted only when present in the transcript).

### 5. Tuning loop

1. Look at the Top 10 error codes and pick the most frequent.
2. Open that task's `transcript.jsonl` and see why the Agent got it wrong: `SKILL.md` is unclear, the `references/families/<kind>.md` example is ambiguous, or an engine default is unreasonable.
3. Change the docs or the engine; **rerun only the affected categories** (e.g. run task by task with `--eval`, or copy only the relevant task directories).
4. Compare before and after rounds with `trace.mjs runs/before runs/after`; merge only if the first-pass rate and repair rounds did not get worse.

## Blind comparison of the same task

Automated assertions can only prove "compliant delivery"; whether it looks good needs blind review.

1. Pick a batch from the 84 tasks: about 20 engineering scenarios and about 20 research/hand-drawn.
2. For each task, add a configuration directory under the same layout (`baseline/`, or `compare-<name>/`) and run the same `prompt` with the approach being compared.
3. Screenshot every candidate consistently: same viewport width (1440 px for screen) or export PNG at the destination's final size; strip file names, watermarks and tool UI; randomize names as A/B.
4. Review (humans first, vision models second), answering for each pair: which is easier to read? Any wrong connections, overlapping text, or cropping? Is it usable in the declared destination (column width, slide)?
5. Report win rate by scenario separately.
6. Measure geometric defects with one consistent ruler: use a headless browser to measure overlap, crossing and cropping in each HTML/SVG; do not rely on each tool's self-check.

Review sheets and screenshots go under `blind/` in the run directory. Run directories are not committed to the repo.

## Known limitations

- `transcript.md` success/failure is text-matched and marked approximate; use stream-json for precise counts.
- `repo` tasks depend on this repo's commit history: only committed files are referenced (`scripts/release/`, `skills/motion-showreel/scripts/`, `skills/gpt-image-2/scripts/`). The `revision` differs in another clone; that is expected.
- A few tasks' checks reference styles being added (`cn-thesis`, `pencil-draft`, etc.); they always sit alongside existing styles, which still pass.
