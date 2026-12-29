# Arrangement Scripts

When a sound has several layers or must align to the beat, write a Python script using `sound_kit`. numpy required (tier 1).

```python
import sys; sys.path.insert(0, "<skill>/scripts")
import sound_kit as sk
```

All sounds are `(2, n)` float32 arrays at sample rate `sk.SR` (48000).

## Simplest Way: Timeline

```python
HIT = 1.5
mix = sk.timeline(HIT + 2.0)                       # A span of silence
sk.place(mix, sk.riser(HIT - 0.15), 0, -10)        # place(target, sound, start seconds, gain dB)
sk.place(mix, sk.impact(), HIT, -3)
sk.write("impact.wav", sk.master(sk.fade(mix, fade_out=0.6)))
sk.check("impact.wav", hit=HIT, dip_db=4, lift_db=6, png="impact.png")
```

- Recipes and `render()` output are peak-normalized; the balance between layers is set only by the gain in `place`.
- `place` start may be negative (the head of the sound is cut off).
- `sk.fade(x, fade_in, fade_out)`, `sk.reverse(x)`, `sk.trim(x)` handle a single sound.

## Instruments and Notes

```python
keys = sk.load("builtin/keys")
notes = [(m, 0.0, 1.5, 96) for m in sk.chord("A3", "min7")]     # (MIDI pitch, start seconds, duration seconds, velocity 1-127)
stem = sk.render(keys, notes, tail=2.0)
```

`sk.find("", "builtin")` lists the built-in instruments: `sub` `bass` `pad` `pluck` `keys` `bell` `marimba` `vibes` `glock` `kalimba` `lead` and `drumkit`.

`builtin/drumkit` keys: 35 soft kick, 36 kick, 37 rimshot, 38 snare, 39 clap, 40 tight snare, 41 low tom, 42 closed hat, 45 mid tom, 46 open hat, 48 high tom, 49 crash.

`render(..., normalize=False)` keeps the instrument's own level (use when velocity differences must stay consistent across renders).

Music theory tools:

- `sk.midi("C#4")` -> 61, `sk.hz("A4")` -> 440.0.
- `sk.chord("A3", "min7")` -> `[57, 60, 64, 67]`; third argument is inversion. Chord types: `maj` `min` `dim` `aug` `sus2` `sus4` `5` `6` `m6` `7` `maj7` `min7` `m7b5` `dim7` `9` `maj9` `m9` `add9` `madd9` `maj7#11` `quartal` `quartal4` `cluster`.
- `s = sk.scale("D4", "dorian")`; `s(0)` is D4, `s(7)` is D5, `s(-1)` is C4. Scales: `major` `minor` `dorian` `phrygian` `lydian` `mixolydian` `locrian` `harmonic` `melodic` `penta` `minpenta` `blues` `wholetone` `hijaz` `hirajoshi` `insen`.
- `sk.steps("x..x..x.", step=0.25)` -> list of beat positions where the hit falls (`step` is how many beats each character occupies).

## Session: Buses, Reverb, Ducking

Use `Session` when each part needs different processing:

```python
S = sk.Session(8.0, bpm=120)                 # Duration seconds; beat / bar need bpm
S.space(seconds=1.6, damp=0.5)               # One room shared by all reverb sends

drums = S.bus("drums")                                              # Dry
bass = S.bus("bass", gain_db=-4, duck_db=5)                         # Let 5 dB when the kick sounds
music = S.bus("music", gain_db=-7, reverb=0.3, highpass=160, duck_db=3, width=1.2)

kit = sk.load("builtin/drumkit")
for beat in sk.steps("x...x...x...x...", step=0.25):
    drums.add(sk.render(kit, [(36, 0, 0.2, 120)], tail=0.3), S.beat(beat))
    S.duck(S.beat(beat))                                            # Register a ducking trigger point
for beat in sk.steps("..x...x...x...x.", step=0.25):
    drums.add(sk.hat(), S.beat(beat), -8, pan=0.2)

music.add(sk.pad(sk.chord("A3", "min7"), dur=S.bar(2)), 0)
S.cue("hit", S.bar(1))                                              # Name a moment

mix = S.render(stems="scratch/stems")        # Unmastered sum; stems gives a WAV per bus
sk.write("loop.wav", sk.master(mix, lufs=-16))
S.write_cues("loop.cues.json")
```

Bus options: `gain_db` `pan` `reverb` (send 0 to 1) `delay` (send) `delay_time` (seconds, default dotted eighth) `duck_db` `duck_release` `highpass` `lowpass` `drive` `width` (0 mono, 1 unchanged, above 1 wider).

Rules of thumb: keep drums dry or with little reverb; leave reverb and delay to music; low end (kick, bass) does not go to reverb; all sends use the same room so the sounds sit in one place.

## Effects

Apply to arrays directly: `sk.lowpass(x, f)` `sk.highpass(x, f)` `sk.bandpass(x, f, q)` `sk.filt(x, kind, f, q, gain_db)` `sk.reverb(x, seconds, damp, wet)` `sk.delay(x, time, feedback, wet)` `sk.drive(x, amount)` `sk.crush(x, bits, rate)` `sk.pan(x, p)` `sk.width(x, w)` `sk.resample(x, ratio)` (pitch and tempo change) `sk.crossfade_loop(x, 0.5)` (seamless loop).

Build your own source: `sk.osc(frequency or frequency array, sample count, wave)` (`sine` `triangle` `saw` `square`; frequency can be a per-sample array for glides), `sk.noise(seconds, seed, color)` (`white` `pink` `brown`).

## Wrap-up

- `sk.master(mix)`: pushes the loudest transient 2 dB into the limiter, peak stays at -1 dBTP. Suited to effects and stingers.
- `sk.master(mix, lufs=-16)`: gain to the given loudness, limiting only where it exceeds the ceiling. Suited to beds and scores over 3 seconds. Reports an error when too short for loudness to be measured; fall back to the default mode.
- `sk.master(mix, peak_db=-3)` changes the ceiling; `true_peak=False` goes back to sample peak only.
- File-level delivery (format conversion, sample rate conversion, platform specs) goes to `sound.py master`, which re-measures after encoding.

## Designing Dynamics

You cannot hear, so plan the dynamics and verify with `check`:

1. Fix the sync point (hit moment) and duration; with a beat, compute times from the tempo.
2. Lower a few dB before the hit, crescendo toward it.
3. Leave a short gap before the hit, about an eighth note (0.25 s at 120 BPM). Let the riser end 0.1 to 0.2 s before the hit.
4. The hit is the loudest moment of the whole piece. Do not hammer the limiter on the sum; it flattens exactly this moment.
5. After the hit there should be a tail, fading out at the end.

`sk.check(path, hit=HIT, dip_db=4, lift_db=6)` measures loudness in three segments: before the hit, gap, hit; the gap must be at least `dip_db` below the preceding level, the hit at least `lift_db` above, otherwise FAIL.

## Delivering the Product of Such a Script

48 kHz 24-bit WAV, plus the generation script (so it can be re-rendered and fine-tuned), and tell the user where the sync point is. Stems and probe files go in a temp directory.
