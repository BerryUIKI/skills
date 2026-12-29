# Audio synthesis

Synthesize the voiceover text in each chapter's `narrations.ts` at **step
granularity** into mp3 files, landing in
`presentation/public/audio/<chapter-id>/<step-N>.mp3`. At runtime, Auto mode
plays and advances by step automatically — the recording can be done in one take.

> **Source of truth**: each chapter's `src/chapters/<NN>-<id>/narrations.ts` is
> the **single source** for the step count + voiceover text. `outline.md` no
> longer participates in audio synthesis, and chapter code no longer hand-writes
> `totalSteps`. This change eliminates the old problem of "web steps and audio
> file counts not matching".

The synthesizer is **provider-agnostic**: the runner itself is not tied to any
TTS backend; each backend is one file in
`scripts/tts-providers/<name>.sh`. **2 providers are built in**:

| Provider | Default | When to use |
|---|---|---|
| `minimax` | ✓ | First choice for Chinese voiceover (uses `mmx-cli`, needs a MiniMax API key) |
| `openai`  | — | Most agents already have an `OPENAI_API_KEY`; curl-based, fast response |

For switching / adding a provider, see
[`scripts/tts-providers/README.md`](../templates/scripts/tts-providers/README.md)
(after the scaffold runs, the path is `presentation/scripts/tts-providers/README.md`).
The README also includes 5 sets of **paste-ready** snippets (ElevenLabs / edge-tts
/ macOS say / Azure / Google Cloud) and the three-function contract for writing a
custom provider.

---

## File naming convention

```
presentation/public/audio/
├── coldopen/
│   ├── 1.mp3
│   ├── 2.mp3
│   └── ...
├── hook/
│   └── ...
└── ...
```

- Chapter subdirectory name = the `id` in `chapters.ts`
- File name = `<step-N>.mp3` (**1-indexed**, aligned to the narrations array
  index + 1)
- Format defaults to mp3. If your provider can only output wav, add an
  `ffmpeg` step in the function to convert to mp3 (see the `say.sh` example in
  `tts-providers/README.md`)

---

## Standard flow

### 1. Extract segments

```bash
cd presentation
npm run extract-narrations
```

This scans all chapters' `narrations.ts` and generates
`audio-segments.json` in registration order from `chapters.ts`:

```json
[
  { "chapter": "coldopen", "step": 1, "text": "...", "audio": "coldopen/1.mp3" },
  { "chapter": "coldopen", "step": 2, "text": "...", "audio": "coldopen/2.mp3" },
  ...
]
```

Let the user **glance over this json first**, confirm the text and splits are
right, before burning tokens on synthesis.

> A narration with an empty string is skipped automatically (no TTS token
> burned) — at runtime Auto mode estimates the time from word count to carry
> through such a "silent transition" step.

### 2. Choose a provider

```bash
ls scripts/tts-providers/    # see what this project ships with
```

