# Whiteboard hand-drawn explainer (whiteboard-explainer)

> The drawing appears before the audience's eyes; arrows and annotations turn one explanation into a readable relationship.
> Reference (study grammar only): RSA Animate's global whiteboard, MinutePhysics's segmented hand-drawn explanation.

## What it is / What it is not

- What it is: the drawing order is the explanation order. What the pen draws first, where it stops, when it connects to an earlier drawing; all should help the audience understand the content.
- Difference from one-line drawing: pen lifts and multiple independent graphics are allowed; the focus is explaining relationships. Difference from a blackboard look: paper texture and handwritten font alone aren't enough; relationships must come into being step by step as the drawing proceeds.

## Telltale signals: pick 2–3 per film

| Signal | What it looks like | Suited themes |
|---|---|---|
| Catchable pen tip | The tip rests at the current stroke's end, lifting on transition | Process, concept intro |
| Stroke-by-stroke drawing | Outline, detail, annotation appear in explanation order | Principle, flow |
| Causal arrow | Shaft reaches the object first, arrowhead sets direction last | Causation, decision |
| Relationship map | Earlier drawings stay on the board, the whole visible in the end | System, knowledge network |
| Local circle annotation | Circling an existing detail, then adding explanation | Correction, emphasis |
| Erasure trace | Only the part needing revision is erased, context kept | Iteration, option comparison |
| Sparse semantic color | One color consistently denotes the same role or state | Classification, responsibility |
| Off-screen space | Camera follows the explanation to another spot on the board | Long process, discovery |
| Hand-drawn metaphor | A simple object carrying one clear concept | Explanation for newcomers |
| Overview hold | Pulling back, giving viewers time to retell the relationship | Summary, review |

Rules: pick 2–3 per film, at least one not in the cliché set. Graphics serve the theme; a hand alone doesn't automatically make content a whiteboard explainer.

## The most clichéd version of this style

- Frame: white ground, stock hand, lightbulb and gear, all text revealed by the same horizontal wipe; board cleared after drawing.
- Sound: brisk ukulele loop throughout, pen sound from start to finish.
- The brief states which classic signals are kept and which default practices changed. Start from a contradiction in an existing drawing, or revise while reviewing.

## Fit

- Uses: principle explanation, operation instructions, proposal introduction, course segments, process review.
- Content: topics needing relationships established or changes explained, reducible to a few graphics and short annotations.
- Dense verbatim subtitles, precise product screenshots, and pure material promotion should choose another main style. Long voiceover films must be planned to the real audio, not padded to a fixed drawing speed.

## Technical approach

- SVG or Canvas organizes independent paths in a clear order. SVG's path-length API and Paper.js curve tools assist measuring length; stroke and pen tip must query the same arc-length progress.
- Rough.js may be explored for stable hand-drawn edges, but its double-line effect needs control; no regenerating randomness every frame.
- When real handwriting is needed, use verifiable glyph stroke data or hand-organized centerlines. Font outlines, horizontal wipes, and zigzag masks must not be treated as real stroke order.
- The large whiteboard is fully laid out in world coordinates; the camera only changes viewpoint. Separate paper pages are explicitly page-cut, not mixed into spatial jumps.
- Usually `--subframes 1–2`; too much sampling smears a fast pen tip into a gray shadow. Background texture fixed; usually no extra `--grain`.

## Material and rendering

- Craft basis: marker touches the whiteboard, moves along the path, lifts and repositions. Handle stroke, pen body, contact shadow, and lift action in that order.
- Line width varies slowly with pressure; already drawn lines stay put. Redrawing is for emphasis only; don't double-stroke every line.
- Marker ends are full, corners slightly round; the pencil variant may be finer and grayer; the whole film's subject and arrows use the same tool.
- Whiteboard keeps a slight gray warmth; text and lines need ample contrast. The paper variant may add a fixed paper grain; avoid heavy stains that weaken reading.
- Hand or pen must start from a real connection position; no sudden hand swap; idle, it lifts off and exits, not hovering above the conclusion blocking the text.

## Color palette

Examples show the idea only; don't copy.

