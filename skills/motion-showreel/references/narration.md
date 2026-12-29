# Voiceover: User Script, Real Timeline, and Mix

With voiceover, prepare the voiceover audio and segment timeline first, then build the picture, finally add BGM and SFX. The picture unfolds to the actual pace of the voiceover; music beats are used only for suitable pauses and transitions.

Three voiceover options: none, TTS reading the user's script, user-supplied recording. **The TTS script must be provided by the user; the Agent does not write it, rewrite it, or label its own generated text as the user's script.** `--source user` is the executor's declaration of provenance; the tool records file and hash but cannot substitute for verifying provenance. Keep ordinary visual copy and narration script separate.

The tool requires Node 18+, ffmpeg, ffprobe. It depends on no other Skill and needs no new npm packages. Credentials are read only from env vars, never written into brief, timeline, logs, or delivered source. Model and voice are configured by the user and passed via `--model` / `--voice` or the corresponding env var.

## 1. TTS reads only the user's script

```sh
node <skill>/scripts/narration.mjs tts <project> \
  --script <user-script.txt> --source user \
  --provider gemini --model <available-tts-model> --voice <voice>
```

TXT is split by sentence-ending punctuation, line breaks, and length, with no words added or removed. When the user needs control over segments, use JSON:

```json
{
  "source": "user",
  "segments": [
    {"id": "intro", "text": "First original passage provided by the user."},
    {"id": "detail", "text": "Second original passage provided by the user."}
  ]
}
```

Default max 500 characters per segment; adjustable with `--max-chars 20..3000`. Long segments in JSON must be split first, preserving the original text. Shorter segments are easier to restore and modify, and help yield reliable segment boundaries; over-splitting may hurt reading coherence and must be auditioned.

On successful synthesis you get:

- `audio/narration.wav`: normalized to 48 kHz, stereo PCM.
- `audio/narration.json`: script provenance, actual audio duration, and segment timeline.
- `audio/narration-cache/`: per-segment audio and verification hash. The cache is determined jointly by original text, adapter, model, voice, and sound-affecting config; changing one segment only redoes that segment, changing voice redoes related fragments. A bad cache is rebuilt.

Requests run serially; transient network errors, 429, and server errors retry at most twice, adjustable with `--retries 0..5`. On failure, completed fragments are kept; after fixing config, run the original command to resume. Before publishing synthesis results, verify each segment's real duration and the concatenated total; do not guess time from character count. Recommended to also pass `--duration <confirmed film length in seconds>`: once each segment completes, check cumulative duration; if it exceeds target or the 1200 s cap, stop further requests, keep the cache, and require resolving the conflict first; the already-sent segment cannot be refunded. When actual voiceover is shorter than target, confirm first whether to keep intro, outro, or pauses before making those pictures; don't silently fill.

```json
{
  "source": {"type": "user-script", "provenance": "user-provided", "file": "user-script.txt", "sha256": "…"},
  "alignment": "tts-segments",
  "duration": 8.126,
  "file": "audio/narration.wav",
  "segments": [
    {"id": "intro", "text": "User original text.", "start": 0, "end": 3.418, "file": "audio/narration-cache/….wav"},
    {"id": "detail", "text": "User next original passage.", "start": 3.418, "end": 8.126, "file": "audio/narration-cache/….wav"}
  ],
  "missing": []
}
```

Timestamps are in seconds, accumulated from actual synthesized audio, including breathing and pauses within the fragment. `tts-segments` means per-segment synthesis boundaries; word-level alignment is not claimed. Segments anchor synchronization; one shot per sentence is not required. Actions and shots can develop continuously across sentences; write real events into `timeline.js` and let picture and SFX share them. The formal `render(t)` reads only the passed time; audio-playback-driven preview may use audio playback time to drive it, but real-time audio state must not participate in offline rendering.

### Keyword events: use only justified times

`scaffold.sh` copies the pure module `narration.js`. Without word-level timings, the existing segment flow keeps working. When keyword sync is needed, keep word boundaries from the transcription tool output for the corresponding segment, or manually annotate `anchors` after listening:

```json
{
  "id": "s1", "text": "Approach, then converge.", "start": 0, "end": 4,
  "anchors": [{ "text": "converge", "start": 2.2, "end": 2.7 }]
}
```

The seconds above are structural examples only; actual values must come from manual annotation of that audio. ASR word timings use `wordTimingSource: "asr"` and `words: [{"text":"…","start":0.2,"end":0.8}]`; the word sequence must cover the corresponding original sentence; the tool does not add missing words or spread evenly.

