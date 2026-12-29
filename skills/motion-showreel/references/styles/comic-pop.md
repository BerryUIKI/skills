# Comic Panels (comic-pop)

> The picture is an animated comic page: panels, bold ink lines, halftone dots, speed lines, and big onomatopoeia; rhythm like turning pages, impact like a heavy punch.
> References (learn the grammar only): American comic panels and four-color print, Pop Art enlargement of comic halftone, manga speed and focus lines, Japanese animation's smear and hold. Don't copy specific comics' characters, storyboards, or onomatopoeia designs.

## Essence / What it is not
- Essence: **telling a story with comic narrative grammar**. Time is cut into panels; the reader's eye follows panel order; action is expressed through lines and holds, not continuous smooth motion; impact is amplified by onomatopoeia, focus lines, and one enlarged panel.
- Not: pasting a few "BOOM" onto an ordinary picture; nor adding a comic filter to a photo.

## Identifying signals: pick 2–3 per piece
| Signal | What it looks like | Suitable topics |
|---|---|---|
| Panel layout | Picture cut into panels with white gutters, camera moves between panels | narrative, steps, comparison |
| Bold ink line | Heavy outline, thin internal lines, strokes with start and finish | character, object, product |
| Halftone | Big dots for shading, or a whole halftone sheet | retro, pop |
| Speed lines | Parallel straight lines trailing behind a moving object | speed, dash |
| Focus lines | Lines from all sides converging center, pinning the gaze to a point | shock, reveal, emphasis |
| Big onomatopoeia | Hand-feel big type with outline and perspective, bursting with action | impact, punchline |
| Speech bubble | Round bubble, jagged bubble, thought bubble, words popping out one by one | dialogue, inner monologue |
| Hold with trail | Action holds a frame or two at peak, a few afterimages trailing ahead | action, exertion |
| Four-color misregistration | Cyan, magenta, yellow, black plates slightly offset | retro print, pop |
| Panel break-out | Character or object bursts past the panel border | climax, breakthrough |
| Black-and-white manga | Only black, white, and gray screens, lots of whitespace and thin lines | mood, suspense |

Rules:
- Pick 2–3 per piece, at least one not in "the most cliché version" below.
- Choose signals from the topic; don't use all in order.
- Panel order is reading order: horizontal rows left to right, top to bottom; for manga-style right-to-left, state it in the brief.

## The most cliché version of this style
- Picture: yellow ground with red dots, a "POW!" bursting, Pop-Art tear girl or fist, four panels switching color at once.
- Sound: cartoon SFX pack (boing, punch) plus light jazz.
- The brief's style field states which were dropped, or why deliberately kept (e.g. user wants the classic version). When keeping, spend effort on composition, camera, rhythm, or one unexpected signature moment.

## Fit
- Purpose: quote beat-sync, product feature "superpower" demo, game trailer, plot twist, one segment of a motion showreel.
- Content: games, trend, young brands, humor, conflict and reversal, developer "fail to fixed".
- Not suitable: topics needing credibility and restraint (financial data, medical); characters needing realistic performance.

## Technical route
Canvas 2D suffices: panels drawn separately with clip; halftone via small-tile `createPattern` (much faster than drawing dots one by one); ink lines as variable-width paths (offset along point list to both sides into a polygon). Each panel is an independent "small stage" with its own camera. Onomatopoeia set in type first, then converted to path with outline, perspective, and jitter. No `--grain`; for old-comic paper feel, overlay a very faint fiber texture on the paper color.

## Material and rendering
- Ink line: outline 1.5–2× internal lines; both ends of the stroke taper. Ink is near-black, not pure black.
- Halftone: 45° grid, dot size varies with shading; dots only in shadows and background, not covering the character's face.
- Coloring: flat, no gradient; when shading needed, use halftone or a second flat color.
- Onomatopoeia: bold big type, white or bright fill + thick black outline + one offset shadow color; perspective follows action direction.
- Bubble: white ground black edge, tail pointing to the speaker; hand-feel font, uniform size.
- Panel gutters: white, uniform width (~1.5% of picture short side); break-out elements sit above the gutter.

