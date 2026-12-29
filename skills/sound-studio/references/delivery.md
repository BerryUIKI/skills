# Delivery: Mastering, Acceptance Check, A/B Comparison

There is only one principle: the numbers that matter are the ones measured after the finished file is decoded. Readings taken before encoding say nothing about the file the listener actually receives. So `master` always re-measures after writing the file, and `verify` can run the same check on any single file.

```
python3 $S presets
python3 $S master <source> <output> [--preset name] [--lufs N] [--true-peak N] [--sample-rate N] [--bits 16|24|32]
                              [--bitrate 192k] [--channels 1|2] [--strategy auto|loudnorm|limit|peak]
python3 $S verify <file>... [--preset name] [same overrides] [--duration seconds] [--no-receipt]
python3 $S compare <file> <file>... --out <dir> [--labels a,b] [--lang zh]
python3 $S audition <file>... --out <dir>
```

The output format is determined by the extension: `wav` `flac` `mp3` `m4a` `ogg` `opus` `aiff`. For lossy formats, check which encoders this machine's ffmpeg ships (some builds lack libvorbis and cannot write `.ogg`): the `output formats` line in `doctor` lists the formats it can write; when a format cannot be written, `master` reports an error directly and suggests the available formats rather than silently switching the codec. `master` refuses to overwrite the source file.

## Presets

| Preset | Kind | Target | Format |
|---|---|---|---|
| `program` (default) | Practice | -16 LUFS ±0.5, true peak ≤ -1 dBTP | 48 kHz 24-bit WAV |
| `podcast` | Platform recommendation | -16 LUFS ±1 (mono -19), ≤ -1 dBTP | 44.1 kHz MP3 128k |
| `streaming` | Platform recommendation | -14 LUFS ±0.5, ≤ -1 dBTP | 44.1 kHz 24-bit WAV |
| `social` | Practice | -14 LUFS ±0.5, ≤ -1 dBTP | 48 kHz 24-bit WAV |
| `broadcast-r128` | Standard | -23 LUFS ±0.5, ≤ -1 dBTP | 48 kHz 24-bit WAV |
| `broadcast-a85` | Standard | -24 LKFS ±2, ≤ -2 dBTP | 48 kHz 24-bit WAV |
| `audiobook-acx` | Platform requirement | RMS -23 to -18 dB, peak ≤ -3 dB, noise floor ≤ -60 dB | 44.1 kHz MP3 192k |
| `sfx` | Practice | Peak -1 dBTP, leading silence ≤ 0.02 s | 48 kHz 24-bit WAV |
| `ui` | Practice | Peak -6 dBFS, leading silence ≤ 0.01 s | 48 kHz 16-bit WAV |
| `game-sfx` | Practice | Peak -3 dBFS, leading silence ≤ 0.01 s | 48 kHz 16-bit WAV |
| `loop` | Practice | Peak -3 dBFS, seamless start/end join | 48 kHz 24-bit WAV |

The "Kind" column shows how hard the number is:

- **Standard**: a publicly published specification (EBU R 128, ATSC A/85).
- **Platform recommendation / requirement**: a number the platform publishes itself, and it can change. Before delivery, have the user check the platform's current page.
- **Practice**: a common starting point when no specification exists, not a rule.

When the client or platform provides a written spec, that spec takes precedence and the override flags are used. Presets are defined in `assets/delivery.json`, and each preset there has a one-line note. When reporting to the user, state clearly which preset was used and which category it belongs to.

## Short sounds are not judged by LUFS

Integrated loudness needs at least 0.4 seconds of sound above the threshold to be measurable. Short sounds such as button clicks and notification tones have no LUFS reading; judge them by peak and by their place in the context. That is why `sfx`, `ui`, `game-sfx`, and `loop` are peak presets. When a loudness preset is applied to a file that is too short, `master` automatically switches to peak normalization and says so.

## Strategies

`--strategy auto` chooses by the target:

| Strategy | What it does | When to use |
|---|---|---|
| `loudnorm` | Two-pass ffmpeg EBU R128 normalization: the first pass measures, the second processes using the measured values | The target is loudness and the material is over 3 seconds |
| `limit` | Overall gain, then a true-peak limiter that only cuts the peaks that exceed the ceiling | Preserving dynamics; or the material is too short |
| `peak` | Peak normalization only | Short sound effects |

Read the `method` line:

- `loudnorm -> linear`: only a single overall gain was applied; dynamics are preserved as-is. This is the desired outcome.
- `loudnorm -> dynamic`: the gain needed would push the peak over the ceiling, so loudnorm switched to a time-varying gain (equivalent to automatic compression). The output states why. Two paths: lower the loudness target, or use `--strategy limit` to hold the overall level and only cut peaks.
- `limit -> limited`: the limiter engaged. It warns when more than 3 dB was cut, which is audible on transients: go back to the mix and address the track causing the peak.

After encoding, lossy formats (MP3, AAC, Opus) can raise the peak. When `master` finds the decoded peak exceeds the ceiling, it lowers the internal ceiling and redoes the pass, up to four times, and records each pass in `notes`. Dithering is added only once, at the final step, when reducing to 16-bit.

## Receipts

`master` and `verify` write `<file>.receipt.json` next to the deliverable:

| Field | Content |
|---|---|
| `file` `sha256` `bytes` | Which file it is; can be checked after delivery to confirm it was not swapped |
| `format` | Container, codec, sample rate, channels, bit depth, bit rate, duration |
| `measured` | Integrated loudness, loudness range, true peak, sample peak, RMS, noise floor, DC offset, onset position, tail |
| `mono_loss_db` | How much is lost when folded to mono |
| `target` | Preset used and the target after overrides |
| `checks` | Per-check list: name, pass/fail, measured value, target |
| `warnings` | Things that do not block delivery but should be known |
| `pass` | True only if all checks pass |
| `commands` | The ffmpeg commands `master` actually ran |
| `measured_with` | What was used to measure |
| `not_verified` | What was not verified: nobody has listened to this file |

`verify` exits with code 1 on FAIL, so it can be used in scripts or CI. The checks depend on the target: loudness or RMS or peak, true-peak ceiling, noise floor (ACX), sample rate, channels, bit depth, format, duration (when `--duration` is given), leading silence (sfx-style presets), loop seam (`loop`).

Warnings are not failures: DC offset above 0.005, mono fold loss over 4.5 dB (phase cancellation), true peak above full scale, or a looping file encoded with a codec that pads the start and end.

## A/B Auditioning

The louder version always sounds better. So before comparing two versions, loudness must be matched:

```
python3 $S compare mix_a.wav mix_b.wav --out ab/ --labels original,new --lang zh
```

`compare` lowers all files to the loudness of the quietest one (attenuation only, no clipping), writes matched copies, `compare.json`, and `audition.html`, and reports each version's band differences relative to the first (for example "presence +2.5 dB"). When the file is too short for LUFS to be measurable, it falls back to RMS matching and says so.

The audition page is a standalone offline HTML file: number keys switch versions while keeping the playback position, space plays/pauses, blind listening can be enabled (order shuffled, names hidden), looping is available, and P picks a version. Hand the whole directory to the user; it opens in a browser.

`audition` generates the same page without changing levels, used to present a set of distinct sounds (a pack of effects, several search candidates, mix stems).

## What to say at delivery

The `not_verified` in the receipt is not a courtesy: loudness, peak, and format are measured, but balance, timbre, timing, and any unwanted noise can only be judged by the human ear. Tell the user this at delivery, and ask them to listen through the audition page before finalizing.
