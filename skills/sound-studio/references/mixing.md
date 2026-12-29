# Mixing

Mix with ffmpeg; tier 0 is all you need. You write a `mix.json` describing how each track is handled; `mix` turns it into one ffmpeg command and runs it. Source files are never modified; the command can be seen with `--show-command` or `--dry-run`, which makes it easy to review and re-run manually.

## Steps

1. **Inspect the material.** `inspect` each file: duration, channels, sample rate, loudness, true peak, silence, mono fold loss.
2. **Align.** For two recordings of the same content (camera track and external recorder), use `align` first to find the time offset. Different sample rates and channel layouts are fine; `mix` unifies them.
3. **Balance.** Use only `gain_db` and `pan`. Leave about 6 dB headroom. Do not loudness-normalize each track separately.
4. **Work on bands.** Hear (look at) problems in the whole mix, do not fix one track in isolation. Cut before boosting, 1 to 3 dB at a time.
5. **Dynamics.** Compress only if the level is uneven; start at 2:1, preserve transients. Use `duck` for music under speech.
6. **Sum.** The gain written is the gain applied (`amix normalize=0`). Watch the bus peak; if it exceeds, lower the track gains.
7. **Hand to mastering.** `master` handles loudness and format; see `delivery.md`.

```
python3 $S inspect a.wav b.wav [--bands] [--masking [--gains 0,-8]]
python3 $S align ref.wav other.wav [--max-offset 10] [--out aligned.wav]
python3 $S mix mix.json out/mix.wav [--stems out/stems] [--dry-run] [--show-command]
```

## mix.json

```json
{
  "sample_rate": 48000,
  "tracks": [
    {"name": "voice", "file": "voice.wav", "at": 1.0, "highpass": 80,
     "eq": [{"type": "peak", "f": 3000, "gain_db": 2, "q": 1.2}],
     "comp": {"threshold_db": -20, "ratio": 2}},
    {"name": "music", "file": "bed.wav", "gain_db": -8,
     "eq": [{"type": "peak", "f": 300, "gain_db": -2}],
     "duck": {"by": "voice", "threshold_db": -32, "ratio": 6},
     "fade_in": 0.5, "fade_out": 2.0,
     "automation": [[0, 0], [11, 0], [13, -4]]},
    {"name": "hit", "file": "impact.wav", "at": 0.2, "gain_db": -6, "pan": 0.3}
  ],
  "bus": {"highpass": 20}
}
```

File paths are relative to the directory containing `mix.json`. A mistyped key name errors out directly and lists the allowed keys; it is not silently ignored.

Top level:

| Key | Meaning |
|---|---|
| `sample_rate` | Output sample rate, default 48000 |
| `channels` | 1 or 2, default 2 |
| `duration` | Exact output duration in seconds: longer is trimmed, shorter padded with silence; if omitted, ends at the longest track |
| `tracks` | Track list |
| `bus` | Bus processing: `gain_db` `highpass` `lowpass` `eq` `comp` `limiter_db` |

Track:

| Key | Meaning |
|---|---|
| `file` | Required |
| `name` | Unique name, defaults to the file name; `duck.by` references it |
| `at` | Start point in the mix (seconds). A negative value drops that much from the head |
| `start` `end` | Use only this segment of the source (seconds) |
| `length` | How long to use; required for looped tracks |
| `loop` | If `true`, loop the source until `length` |
| `gain_db` | Gain, default 0 |
| `pan` | -1 left to 1 right. Mono source moves at equal power; stereo source balances |
| `highpass` `lowpass` | Cutoff frequency (Hz), 12 dB per octave |
| `eq` | List of EQ bands, see below |
| `comp` | Compression, see below |
| `fade_in` `fade_out` | Fade in/out length (seconds) |
| `automation` | Volume automation: `[[seconds, dB], ...]`; times are on the mix timeline, linear between points |
| `duck` | Sidechain ducking: `{"by": "<track name>"}` plus compression parameters |
| `mute` | If `true`, skip this track |
| `note` | Reminder for yourself; does not affect the result |

Processing order per track: trim -> high-pass, low-pass, EQ, compression -> gain -> pan -> fade in/out -> place on timeline -> automation -> ducking.

