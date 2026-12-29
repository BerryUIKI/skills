# Acceptance and review

Two separate things:

| | Technical check | Review |
|---|---|---|
| Judges what | Whether the file is correct: decodable, resolution, frame rate, duration, frame count, audio track, black frames, loudness, peak, loop seam | Whether it looks and sounds good, and whether the brief is met |
| Who judges | Program (`inspect.mjs qa`, PASS / FAIL) | Human. The Agent looks at the pictures and writes observations first; **the user does the final review** |
| Result | Any FAIL means it cannot be delivered | Record issues and fixes; tell the user known issues honestly |

**Self-assigned scores cannot replace acceptance.** Frame sampling validates composition only; continuous short samples validate motion; check listening when audio preview is available. The review record states the actual range viewed and heard; screenshots, waveforms, or automatic measurements cannot be treated as a full viewing.

---

## 1. Technical check

```bash
node <skill>/scripts/inspect.mjs qa <slug>/out/final.mp4 --out <slug>/qa/final \
  --expect-size 1920x1080 --expect-fps 30 --expect-duration 16 \
  --audio required          # voiced piece; use --audio none for silent pieces
  # for loops, also add --loop (the seam step must be as smooth as a normal inter-frame step)
```

| Check | FAIL condition |
|---|---|
| File decodable | Video stream unreadable, or frame count is 0 |
| Resolution / frame rate / duration | Mismatch with `--expect-*` (duration tolerance ±1.5 frames) |
| Frame count | Differs from duration × frame rate by more than 2 frames |
| Audio track | No track when `required`, or a track when `none` |
| Black frames | Any black-frame segment appears |
| Loudness / true peak (when a track exists) | Outside -14 ± 1.5 LUFS, or true peak > -1 dBTP |
| Loop seam (`--loop`) | SSIM from last frame to first frame is more than 0.03 lower than the ordinary inter-frame steps on either side (second-to-last → last, first → second), and below 0.97. The last frame is already one frame ahead of the first, so the first/last frames of fast motion are not identical; the comparison is "did this step jump" |

Unspecified spec items (resolution, frame rate, duration, track) are listed as `NOT CHECKED`, and the ending will not say "all passed". This does not count as acceptance; rerun per brief specs. `sh build.sh` automatically carries the top `FPS / SIZE / AUDIO / LOOP` and the `DUR` from `timeline.js`.

Wrong parameters (e.g. `--audio requried`, `--expect-size 1920*1080`) error out directly and do not silently skip that check.

Also: `render.mjs` fails directly when it finds a wrong frame count, a page error, or encoder exit, leaving no output; `--determinism` must pass. `build.sh` runs it once automatically before producing the cut (`DETERMINISM=0` skips only in drafts).

## 2. Review

Explainer, demo, and narrative pieces must check whether content actually happens on screen: whether before/after states of the subject are clear, whether shots connect, and whether only title cards and static layouts change. Pick a continuous short sample covering state changes and seams, play it with sound, and drag/step through key points. Check subject identity, spatial direction, and action speed; do not cover a stationary subject with large-area background motion. Logo, animated typography, and deliberately static styles are judged per brief; do not force continuous motion.

With voiceover, first run `narration.mjs check` (usage in `narration.md`), then verify sentence by sentence that the user's original draft is complete, that the speech has no dropped/repeated words, and that the picture follows the segment emphasis. Check whether BGM and SFX duck during the voice; passing loudness automatically does not mean the voice is clear. TTS copy is still supplied by the user; on finding typos, ask the user to revise rather than rewriting and resynthesizing yourself. Long films provide material chapter by chapter per `long-form.md` and recheck every chapter seam; a whole-film overview cannot replace chapter review.

`qa` also produces review material: `-sheet.png` (24-grid frame sheet), `-phone.png` (feed-sized), frozen segments, cut points, and waveform and spectrum charts for the audio. Frozen segments listed in `timeline.js` `HOLDS` are marked "intended hold"; all others must be judged as empty shots — deliberate ones go into `HOLDS`, the rest are fixed. When `DROPS` are written, the audio side also gives the breath dip before each downbeat. At fast actions, transitions, and memory points, use `inspect.mjs strip --at <seconds>` to inspect continuous frames.

There are two more measured clues, likewise not PASS/FAIL; draw your own conclusion after viewing:

- **Per-shot motion** (printed by both `qa` and `inspect.mjs motion`; split by shot when `timeline.js` has `SHOTS`, otherwise by hard cuts): for each shot, how many frame steps change the picture (moving), how many steps are completely still (still), and how many sudden jumps occur (jumps). Focus on three signals: "nothing moves" (long stillness not in `HOLDS`), "sudden jumps" (whole-screen noise regenerating every few frames, which reads as flicker; or a frame that breaks through), "every other step is still" (stepped animation, or the shot itself is stepped). Separately list **flash frames**: a frame that differs from both neighbors while the two neighbors match, usually a one-frame white flash, empty frame, or a missed layer, unless it is deliberate single-frame strobing. A run of tightly adjacent whole-frame large changes is listed separately as **rapid whole-frame changes**: fast montage is deliberate; brushwork, noise, texture regenerating whole-screen every few frames looks like flicker.
- **Text framing** (`render.mjs --text-check`, run by `build.sh` by default; results in `qa/text.json` and `qa/text-t<seconds>.png`): characters clipped by the frame edge (CUT; display-level large-type bleed is recorded as BLEED, usually deliberate), two different strings overlapping (OVERLAP), vertical-screen text landing in the top/bottom safe area covered by platform UI (SAFE), text too small to read on a phone (TINY). Reported only when lasting ≥ 0.3 s, with one framed image per moment. It sees text in Canvas 2D and DOM/SVG, not text in WebGL textures and images; inspect those frames yourself.

