# Long-form: Chapters, Building, and Review

Applies to videos over 2 minutes, up to 20 minutes. Like short films, long-form defaults to opening the editing workspace for preview first; MP4 renders only after user confirmation. Short films still use a single page; long-form keeps the original chapter build, caching, and acceptance.

## Plan the content first, then split chapters

At requirement confirmation, state total duration and whether it may float. When the actual voiceover duration doesn't match the target, confirm first; exceeding 1200 s cannot be auto-cropped. TTS must use the user's original script; without voiceover, beat drive can still be used, keeping all existing styles and synthesis engines.

The brief states chapter purpose, duration, connections, and recurring elements. Long-form may have multiple focal points; it need not sustain the high-speed change density of short films for twenty minutes. Fonts, colors, and graphic meanings stay consistent; variation serves the narration. Style frames follow the main flow: settled style produces three frames, unsettled style gives three directions; after locking, representative per-chapter frames can be added for self-check. After production, preview in the workspace separately and confirm the current content can be exported.

Split chapters at content boundaries; each build unit is typically 30–90 s. This is a recommendation to control render and audio memory, not a narrative rule. Each chapter uses its own project directory and local timeline, starting from `render(0)`; whole-film time = sum of prior chapter durations + in-chapter time. Shared design tokens, assets, and build dependencies must be listed in each chapter's `inputs`, so caches don't miss external changes.

A build unit is not a visual paragraph. In-chapter `render(0)` doesn't mean resetting subject, position, and motion; when segments continue the same action, use a shared whole-film time/trajectory or an explicit connecting pose. Intentional hard cuts between narrative paragraphs are allowed; technical slicing must not create random pauses and spatial jumps. Voiceover segments also don't require one cut per sentence.

## Rebuildable chapter manifest

Write `chapters.json` at the project root; all paths are relative to this file. Durations are in seconds; chapters concatenate in array order:

```json
{
  "version": 1,
  "duration": 180,
  "size": "1920x1080",
  "fps": 30,
  "chapters": [
    { "id": "intro", "project": "chapters/intro", "start": 0, "duration": 60, "audio": "chapters/intro/audio/final.wav" },
    { "id": "explain", "project": "chapters/explain", "start": 0, "duration": 60, "audio": "chapters/explain/audio/final.wav" },
    { "id": "end", "project": "chapters/end", "start": 0, "duration": 60, "audio": "chapters/end/audio/final.wav" }
  ],
  "render": { "workers": 3 }
}
```

`start` is the in-chapter frame-extraction start in the source page, not the start time in the final video. Multiple chapters can also reference the same page with different `start`, but when shared source code changes, those chapters invalidate together. Chapter durations should fall on frame boundaries; the sum must equal the confirmed duration.

The command below runs only after the user confirms the preview passes and the whole film may be composed; it must not be used to first generate a preview MP4 for the user:

```bash
node <skill>/scripts/build-long.mjs <slug>/chapters.json
```

Re-running the same command reuses validated chapter caches; after changing a chapter's source or render specs, only invalidated chapters are rebuilt. Keep `.showreel-cache/`; don't treat a normal interruption as a reason to clear the cache. Internal caches are technical artifacts, not a substitute for source, brief, or original audio.

- Each chapter keeps an independent track: use `chapters[].audio`; chapters without a track get equal-length silence. Conflicting chapter track durations error out.
- Existing whole-film mix: use the top-level `audio` pointing to the whole-film audio instead; set no `chapters[].audio`. It must match the confirmed total duration.
- Whole film silent: set neither track field; technical checks require no track. Short films correspond to `AUDIO=none`; don't treat a silent WAV as an audible final that must pass loudness checks.
- `--skip-qa` is for drafts only, not delivery builds. The final must pass acceptance with full specs.

## Audio is also made per chapter

The built-in synth and Tone.js both allocate whole-segment sample memory. Don't set up multiple Float32 buses for a 20-minute whole film and then try to finish by adding memory.

Each chapter writes its own `timeline.js`, `score.mjs`, or `score.tone.js`, reusing existing timbres, effects, and beat-lock tools. First build the chapter's music/SFX with `audio.mjs build`, then mix with the chapter's voiceover per `narration.md`, producing the chapter's `audio/final.wav`; the chapter builder then concatenates streams.

When the user supplies a whole voiceover, first obtain real segment timestamps, then split chapters at natural pauses; splitting must not drop words or change speed, and all chapter ranges must cover the confirmed full content. Keep the original recording. When the user's script is long, TTS synthesizes and caches per segment; select corresponding segments by chapter to build the picture. The whole-film track can stay at top level to avoid re-encoding vocals.

Score continuity, fade-out, or breathing at chapter boundaries must be designed in advance; chapter concatenation must not serve as a reason to arbitrarily cut music. Continuous music can first be joined with streaming ffmpeg and finalized in one mastering pass; don't force every chapter that should be quiet to the same loudness. Ducking during vocals and final mix see `narration.md`.

## Per-chapter acceptance and whole-film acceptance

Before composing, open `editor.mjs` per chapter (see `editor.md`), provide chapter order and each workspace link, and re-check chapter endings against the next chapter's opening. When multiple chapters share one page, use the playhead and loop selection in that page's workspace; the first version doesn't offer cross-page continuous playback. Silent chapters are previewed first too. By default, wait for the user to confirm this whole-film version before building; per-chapter export confirmation is not required.

If sound was changed in the workspace, build inputs must use the confirmed mix and pass the corresponding source, duration, and hash checks. The current version doesn't auto-write multi-chapter sessions back to `chapters.json` or `audio/mix.json`; sync these inputs and verification records in the export project, keep original files, then build; don't ignore edits or turn off checks to stitch the film.

Before building, run `render.mjs --determinism` on each chapter; each chapter does still frames, text framing, motion, and mobile-size checks, with materials saved under `qa/<chapter-id>/`. Look at consecutive frames before and after each cut point for duplicate frames, missed frames, text jumps, and audio seams.

The builder runs `inspect.mjs qa` on the whole film, checking size, frame rate, total duration, frame count, and final track. Whole-film frame extraction is only an index, not a substitute for per-chapter checks. Voiceover additionally runs `narration.mjs check` and verifies script, sound, and picture sentence by sentence; final listening remains the user's last review. Deliver the chapter manifest, cache reuse method, rebuild command, technical results, and known issues; don't claim the whole film was fully watched or heard based on frame extraction alone.
