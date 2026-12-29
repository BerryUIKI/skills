# Instruments: Built-in, SFZ Samples, Surge XT Presets

Three sound types use the same interface: `sk.load(spec)` returns an instrument, `sk.render(instrument, notes)` returns the sound.

| Spec Syntax | What It Is | Needs |
|---|---|---|
| `builtin/<name>` | Built-in synthesized instrument | numpy |
| `<query or path>.sfz` | SFZ sampled instrument | numpy plus sample files; uses sfizz if installed, otherwise the built-in sampler |
| `category/preset name` | Surge XT factory preset | pedalboard plus the Surge XT plugin |

```
python3 $S find kick                  # List loadable specs; --kind builtin|surge|sfz
python3 $S probe "Pads/Film" 57 69    # Verify before using
python3 $S sfzmap "Mark Trees.sfz"   # Which key and velocity play which sample
python3 $S note "Harp.sfz" harp.wav --notes "C3 G3 C4" --length 1.2
```

Do not assume what is installed on the user's machine. The output of `find` is the sounds this machine actually has; preset names appearing in the docs are only examples.

## Getting a Free Sampled Instrument

```
python3 $S libs list                          # Available libraries: VSCO 2 CE, VCSL (both CC0)
python3 $S libs search vsco2ce harp
python3 $S libs fetch vsco2ce Harp.sfz        # Download only the samples this one instrument uses, from a few MB to tens of MB
```

Downloads go to `$SOUND_SAMPLE_DIR` (or `audio-assets/` under the current directory if unset). Over 200 files or 500 MB in one pass requires `--yes`. Check with `--dry-run` first to see what would be downloaded.

It plays without sfizz: the built-in sampler supports key and velocity layers, transpose, volume, pan, round-robin samples, single trigger, attack and release. It does not support the filters, LFOs, or modulation in the SFZ; if the instrument relies on those, install sfizz, or force it with `sk.load(spec, engine="sfizz")`.

## probe: Verify Before Use

For pitched sounds, `probe` each one before use. It renders a note, compares the spectral peaks at the start (0.03 to 0.28 s) and the end (last 0.5 s), reports them as MIDI pitches, and gives a verdict:

```
Pads/Film note 57: attack 0.31s  above -20dB until 3.80s  peaks early [57.0, 64.0, 69.0]  late [57.0, 64.0]
  ! chord: also sounds +7 semitones above A3: an interval or chord preset; voice chords with that in mind
```

A healthy sound is: the note played, plus its harmonics (+12, +19, +24, +28), consistent at start and end.

| Verdict | Meaning | What to do |
|---|---|---|
| `octave` | The actual pitch is off by a full octave | Compensate with the suggested transpose |
| `transposed` | The strongest peak is not the played note | Switch instrument, or confirm it is a transposing instrument by design |
| `sub` | The played note is present, with an extra layer below (sub oscillator) | Normal; account for this layer when arranging the low end |
| `chord` | One key produces other notes (interval or chord preset) | Play single notes only, or build chords around its built-in interval |
| `inharmonic` | Partials do not lie on the harmonic series (bells, bars, FM sounds) | Single notes are fine; dense chords get muddy |
| `drift` | Start and end pitch differ | Do not use it for chords |
| `silent` | No discernible pitch | Check the range (`sfzmap`) and the preset |

Sounds with a long `attack` (pads) need to start earlier; `above -20dB until` shows how long the tail is, determining whether notes blur together. For pad-type sounds, give a longer `--length` so drift becomes visible.

`probe` also accepts an audio file, used to inspect the pitch of a downloaded clip.

## SFZ Pitfalls

- **Unpitched instruments map articulations onto keys.** For example VCSL's Suspended Cymbal: a range of keys is bowed, a range is a crescendo roll, one key is a struck hit with velocity layers. A single "cymbal" note may come out as a roll. Check `sfzmap` before writing notes.
- **Limited range.** Outside the key range listed by `sfzmap`, there is silence and `render` reports `Silent render`.
- **Copying only the `.sfz` does not sound.** The sample files must keep their relative directory layout. `sfzmap` flags missing files and exits with code 1.
- **Octave offset.** Some sampled instruments are a full octave off from the key (common for glockenspiels, a high octave); `probe` reports `octave`.

## Surge XT Pitfalls

- **Preset names repeat across categories.** Always load with `category/name`; that is the form `find` prints.
- **t=0 notes.** Surge drops t=0 notes the moment the preset loads. `sk.render` already adds a 0.5 s lead-in and trims it back; when using the low-level interface directly, offset it yourself.
- **Presets with their own rhythm.** Sequences, Rhythms, and Arps presets run their own internal rhythm. When timing must lock to BPM, write the notes yourself.
- **Drum presets follow pitch.** Different keys play at different pitches; `probe` first.
- **Each render differs slightly.** Some presets have a random component, and re-rendering varies by 1 to 2 dB. Use the built-in instrument when full reproducibility is required.
- **Versions.** The preset adapter was verified against Surge XT 1.3.4, sfizz 1.2.3, pedalboard 0.9.26. Run `probe` on other versions first; if it reports an unsupported state format, go back to those versions rather than ignoring it.

## When to Move to Tier 2

Start with the built-in instruments. Only have the user install plugins when: real instrument timbres are needed (harp, strings, percussion), a synth texture the 12 built-ins cannot cover is needed, or the user already has and wants to use their own sample library. Installation steps are in `setup.md`.
