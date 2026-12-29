# Show production progress on demand

During requirement Q&A, watch whether the user says things like "want to see the process", "show as you go", "watch progress live", "show me each stage". If the intent is clear, enable it without asking again; if not expressed, keep the default final workspace preview and don't add a mandatory question. Record the user's original words, whether enabled, and the progress page link in the requirement summary and brief. It can also be opened mid-way; existing results can be published directly.

This is a display entry for the same production flow. The original requirement confirmation, style confirmation, real voiceover timeline, per-shot self-check, final export confirmation, and final acceptance proceed as usual; the user isn't required to reply after every progress update. Don't lower quality, simplify shots, rewrite the script, use estimated voiceover, or make extra paid TTS calls in order to show progress. Just update existing results.

## Open a stable entry early

After the user asks, launch in the agreed project directory:

```sh
node <skill>/scripts/editor.mjs <project> --progress
```

Proactively open the printed local URL. Progress and editing share one workspace; the top bar's "Production progress" opens the stage drawer, keeping a single set of top bar and picture controls. It can start as an empty directory with no `index.html`, audio, or production specs yet; it then shows the requirement stage and explanation, generates no placeholder sample, and doesn't decide duration and frame rate on its own. After requirements are confirmed, scaffold the same directory normally. Keep the service running; this link stays the project entry. When a playable version is ready, that version's full workspace opens automatically; the browser address changes to the version address, so the user needn't switch links manually.

## Update while building

Stage IDs: `brief` requirements and script, `style` style and picture, `narration` voiceover sample, `scenes` shot production, `audio` score and SFX, `review` final preview. Statuses: `pending`, `running`, `ready`, `failed`, `skipped`, `waiting` (awaiting user feedback); stages not needed (no voiceover / silent) are marked explicitly as not required.

```sh
node <skill>/scripts/progress.mjs <project> --stage brief --status running --message "Confirming content, aspect, and sound plan"
node <skill>/scripts/progress.mjs <project> --stage scenes --status running --done 2 --total 8 --message "Two shots self-checked; continuing the third"
node <skill>/scripts/progress.mjs <project> --stage narration --status skipped --message "This piece has no voiceover"
```

When no new count is given, keep the existing completed count. Publishing partial shots defaults to still in production; set `--status ready` only when the whole stage is done. Counts are actual completions only; don't fabricate percentages with a timer. A stage's subtask completion can update the count, not refresh on every keystroke. Update the explanation when starting a new stage, getting a previewable result, or hitting an issue needing the user's action. In progress, a spinner shows; the top bar keeps the current stage and completed count; the animation only conveys that the task isn't finished, not a simulated completion ratio. Use `waiting` when awaiting confirmation; don't keep the spinning to create the illusion that computation is ongoing.

### On confirmation, release waiting first

The progress page only reads state published by the production side; it can't read the conversation itself. **The first action after user confirmation must sync the status**, then research, download fonts, scaffold the project, or build shots; don't wait until the next result is done to update. After requirement confirmation the script usually isn't finished yet, so first restore the current stage's production status; don't pass confirmation as script completion:

```sh
node <skill>/scripts/progress.mjs <project> --stage brief --confirm --message "Requirements confirmed; organizing script and storyboard"
```

When the current stage's results are genuinely complete and the next stage is about to begin, write both statuses in one call:

```sh
node <skill>/scripts/progress.mjs <project> --stage style --confirm --next scenes --message "Style confirmed; producing the first shot"
```

`--confirm` is called only on real user feedback; repeating it doesn't roll progress backward. When a confirmed stage needs feedback again, use `--status waiting --reopen` to explicitly start a new round, e.g. revised style frames or final preview; don't overwrite a received confirmation with an old pending message. Publishing completed results of an earlier stage doesn't take over the current stage. `--confirm` only syncs production state; it doesn't generate MP4 and doesn't waive later confirmations or acceptance.

If source file changes are detected while waiting, the page notes state may be out of sync; if in production or waiting for over three minutes without update, an unreported hint also shows. These hints don't auto-approve, advance stages, or publish files. When seen, check the conversation and actual work, report the real state, and don't cover up missed reports with timestamp refreshes.

Style frames and voice samples reuse the original workflow artifacts; self-check then publish:

```sh
node <skill>/scripts/progress.mjs <project> --stage brief --preview brief.md --name "Requirements and storyboard" --status ready
node <skill>/scripts/progress.mjs <project> --stage style --preview qa/directions.png --name "Style directions" --status waiting --message "Three style directions; waiting for your choice"
node <skill>/scripts/progress.mjs <project> --stage narration --preview audio/voice-sample.wav --message "Short voice sample generated from your original script"
```

Only images, audio, or `.md/.txt/.json` docs inside the project are accepted; they're copied as independent artifacts, so later edits to source files don't break the sample being viewed. Requirements, style, sound, and other stages keep corresponding result buttons under them. The shot production stage shows only status, completed count, and progress bar, not every shot in the upper right; shots and full versions switch in the picture preview toolbar's selector. A stage being ready doesn't mean the user approved it. The requirement/script stage shows real text progress; corresponding artifacts show only after picture or audio exist.

## Publish each shot as it's done