## Palette
The values below are examples; read the idea, don't copy verbatim.
- Four-color print: paper `#F4ECD8` / cyan `#1FA2D8` / magenta `#E53A6E` / yellow `#F7D23E` / ink `#16130F`
- Manga black and white: paper `#FAFAF7` / ink `#111111` / gray screen `#9A9A9A`, plus a red `#D62828` appearing only at climax
- Modern American comic: dark ground `#14161F` / electric blue `#3D7BFF` / orange `#FF7A1A` / white
- Derivation: at most 4 flat colors plus ink and paper, from topic or brand; the climax panel may invert or swap a garish color. Yellow ground red dots are the most common set.

## Type
- Onomatopoeia: Bangers, Luckiest Guy, Titan One (OFL); CJK ZCOOL KuaiLe, ZCOOL GaoDuanHei, or hand-written directly to path.
- Dialogue: Comic Neue, Patrick Hand, Kalam (OFL); CJK LXGW WenKai or ZCOOL XiaoWei.
- Dialogue font size uniform, at most two lines per bubble.

## Motion
- Action inside panels steps at 12fps or even 8fps, like successive drawings; camera movement between panels stays smooth.
- Action rhythm: prep → one/two frames trail → hold at peak → onomatopoeia bursts (spring `{3.2, 0.5}`, from 140% to 100%).
- Panel switch can be a hard cut, or the camera slides to the next panel in reading order (`glide`, 0.3–0.5 s).
- Speed and focus lines themselves don't move; every two or three frames swap a line group (fixed seed), producing a jitter feel.

## How the picture stays alive
- Speed and focus lines swap groups every 2–3 frames (fixed seed), faintly flickering all the time.
- Words in the bubble pop out one by one; character blinks once; background halftone drifts gently.
- The held panel is still-dominant; only onomatopoeia and focus lines move.

## Shot grammar
| Camera movement | What it expresses | Suitable content |
|---|---|---|
| Slide from one panel to the next in reading order | Time advancing | narrative, steps |
| Push into one panel until it fills the frame | Entering this instant | climax, detail |
| Pull back to reveal the whole page | It's a whole comic page after all | ending, recap |
| Rapid push within panel plus focus lines | shock | reversal, reveal |
| Character in one panel breaks the border and leaps into the next | breakthrough, continuity | transition |

## Sound palette
Crisp percussion and onomatopoeia: `impact`, `pop`, `whoosh` follow the onomatopoeia timing; punch wind uses a very short `noise` sweep; music uses elastic drums and bass. Tier 1 synth suffices.

Groove and harmony (examples, not limited to): breakbeat or funk syncopation; also learn Japanese animation's "still → one accent → still", lots of whitespace, sound only at impacts; major or Mixolydian for lightness, Phrygian for confrontation. Swapping instrumentation per panel also suits the page-turn rhythm.

## Native techniques
- One panel fills the frame, its detail is the next panel: suited to layered digging in.
- Character breaks the panel border and leaps into the next: suited to transitions and "breakthrough" topics.
- Pull back to reveal the whole page, all panels together finish the story: suited to ending.
- Onomatopoeia itself becomes the next shot's picture (the next panel inside the strokes): suited to beat-sync transition.
- One "POW!" bursting paired with four-panel color swap: classic; use when the user wants the Pop-Art classic version.

## Variation space
- Structure: four panels on one page finish a joke; a product feature's "setup-development-turn-close"; two side-by-side panels compare "before / after"; panels read backward one by one to reveal the truth.
- Opening: blank comic page, first panel's ink line draws itself; a speech bubble appears first, then the speaker.
- Ending: pull back to a whole page, turn to the back cover which is the logo; last panel breaks the border, character pushes the logo into frame.

## Pitfalls
- Too many panels, each too small on mobile: at most 4 per screen; key panel over half the frame.
- Action made into smooth tween doesn't look like comic: stepped action, key-frame holds.
- Onomatopoeia everywhere kills the impact: 2–3 per piece, only on the heaviest beats.
- Halftone too fine, moiré after encoding: dot diameter ≥ 6px (1080p).
- Copying famous comic characters and onomatopoeia designs: learn the grammar only.
