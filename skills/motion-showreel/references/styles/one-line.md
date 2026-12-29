# One-line drawing (one-line)

> A single thread extends, turns, and doubles back through the frame; objects and relationships come into view along it.
> Reference (study grammar only): continuous-contour drawing, minimal line animation, motion graphics that organize narrative along a path. Do not copy specific portraits, line drafts, or logos.

## What it is / What it is not

- What it is: **the continuity of the line carries the narrative**. One path both outlines a shape and links things before and after it; where it detours, crosses, or leaves blank space all speaks to their relationship.
- What it is not: a whiteboard lesson where a hand draws many separate small pictures one after another, nor `flat-vector` with fills merely removed. A path must have a place it comes from and a place it goes to; random fade-ins and fade-outs must not paper over broken threads.

## Telltale signals: pick 2–3 per film

| Signal | What it looks like | Suited themes |
|---|---|---|
| Continuous contour | One line winds around several recognizable forms without jumping points mid-way | Journeys, connections, brand stories |
| Shared edge doubling back | The line folds back from one form's edge to become another's | Cooperation, similarities and differences |
| Negative-space blank | The line encloses only part of an outline; blank space completes the subject | Minimalism, mood, imagination |
| Wandering thread end | The currently growing endpoint is clear; everything else stays quiet | Process, guidance, searching |
| Knotted thread unties | Detours gradually untangle into a readable contour or path | Tidying, understanding, problem solving |
| Local redrawing | A few deliberate overlaps at one spot to emphasize | Memory, repetition, handcrafted feel |
| Line becomes text | An object's edge continues into a short word or an underline beneath it | Naming, logo, conclusion |
| One line across scales | A detail's edge pulls back to become a segment of a larger contour | Micro to macro, connections |
| Spatial doubling back | The path leaves the frame and re-enters elsewhere later | Multiple locations, time spans |
| Single color dot | A few solid-color accents stay at key spots the thread passes through | States, emotional focus, brand |

Rules:

- Pick 2–3 per film, at least one not in "The most clichéd version" below; choose signals from the theme.
- Auxiliary text or a few independent lines are allowed, but the main path must stay traceable throughout. How much crossing there is depends on the theme; don't turn the "one line" into a puzzle that must pack in every detail.

## The most clichéd version of this style

- Frame: black line on off-white paper drawn left to right, outlining a face, a heart, and a hand in turn, then curling into a brand name at the end.
- Sound: solo piano with pencil-scratch noise; a high note rings each time the line turns.
- In the brief's style field, state which clichés this film breaks, or why the classic version is kept. You may start from an existing complete path and tell a story of retracing, dismantling, or repairing it.

## Fit

- Uses: brand stories, relationship explainers, logo interpretation, concept title cards, lightweight loops.
- Content: connections, journeys, creation, human–object relationships, and processes expressible through outline.
- Not suited to: pieces needing precise interface display, dense figures, or complex mechanical assembly; a single line cannot replace necessary structural information.

## Technical approach

- **Path and reveal**: Both SVG and Canvas work. Start from hand-organized vector paths and explore controlling the thread endpoint and revealed portion by arc length; don't mistake even advancing curve parameters for steady writing.
- **Shape morphing**: Paper.js can assist curve splitting, intersection, and cleanup; look at Flubber when contour interpolation is needed, but the endpoints, crossings, and drawing direction of the continuous line still need separate design.
- **Large frames and long paths**: Canvas or PixiJS can organize segmented caches and masks. When the path extends off-frame, preserve the connections in world coordinates; the camera only changes the viewing range.
- The path shape, thread end, and camera must be independently recoverable at any time; hand-authored perturbation uses a fixed seed. Use `--dpr` for smooth edges; start light on `--subframes` to avoid a fast thread leaving several gray trails; usually no extra `--grain` is needed.

These are implementation directions; the specific path planning, interpolation, and occlusion are chosen by the Agent according to the graphic.

## Material and rendering

- Craft basis: the pen never leaves the paper; line width and bend come from the wrist's speed and pressure. Verify contours with clean lines first, then decide whether to add slight pressure variation.
- Set the main line width by readability at final size; sharp turns should connect smoothly, without spikes or an over-blackened knot.
- Crossings must be legible: you may keep overlaps as truly drawn, or use tiny breaks to indicate which line is on top; stay consistent within one film.
- Negative space is part of the composition. Leave enough spacing between contours so a connecting line isn't misread as a mouth, eye, or part boundary.
- If paper is used, texture stays fixed to the paper; width variation stays stable along the path. The subject and connecting lines share one stroke style; don't let a character suddenly turn into a detailed illustration.

