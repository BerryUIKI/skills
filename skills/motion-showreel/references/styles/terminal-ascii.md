# Terminal / ASCII (terminal-ascii)

> Everything made of monospaced characters: command line typing, ASCII art flowing, cursor blinking, cool and geeky.
> Reference (study grammar only): command-line interfaces, ASCII art, demoscene text-mode works, hacker-film terminal screens (take only the good parts).

## What it is / What it is not

- What it is: **the character grid is the pixel**; images express light and dark through character density (` .:-=+*#%@`); text truly appears character by character; the cursor is the metronome.
- What it is not: the cliché green character rain; nor a screenful of meaningless scrolling code.

## Telltale signals: pick 2–3 per film

| Signal | What it looks like | Suited themes |
|---|---|---|
| Command typed character by character | Text after the prompt appears one by one, then output after Enter | Tool, install, one command |
| ASCII shading image | Figure or logo drawn with character density | End card, graphic |
| Cursor | Blinking block cursor or underline cursor | Rhythm, waiting |
| Character progress bar | Progress like `[#####     ] 50%` | Build, download |
| Log scroll | Timestamped logs rising line by line | Running, monitoring |
| TUI panel | Borders, columns, menus drawn with tab characters | Dashboard, admin tool |
| Diff coloring | Red deleted lines, green added lines | Code change, fix |
| Directory tree | Tree structure from ├── and └── | Project structure |
| Table output | Aligned columns, header separator | Data, comparison |
| Phosphor screen | Amber or green monochrome screen with a little afterglow | Retro, hardware |
| Multiple panes | Several terminal panes side by side, scrolling at once | Parallel, collaboration |

Rules:

- Pick 2–3 per film, at least one not in "The most clichéd version" below.
- Choose signals from the theme; don't deploy all of them in order.
- Commands and output must be real; ask the user for them or use genuinely runnable commands.

## The most clichéd version of this style

- Frame: black ground green text, character rain, fake code scrolling across the screen, ending on "ACCESS GRANTED."
- Sound: mechanical keyboard, low hum, electronic beep.
- In the brief's style field, state which clichés this film breaks, or why it deliberately keeps them (e.g., the user asked for the classic version). When keeping them, spend the effort on composition, camera, rhythm, or one unexpected memory point.

## Fit

- Uses: developer product promo shorts, title cards, logo interpretation, a segment of a portfolio.
- Content: CLI tools, AI agent, open-source projects, security, data.

## Technical approach

Canvas 2D, fixed character grid (e.g., 120×45 cells at 1920×1080, cell width and height computed from font metrics). Draw the target image to an offscreen canvas first, sample brightness per cell, map to characters. Type effect computes displayed character count from t. Optional CRT post (`crt-vhs.md`).

## Material and rendering

- Characters align to cells, uniform size (one larger title grid allowed).
- ASCII art: sampled brightness → character set; different lightness shades may get different colors.
- Cursor: block cursor blinking on a 0.53 s period (computed with t, not a timer).
- Command output must look real: paths, prompt, and arguments use the product's real commands (ask the user; don't invent).

## Color palette

The values below are examples; follow the idea, don't copy them verbatim.

- Black `#0C0C0C` / light gray `#D0D0D0` / green `#5FD75F` / yellow `#FFD75F` (subset of standard terminal colors)
- Warm black `#1C1B19` / off-white `#E8E3D3` / orange `#FF8C3B` (retro amber screen)
- Light terminal: `#F6F6F2` / `#1E1E1E` / blue `#2F6FEB`
- Rule: semantic coloring (success green, warning yellow, error red), not decoration.
- Derivation: terminal colors carry semantics by nature (success green, warning yellow, error red); the ground may be black, warm black, light terminal, or a dark brand color; the accent comes from the brand. Black ground green text is the most common grouping.

## Typography

JetBrains Mono, IBM Plex Mono, Fira Code, Space Mono (OFL). One monospace face throughout the film.

## Motion

- Typing: 20–45 ms per character, slight pause after punctuation; after the command's Enter, output appears at once or in blocks.
- ASCII image change: resample every frame; the image itself may change smoothly (characters are discrete, so it naturally looks "grainy").
- Scroll: whole lines jump up, no smooth scrolling (that's how terminals work).

## How the frame stays alive

- Cursor blinks every 0.5 s; logs rise line by line in the background; one character progress bar `[####    ]` fills.
- Keep one small area of the ASCII art resampling and flowing continuously; other characters stay still, so the eye has a landing point.

## Camera grammar

| Camera move | What it expresses | Suited content |
|---|---|---|
| Locked terminal window | Real operation | Command demo |
| Push in to one character, it becomes the next frame | Entry | Transition |
| Pull back, one terminal becoming an array of many | Scale, parallel | Agent, distributed |

## Sound palette

Keyboard sounds (short `click` at random but fixed-seed pitches), Enter sound, low drone, a few `blip`s. Tier 1 synthesis is enough.

Groove and harmony (examples only, not exhaustive): no beat (the typing rhythm is the rhythm), or mechanical sixteenth notes; one chord, drone, whole tone; foley-led suits well, underlaid with `ambience({ kind: 'room' })`; add `crush` for chiptune feel.

## Native moves

- After one command runs, ASCII art grows out of the output: suited to "one command does one thing."
- The character grid as a whole becomes a logo's shading image: suited to end cards.
- Several terminals scroll at once, then merge into one: suited to parallel / collaboration.

## Room to vary

- Structure: an install from start to success; one agent's single task; one bug from error to fix.
- Opening: a blinking cursor; the first character after the `$` prompt.
- Ending: after the last output line "✓", the character grid forms the logo.

## Pitfalls

- Inventing commands and output: commands must be real and usable; ask the user.
- Green character rain and other clichés.
- Type too small to read on mobile: main command line at least 28 px (1080p).
