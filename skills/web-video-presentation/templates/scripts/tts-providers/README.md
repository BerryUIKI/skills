# TTS Providers

`synthesize-audio.sh` is a provider-agnostic runner — it itself doesn't know
how to call any TTS; it only loops `audio-segments.json`, skips existing files,
and prints progress.

**Each provider is one `.sh` file in this directory**, defining a
`tts_synthesize` function (required), plus optional `tts_check` and
`tts_install_help`. The runner loads the matching file based on the
`PRESENTATION_TTS` environment variable.

---

## How to use

```bash
# Default (minimax)
npm run synthesize-audio

# Switch provider
PRESENTATION_TTS=openai npm run synthesize-audio
npm run synthesize-audio -- --provider=elevenlabs

# Specify a voice (each provider parses it itself)
PRESENTATION_TTS_VOICE=alloy npm run synthesize-audio
npm run synthesize-audio -- --voice=zh-CN-YunxiNeural

# Force re-synthesize everything
npm run synthesize-audio -- --force
```

The `--provider` and `--voice` CLI arguments override the env var.

---

## Built-in providers

| File | Backend | Auth | Notes |
|---|---|---|---|
| `minimax.sh` | MiniMax `mmx` CLI | `mmx auth login --api-key` | **Default**; stable Chinese voiceover quality |
| `openai.sh` | OpenAI Audio Speech API | `OPENAI_API_KEY` env var | curl-based; most agents already have a key |

Only these two are built in — we don't make more technology choices for you.
Code snippets for other backends are below; copy them into
`tts-providers/<name>.sh` to enable.

---

## How to add your own TTS

1. Create `<name>.sh` in this directory (lowercase, kebab-case)
2. Implement `tts_synthesize text out_path [voice]` (required)
3. Optionally implement `tts_check` (validate environment before launch) and `tts_install_help` (print how to fix on failure)
4. `PRESENTATION_TTS=<name> npm run synthesize-audio`

---

## Three-function contract

### `tts_synthesize <text> <out_path> [<voice>]` (required)

Write a text passage as an mp3 / any web-playable audio file to `<out_path>`.

