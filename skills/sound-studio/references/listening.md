# Reading Sound Without Ears

You cannot hear. Here is what can be read, and what each thing can and cannot tell you.

## What Each Command Looks At

| Command | Tier | Question It Answers |
|---|---|---|
| `inspect` | 0 | What kind of file this is: format, loudness, peak, silence, mono compatibility, band levels |
| `check` | 1 | How it changes over time: loudness per beat or per 0.25 s, rise and fall around the hit, loop seam, plus a picture |
| `probe` | 1 | What pitch this sound actually plays: attack, decay, spectral peaks |

## One-line Measurement

`get`, `make`, `mix`, and `inspect` all print a line like:

```
48000 Hz/2ch  2.06s  peak -1.4 dBFS  TP -1.4 dBTP  -16.4 LUFS  onset 0.25s  tail 0.64s  floor -63 dB
```

| Item | Meaning | What to watch for |
|---|---|---|
| `peak` | Sample peak | 0.0 dBFS: possibly already clipped |
| `TP` | True peak (peak between samples) | More than 1 dB above `peak`: lots of high end or already limited; above 0 will clip on conversion |
| `LUFS` | Integrated loudness | Not shown: too short (under 0.4 s) or too quiet; judge by peak |
| `onset` | Silence before the attack | UI sound over 0.02 s feels delayed |
| `tail` | How long it keeps ringing after the peak | Much longer than expected: carries reverb or has later content |
| `floor` | Noise floor | Recording above -50 dB: obvious hiss; -120 means digital silence (synthesized) |

`inspect` also gives: `LRA` (loudness range; speech usually 3 to 8, dynamic music a dozen or more), `mono sum` (level change when folded to mono; near 0 is normal, around -3 is a very wide stereo, lower means phase cancellation), `silent` (start and end of silence segments).

## check Output

```bash
python3 $S check impact.wav --hit 1.5 --dip 4 --lift 6 --png impact.png
python3 $S check groove.wav --bpm 140        # Read loudness by beat
python3 $S check rain_loop.wav --loop       # Check the start/end seam
```

```
3.50 s  48000 Hz  2 ch  peak -1.00 dBFS  true peak -1.02 dBTP  clipped 0  -15.1 LUFS  L/R corr 0.98
loudness per 0.25 s (K-weighted dB):
    0.00s   -59.8  -42.4  -32.4  -22.9  -14.9  -15.3   -4.6  -13.0
    2.00s   -20.3  -28.0  -35.9  -47.7  -76.6 -100.0
bands (dBFS): sub -18  bass -19  low-mid -31  mid -38  presence -36  sibilance -37  air -41
silences: 2.94-3.50 s
arc at 1.50 s: before -15.5 dB, breath -73.4 dB (dip 57.9), hit -4.0 dB (lift 11.5), loudest 50 ms at 1.51 s
PASS
```

- **Loudness sequence** is the contour of this sound. The example above is "crescendo, hit, decay": the numbers climb to -4.6 (the cell with the hit), then fall back. With `--bpm`, cells fall on beats, to compare against the arrangement plan beat by beat.
- **K-weighted** loudness approximates the ear's impression. Do not compare segments with raw RMS; it is dominated by low end, and a single kick drum can overwhelm everything.
- **`clipped`** not 0 means there are clipped samples.
- **`L/R corr`** near 1 is near-mono; around 0 is very wide; negative is out of phase (cancels in mono).
- **`arc`** (with `--hit`) measures three segments: before the hit, the gap before the hit, and the hit. `--dip N` requires the gap to be at least N dB below the preceding level; `--lift N` requires the hit to be at least N dB above; failing gives FAIL and exits code 1. `loudest 50 ms at` tells you whether the loudest moment actually lands on the planned sync point.
- **`--loop`** checks the start/end join: how much the jump at the seam exceeds ordinary sample-to-sample change, and whether the level dips. A hard-cut file jumps tens of dB higher; a file with faded ends dips at the seam, and the loop reveals a "breath". `end vs start` is the level difference between ending and opening: a steady pad should be near 0; a large difference means each repeat stutters (only a warning, since rhythm loops that restart on the beat naturally differ a lot).

## Bands

| Band | Range | What's in it |
|---|---|---|
| sub | 20 to 60 Hz | Low-end drop, rumble; small speakers cannot reproduce it |
| bass | 60 to 200 Hz | Kick, bass, the weight of the sound |
| low-mid | 200 to 500 Hz | Thickness; too much is muddy |
| mid | 500 Hz to 2 kHz | The body of most instruments and voices |
| presence | 2 to 5 kHz | Clarity, articulation; too much is harsh |
| sibilance | 5 to 9 kHz | Sibilant speech, cymbals |
| air | Above 9 kHz | Air, hiss |

Reading example: a UI click's energy should be in mid to presence, with sub and bass very low; otherwise on a phone it is either inaudible or muddy. An impact should be highest in sub and bass. A whoosh's energy moves from low to high bands over time, which shows more clearly on the picture.

## Reading the Picture

`check --png` and `make --png` draw a picture: waveform on top, spectrogram on a log-frequency axis below, with a timeline, beat lines (with `--bpm`), and markers. **After drawing, look at it with the Read tool.**

On the picture, look for:

- **Whether the shape is right.** A riser is a bright band rising to the upper right; a whoosh is an arch; an impact is a vertical line with a tail to the right; a pure tone is a horizontal line.
- **Unexpected gaps.** A vertical black bar in the middle means it broke there.
- **Tail cut off.** Brightness ending abruptly at the right edge instead of fading means the file ended too early or the fade-out is too short.
- **Where the energy is.** All bunched at the bottom is muddy; all at the top is thin.
- **The hit location.** The brightest vertical line should be on the sync point.
- **Horizontal thin lines.** A sustained single frequency: hum (50 or 60 Hz and multiples) or feedback whistle.

Read the picture and the numbers together: the numbers tell you how much, the picture tells you where.

## Limits of This Evidence

Measurements can confirm: level, loudness, peak, duration, format, spectral distribution, rise and fall over time, pitch, loop seam.

Measurements cannot confirm: whether it sounds good, whether the timbre fits, whether two sounds work together, whether there is discomforting distortion or noise, rhythm, or emotion.

So every delivery ships an audition page, and the reply states clearly what was measured. Do not write unsupported descriptions like "sounds full"; write the measured facts (the "hit is 11 dB above the preceding level, landing at 1.51 s") and the design intent ("used a darker tail to avoid masking the narration that follows").