## Color palette

The values below are examples; follow the idea, don't copy them verbatim.

- Paper and ink: background `#F5F0E6` / line `#252A2B` / accent dot `#C35F4A`.
- Night thin line: background `#202C36` / line `#E8E5D9` / accent dot `#CBAF69`.
- Pale blue and deep green: background `#E9F0F2` / line `#244B47` / accent dot `#E08B55`.
- Derivation: first ensure lightness contrast between main line and background, then pick one accent color from the theme. Color blocks only carry placement and emphasis; they must not fill all the outline and steal the path's role.

## Typography

For English, use DM Sans or Manrope; for Chinese, Source Han Sans; all self-hosted OFL builds. Keep titles short; supporting text should be quieter than the graphics but not so thin it approaches line art. Only suitable short words are written along the main path; long titles are typeset separately, so letterforms aren't broken just to keep the pen moving.

## Motion

- The thread end advances naturally along the path: long straight sections may go faster, and key turns that identify a form pause slightly. Speed changes follow reading difficulty, not mechanical pauses at every control point.
- When morphing, preserve endpoints and major crossing relationships so viewers see how the same line becomes the new form; when the span is too large, allow transition through off-frame space.
- Entry may begin from the thread end, a negative space, or a local part of the whole line. Exit may retract along the original path, or the endpoint may lead the whole thing away; you don't have to erase every time.

## How the frame stays alive

- Once the contour reads, stay mostly still; give viewers time to complete the form mentally, and avoid the whole thread wriggling nonstop.
- For emotional themes, let a small coil gently expand and contract, just enough to change tightness without distorting the subject.
- For journey themes, let the unfinished endpoint slowly probe a direction; the already drawn part doesn't jiggle meaninglessly along with it.

## Camera grammar

| Camera move | What it expresses | Suited content |
|---|---|---|
| Pan following the thread end | A process in progress | Journeys, creation, searching |
| Hold the camera still, let the path pass | Establishing a stable observation point | Relationships, explanation, loops |
| Pull back to reveal the whole path | Parts joining into a whole | Systems, brand, conclusion |
| Return to a crossing already drawn | Re-understanding what came before | Memory, revision, causation |

## Sound palette

Tier 1 may use soft plucks, a few glockenspiel notes, and light noise; let the sound respond only when the line forms a readable shape. When real bowed strings, piano, or pen foley are needed, use Tier 2 Tone.js with licensed samples. Writing sounds may follow short and long phrases; they must not cover the voiceover continuously, and shouldn't mark every corner.

Groove and harmony (examples only, not exhaustive): sparse free phrasing, light pluck syncopation, or slow harmonic change over a sustained tone. The path can be leisurely or decisive; don't preset it as a sentimental piano piece.

## Native moves

- The pen never lifts; the previous object extends into the next: suited to journeys and thematic associations (classic).
- Crossings gently unfold so a former knot turns into clear relationships: suited to explaining complex problems.
- The camera pulls back so several local contours form one larger image: suited to shared goals and scale shifts.
- Retrace along the main line, changing one turn so later forms follow suit: suited to choices, repair, and option comparison.
- The main line detours around a blank area, and the title or symbol appears only through negative space: suited to understated reveals and memorable hooks.

## Room to vary

- Structure: follow the line forward; work backward from a complete graphic to its cause; unfold several relationships around the same crossing.
- Opening: the line is already half drawn; first see the blank enclosed by the line; a slack line is suddenly tugged at some point.
- Ending: stop at an unclosed but recognizable contour; pull back to see the whole connection; close head and tail into a natural loop.

## Pitfalls

- Each graphic fades in separately and the connecting line is just decoration: first verify on the static path that it truly runs continuously.
- The shortest line crosses through the subject: detour around semantically key parts; leave blank space rather than crowding.
- Crossing relationships jump around during morphing: reduce the sections changing at once; preserve recognition points first.
- The thread endpoint speeds up and slows down erratically: check the actual path length and arrange key pauses separately.
- Chasing a single line at the cost of legible forms: remove details, or explicitly adopt a main-line-plus-auxiliary-lines variant.
- Text is as thin and dense as the line: use font size, weight, and white space to separate reading from viewing.
