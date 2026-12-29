---
name: sound-studio
description: Generate, source, mix and deliver audio files: synthesize sound effects offline, UI chimes, game SFX packs, transition whoosh/riser/impact, title stingers, seamlessly loopable ambience and short music beds; search Pixabay, Freesound, Mixkit and Kenney for free sounds, download them, measure them and record license and attribution; mix voice and music, duck and align from one JSON file; master to loudness targets for podcast, streaming, broadcast R128, audiobook ACX, games and UI, then re-measure after encoding and emit an acceptance receipt. Use when the user wants to make or find sound effects, chimes, SFX packs, ambience loops or short music beds (including audio for video), or wants mixing, loudness normalization or mastering, or hands over wav, mp3, m4a or flac files to check, compare or deliver to a platform spec. Also responds to SFX, sound effect, UI sound, foley, ambience loop, ducking, LUFS, loudness, mastering, true peak. Not for voice synthesis, full-song generation or noise reduction.
---

# Sound Studio

Make a sound file and put it where it's going: a chime for an app, a transition for an editor, a pack for a game engine, a finished podcast master ready to upload.

**Principle**: you cannot hear. So every step is replaced with readable evidence: loudness curves, band levels, spectrograms, the shape around the hit, and the likes and descriptions left by people who did listen. Scripts do the synthesis, search, mixing, mastering and measuring; you decide what the sound is for, read the measurements and revise based on them.

**Bottom line**: measurement proves the file meets spec; it does not prove the sound is good. Every delivery must state what was measured and what nobody has heard, and give the user an audition page.

---

## What it covers

| The user wants | How to do it |
|---|---|
| SFX, chimes, transitions, title stingers, short music beds | Make sound: `make` a recipe, or script an arrangement with `sound_kit` |
| A full UI or game SFX set | `pack`: one JSON produces a pack at a uniform spec with an audition page |
| Loopable ambience, background beds | An `ambience` recipe with `loop=true`, then `verify --preset loop` for the seam |
| Real-world sounds (door, pouring water, rain) or ready-made SFX | Find sound: `search` then `get`, auto-measured with license recorded |
| Mix several tracks, duck music under voice | Mix: write `mix.json`, run `mix` |
| Meet a loudness target, convert format, pre-delivery check | Deliver: `master` then `verify` |
| Which of two versions is better | `compare` builds a loudness-matched A/B audition page |
| What's wrong with an audio file | `inspect`, `check` |
| Sound effects or music for a video | Make assets at the video's duration, BPM and cue points, plus a cue sheet |
| Voice synthesis, AI full-song generation, noise restoration, stem separation | ❌ Not handled |

When making sound for video, this skill only produces audio files and a cue sheet — it does not render or composite video. Placing on a timeline, voice-over ducking and final render happen in the editing software or video tool (e.g. `motion-showreel`). If the downstream tool does its own mastering, assets should only control peaks and skip loudness mastering so nothing is compressed twice.

---

## Three dependency tiers

Run `doctor` first: it reports which tier this machine is on, what each tier can do and what to install to go up.

```
S=<skill>/scripts/sound.py
python3 $S doctor            # add --net to also check reachability of each source
```

| Tier | Needs | Can do |
|---|---|---|
| 0 | Python 3.9+ and ffmpeg | `inspect` `align` `mix` `master` `verify` `compare` `audition` `search` `get` `libs` |
| 1 | plus numpy | `recipes` `make` `note` `pack` `check` `probe` `sfzmap` `find`, SFZ instruments (built-in sampler) |
| 2 | plus pedalboard plus the Surge XT and sfizz plugins | thousands of synth presets and sampled instruments, same commands |

If something is missing, tell the user how to install it (`doctor` prints the commands); do not install system-level software on their behalf. Tier 2 is optional — nothing in tiers 0 and 1 depends on it. Install steps are in `references/setup.md`.

---

## Workflow

```
1 Ask      ── what is it for, where does it go, how long, should it loop, any spec
2 Pick a route ── make / find / mix / deliver (often chained)
3 Do it    ── run commands or write scripts
4 Read     ── read measurements and plots; if it doesn't match expectations, go back to 3
5 Deliver  ── master, verify, give an audition page, state what was not verified
```

Information to get in step 1: purpose (button, notification, transition, stinger, background), destination (app, web, game engine, podcast platform, video editing), duration, whether it loops, any stated loudness or format requirement. If the user gave no spec, pick the preset for the destination (see "Delivery") and say which one you used.

### Making sound

First check whether a recipe already exists:

```
python3 $S recipes                     # 29 recipes, grouped by purpose
python3 $S recipes whoosh --params     # view parameters and defaults
python3 $S make whoosh out.wav --set seconds=0.8 --set f1=6000 --png out.png
python3 $S find --kind builtin         # 12 built-in instruments
python3 $S note builtin/keys chord.wav --notes "C4 E4 G4" --chord --length 1.5
```