| Parameter | Description |
|---|---|
| `$1` | Text to synthesize (already a UTF-8 string, may contain mixed Chinese-English text and punctuation) |
| `$2` | Absolute target file path (the runner has already `mkdir -p`'d its parent directory), extension `.mp3` |
| `$3` | Voice id (may be an empty string; the provider decides the default itself) |

Success -> exit 0 and write the audio to `$2`. Failure -> non-zero exit (the
runner marks FAILED and continues to the next segment; it won't terminate the
global synthesis).

> If the backend can only output wav / ogg, convert it yourself at the end of
> the function with `ffmpeg`:
> `ffmpeg -y -i tmp.wav -codec:a libmp3lame -qscale:a 2 "$out" >/dev/null 2>&1`

### `tts_check` (optional)

Called once by the runner at startup (not per segment). Checks whether the CLI
is installed, whether the API key is set, whether auth works. If not ready,
return non-zero; the runner stops immediately and prints `tts_install_help`.

### `tts_install_help` (optional)

Called by the runner when `tts_check` fails; prints to stderr how to install /
how to log in / where to get the key.

---

## Ready-made snippets for common TTS backends

The below are **not** built-in providers — they are code snippets you can
**copy directly** when writing your own `tts-providers/<name>.sh`. Copy -> save
as `<name>.sh` -> once it works, use it with `PRESENTATION_TTS=<name>`.

> Most cloud TTS API keys are passed via environment variables (such as
> `OPENAI_API_KEY`, `ELEVENLABS_API_KEY`). Add the `export` to your shell rc, or
> place a git-ignored `.env` file in the same directory and
> `set -a; source .env; set +a`.

### OpenAI TTS

**Built in** — see [`openai.sh`](./openai.sh) directly.
That file is also the **official reference implementation** for writing an
HTTP-based provider: jq builds the JSON payload, curl `-fsS` submits, optional
base URL (for Azure-OpenAI / proxy), optional model env var, empty voice falls
back to the default. A new REST-API provider starts fastest by copying it.

Enable:

```bash
export OPENAI_API_KEY=sk-...
PRESENTATION_TTS=openai npm run synthesize-audio
# HD model + a different voice
OPENAI_TTS_MODEL=tts-1-hd npm run synthesize-audio -- --provider=openai --voice=nova
```

### ElevenLabs — `tts-providers/elevenlabs.sh`

```bash
# Docs:   https://elevenlabs.io/docs/api-reference/text-to-speech
# Env:    ELEVENLABS_API_KEY=...
# Voice:  pass voice ID; "Rachel" default is 21m00Tcm4TlvDq8ikWAM
# Model:  eleven_multilingual_v2 supports Chinese; eleven_turbo_v2_5 cheaper

tts_check() {
  command -v curl >/dev/null || { echo "✗ curl not found" >&2; return 1; }
  command -v jq   >/dev/null || { echo "✗ jq not found"   >&2; return 1; }
  [[ -n "${ELEVENLABS_API_KEY:-}" ]] || { echo "✗ ELEVENLABS_API_KEY not set" >&2; return 1; }
}

tts_install_help() {
  cat <<'EOF' >&2
Set your ElevenLabs key first:
  export ELEVENLABS_API_KEY=...       # get one at https://elevenlabs.io
EOF
}

tts_synthesize() {
  local text="$1" out="$2" voice="${3:-21m00Tcm4TlvDq8ikWAM}"
  local payload
  payload=$(jq -n --arg t "$text" \
    '{text:$t, model_id:"eleven_multilingual_v2"}')

  curl -fsS -o "$out" -X POST \
    "https://api.elevenlabs.io/v1/text-to-speech/$voice" \
    -H "xi-api-key: $ELEVENLABS_API_KEY" \
    -H "Content-Type: application/json" \
    -d "$payload"
}
```

### edge-tts — `tts-providers/edge-tts.sh` (free / no API key)

```bash
# Docs:   https://github.com/rany2/edge-tts
# Install: pip install edge-tts
# Voices: edge-tts --list-voices
#   zh-CN-YunxiNeural     (male)
#   zh-CN-XiaoxiaoNeural  (female)
#   en-US-AriaNeural      (English female)
#   en-US-GuyNeural       (English male)

tts_check() {
  command -v edge-tts >/dev/null || { echo "✗ edge-tts not found" >&2; return 1; }
}

tts_install_help() {
  cat <<'EOF' >&2
Install edge-tts (free, uses Microsoft Edge's TTS backend, no API key):
  pip install edge-tts
List available voices:
  edge-tts --list-voices | less
EOF
}

tts_synthesize() {
  local text="$1" out="$2" voice="${3:-zh-CN-YunxiNeural}"
  edge-tts --text "$text" --voice "$voice" --write-media "$out" >/dev/null 2>&1
}
```

### macOS `say` — `tts-providers/say.sh` (offline / fallback)

```bash
# Built into the system, zero dependencies, good for getting the flow through CI / offline preview.
# Chinese voices: Tingting / Sinji / Meijia (see the full list with `say -v ?`)
# Output is aiff; ffmpeg converts to mp3 (the Auto mode audio tag defaults to mp3).

tts_check() {
  command -v say     >/dev/null || { echo "✗ 'say' not available (macOS only)" >&2; return 1; }
  command -v ffmpeg  >/dev/null || { echo "✗ ffmpeg not found (brew install ffmpeg)" >&2; return 1; }
}

tts_install_help() {
  cat <<'EOF' >&2
macOS-only provider. Needs ffmpeg for aiff->mp3:
  brew install ffmpeg
List voices:  say -v ?
EOF
}

tts_synthesize() {
  local text="$1" out="$2" voice="${3:-Tingting}"
  local tmp
  tmp=$(mktemp -t tts).aiff
  say -v "$voice" -o "$tmp" "$text" \
    && ffmpeg -y -i "$tmp" -codec:a libmp3lame -qscale:a 2 "$out" >/dev/null 2>&1
  local code=$?
  rm -f "$tmp"
  return $code
}
```

### Azure Speech — `tts-providers/azure.sh`

```bash
# Docs:    https://learn.microsoft.com/azure/ai-services/speech-service/rest-text-to-speech
# Env:     AZURE_SPEECH_KEY=...   AZURE_SPEECH_REGION=eastus
# SSML payload — Azure requires SSML, not plain JSON

tts_check() {
  command -v curl >/dev/null || { echo "✗ curl not found" >&2; return 1; }
  [[ -n "${AZURE_SPEECH_KEY:-}"    ]] || { echo "✗ AZURE_SPEECH_KEY not set"    >&2; return 1; }
  [[ -n "${AZURE_SPEECH_REGION:-}" ]] || { echo "✗ AZURE_SPEECH_REGION not set" >&2; return 1; }
}

tts_install_help() {
  cat <<'EOF' >&2
Set Azure Speech credentials:
  export AZURE_SPEECH_KEY=...
  export AZURE_SPEECH_REGION=eastus   # or your resource's region
EOF
}

tts_synthesize() {
  local text="$1" out="$2" voice="${3:-zh-CN-YunxiNeural}"
  local lang="${voice%%-*}-${voice#*-}"; lang="${lang%%-*}-${lang#*-}"  # "zh-CN"
  local ssml="<speak version='1.0' xml:lang='$lang'><voice xml:lang='$lang' name='$voice'>$(printf '%s' "$text" | sed 's/&/\&amp;/g; s/</\&lt;/g; s/>/\&gt;/g')</voice></speak>"

  curl -fsS -o "$out" -X POST \
    "https://${AZURE_SPEECH_REGION}.tts.speech.microsoft.com/cognitiveservices/v1" \
    -H "Ocp-Apim-Subscription-Key: $AZURE_SPEECH_KEY" \
    -H "Content-Type: application/ssml+xml" \
    -H "X-Microsoft-OutputFormat: audio-24khz-48kbitrate-mono-mp3" \
    -H "User-Agent: web-video-presentation" \
    --data-binary "$ssml"
}
```

### Google Cloud TTS — `tts-providers/gcloud.sh`

```bash
# Docs:   https://cloud.google.com/text-to-speech/docs/reference/rest
# Auth:   easiest is `gcloud auth application-default login`
#         (or set GOOGLE_APPLICATION_CREDENTIALS to a service-account json)
# Voices: zh-CN-Wavenet-A / zh-CN-Neural2-A / en-US-Neural2-J etc.

tts_check() {
  command -v curl   >/dev/null || { echo "✗ curl not found" >&2; return 1; }
  command -v jq     >/dev/null || { echo "✗ jq not found" >&2; return 1; }
  command -v base64 >/dev/null || { echo "✗ base64 not found" >&2; return 1; }
  command -v gcloud >/dev/null || { echo "✗ gcloud not found" >&2; return 1; }
  gcloud auth application-default print-access-token >/dev/null 2>&1 || {
    echo "✗ gcloud is not authenticated (run: gcloud auth application-default login)" >&2
    return 1
  }
}

tts_install_help() {
  cat <<'EOF' >&2
Install gcloud SDK and authenticate:
  https://cloud.google.com/sdk/docs/install
  gcloud auth application-default login
  gcloud services enable texttospeech.googleapis.com
EOF
}

tts_synthesize() {
  local text="$1" out="$2" voice="${3:-zh-CN-Wavenet-A}"
  local lang="${voice%-*}"; lang="${lang%-*}"  # "zh-CN"
  local token
  token=$(gcloud auth application-default print-access-token)

  local payload
  payload=$(jq -n --arg t "$text" --arg v "$voice" --arg l "$lang" \
    '{input:{text:$t}, voice:{languageCode:$l, name:$v}, audioConfig:{audioEncoding:"MP3"}}')

  curl -fsS -X POST https://texttospeech.googleapis.com/v1/text:synthesize \
    -H "Authorization: Bearer $token" \
    -H "Content-Type: application/json" \
    -d "$payload" \
    | jq -r '.audioContent' | base64 -d > "$out"
}
```

---

## Design points (remember when writing your own provider)

1. **`set -e` friendly**: the runner uses `set -euo pipefail`, so in your
   function either handle failures explicitly or let commands exit non-zero
   naturally. Don't swallow errors.

2. **Silent on success, loud on failure**: when successful, print nothing to
   stdout (the runner prints the progress bar); on failure, print the detailed
   reason to stderr. Redirect the CLI tool's stdout to `/dev/null`; keep stderr
   visible.

3. **mp3 output**: the `<audio>` tag in the browser is most reliable with mp3.
   Output mp3 if you can; for non-mp3 backends add an ffmpeg step at the end of
   the function.

4. **Voice fallback**: `$3` may be an empty string. Provide a reasonable
   default (your most-used Chinese / English voice); don't error just because no
   voice was passed.

5. **No concurrency**: the runner is serial (to avoid rate limits). The provider
   function should not fork threads internally either.

6. **Don't modify global state**: the provider file is `source`d into the
   runner's shell. Don't `cd`, don't change `IFS`, don't toggle `set -e/+e`,
   or you'll pollute the runner. Mark all local variables `local`.

   ⚠️ One pitfall: the runner uses `set -u`, and **macOS's default bash 3.2
   blows up with `unbound variable` when expanding an empty array in
   `"${arr[@]}"`**. If your provider needs an "optional --voice argument",
   **don't** use `local args=(); [[ -n $voice ]] && args=(--voice $v); cmd
   "${args[@]}"` — write two if branches to call the command directly (see how
   `minimax.sh` does it).

7. **API length limit**: most APIs have a per-segment limit (OpenAI ~4096 chars
   / MiniMax ~5000 / ElevenLabs ~5000). The Skill's narrations segment is
   usually < 200 chars, so it won't hit the limit normally. If your narration
   hits it, **first go back and split the step** — one step's voiceover shouldn't
   be that long to begin with.

---

## Debug

```bash
# See how the runner calls your provider
bash -x scripts/synthesize-audio.sh

# Test a single segment, without touching audio-segments.json
source scripts/tts-providers/<name>.sh
tts_check && tts_synthesize "test" /tmp/test.mp3 ""
afplay /tmp/test.mp3   # play on macOS to hear it
```

Once it works, run `npm run synthesize-audio`.