- Use the default `minimax` -> go to [2.A](#2a-synthesize-with-the-built-in-minimax-provider)
- Use the built-in `openai` -> go to [2.B](#2b-synthesize-with-the-built-in-openai-provider)
- Want another TTS / your own TTS -> go to [2.C](#2c-switching-or-adding-a-custom-provider)
- None installed -> go to [2.D](#2d-fallback-path)

#### 2.A Synthesize with the built-in minimax provider

```bash
npm run synthesize-audio              # Incremental: skip existing mp3s
npm run synthesize-audio -- --force   # Re-synthesize everything
npm run synthesize-audio -- --voice=<voice-id>  # Specify a voice
```

On startup the runner first calls the provider's `tts_check`:

- mmx not installed -> reports `mmx CLI not found in PATH` and prints install instructions
- mmx not logged in -> reports `mmx is not authenticated` and prompts the login command

Fix and re-run. Each segment prints progress:

```
[  3/24] coldopen/3.mp3   ✓ 4s
[  4/24] coldopen/4.mp3   skip (exists)
```

Synthesis is serial (to avoid rate limits) and **skips existing files
automatically** (resume after interruption; no duplicate tokens burned).

#### 2.B Synthesize with the built-in openai provider

```bash
export OPENAI_API_KEY=sk-...                   # Get one at platform.openai.com
PRESENTATION_TTS=openai npm run synthesize-audio
# Switch voice + HD model
OPENAI_TTS_MODEL=tts-1-hd PRESENTATION_TTS=openai \
  npm run synthesize-audio -- --voice=nova
```

Optional env vars:

| Variable | Default | Purpose |
|---|---|---|
| `OPENAI_API_KEY` | — **required** | API key |
| `OPENAI_BASE_URL` | `https://api.openai.com/v1` | Switch proxy / Azure-OpenAI |
| `OPENAI_TTS_MODEL` | `tts-1` | `tts-1` fast / `tts-1-hd` high quality at about 2x the price |
| `--voice=` / `PRESENTATION_TTS_VOICE` | `alloy` | Optional alloy / echo / fable / onyx / nova / shimmer |

`tts_check` verifies the three pieces: curl / jq / `OPENAI_API_KEY`, and reports
whichever is missing.

#### 2.C Switching or adding a custom provider

Common backends beyond the built-ins have 5 **paste-ready** code snippets in
`scripts/tts-providers/README.md` (ElevenLabs / edge-tts / macOS `say` / Azure /
Google Cloud).

Pick one -> copy the code block from the README -> save as
`scripts/tts-providers/<name>.sh` -> set the env vars -> switch provider and run:

```bash
PRESENTATION_TTS=elevenlabs npm run synthesize-audio
# or
npm run synthesize-audio -- --provider=edge-tts
```

If the user's TTS is fully custom, **following the three-function contract**,
just write a `<name>.sh`:

| Function | Required | Purpose |
|---|---|---|
| `tts_synthesize <text> <out_path> [<voice>]` | ✓ | Write a text passage as an mp3 to the given path |
| `tts_check` | Optional | Validate the environment at startup (CLI / key / auth); return non-zero if not ready |
| `tts_install_help` | Optional | Print how to fix when `tts_check` fails |

Copying `openai.sh` (HTTP-based) or `minimax.sh` (CLI-based) is the fastest
start. The detailed spec is in `scripts/tts-providers/README.md`.

#### 2.D Fallback path

If neither built-in provider is ready (mmx not installed and no OpenAI key),
tell the user:

```
I can:

  1. Use the built-in openai provider (if you already have an OpenAI key)
     export OPENAI_API_KEY=sk-...
     PRESENTATION_TTS=openai npm run synthesize-audio

  2. Help you install the MiniMax CLI (default provider, more stable Chinese voices)
     npm install -g mmx-cli && mmx auth login --api-key sk-xxxxx
     Get an API key at https://platform.minimaxi.com

  3. Switch to another provider
     scripts/tts-providers/README.md has 5 ready-made snippets:
       • ElevenLabs  (needs ELEVENLABS_API_KEY, best English voices)
       • edge-tts    (free / no key / pip install edge-tts)
       • macOS say   (zero-dependency offline, average quality, good for preview)
       • Azure       (needs AZURE_SPEECH_KEY)
       • Google      (needs gcloud auth)
     Copy one snippet and save it as tts-providers/<name>.sh,
     then PRESENTATION_TTS=<name> npm run synthesize-audio

  4. Skip for now
     The script and narrations are all there; you can record with any TTS
     yourself — just name the files according to the audio field in
     audio-segments.json.
```

Do not pretend synthesis succeeded.

---

## Validate durations

After synthesis, run:

```bash
for f in public/audio/*/*.mp3; do
  d=$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$f")
  echo "$f  ${d}s"
done
```

Summarize the actual seconds of each segment for the user. **Focus on entries
>= 15s** — a too-long voiceover means that step's narration was written too
densely, or the step wasn't split enough. Let the user decide whether to **edit
the script and re-synthesize** or **go back to the chapter code and split the
step**.

---

## How the synthesized audio is used at runtime

After synthesis, **no extra configuration is needed** — the scaffold's `App.tsx`
is already wired up:

| Mode | Trigger | Behavior |
|---|---|---|
| **Manual** (default) | Open the page directly | No audio playback; advance by click / arrow keys |
| **Audio** (semi-automatic) | URL `?audio=1` or press `M` | Plays audio automatically on entering a step, but you advance manually (mouse click) |
| **Auto** (fully automatic) | URL `?auto=1` or press `M` twice | On entering a step, plays audio -> when it ends, next() automatically -> next step -> ... |

Auto mode needs one `Space` press to start the first time (to bypass the browser
autoplay restriction); after that it runs fully automatically. **When recording,
open the screen recorder -> press Space -> the whole piece plays through -> stop**.

> **The Auto-mode advance rule in one sentence**: after each audio segment ends
> + a 200ms buffer -> auto next. **There is no "wait for the animation to
> finish" fallback** — if your visual animation is longer than the voiceover, it
> gets cut off on the spot. Solutions: write longer voiceover / split the step /
> adjust the animation speed (see
> [`CHAPTER-CRAFT.md`](CHAPTER-CRAFT.md) "Minimal constraints at the code layer").
>
> If an audio file is missing (not synthesized yet / 404) or the narration is an
> empty string, fall back to word-count estimation
> (`max(1500ms, word count x 250ms)`) so the preview can still play through
> the whole piece.

---

## Troubleshooting

General:

| Symptom | Cause / fix |
|---|---|
| `chapter id "X" registered but no matching folder found` | The chapter folder should be named `NN-<id>`; the id must match the one registered in chapters.ts |
| `narrations.ts in X must export an array named "narrations"` | That chapter's narrations.ts does not export an array named narrations |
| `TTS provider 'X' not found` | `scripts/tts-providers/X.sh` does not exist; list available ones, or copy the README to add one |
| `provider 'X' does not define tts_synthesize` | Your `<X>.sh` does not define the required function. See the contract section of the README |
| A few segments in the middle were not synthesized | Re-run `npm run synthesize-audio` — existing files are skipped |
| Browser doesn't play audio | In Auto / Audio mode the first time needs a user gesture — confirm you pressed SPACE to start Auto, or clicked the page |
| Audio 404 but Auto mode still runs | When the mp3 can't be found, useAudioPlayer falls back to word-count estimation (4 chars/sec) so the preview isn't interrupted |

minimax-specific:

| Symptom | Cause / fix |
|---|---|
| `mmx: command not found` | `npm install -g mmx-cli`; if the npm global bin is not in PATH, check with `npm config get prefix` |
| `mmx is not authenticated` | Re-login with `mmx auth login --api-key sk-xxxxx` |
| Chinese voice sounds unnatural | The mmx default voice may not be the best; check `mmx speech --help` for `--voice` options, pass `--voice=<id>` |
| The whole segment is truncated | Single segment too long (mmx default limit about 5000 chars). Split this entry into two in narrations.ts (which also means that step should be split into two steps) |

openai-specific:

| Symptom | Cause / fix |
|---|---|
| `OPENAI_API_KEY is not set` | `export OPENAI_API_KEY=sk-...`, or add it to your shell rc / `.env` |
| All segments FAILED but the key is correct | Most likely the model / voice name is wrong. Try the default `--voice=alloy`; try the default model `OPENAI_TTS_MODEL=tts-1`; inspect the request body with `bash -x scripts/synthesize-audio.sh` |
| Going through proxy / Azure-OpenAI | `export OPENAI_BASE_URL=https://your-proxy/v1` |
| HD too slow | Switch to `OPENAI_TTS_MODEL=tts-1` (default); HD is about 2x slower |
| Chinese voice doesn't sound human | OpenAI's 6 voices are all English-biased; `minimax` is more suitable for Chinese narration |

After switching to another (custom) provider:

| Symptom | Cause / fix |
|---|---|
| `<X>_API_KEY not set` | Your provider needs an API key but it isn't set in the env. `export <X>_API_KEY=...` or write it to `.env`, then `set -a; source .env; set +a` |
| The synthesized mp3 can't play in the browser | Check whether the provider really output mp3 (not wav / opus / aac). `file public/audio/*/*.mp3` to inspect the magic header |
| Everything looks right but all FAILED | `bash -x scripts/synthesize-audio.sh` to see what each segment actually called |

---

## Related links

- Provider contract + ready-made snippets: [`scripts/tts-providers/README.md`](../templates/scripts/tts-providers/README.md)
- mmx-cli repo: <https://github.com/MiniMax-AI/cli>
- mmx official docs: <https://platform.minimaxi.com/docs/token-plan/minimax-cli>
- mmx parameters / voice lookup: `mmx speech --help`
