# Finding Sounds: Search, Download, Licensing

Real-world sounds (a door opening, pouring water, a crowd, rain) look better as existing clips than synthesized. Four free sources, none needing an account or API key.

## Sources

| Source | Traits | Signals | License | Download Format |
|---|---|---|---|---|
| Pixabay | Large catalog | ♥ likes, ↓ downloads | Pixabay license, no attribution | MP3 |
| Freesound | Real recordings, foley | ↓ downloads, ★ rating (votes), uploader description | Per clip: CC0, BY, BY-NC | MP3 preview (high quality) |
| Mixkit | Curated small set of effects | Name only | Mixkit license, no attribution | WAV |
| Kenney | UI and game sound packs | File name only | CC0 | OGG |

Order: general effects first Pixabay then Freesound; foley and ambience first Freesound; UI sounds first Kenney. `search --use` asks in this order:

```
python3 $S search "<English query>" [--use ui|sfx|foley|ambience] [--license cc0|by|any] [-n 8] [--urls] [--json]
```

When one source fails, the rest still return; the failed source is written to stderr. You can also ask a single source:

```
python3 $S pixabay "<query>" [-n 8] [--pages 3]
python3 $S freesound "<query>" [--license cc0|by|any] [--sort relevance|downloads|rating|short] [--pages 3]
python3 $S mixkit <one English word>
python3 $S kenney                 # List all audio packs
python3 $S kenney <pack name>      # List files in the pack
```

Output is one tab-separated line per result: key, title, duration, signals, license, description. Add `--urls` to attach preview links for the user to listen to themselves.

## How to Write Queries

- Use English, write the sound source and action: `cork pop`, `door creak wooden`, `rain window`.
- Freesound requires every word to match, so drop filler words. `rain on window` barely returns anything, `rain window` has hundreds. The script automatically drops filler words and re-searches when results are insufficient, and says so on stderr.
- Mixkit pages are tags, not full-text search; use one word: `click`, `whoosh`, `rain`.
- Empty results: broaden it. Remove adjectives, try a synonym (`thud` -> `impact`, `hit`).

## Reading Signals

You cannot hear these files, so you rely on what people who listened left behind.

- **Count beats average rating.** ★4.4(380) is stronger than ★4.9(6). Prefer the one with the most likes or downloads that fits the use; report the numbers when proposing to the user.
- **Freesound's description is closest to "listening".** "Built-in microphone", "voiced by mouth" indicate lo-fi; a recorder model (Zoom, Sound Devices) and a clear source ("red wine bottle cork") indicate predictability. If the source in the description does not match the need, skip it however popular.
- **Popular does not mean fitting.** A ♥3k thud may be a 3-second cinematic low rumble. Check duration; after download, look at the measurement `get` prints.
- **Sources with only names are weak signals.** Mixkit and Kenney give two or three candidates; add `--urls` for the user to choose.
- **UI sounds must come as a set.** A dedicated UI click beats a high-rated real switch; taking a group from the same Kenney pack is what makes them sound like one family. `kenney <pack name>` folds `click_001` through `click_005` into `click_{001..005}`.

## Download

```
python3 $S get <dir> <key>... [--prep] [--no-measure] [--json]
```

Key form: `px:<id>`, `fs:<id>`, `mk:<id>`, `kn:<pack name>/<file path>`. `px:` and `fs:` keys must be searched first (download address comes from the search result).

- Put all keys in one `get`: parallel downloads, while Freesound limits each connection to about 80 KB/s.
- Each file is measured after download and prints a line: sample rate, channels, duration, peak, loudness, silence before onset, tail after peak, noise floor.
- `--prep` saves a separate `<name>.prep.wav`: trims head/tail silence, adds a very short fade, converts to 48 kHz WAV. The original is kept. Use the prep version for material going straight into a mix or `pack`.
- One key failing does not affect the others; failures are marked `FAIL`, and the command exits code 1.

After getting measurements, check: UI sounds with `onset` over 0.02 s feel delayed (use the prep version); a `tail` much longer than expected means it carries reverb or later content; a file peaking at 0 dBFS may already be clipped.

## License Ledger

Each `get` maintains two files in the target directory:

- `licenses.json`: for each file, source, author, license, page URL, whether attribution is required, whether commercial use is allowed, download time, and measurement. Repeated `get` into the same directory merges.
- `CREDITS.md`: generated from the above, split into "attribution required" and "no attribution needed" sections; entries requiring attribution are already written as a ready-to-paste credit line.

| License | Attribution | Commercial |
|---|---|---|
| CC0 (part of Freesound, all of Kenney) | Not needed | Allowed |
| Pixabay license | Not needed | Allowed; cannot resell the files as-is as a stock library |
| Mixkit license | Not needed | Allowed; cannot resell or redistribute as-is |
| CC BY | Required | Allowed |
| CC BY-NC | Required | Not allowed |
| Sampling+ | Required | Restricted; avoid |

Add `--license cc0` or `--license by` when searching for a commercial project. At delivery, hand `CREDITS.md` to the user as well, and point out entries that require attribution or are not commercial. The license follows the source page; the ledger records what the page said at download time, not legal advice.

## When You Cannot Connect

- First diagnose this machine's network: proxy env vars (`HTTPS_PROXY`), DNS, VPN. Fix then retry. `doctor --net` tests each source one by one.
- **Pixabay** sits behind Cloudflare; ordinary requests are refused. On first use the script builds a private virtual environment with `curl_cffi` in the cache directory (one-time, about half a minute). It is intermittent: when refused, the command reports `HTTP 403` and exits non-zero; this is not "no results". If only some sound pages are refused, the script asks each once more; ones still unavailable are not listed, and stderr states how many are missing, at which point re-searching usually fills the rest. Fallback: open `https://pixabay.com/sound-effects/search/<query>/` with the host's web reader to see titles, or switch to Freesound, Mixkit.
- **Freesound** parses public search pages by default. When the `FREESOUND_API_KEY` env var is set, it uses the official APIv2 instead (more stable). The key is read from the environment only and is never written to any file, log, or output.
- **Kenney** is cached after the whole pack is downloaded once. A pack page redesign causing the download link to be missing produces a clear error.

Cache location: `~/.cache/sound-studio/` (change with `SOUND_STUDIO_CACHE`). It holds the search index, Kenney packs, and the Pixabay virtual environment; it can be deleted at any time.