- Fresh whiteboard: background `#FAFAF5` / ink `#26343A` / focus `#D66B42`.
- Cool-white teaching: background `#F4F8F7` / ink `#203E4A` / relationship color `#2C807E`.
- Paper note: background `#F1E9D8` / ink `#343435` / circle annotation `#B64844`.

Pick one or two semantic colors from the theme; fix the meaning before assigning graphics; don't swap meanings by shot. Large fills should leave room for outline and arrows.

## Typography

English short annotations may use self-hosted OFL Caveat, Patrick Hand; for Chinese, use a handwritten font with clear licensing, or Source Han Sans as a set-aside side note. The latter appears as whole words, not disguised as handwriting. Glyphs must be normal; graphics outnumber body text, and the final overview must still read the main conclusion.

## Motion

- Drawing speed is set by path length and comprehension difficulty; recognition points of new concepts go slightly slower, repeated details faster.
- Leave pen-lift and reposition time after each stroke. The arrow's drawing direction matches its semantic direction.
- Pauses in explanation serve reading, comparison, and recall. The camera moves little while the pen works; move before drawing the next group, reducing dual tracking burden.
- Erasure must leave a clear local basis for change; don't replace the whole figure out of thin air in the same shot.

## How the frame stays alive

- Mostly still: drawn content is the audience's memory anchor.
- At a mention, add one underline or small circle; it stays still after the emphasis ends.
- Only when content needs it, let active objects in the drawing move along already drawn relationships. Don't fake hand-drawn feel by shaking every board line.

## Camera grammar

| Camera move | What it expresses | Suited content |
|---|---|---|
| Locked close-up drawing a group | Focused understanding of one object | Principle, definition |
| Short pan to a neighboring graphic | Walking from cause to effect | Process, causation |
| Revisit along a connecting line | New evidence changing old understanding | Feedback, revision |
| Pull back and hold | Seeing the complete relationship | System, summary |
| Explicit page turn | Beginning a new argument | Chapter-based explanation |

## Sound palette

Tier 1 may use light wood tones, sparse plucks, short marker friction; foley appears only on contact and must stop when the pen stops. Real pen sound uses Tier 2 with licensed samples. Voice is the protagonist of the explainer version; lower the music's melodic density, keep pen sound off keywords.

Groove may use light syncopation, call-and-response, or free phrasing; no need to push on a continuous four-beat. With voiceover, stroke progress, camera, and sound events follow real speech timing, checked via audio-locked preview.

## Native moves

- One stroke reaches an earlier drawing, linking the before and after concepts into a causal chain: suited to process explanation (classic).
- Erase a local hypothesis, keep the rest of the relationships, and let the new result stand naturally: suited to correction.
- Draw a local part first, then pull back to see its place in a larger relationship: suited to systems understanding.
- Return to an earlier drawing in a second color, filling only the missing connection: suited to feedback and collaboration.

## Room to vary

- Structure: build the drawing step by step from a question; locate a misunderstanding from the full image; compare two proposals and revise one spot.
- Opening: draw the key contradiction first; circle an anomaly in an existing drawing; start from an unfinished connection.
- Ending: keep an overview that can be retold; return to the opening and add the answer; leave a slot connecting to the next chapter.

## Pitfalls

- Pen tip and stroke easing separately, producing "drawn ahead, pen chasing behind": both query the same path and the same progress.
- Pen tip teleporting on long reposition: clearly divide contact, lift, move; the transfer mustn't be drawn as a line.
- Chinese characters appearing by light sweep yet labeled handwritten: switch to real stroke data, or explicitly use a typeset side note.
- Global image not laid out beforehand: verify the overview first, then decide local shots; avoid main text too small after the final pull-back.
- Only icons drawn, no relationship change: bring arrows, comparison, revision into the narrative, rather than completing them all at the end.
- Camera and pen both sprinting: divide attention; lock the camera during key drawing.
- One SVG path containing multiple move commands, sampled then connected into a single polyline: stroke by independent subpath; each move command must re-judge whether it touches the paper.
- A fast pen lift synthesized by multiple subframes into two translucent hands: check transfer time first, then lower subframe count; stroke edges and hand smear handled separately.
- Playing pen sound over the whole drawing duration: generate sound events from actual contact intervals; leave silence during brief stops and repositioning.