This is a production method, not back-filling progress afterward. Before starting the first shot, set the total and update `0/N running`; as soon as the first shot is self-checked, publish it so the user can look first, then continue to the second. Long-form reuses existing chapter/shot modules and asset caches where possible; package completed shots as an independently playable directory. That directory has its own `index.html`, `DUR`, and actual dependencies; rendering uses the same shot implementation, no low-quality proxy or approximate animation is made. The first shot can be published even though the whole film doesn't exist yet; other unmade shots aren't checked.

```sh
node <skill>/scripts/progress.mjs <project> --stage scenes --status running --done 0 --total 8 --message "Working on the first shot"
node <skill>/scripts/progress.mjs <project> --stage scenes --shot s01 --total 8 --name "Shot 1: seed falls" --publish shots/s01 --size 1920x1080 --fps 30 --message "First shot self-checked and playable; continuing the second"
node <skill>/scripts/progress.mjs <project> --stage scenes --shot s02 --total 8 --name "Shot 2: leaf unfolds" --publish shots/s02 --size 1920x1080 --fps 30
```

`--shot` is scenes-only and needs a stable ID and `--total`. It's added to the artifact list and the completed count updates only after checks pass; a revision of the same ID replaces the original artifact, no duplicate count. On failure, the old artifact and original count are kept. Independent preview only needs copying and checking that shot's directory; the whole film isn't required first, and no MP4 is encoded. The user can switch any completed shot or full preview in the picture area's shot selector; actively looking back pauses auto-switching, so it isn't immediately pulled back to the latest version. Final composition continues using the original timeline, sound, and acceptance flow; these previews aren't auto-stitched into the final.

Old single-page projects can also be published as a full stage, but don't wait until the whole batch of shots is written before showing for the sake of this entry. The same principle applies to long-form: give the first shot / first chapter first, not the whole film before updating progress.

## Publish playable stage versions

When a shot or stage that can be checked independently is done, **self-check per the original flow first**, then publish the playable project. Specs use values the user already confirmed:

```sh
node <skill>/scripts/progress.mjs <project> --stage scenes --publish . --size 1920x1080 --fps 30 --message "Current completed shots; final score not added yet"
```

`--publish .` copies the current project into an independent version with assets, fonts, audio, and runtime dependencies, runs the original determinism checks in the copy, then publishes; it doesn't encode MP4. Another complete project directory inside `<project>` (with `index.html`) can be published, e.g. a chapter or standalone motion preview. Undone parts must be stated in the message; don't pass a starter as a completed shot. Without a mix yet, a silent preview is fine; don't call the preview voiceover-aligned.

The progress page reads state once a second. After a new version passes publish checks it opens in the full workspace, loading the original scene, fonts, and real audition; a failed publish keeps the previous version. Code being written isn't hot-reloaded directly into the user's page. The user can turn off "auto-switch stage version" and choose when to switch. Stage versions are read-only, keeping playback, scrubbing, and frame-by-frame checks; track editing and export aren't open.

After audio is done, publish `--stage audio` the same way so the user can review picture against the current actual mix. Don't make an approximate score, placeholder voiceover, or reduced picture complexity for the progress page. Each copy and check still has small overhead; publish by meaningful result, not by keystroke. Version and state are stored in `.showreel-progress/`; original production files aren't changed. When dependencies are large, prefer publishing by chapter, keeping existing chapter caches.

## Final preview and export

After the normal picture and audio self-checks are done, publish the final preview:

```sh
node <skill>/scripts/progress.mjs <project> --stage review --publish . --size 1920x1080 --fps 30 --final --status waiting --message "Final picture and mix ready; please preview and confirm export"
```

When publishing the final version, if the brief includes `--subframes`, `--shutter`, `--dpr`, `--grain`, `--crf`, or `--workers`, attach the same parameter set to this command; pass `--audio audio/final.wav` when the original mix must be specified explicitly. Because the progress page opened early, don't fall back to default export quality that wasn't yet confirmed.

Only `review --final` opens independent track editing and export. Entering the final version auto-disables version switching, protecting the user's tuning and ongoing export; when a new version is ready, "view new version" appears in the preview toolbar and the user switches manually. Defer switching when the current task isn't finished or edits aren't saved. The user clicking "Export video" confirms export; the original scene rendering, audio, and technical acceptance from [`editor.md`](editor.md) apply. Only having seen production progress doesn't mean final export is confirmed.

The final version runs in `.showreel-progress/revisions/<version>/project/`; edit saves, exported files, acceptance materials, and receipt all live inside this version. On delivery, give the actual output path and that version's source/edit record, don't point at the old `out/final.mp4` in the root. If the user approved in chat, export the same final version: with track edits, still export from that version's workspace, keeping `.showreel-editor/session.json`; without track changes, the same version can also be exported per the original build flow. Unpreviewed working files can't be treated as approved versions.

Long-form progress pages show by chapter, noting chapter name and whole-film position; the current workspace is still a single-page timeline. Don't pass one chapter as the whole film with `--final`; after chapter previews are done and whole-film export confirmation is obtained, still compose the whole film per `long-form.md` with `build-long.mjs`, keeping per-chapter caches and cross-chapter acceptance. If the user wants a standalone export of one chapter, handle it explicitly as a separate deliverable.

Preview can't replace the original determinism checks, audio-visual alignment self-check, final technical acceptance, and human review. Live playback may drop frames; see `editor.md`'s preview limits for sub-frame blending, DPR supersampling, and post grain during export.