EQ band: `{"type": "peak", "f": 3000, "gain_db": 2, "q": 1.2}`. `type` can be `peak` (default), `lowshelf`, `highshelf`, `notch`, `highpass`, `lowpass`.

Compression (`comp` and `duck` are the same): `threshold_db` `ratio` `attack_ms` `release_ms` `makeup_db` `knee_db`. `comp` defaults to -18 dB, 2:1, 20 ms attack, 200 ms release; `duck` defaults to -30 dB, 6:1, 15 ms, 350 ms.

## Where to Look in the EQ

| Band | Common Problem | Starting Move |
|---|---|---|
| 20 to 80 Hz | Rumble, desk vibration, air conditioning | High-pass tracks that do not need low end (voice, cymbals, most effects); do not cut the fundamental |
| 200 to 500 Hz | Muddy, thick | Cut 1 to 3 dB from the track that does not need this thickness |
| 2 to 5 kHz | Harsh; also where speech clarity lives | When the voice must be clear, cut the bed in this range, do not boost the voice |
| 5 to 9 kHz | Sibilance | Pull back the bright track; do not cut blindly |
| Above 9 kHz | Air, hiss | Hiss from several tracks stacks up |

`inspect --masking` lists each track's level across the seven bands, and marks where two tracks differ by less than 6 dB (fighting over the same space). `--gains` first applies the mix gains you plan to use, then compares. It points to where to listen; it cannot prove actual masking: treat these bands as EQ candidates, and re-run the comparison after changes.

## Ducking

```json
{"name": "music", "file": "bed.wav", "gain_db": -9, "duck": {"by": "voice"}}
```

The music is lowered while the voice speaks and comes back during pauses. Parameters: lower `threshold_db` triggers more easily; higher `ratio` compresses deeper; `release_ms` is the return speed; set it above 500 if you do not want the music pumping up and down between speech pauses.

Verify: export stems with `--stems`, `check` the music stem; its loudness curve should clearly dip during the voice segment. The ducking key signal is taken from the voice as it sounds in the mix (after its own gain and EQ).

If you want to pull the music down manually at fixed moments rather than auto-ducking under the voice, use `automation`.

## Align

```
$ python3 $S align voice.wav voice_cam.wav
voice_cam.wav is 0.2375 s (11400 samples at 48 kHz) later than voice.wav
  confidence 1.00 (solid match, waveform pass, +-0.1 ms)
  in mix.json: give it "at": -0.2375 relative to the reference (a negative "at" drops its head)
```

First coarse-match on the loudness envelope (stable across different mics), then fine-match on the waveform (accurate to a sample when the two really are the same signal). When the envelope has no usable contour (steady noise, pad, very dense music), numpy if installed switches to full waveform cross-correlation. The output states which pass the answer came from.

A `confidence` above 0.5 is a reliable match. 0.2 to 0.5 must be checked: one from the waveform can be confirmed by folding the aligned pair to mono; a weak match based only on the envelope should not be adopted. Below 0.2 means the two files likely share no content in the analyzed window; the command exits code 1 and writes no `--out`. Increase `--max-offset` when the offset exceeds 10 seconds. `--out` writes an aligned copy directly.

## Reading mix Output

```
  voice          at   1.00s   12.00s   +0.0 dB  pan +0.00
  music          at   0.00s   14.00s   -8.0 dB  pan +0.00  ducks under voice
out/mix.wav
  48000 Hz/2ch  14.00s  peak -5.4 dBFS  TP -5.4 dBTP  -18.4 LUFS ...
  headroom 5.4 dB (32-bit float, not yet mastered)
```

- A warning appears when headroom is under 3 dB; if the peak exceeds 0 dBFS it warns and gives the suggested `bus.gain_db`. The float file has not clipped yet, but lowering track gains is better than patching afterward.
- The mix result is a 32-bit float WAV; this is an intermediate, not a deliverable. The next step is `master`.
- When comparing two versions, use `compare` to match loudness; do not listen to two files directly: the louder one always seems better.

## Out of Scope

What is done here is balance, EQ, dynamics, pan, and loudness. Noise reduction, de-reverb, voice separation, pitch correction, word-level editing are out of scope; when these come up, tell the user plainly and note that measurements cannot confirm audio quality.