The text framing check reads the original page and does not verify pixels after subframe averaging. When motion blur is used with copy or hard cuts, after export inspect continuous frames of the cut with `inspect.mjs strip --at <switch seconds>`, watching for one-frame overlays. When you need to distinguish copy states from continuous motion time, the optional sampling context can be wired in per `stack.md`; keep intentional crossfades.

Write observations item by item; write "N/A" where not applicable:

| Item | What to look at | When N/A |
|---|---|---|
| Opening | Whether the first 1 second grabs attention | — |
| Rhythm and density | Whether change density fits the purpose and style; any unintended empty shots; any breathing room | — |
| Motion quality | Whether motion rules match the style (spring / snap / stepped / periodic); whether fast motion stutters | — |
| Content change and shot continuity | Whether key arguments are shown through subject/relationship change; whether pages change sentence by sentence; whether subject, direction, speed reset unexpectedly across shots; whether the continuous sample was actually viewed | Judge by purpose when pure layout, Logo, or stillness is the design intent |
| Composition and legibility | Subject size, whitespace; whether text is readable at phone size and dwells long enough; every spot flagged by `--text-check` | — |
| Content and figures | Perfect picture, wrong content: numbers, units, names match what the user gave? Is the multiplier wording right ("rose 9 times" and "rose to 9 times the original" are not the same)? Can the numbers on the chart yield the conclusion stated? Do bars start at 0, and is a truncated axis marked? Is schematic data marked "illustrative"? Do counts restart at 0 after unfolding or switching shots? | Pieces with no facts, data, or charts |
| Memory point | Whether there is one clear memory point, and whether it is clean | Not needed by the purpose (e.g. pure loop background) |
| Style consistency | Whether the chosen style (or adapted / mixed / custom rules) is held start to finish; whether anything falls into the forbidden list; whether the through-line is clear when mixing | — |
| Falling into clichés | Against the style file's "most cliché version": do picture and sound basically follow it? Did the signals picked in the brief actually appear on screen? Swap the theme; can this cut's picture still be applied as-is? If so, it did not start from the theme | User explicitly asked for the classic version |
| Audio-picture relation | Whether hits, cut points, SFX align; the breathing room before the drop | **Silent work** |
| Completeness | Flicker, break-throughs, text overlap, ending | — |

Record in `qa/review_log.md`:

```markdown
## Round N
Technical check: all PASS (or list FAIL items)
Review observations:
- Opening: …  - Rhythm and density: …  - Audio-picture relation: N/A (silent)
Top 3 issues:
1. [4.2–5.0s] Card deformation is linear, not matching the spring rule of the "minimal interface" → switch to springTo { freq: 2.4, damp: 0.75 }
2. …
Rerender range: 2.0–9.0s
Unresolved (tell the user at delivery): …
```

Before export, refresh the workspace and rewatch the relevant ranges, let the user confirm, then compose the MP4; do not generate a video for every review round. When an issue is found in an already exported cut, fix it and return to the workspace to review first; if an offline segment is genuinely needed, with user consent rerender only the necessary range (`render.mjs --start --duration --out out/seg.mp4`), produce the whole film after the current version is confirmed, and rerun the technical check. Usually two or three rounds, but the goal is to solve problems, not hit a score. If the same class of issue survives three rounds and two fixes both fail, stop polishing that segment, go back to the brief and change approach (different technique, shot, or structure), or tell the user honestly.

### Independent review (when the host supports sub-agents)

A problem the maker cannot see after three views, an uninvolved person often spots at first glance: action repeated several times, two elements overlapping into a strange shape, a word read as another word. When the host can dispatch sub-agents, dispatch a review agent that only looks at the final material before delivery:

- **Give it**: frame sheet images in `qa/`, phone-size images, continuous `strip` frames at key points, `--text-check` annotated images, audio waveform and spectrum, plus the "one sentence the audience remembers" and the forbidden list from the brief. **Do not give** code, production process, or your own review notes, so it does not follow your line of thinking.
- **Ask it to return**: an issue list ordered by severity, each with timecode, what it saw, and its guessed cause; plus the three points it is least sure about.
- **How to use it**: record its conclusions separately from your own review in `review_log.md`; after fixes, have it look once more, distinguishing "old issues fixed" from "newly found issues". If it says "missing a memory point / a gag", pass that to the user to judge; adding anything to the piece requires asking the user first.
- Skip this step when the host has no sub-agents; the review table is still written by you. With or without this step, it cannot replace the user's own viewing.