Recipes are deterministic: the same parameters produce the same file every time; change `seed` to get another version of the same kind of sound. The recipe table and what each parameter does are in `references/recipes.md`.

When a sound is made of several layers (e.g. a riser into an impact with a tail), write a script and arrange it with `sound_kit`:

```python
import sys; sys.path.insert(0, "<skill>/scripts")
import sound_kit as sk

HIT = 1.5                                            # sync point: the moment of impact
mix = sk.timeline(HIT + 2.0)
sk.place(mix, sk.riser(HIT - 0.15), 0, -10)          # stop 0.15 s before the hit, leave a breath
sk.place(mix, sk.impact(), HIT, -3)
sk.write("impact.wav", sk.master(sk.fade(mix, fade_out=0.6)))
sk.check("impact.wav", hit=HIT, dip_db=4, lift_db=6, png="impact.png")
```

- `render()` and all recipes return peak-normalized `(2, n)` arrays; level is set only by `place(..., gain_db)`.
- For anything rhythmic, write times in beats (`S = sk.Session(8.0, bpm=120)`, `S.beat(k)`, `S.bar(k)`) — not scattered seconds.
- Use `Session` when multiple voices need bus processing (keep drums dry, send music to reverb, duck the bed on hats) — see `references/synthesis.md`.
- The moment before/at/after a hit should be designed deliberately: dip a few dB before, ramp into the hit, leave a short gap just before it (about an eighth note), make the hit the loudest point, and give it a tail. `check --hit` measures these three sections and reports PASS or FAIL.

### Finding sound

Don't synthesize real-world sounds — find them:

```
python3 $S search "cork pop" --use foley          # sources ordered by purpose; --use ui|sfx|foley|ambience
python3 $S freesound "door creak" --license cc0   # or target one source: pixabay freesound mixkit kenney
python3 $S kenney interface-sounds                # list files in one UI pack
python3 $S get sfx/ fs:202230 mk:1133 kn:interface-sounds/Audio/click_001.ogg --prep
```

`get` downloads in parallel, measures each file (duration, peak, loudness, silence before onset, tail length), and writes `licenses.json` and `CREDITS.md` into the directory. `--prep` additionally produces a trimmed, 48 kHz WAV version; the original is untouched.

You cannot hear, so rely on signals from people who did:

- Prefer the most-liked or most-downloaded that fits the purpose, and quote the numbers to the user in the proposal. Vote counts beat average scores: ★4.4(380) beats ★4.9(6).
- Freesound uploader descriptions come closest to "listening": those that name recording gear and source are trustworthy; if the described source doesn't match the need, skip it no matter how popular.
- Popular doesn't mean suitable: a ♥3k thud might be a 3-second cinematic low-frequency boom. Check the duration and tail length `get` prints.
- For UI sounds look at Kenney first: purpose-made UI clicks beat high-rated real switch sounds, and a set from one pack sounds consistent.
- Mixkit and Kenney only expose file names — weak signal — so give the user two or three candidates with `--urls` to listen themselves.
- Licenses: CC0, Pixabay, Mixkit and Kenney need no attribution; BY requires attribution (`CREDITS.md` has it written); BY-NC cannot be used commercially and `get` flags it. For commercial work filter with `--license cc0` or `by`.

If a source is unreachable, diagnose the machine's network first (proxy vars, DNS), fix, then retry. Pixabay sits behind Cloudflare; when rejected the command fails loudly and suggests a fallback. Details in `references/sourcing.md`.

### Mixing

Inspect the material first, then write a `mix.json`:

```
python3 $S inspect voice.wav bed.wav --masking --gains 0,-8   # formats, loudness, silences, per-band masking
python3 $S align ref.wav other.wav                            # time offset between two recordings
python3 $S mix mix.json out/mix.wav --stems out/stems
```

```json
{"sample_rate": 48000, "tracks": [
  {"name": "voice", "file": "voice.wav", "highpass": 80},
  {"name": "music", "file": "bed.wav", "gain_db": -9,
   "duck": {"by": "voice"}, "fade_out": 2}
]}
```

Order: balance with `gain_db` and `pan` first, leaving about 6 dB headroom; then handle clashing bands (cut before boosting, 1–3 dB at a time); only compress when dynamics are uneven; duck music under voice with `duck`. Don't loudness-normalize individual tracks. Source files are never modified; the mix is 32-bit float WAV, so no premature clipping. Field reference, which bands to look at, and automation syntax are in `references/mixing.md`.

### Delivery

```
python3 $S presets                                         # list delivery presets
python3 $S master out/mix.wav final.mp3 --preset podcast   # master, then auto-verify
python3 $S verify final.mp3 --preset podcast               # standalone verify, exit code 1 on FAIL
python3 $S compare a.wav b.wav --out ab/                   # loudness-matched A/B audition page
```

