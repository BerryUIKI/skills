# Installation

There are three tiers; install what you need. Run `doctor` first to see the current state:

```
python3 <skill>/scripts/sound.py doctor
```

It lists whether each item is ready, how to install the missing one, and states which tier you are currently on. `--net` also tests whether each source is reachable; `--json` gives a machine-readable form.

Do not install system-level software for the user. Report the commands `doctor` prints to the user and let them decide. Install Python packages into a virtual environment; do not install into the system Python.

## Tier 0: Python and ffmpeg

- Python 3.9 or newer.
- ffmpeg and ffprobe on PATH.

| System | Command |
|---|---|
| macOS | `brew install ffmpeg` |
| Debian, Ubuntu | `sudo apt install ffmpeg` |
| Windows | `winget install ffmpeg` |

When ffmpeg is not on PATH, use the `SOUND_FFMPEG` and `SOUND_FFPROBE` environment variables to point to the executables.

At this point you can use: `inspect` `align` `mix` `master` `verify` `compare` `audition` `search` `get` `libs`.

## Tier 1: numpy

```sh
python3 -m venv .venv
source .venv/bin/activate          # Windows PowerShell: .venv\Scripts\Activate.ps1
python -m pip install numpy
```

After this, run all commands and scripts with this virtual environment's `python`. At this point you can use all synthesis features (recipes, built-in instruments, `pack`), the built-in SFZ sampler, `check`, `probe`.

No scipy, soundfile, or matplotlib needed: filtering, WAV read/write, loudness metering, and plotting are all built-in implementations.

## Tier 2: Plugins (Optional)

Install only when the task needs Surge XT presets or wants to play SFZ with sfizz. No Tier 0 or 1 feature depends on this tier.

1. Python 3.10 or newer (pedalboard's requirement; the system 3.9 will not do, build the virtual environment with 3.11 or 3.12).
2. `python -m pip install numpy "pedalboard==0.9.26"`
3. Download from official channels by use:

| Needed | Official Source | What to install |
|---|---|---|
| Synth presets, electronic drums | https://surge-synthesizer.github.io/downloads/ | The **VST3** plugin for the matching OS and processor architecture, plus the factory preset data. Adapter targets 1.3.4 |
| Play SFZ with sfizz | https://sfz.tools/sfizz/downloads | **VST3** plugin. Adapter targets 1.2.3 |
| Orchestral samples | `sound.py libs fetch vsco2ce <instrument>` | Download only the samples this one instrument uses |
| Keyboard, world instruments, percussion samples | `sound.py libs fetch vcsl <instrument>` | Same as above |

`libs list` gives each library's license, size, and source. VSCO 2 CE and VCSL are both CC0. This repo does not mirror plugins and sample files.

Only the standalone, AU, or CLAP version installed does not work; the adapter needs VST3. Python and the plugin processor architecture must match.

## Paths

Plugins and data are looked up automatically in the common locations on each system. If not found, or installed elsewhere, set the environment variable **before** launching Python:

```sh
export SOUND_SURGE_PLUGIN="<your path>/Surge XT.vst3"
export SOUND_SURGE_DATA="<your path>/Surge XT factory data directory"
export SOUND_SFIZZ_PLUGIN="<your path>/sfizz.vst3"
export SOUND_SAMPLE_DIR="<your path>/audio-assets"
```

The PowerShell form is `$env:SOUND_SAMPLE_DIR = "<your path>"`.

| Variable | Points to | Default |
|---|---|---|
| `SOUND_SURGE_PLUGIN` | The specific `.vst3` file or plugin package directory, not its parent directory | System VST3 directory |
| `SOUND_SFIZZ_PLUGIN` | Same as above | System VST3 directory |
| `SOUND_SURGE_DATA` | Directory containing `.fxp` factory presets, or its parent; searched recursively | System Surge XT data directory |
| `SOUND_SAMPLE_DIR` | Directory holding sample libraries; `.sfz` files searched recursively | `audio-assets/` under the current directory |
| `SOUND_FFMPEG` `SOUND_FFPROBE` | ffmpeg, ffprobe executables | PATH |
| `SOUND_STUDIO_CACHE` | Cache directory (search index, Kenney packs, virtual environment used by Pixabay) | `~/.cache/sound-studio` |
| `FREESOUND_API_KEY` | Optional. When set, Freesound goes through the official API | Unset: public search pages are parsed |
| `GITHUB_TOKEN` | Optional. Raises the limit when `libs` accesses GitHub | Unset |

The two key-type variables are read from the environment only; they are never written to any file, receipt, log, or command output. Do not write them into scripts or commit them to the repo.

## Check

```sh
python sound.py doctor
python sound.py find kick --kind surge
python sound.py find harp --kind sfz
python sound.py probe "<spec printed by find>" 60
```

Pick instruments from `find`'s real output; an engine counts as usable only when `probe` succeeds. Installing and downloading need the network; after that, synthesis, mixing, and mastering run offline, need no sound card, and never pop a plugin interface.

## Network Parts

Only three places reach the network, and only when the user explicitly asks:

- `search`, `get`, and the per-source commands: reach Pixabay, Freesound, Mixkit, Kenney.
- `libs search`, `libs fetch`: reach the sample library repos on GitHub.
- First Pixabay use: builds a virtual environment in the cache directory and installs `curl_cffi`.

There is no telemetry and no file is uploaded.