```js
import { narrationClock } from './narration.js';
const N = narrationClock(narrationData);
export const MERGE = N.at('s1', 'converge');
// Both the main action in the page and the SFX in score reference MERGE; don't hand-write seconds separately.
// N.end(id, keyword) / N.range(id, keyword) query the end or range.
// Repeated keywords within the same segment must explicitly select { occurrence: 2 }, 1-based.
// To know which occurrence in the whole film, first locate the owning segment; don't treat it as an intra-segment occurrence directly.
```

`N.segment(id)` always works with valid segment boundaries; `at/end/range` errors when word timing is missing, ambiguous, or the keyword falls inside a word with no real boundary. Then add manual anchors or switch to sentence-level action; don't fake per-word sync. Keyword events are time data; they don't force a cut on that word; shots can establish context early, and the event triggers the subject change.

### Gemini

Required env var `GEMINI_API_KEY`; optional `GEMINI_TTS_MODEL`, `GEMINI_TTS_VOICE`, `GEMINI_TTS_BASE_URL`. Uses REST `models/<model>:generateContent`. Both the current voice schema and legacy models' `prebuiltVoiceConfig` are adapted; 2.5 / 3.1 auto-use the legacy format, other models use `voiceConfig.voice`, switchable explicitly with `GEMINI_TTS_SCHEMA=legacy|voice`. Handles WAV containers and 24 kHz, 16-bit mono PCM returned by legacy models; PCM is first encapsulated in WAV, then handed to ffmpeg. [Gemini official API](https://ai.google.dev/gemini-api/docs/generate-content/speech-generation)

Supported models vary by account and service; pass the model and voice available to the user, and first run a short connectivity and audition check. The tool only sends the provided text to TTS; it does not call a language model to generate or polish the script. Whether cloud reading misses, repeats, or misreads words still needs audition verification.

### MiniMax