| Destination | Preset | Target |
|---|---|---|
| Finished piece, no spec | `program` | -16 LUFS, true peak ≤ -1 dBTP, 48 kHz 24-bit WAV |
| Podcast | `podcast` | -16 LUFS (mono -19), 44.1 kHz MP3 |
| Music streaming | `streaming` | -14 LUFS |
| Broadcast | `broadcast-r128`, `broadcast-a85` | -23 LUFS, -24 LKFS |
| Audiobook | `audiobook-acx` | RMS -23 to -18 dB, peak ≤ -3 dB, noise floor ≤ -60 dB |
| Single SFX | `sfx` | peak -1 dBTP, no leading silence |
| UI chime | `ui` | peak -6 dBFS, 16-bit |
| Game SFX | `game-sfx` | peak -3 dBFS, 16-bit |
| Loop | `loop` | peak -3 dBFS, no click at the seam |

If the client or platform states its own spec, that wins — override with `--lufs`, `--true-peak`, `--sample-rate`. Short SFX don't use LUFS (under 0.4 s it can't be measured); look at peak and context placement instead.

After writing the file, `master` decodes it back and re-measures; if lossy encoding pushed the peak over the ceiling it redoes the step, and finally writes a `<file>.receipt.json` receipt. How to read its output:

- `linear` means only overall gain was applied, dynamics unchanged. `dynamic` means loudnorm switched to time-varying gain; the output explains why and gives two ways out (lower the target, or use `--strategy limit` to only limit peaks).
- When the limiter removes more than 3 dB it warns: go back and fix the track causing the peak in the mix instead of crushing it in mastering.

Preset sources, why loudnorm runs two passes, and receipt fields are in `references/delivery.md`.

---

## Reading the results

Read them after every run — don't just check that the command didn't error.

- `check <file> [--bpm N] [--hit SEC --dip 4 --lift 6] [--loop] [--png IMG]`: peak, true peak, LUFS, loudness per beat (or per 0.25 s), band levels, silences. Confirm the loudness curve matches the design: ramp up, dip at the gap, loudest at the hit.
- Use `--png` to get a waveform plus spectrogram, then **look at the image with the Read tool**: which band holds the energy, any unexpected gaps, whether the tail is cut off.
- `probe <instrument> <note>`: check any pitched instrument before using it. It reports octave offsets, chord presets, pitch drift, inharmonic overtones — transpose or switch instrument accordingly.
- `inspect --masking`: only tells you where to listen; it does not prove masking actually occurs.

How to read these numbers and what common shapes mean is in `references/listening.md`.

---

## Delivery checklist

1. The finished file plus its receipt (`verify` passes).
2. An audition page: `pack` and `compare` generate one automatically; otherwise `audition <files...> --out DIR`.
3. A way to reproduce: the generating script, `pack.json` or `mix.json`, and the commands used.
4. When downloaded material is used: `CREDITS.md`, noting which entries require attribution and which cannot be used commercially.
5. Where the sync point is (e.g. "hit at 1.50 s"); for loops, state the loop length.
6. One honest line: the numbers were measured, nobody has heard it — ask the user to listen to the audition page before deciding.

Keep stems, probe files and intermediates in a temp directory — don't mix them into the deliverables.

---

## Common pitfalls

- **Limiting**: don't slam the limiter after summing — it flattens exactly the hit you wanted to stand out.
- **Comparing loudness**: raw RMS is dominated by low frequencies; compare sections with K-weighted loudness (`check`, `sk.kweighted_db`).
- **Louder sounds better**: always loudness-match before comparing two versions, hence `compare` — don't let the user listen to the two raw files.
- **Reverse**: use `sk.reverse` for one-shot reversed sounds — it trims leading/trailing silence first, otherwise the swell peaks early.
- **Loops**: use WAV or FLAC for loops (OGG, Opus also fine if this machine's ffmpeg has the encoder — `doctor`'s `output formats` line lists what it can write). MP3 and AAC pad silence at the ends and break the loop.
- **16-bit**: convert to 16-bit only at the final step — `master` dithers there.
- **DC offset**: if `verify` reports DC offset, add a 20 Hz highpass via `bus.highpass` in the mix.
- **Mono**: phone speakers are mono. `verify` warns when mono folding loses more than 4.5 dB.
- **API key**: not needed by default. Setting `FREESOUND_API_KEY` switches to the official endpoint; never write it into any file or output.

---

## Reference docs

Read on demand — not all at once.

| File | When to read |
|---|---|
| `references/recipes.md` | Choosing recipes, tuning parameters |
| `references/synthesis.md` | Writing arrangement scripts: timeline, buses, reverb, ducking, music theory helpers |
| `references/instruments.md` | Surge XT presets or SFZ sampled instruments, reading `probe` and `sfzmap` |
| `references/sourcing.md` | Search tips, source characteristics, license rules, what to do when unreachable |
| `references/mixing.md` | All `mix.json` fields, EQ/compression starting points, alignment |
| `references/delivery.md` | Preset sources, mastering strategy, receipt fields |
| `references/listening.md` | Reading measurements and spectrograms |
| `references/setup.md` | Installing tier dependencies, environment variables |

`scripts/studio/` is for scripts to import — no need to read.