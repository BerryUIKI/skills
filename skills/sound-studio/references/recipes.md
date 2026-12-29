# Recipes

A recipe is a function: given parameters, it returns a stereo, peak-normalized sound. The same parameters give the same result every time; a recipe with `seed` produces another version of the same kind of sound with a different seed.

```
python3 $S recipes [keyword] [--params]
python3 $S make <recipe> out.wav [--set name=value ...] [--peak -1] [--png pic.png]
```

Call directly in a script: `sk.whoosh(0.8, f1=6000)`. Note parameters can be a MIDI number (60) or a note name (`"C4"`).

## Which to Pick

| Need | Try First | Notes |
|---|---|---|
| Button press | `click` | `tone` sets pitch, `seed` changes texture |
| Counter, ticking through slider steps | `tick` | Very short, triggers in a row without blurring |
| Element appearing, bubble | `pop` | `note` sets pitch |
| Switch | `toggle` | `on=true` rises, `false` falls; use in pairs |
| Notification | `notification` | `kind`: `soft` two notes, `bright` three-note rise, `low` single note |
| Success, completion | `success` | Rising major-chord arpeggio |
| Error, rejection | `error` | Two low descending notes |
| Card swipe, page turn | `swipe` | `up` sets direction |
| Transition sweep-by | `whoosh` | Loudest point at `peak × seconds`; align it to the cut point |
| Charge-up, build | `riser` | The end is the loudest; align the end to the hit point |
| Falloff after a hit | `downlifter` | |
| Sucking-in intro | `reverse_cymbal` | Align the end to the hit point |
| Hit, title card | `impact` | `size` 0.5 small to 2 huge, `bright` opens the high end |
| Trailer-style brass stab | `braam` | `note` sets pitch |
| Long low end | `boom`, `sub_drop` | |
| Explosion | `explosion` | |
| Something landing | `thud` | |
| Cymbal crash | `crash` | |
| Glitch, digital breakup | `glitch` | Smaller `bits` is coarser |
| Sparkle, magic | `shimmer` | `count` is the number of grains |
| Game: jump, pickup, power-up, laser | `jump` `pickup` `powerup` `zap` | Square wave, 8-bit flavor |
| Background noise, ambience | `ambience` | `kind`: `room` `wind` `rain` `tape` `vinyl` |
| Pure tone, test tone | `tone`, `blip` | |
| Noise sweep under your control | `noise_sweep` | `f1 > f0` rises, otherwise falls |

## Parameter Tables

### interface

| Recipe | Parameters (defaults) |
|---|---|
| `click` | `tone=1.0` `seed=61` |
| `tick` | `tone=1.0` |
| `pop` | `note=84` `decay=0.06` |
| `blip` | `note=88` `seconds=0.07` `wave=sine` |
| `tone` | `note=69` `seconds=0.2` `wave=sine` `attack=0.005` `release=0.03` |
| `toggle` | `on=true` `note=79` |
| `notification` | `kind=soft` `root=76` |
| `success` | `root=72` |
| `error` | `root=52` |
| `glitch` | `seconds=0.25` `seed=81` `bits=4` |
| `shimmer` | `seconds=1.5` `root=88` `seed=91` `count=9` |

`wave` can be `sine` `triangle` `saw` `square`.

### movement

| Recipe | Parameters (defaults) |
|---|---|
| `whoosh` | `seconds=0.6` `f0=350` `f1=4500` `peak=0.6` `width_oct=1.0` `sweep=0.8` `seed=41` |
| `swipe` | `seconds=0.22` `up=true` `seed=71` |
| `riser` | `seconds=2.0` `f0=200` `f1=6000` `tone=0.5` `note` (optional) `curve=2.2` `seed=31` |
| `downlifter` | `seconds=1.5` `f0=5000` `f1=120` `seed=33` |
| `reverse_cymbal` | `seconds=1.5` `seed=13` |
| `noise_sweep` | `seconds` (required) `f0=400` `f1=9000` `width_oct=1.1` `curve=2.2` `seed=0` |

- `whoosh` `sweep` is the left/right pan amount (-1 to 1, 0 center). Placement: `cut point - peak × seconds`.
- `riser` `tone` is the proportion of the pitched layer; 0 is pure noise; with `note`, the pitched layer lands on that note.
- Larger `curve` concentrates the sweep toward the later part.

### weight

