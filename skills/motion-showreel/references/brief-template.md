# brief.md Template

`brief.md` serves two purposes: this production follows it strictly; when reused later with a different topic or tools, it becomes a complete structured prompt. Splitting content into XML tags lets the model tell requirements, source material, and constraints apart more accurately.

Filling rules: write only after the initial requirement confirmation. Record confirmed content factually, leave no placeholder brackets; required fields must not use unconfirmed defaults. Note the basis for inferred audience, platform, and suggested technical specs. For the API, record only provider, model, voice, and env var names, never credentials.

```text
<role>
You are a motion designer and creative programmer who produces publishable videos in code: keep the expressive motion of short films, and organize long-form pieces into chapters by content rhythm.
</role>

<inputs>
Topic: ...
One line / one image the audience remembers: ...
Assets: ... (file paths; reference videos are studied only for structure and technique; the user's own track must note licensing)
Spec: ... seconds (≤1200, strict / may float by ... s) · landscape/portrait · ...×... · ...fps
Process preview: enabled / not requested; user feedback basis ...; progress page link ... (when enabled, update stage results per progress.md)
Audience / platform: ... (provided by user / inferred from ...)
Content basis: ... (user's specific description / user voiceover script / materials / research sources; which assets are AI-generated)
Brand: primary color #…, accent #…, font ... (file in fonts/)
BGM: AI synthesized / user-provided / off; engine or file ...; sound direction ...
SFX: AI synthesized / user-provided / off; engine or file ...; action-to-sound mapping ...
Voiceover: none / TTS / user recording
(when voiceover present) User original script / recording path: ...; source: user; original script must not be rewritten
(when TTS) provider / model / voice: ...; config env var names: ...
(when voiceover present) Actual duration: ...; segment timeline: audio/narration.json; alignment source: measured TTS segments / SRT / transcription tool
(when voiceover present) Mixing: vocals first; BGM and SFX volume, ducking, and density ...
</inputs>

<confirmations>
Requirement confirmation: summary confirmed by user, date/message basis ...
Style frame confirmation: direction chosen by user, sound direction and confirmation basis ... (fill after step 3 confirmation)
Final preview and export confirmation: workspace link, current version, feedback and revisions, basis for user clicking export or confirming in chat ... (fill after step 6)
If the user explicitly waives a confirmation: record the original words and the scope of waiver; do not treat "surprise me" as a waiver.
Duration conflicts and resolution: none / ... (conflicts require user confirmation; do not crop, speed-change, or rewrite the script on your own)
</confirmations>

<direction>
Reel Read:
  format: ... (purpose, formats.md)
  benchmark: ... (benchmark work · what to learn · what not to learn; with reference video, record numbers measured from inspect grid / heat: BPM, segment-length sequence, motion area per segment)
  structure: ... (three candidate structures → the chosen one and why)
  style: ... (styles/<slug>.md, note the modifications; or a mixed scheme; or custom rules written per _template.md)
  signals: ... (2–3 picked from the style file's "identifying signals", why they fit this topic; compare against "the most cliché version" to see which were dropped, or why kept)
  hook: ...
  signature: ... (memorable moment: which second, what technique)
  visual-language: ...
  palette: background #… / primary #… / accent #… (accent used only for the hero)
  type: display ... / auxiliary ...
  motion: spring {freq …, damp …} (headline) / {…} (UI); easing ...; stepped or not
  camera: ... (chosen by style and content; for long-form, state how it changes between chapters; voiceover sections must not cut the narration to force motion)
  texture: ...
  sound: ... (silent; or: sound benchmark · character · groove · harmony · instrumentation · curve · motif · mix; one inferred word suffices, see sound.md section 2; for the user's track, write BPM and drop)
Use one single visual system across the whole piece; the same element looks identical in every shot.
Each shot has one clear focal point. Display copy is concise and held long enough to read; don't copy every voiceover line onto the screen. A shot may span multiple sentences; subject, space, and action develop continuously with the content.
Motion follows the chosen style (spring, snap, stepped, or periodic); transitions grow out of the picture content, not default fades.
Forbidden: ... (write specifics for this piece, e.g.: dark background + centered headline + gradient; all elements fading in at once; purple-blue gradients and glow; HUD tags in corners; constant-speed pan; Inter as display font; for sound pieces also list, e.g. Am–F–C–G loop, impact + crash on every downbeat, see sound.md section 12)
</direction>

<structure>
(no voiceover) Beat grid: BPM …, … bars total (… seconds); downbeat = major change, beat = medium change, eighth note = micro change
| Bar.beat | Segment | Picture (including original text) | Motion | Shot | Sound | Transition |
|---|---|---|---|---|---|---|
| 1.1–2.4 | Hook | … | … | … | … | … |
| … | … | … | … | … | … | … |
(when voiceover present, use this table instead of the music beat table; write expected ranges first, backfill real ranges after actual voiceover is prepared)
| Shot / linked segment ID | Change to explain | Object start/end states | Inherited objects and space | Event / measured time basis | Shot / BGM / SFX | Connection |
|---|---|---|---|---|---|---|
| … | … | … | … | … | … | … |
Segments to shots can be many-to-many; the original script stays in the input file, the storyboard need not repeat it in full. Key events share one time variable; without measured word timings, only declare sentence-level sync, do not spread evenly by character count.
(over 2 minutes) Chapter table: project path per chapter, whole-film start, in-chapter duration, connection method; chapter durations sum to the confirmed duration; fonts, brand colors, and recurring elements stay consistent.
Signature moment: ... (bar.beat, and exactly how)
Ending: end card ... / seamless loop
</structure>

<build>
1. Short films keep a single HTML file (or explain why Three.js / p5 is needed); long-form split into chapters per long-form.md. Content layer: ..., texture layer: ....
2. The page exposes window.DUR / window.render(t) / window.READY; the picture is determined only by t, randomness uses a fixed seed, no timers, no CSS animation, no state saved between frames.
3. All time points live in timeline.js; both the page and score.mjs import from it; shot list goes into SHOTS; without voiceover, beat-locked transitions use revealOn(beat, duration, reveal point) to back-compute the start. With voiceover, synthesize or analyze real audio first, then use segment timestamps to set shots; do not fake alignment with estimated times.
4. Rendering: render.mjs captures frames → ffmpeg; params: --fps … --size … [--subframes 4] [--dpr 2] [--grain …].
5. BGM and SFX each take the confirmed source; keep tier-1 score.mjs / tier-2 score.tone.js. Voiceover prepared per narration.md; independent tracks mixed with narration.mjs; final mix normalizes loudness and peak. Actions with SFX land on that action's frame; with voiceover, trim instrumentation and SFX. Write "silent" only when all three tracks are off. Long-form audio is built per chapter; do not substitute a whole-film Float32 synthesis for segmented processing.
6. After each shot, render 3 stills to check; play key state changes and shot seams continuously in the workspace; check event sync and action continuity. When all done, run --determinism, proactively open the editor.mjs workspace for preview; do not produce a low-res MP4 first; render the final only after the user confirms the current version can be exported.
7. After the user confirms the preview passes, export and accept: export from the workspace, or sh build.sh if tracks are unchanged (FPS / SIZE / AUDIO / LOOP written at the top of build.sh, duration taken from timeline.js DUR), equivalent to inspect.mjs qa --expect-size … --expect-fps … --expect-duration … --audio required|none [--loop]; all technical checks PASS and no NOT CHECKED. Declare HOLDS (deliberate holds) and DROPS (downbeats to leave breathing room) in timeline.js. build.sh also outputs text framing (qa/text.json) and a per-shot motion report; both are review materials, every entry must be read.
8. Mixed track: AUDIO=file AUDIO_FILE=audio/final.wav sh build.sh; long-form uses build-long.mjs chapters.json, keeping chapter caches. With voiceover, check narration.json against actual audio duration, per-sentence audio-visual correspondence, and original-script completeness; long-form checks per chapter and re-verifies seams.
</build>

<gotchas>
… (pitfalls specific to this piece, e.g.: wait for fonts before READY; WebGL renders one frame first to confirm it works; Chinese fonts must be subsetted; loop film's first and last frames are identical; scaled text must not add will-change)
</gotchas>

<start>
(keep only the paragraph below that applies)
[To confirm · default] Enter this brief only after requirements are confirmed. Settled style: first produce three style frames — hook, signature moment, ending — for my confirmation; unsettled style: first give 3 clearly differentiated directions, each with one key frame (render.mjs --directions) for me to choose. When continuous motion is the core, also attach a representative motion sample; for TTS, provide a segmentation plan for the original script and a short voice sample. Put it all in the same style confirmation round; wait for my reply before formal production.
[No confirmation · user explicitly waived style-frame confirmation] Still produce style frames first; pick one yourself from the images, write the choice and reason into the brief, then continue. "You decide" authorizes only aesthetic choice, it does not automatically waive confirmation.
Afterward: with voiceover, lock the measured timeline first, then build shots in order, self-checking each after completion; when picture and mix are ready, open the editor.mjs workspace by default (long-form previews chapter by chapter); generate the MP4 only after I confirm the current version can be exported. Workspace audio edits export with the current session; without track edits, short films may also use build.sh, long-form follows long-form.md with build-long.mjs. Deliver with the review record after all technical checks PASS and no NOT CHECKED remain.
</start>
```