Required env var `MINIMAX_API_KEY`; optional `MINIMAX_TTS_MODEL`, `MINIMAX_TTS_VOICE`, `MINIMAX_TTS_SPEED`. Default endpoint `https://api.minimax.io/v1/t2a_v2`; for China region or compatible gateways, specify the full URL with `MINIMAX_TTS_URL`, e.g. `https://api.minimaxi.com/v1/t2a_v2`. Uses non-streaming hex audio, no mmx CLI dependency; checks business status before decoding. [MiniMax official API](https://platform.minimax.io/docs/api-reference/speech-t2a-http)

Both built-in adapters support `SHOWREEL_TTS_TIMEOUT_MS` to adjust the per-request timeout, default 90000 ms. Remote endpoints must be HTTPS; local HTTP is for localhost testing only.

### Custom provider

Point `--provider` to a trusted local `.mjs` file; it must export:

```js
export async function synthesize({ text, outFile, model, voice }) {
  // Read your own environment credentials; write decodable audio to outFile.
  // outFile is a temporary .bin path; specify the format explicitly when outputting WAV/MP3.
  // Throw on failure; set error.retryable = false when explicitly non-retryable.
}
```

Don't print keys, Authorization, or full requests in the adapter. The tool does not output the raw error thrown by the adapter. Adapter code, model, and voice all participate in caching; when other sound-affecting config changes, update `SHOWREEL_TTS_CACHE_VERSION` to invalidate the cache.

## 2. Import user recording

When segment subtitles or transcription timestamps already exist:

```sh
node <skill>/scripts/narration.mjs import <project> \
  --audio <user-voice.wav> --timestamps <voice.srt>
```

Supports SRT, or JSON of the form `[{"id":"a","text":"One sentence from the real recording","start":0.3,"end":2.8}]`, and also accepts `{ "segments": [...] }`. Timestamps must be increasing, non-overlapping, and within the audio range; JSON values are in seconds. Auto-discovers `voice.srt` or `voice.segments.json` beside `voice.wav`.

When a usable ASR is available, pass a trusted local adapter:

```sh
node <skill>/scripts/narration.mjs import <project> \
  --audio <user-voice.wav> --transcriber </absolute/asr-adapter.mjs>
```

Adapter contract:

```js
export async function transcribe({ file }) {
  // file is the normalized real recording; call the authorized ASR or local transcription tool.
  return { segments: [{ id: 'a', text: 'Actual transcription result', start: 0.3, end: 2.8 }] };
}
```

ASR must return real text and timestamps. The tool validates ranges and marks it `asr-timestamps`; transcription accuracy still needs checking. **This Skill does not bundle an ASR model or account, and won't claim transcription ran.** If local Whisper is already installed, run `whisper <user-voice.wav> --output_format json --output_dir <project>/audio/transcription` first, then import the generated JSON as `--timestamps`; ensure Whisper is installed and the model available.

Without timestamps or a usable ASR, audio can still be imported:

```sh
node <skill>/scripts/narration.mjs import <project> --audio <user-voice.wav>
```

The result explicitly records `alignment: "unresolved"`, `missing: ["sentence-timestamps"]`, keeps only the whole recording range, and `text` is empty. At this point **picture production claiming sentence-aligned sync cannot begin**. The next step is to supply SRT/JSON, configure an actually usable ASR, or have the user manually annotate segment cuts; don't fake measured timestamps from character-count estimates. Audio imported and semantic timeline ready are two different states.

If recording length conflicts with the requested duration, confirm with the user which to change; do not auto-trim or speed up vocals.

## 3. Mix BGM, SFX, and vocals separately

BGM and SFX each choose `ai`, `user`, or `none`; mixing is allowed. Code-synthesized music/SFX belongs to `ai`; user-delivered files belong to `user`. The two must be provided as separate files; an un-stemmed mix can't be called independently controllable music and SFX.

```sh
node <skill>/scripts/narration.mjs mix <project> \
  --bgm <project>/audio/music.wav --bgm-source ai \
  --sfx <project>/audio/sfx.wav --sfx-source user \
  --duration <timeline-DUR-seconds>
```

Vocals default to the file specified in `audio/narration.json`; `--narration <file>` can specify another recording. To turn off any track:

```sh
node <skill>/scripts/narration.mjs mix <project> \
  --bgm <project>/audio/music.wav --bgm-source user \
  --sfx none --sfx-source none --narration none --duration 30
```

When fully silent, choose `none` for all three tracks and pass the duration. SFX-only or voiceover-only is also fine.

The tool generates `audio/final.wav` and `audio/mix.json`. Music default gain 0.35, SFX default 0.5; adjust via `--bgm-gain` / `--sfx-gain`. In known voiceover ranges, BGM and SFX are ducked an extra 16 dB (`--duck-db -16` adjustable); leave a little lead and lag around shot boundaries; adjacent ranges merge to avoid frequent pumping. When timestamps aren't ready, conservatively lower the other two tracks during the whole recording; don't claim per-sentence ducking.

Beyond gain, **the arrangement itself must also be restrained**: with voiceover, reduce continuous SFX, dense drum hits, and melodies competing with vocals; place heavy SFX at pauses or segment boundaries. The tool's volume ducking can't replace this step.

Mixing uses streaming ffmpeg to normalize sample rate, limit peak, handle overall loudness, and verify duration. Missing input music/SFX are padded with silence, not silently looped. Film length up to 1200 s; voiceover exceeding target film length fails and requires resolving the duration conflict first. Final loudness, true peak, and vocal clarity still need audio checks and audition confirmation.

Hand `audio/final.wav` to the render tool's `--audio` or the new build config for encapsulation. Without voiceover and independent mix, the old `audio.mjs` / score workflow is unchanged.

## 4. Verification

With voiceover, check the timeline before picture production, and check again with the final audio after mixing:

```sh
node <skill>/scripts/narration.mjs check <project> --duration <timeline-DUR-seconds>
node <skill>/scripts/narration.mjs check <project> --duration <timeline-DUR-seconds> --audio <project>/audio/final.wav
```

Results write to `audio/narration-qa.json`; missing real text timestamps, replaced audio, voiceover truncated by target duration, or mismatched final mix length all return a failing exit code. The mix record includes SHA-256 of each input and final output; even if path and duration are unchanged, replacing the voiceover requires re-mixing; old delivered track can't pass acceptance. Real pauses between segments may be kept; text every second is not required. Whether words are read correctly, transcription accurate, and voice pleasant still needs human review.

```sh
node --test <skill>/scripts/test/narration.test.mjs
```

Tests use mock provider / ASR and real ffmpeg, verifying source restrictions, Gemini PCM/WAV, MiniMax hex, retries, cache invalidation, recording import, timestamp validation, independent track disabling, and actual attenuation in vocal ranges; no paid API calls. Real account connectivity, available models and voices must be verified separately with the user-provided API config; mock tests can't be called online verification.