| Recipe | Parameters (defaults) |
|---|---|
| `impact` | `size=1.0` `bright=0.5` `seed=51` `space=0.25` |
| `sub_drop` | `seconds=1.3` `f0=73.42` `f1=36.71` `glide=0.7` `decay=0.45` `drive=1.5` |
| `boom` | `seconds=2.5` `tone=42.0` `seed=57` |
| `explosion` | `seconds=1.8` `seed=59` |
| `braam` | `note=36` `seconds=2.5` `seed=63` |
| `thud` | `seconds=0.35` `tone=70.0` `seed=53` |
| `crash` | `seconds=2.4` `seed=13` |

`impact` `space` is the amount of room reverb; for a dry hit set 0, then decide which reverb to send into.

### game

| Recipe | Parameters (defaults) |
|---|---|
| `jump` | `seconds=0.18` `f0=260` `f1=780` |
| `pickup` | `root=83` |
| `powerup` | `root=60` `count=8` `seconds=0.6` |
| `zap` | `seconds=0.25` `f0=2400` `f1=180` |

### bed

`ambience`: `seconds=8.0` `kind=room` `amount=1.0` `seed=131` `loop=false`

`loop=true` folds the last 0.5 s of the tail into the start as a crossfade; output is 0.5 s shorter than `seconds`, so start and end join seamlessly. `amount` controls the density of rain or popping.

## Drums and Instruments

These can also be used directly as functions, or loaded as instruments via `builtin/<name>` (see `synthesis.md`).

| Drum | Parameters |
|---|---|
| `kick` | `tone=48` `start=165` `pitch_decay=0.045` `decay=0.42` `click=0.5` `drive=0.35` |
| `snare` | `tone=185` `decay=0.18` `snappy=0.75` `seed=11` |
| `clap` | `decay=0.22` `seed=5` |
| `hat` | `open=false` `decay` `tone=1.0` `seed=9` |
| `tom` | `note=45` `decay=0.35` |
| `rim` | `tone=1.0` `seed=17` |

| Instrument Function | Parameters |
|---|---|
| `sub(note)` | `dur=0.5` `harm=0.15` `release=0.08` |
| `bass(note)` | `dur=0.5` `wave=saw` `cutoff=600` `env_amt=3.0` `env_decay=0.16` `sub_level=0.6` `drive=0.4` |
| `pad(notes)` | `dur=4.0` `voices=5` `cents=14` `cutoff=1800` `attack=0.5` `release=1.2` `wave=saw` |
| `pluck(note)` | `dur=1.5` `bright=0.6` `damp=0.996` |
| `keys(notes)` | `dur=1.2` `decay=1.4` `index=2.5` `release=0.25` |
| `bell(note)` | `dur=2.0` `ratio=3.5` `index=4.0` `decay=1.2` |
| `mallet(note)` | `dur=1.2` `material=marimba` `bright=0.5`; `material`: `marimba` `xylo` `vibes` `glock` `kalimba` `wood` |
| `lead(note)` | `dur=0.6` `wave=saw` `cutoff=3200` `vibrato=0.12` `rate=5.5` `glide_from` `glide=0.06` |

## Making a Pack

`pack` builds a whole set from one JSON, mastering and checking every file to the same preset:

```json
{"title": "Checkout UI", "preset": "ui", "items": [
  {"name": "tap", "recipe": "click", "about": "primary button"},
  {"name": "toggle_on", "recipe": "toggle", "params": {"on": true}},
  {"name": "toggle_off", "recipe": "toggle", "params": {"on": false}},
  {"name": "paid", "recipe": "success", "params": {"root": 74}},
  {"name": "chime", "instrument": "builtin/bell", "notes": [[76, 0, 0.4, 100], [83, 0.12, 0.6, 90]], "tail": 1.0},
  {"name": "door", "file": "sfx/fs_125957_door.prep.wav", "preset": "sfx"}
]}
```

```
python3 $S pack pack.json out/ --lang zh
```

Each item chooses one of: `recipe` (plus `params`), `instrument` plus `notes`, or `file` (an existing file, e.g. a downloaded clip). Optional `fade_out`, `about` (shown on the audition page), per-item `preset`. The output directory holds the deliverables, a receipt per file, the `pack.json` manifest, and `audition.html`. If one item fails, the rest still produce; the command exits code 1.

A set of sounds should sound like one family: same key for the group (`root` picks notes from the same scale), similar duration, and the same preset.