## 3. Common issues and fixes

| Symptom | Cause | Fix |
|---|---|---|
| Continuous static cards, like slides | Treating each voiceover sentence as a page; only copy replacement, fades, and decorative motion | Redo the semantic storyboard, making subject state changes and cross-shot continuity explicit; watch the continuous sample first, then tune motion quality |
| Fast motion stutters, seam stops suddenly | Stepping applied to shots, trajectory restarting each sentence, discontinuous speed, or insufficient motion sampling | Keep the stepping the style needs but keep shots continuous; unify action timing, fix seam speed, then add motion blur/subframes as needed |
| Whole screen flickering (motion reports sudden jumps or rapid whole-frame changes) | Brushwork, noise, texture changing seed whole-screen every few frames | Fix brush and grain positions; let parameters like direction and brightness vary continuously with t; hand-drawn jitter only for line art and small areas; film grain to `--grain` |
| A single frame flashes (flash frames) | A layer missed on one frame, empty frame drawn, or a time window one frame wide | `inspect.mjs frames <video> <seconds>` to see that frame; check the `seg()` window and layer order around that moment |
| Hit sound arrives first, picture after | Transition starts on the beat but the new picture appears several frames later; impact only added to the new layer | Back-derive the transition start with `revealOn(hit, dur, reveal)`; add impact to the whole stage (recipes.md section 14) |
| Signature transition read as ordinary wipe | Duration too short; no change visible at the eased in/out ends | Give complex transitions 0.45–0.6 s; confirm the middle reads with `strip --at` |
| Main subject's pose jumps at era / media switch | Each segment replays action from segment-internal time | Compute the through-element's action on whole-film time (mixed-media-era.md) |
| Text blurry | `will-change`; canvas not set by DPR; low-resolution assets | Remove will-change; `setupCanvas`; 2× assets; `--dpr 2` |
| Old and new text overlap | Container content has no separate enter and exit | Old content blurs out first, new content enters later |
| Large type looks garbled/ghosted | Type pressed on busy content of the same color (block side, particles, arrays); not a font or code issue | First turn off content layers to render one frame confirming the type itself is fine; then set exclusion zones for text, making room with frame center or subject outline (stack.md section 4) |
| Wrong font in the first few frames | READY set too early | Set READY after `await loadFonts()` |
| Text disappears suddenly | Animation parameters computed NaN (e.g. empty or infinite time window) | Use `seg()` (which never produces NaN); use `null` instead of `Infinity` for exit time |
| WebGL layer all black | Shader compile failed; `preserveDrawingBuffer` not enabled | Throw on compile failure; render one frame to confirm first |
| Rerendered segment does not match | State, random numbers, timers | Locate with `--determinism` |
| Looks very "AI" | Dark tone + centered large type + gradient + glow + simultaneous fades | Return to the rules in the style file (`styles/<slug>.md`) and the brief's forbidden list |
| Too noisy, tiring | No layers, no breathing room | Reduce micro-changes; leave room before the drop |
| Ending cuts off suddenly | No closing card; music truncated mid-bar | Hold closing card ≥ 1.5 s, or make a seamless loop; duration in whole bars |
| Sound boomy, muffled | Too much low end | See sound.md section 9 |

## 4. Delivery checklist

- [ ] Requirements and style confirmation recorded, or explicitly waived by the user; required info clear, confirmed duration ≤ 1200 s
- [ ] Workspace opened by default and the current version's preview and export confirmation recorded; long films previewed chapter by chapter, or the user explicitly asked to skip preview
- [ ] TTS uses the user's original draft; with voiceover, real audio, segment timestamps, and picture agree, duration conflicts confirmed
- [ ] BGM and SFX sources each match the requirements; music and SFX recede during voice; measurement pass is not treated as listening pass
- [ ] Long-film chapter list, partial source, and audio are rebuildable; per-chapter checks and seam review recorded
- [ ] Explainer/narrative pieces have a representative continuous sample viewed; content has understandable state changes, natural shot continuity, no text page-turning or decorative motion replacing explanation

- [ ] `inspect.mjs qa` technical check all PASS, no NOT CHECKED (parameters match brief specs; `sh build.sh` is the easiest way)
- [ ] `--determinism` passes
- [ ] Facts, figures, names match what the user provided; uncertain ones listed separately
- [ ] Text readable at phone size, no overflow or overlap (every entry in `qa/text.json` reviewed; deliberate bleed and micro-annotations noted in the review record)
- [ ] Per-shot motion and flash frames reviewed: no empty shots outside `HOLDS`, no unexpected flash frames
- [ ] Asset and font licenses listed
- [ ] `qa/review_log.md` states review observations, what changed, and remaining issues
- [ ] `brief.md`, `build.sh`, the actually exported MP4 (`out/editor-<task-id>.mp4` or `out/final.mp4`), and `out/poster.png` are all in the project directory; edited versions carry the matching session and task records
- [ ] The delivery note asks the user to watch the cut themselves (turn on sound for voiced pieces)
