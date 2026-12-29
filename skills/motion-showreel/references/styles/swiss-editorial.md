# Swiss editorial (swiss-editorial)

> The International Typographic Style in motion: modular grid, one typeface, one signal color, motion as precise as a printing press.
> Reference (study grammar only): grids and size contrasts of 1950s–70s Zurich posters (Müller-Brockmann, Hofmann, Gerstner, Crouwel); layout jumps on the beat in modern identity systems (Experimental Jetset, Pentagram). Do not copy specific poster compositions, and don't use Helvetica / Akzidenz font files.

## What it is / What it is not

- What it is: two-dimensional graphic design on paper moving on a grid; **all elements adhere to the grid, all actions land on the beat, nothing rebounds**; the whole frame obeys one system, and the one element that doesn't is the protagonist.
- What it is not: a keynote (no gradients, glow, device renders); a lyric video (type doesn't fly, rotate, or bounce); a Bauhaus primary-color collage.

## Telltale signals: pick 2–3 per film

| Signal | What it looks like | Suited themes |
|---|---|---|
| Visible modular grid | Thin grid lines, column numbers, baseline appearing in the frame | System, methodology, tool |
| Giant numeral | One number occupying half the frame, optically left-aligned | Data, year, price |
| Single signal color block | Only one element in the whole frame carries color | Protagonist, product, conclusion |
| Extreme size contrast | Huge type beside 12–16 px technical notes | Title, brand |
| Left-aligned text column | Ragged-right small explanatory text, like a spec sheet | Explanation, specs |
| Geometric primitives | Circles, squares, bars arranged on the grid, jumping positions | Abstract, brand identity |
| Timetable / table | Rows and columns filled line by line, monospaced figures | Process, time, list |
| Vertical or 90° rotated type | Title or note switching to another reading direction | Turn, rhythm change |
| Spread structure | Rules on the left page, work on the right | Portfolio, case |
| Whole color block wipe | A whole color block sweeps across, swapping the layout | Section change |

Rules:

- Pick 2–3 per film, at least one not in "The most clichéd version" below.
- Choose signals from the theme; don't deploy all of them in order.
- The grid may live only underneath: elements adhere to it, but grid lines themselves needn't be drawn.

## The most clichéd version of this style

- Frame: black-on-white neo-grotesque giant type + one red square or circle + grid lines visible throughout + type revealed upward from the baseline + centered logo at the end.
- Sound: a minimal electronic beat of only clicks and ticks.
- In the brief's style field, state which clichés this film breaks, or why it deliberately keeps them (e.g., the user asked for the classic version). When keeping them, spend the effort on composition, camera, rhythm, or one unexpected memory point.

## Fit

- Uses: portfolio, logo interpretation, data beats, layout-on-beat cuts. Promos work too, but any screenshot must be treated as one block in the grid.
- Content: rational, professional, design-forward themes; institutions, tools, methodology.

## Technical approach

Canvas 2D (or DOM layout) + a 2D camera matrix. No WebGL texture layer, no grain (`--grain 0`). Motion is mostly hard cuts and slides; `--subframes 2` is enough.

## Material and rendering

- Frame grid: 12 columns on 1920 width, side margins about 96 px, column gutter 24 px, baseline 24 px. Treat the frame as a spread: rules on the left page (numerals, notes, annotations), work on the right.
- The grid's meaning is decided by content (Gerstner's "design program"): what columns and rows represent is a design decision. Modules should be large enough to give elements weight; columns too thin look like charts.
- Flat color blocks and bars: merge adjacent same-type units into one bar, overdraw the seam by 1 px so antialiasing doesn't expose a thin gap.
- A second voice in light gray beneath black elements adds depth without needing a second color.

## Color palette

The values below are examples; follow the idea, don't copy them verbatim.

- Paper `#EAE9E5` / white `#FFFFFF` / ink `#111111` / signal red `#E30613`
- Paper `#F2F0EA` / ink `#141414` / signal orange `#FF5A00`
- Paper `#E9ECEF` / ink `#0B0B0B` / signal ultramarine `#1F3FFF`
- Rule: **only one thing carries the signal color**; it is the protagonist and the only element allowed to be imprecise. Ink may overprint on the signal color.
- Derivation: paper color (warm white, cool white, light gray, or a very pale brand color) + ink + one signal color. The signal color comes from the brand or theme; red is the most common; think of others first.

## Typography

- One OFL grotesque family across the film, in several weights: Archivo, Schibsted Grotesk, Instrument Sans, Inter Tight. Tracking about −2% at sizes ≥ 90 px.
- Left-aligned, ragged right, everything on grid lines; giant numerals optically left-aligned (trim the glyph's left side bearing).
- Notes in the same family at small size or a monospace face, like technical documentation.

## Motion

- Easing: `snap` (hard start, long glide) and `whip`; springs only in the damping ≥ 0.9 tier.
- Elements jump positions on the grid; switches land on the downbeat; mask wipes (revealing upward from baseline) beat fade-ins.
- Rhythm: stillness alternates with precise jumps; quiet itself is the design.

## How the frame stays alive

- Mostly still: once the layout settles, the whole thing holds; life lives in that one jump (this is the style's grammar; settled segments go into `HOLDS`).
- Anything alive stays in the corner: one signal-color thin line extending slowly along the grid; page numbers and coordinate notes tick up one per beat; a small square at the mask edge flashing on the beat. Low amplitude, not competing with the main type.

## Camera grammar

| Camera move | What it expresses | Suited content |
|---|---|---|
| Locked-off, layout changes itself | The system is running | Rules, steps, comparison |
| Grid-aligned pan | Turning to the next page | Section change, list |
| Pull-back reveal | It was a detail | The giant numeral is part of a small layout after all |
| 90° rotation | Switch reading direction | Turn, reversal |

## Sound palette

Clean electronic drums, a precise tick grid, short pluck, click; little reverb (≤ 0.15). Tier 1 synthesis is enough. Leave plenty of silence so every jump is audible.

Groove and harmony (examples only, not exhaustive): straight beat, or precise asymmetry in 5/4, 7/8; one chord, fourths stacking, atonal pitch grid; `rim`, `tick`, `mallet({ material: 'wood' })` as precise percussion. Almost no reverb.

## Native moves

- Grid grows from one point: suited to "from zero" and "system" themes.
- The giant numeral is actually a local part of a small layout: suited to data, year, price.
- Color-block wipe swapping layout: suited to lists, comparison, sections.
- The exceptional element leaves the frame, the system closes: suited to endings and closure.

## Room to vary

- Structure: a timetable (24-row grid filled line by line); an alphabet (A to Z, one module per letter); two systems compared left and right until one element crosses the gutter.
- Opening: one point placed on the page, grid growing from it; present the finished work first, then disassemble it back to rules; a giant numeral filling the frame.
- Ending: empty grid after all elements are cut away; one left-aligned word in the corner; the exceptional element exits.

## Pitfalls

- Columns too thin, frame looking like a chart; elements off the grid look arbitrary.
- A second accent color added, and the system falls apart.
- Rebound springs or fade-ins everywhere, and it becomes ordinary PPT animation.
