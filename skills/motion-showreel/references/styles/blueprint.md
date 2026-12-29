# Engineering Blueprint (blueprint)

> Outlines, dimension lines, and sections appear layer by layer, explaining how an object is composed and how its parts fit together.
> References (learn the grammar only): blueprinting, engineering drafting, architectural drawings, assembly instructions. Don't copy specific engineering drawings, product structures, or institutional marks.

## Essence / What it is not

- Essence: **explaining structure through projection and drafting hierarchy**. Solid lines denote visible edges, dashed hint hidden parts, dimensions and leaders make relationships clear; the picture is first a readable drawing, then carries the paper-and-ink texture of blueprinting.
- Not: a white-line version of `copperplate-engraving`, nor a flat screenshot of `hologram-hud`. Blueprint hatching denotes sectioned regions; it usually doesn't build shading with dense conforming hatching; information is tied to drawing coordinates, not floating in 3D space.

## Identifying signals: pick 2–3 per piece

| Signal | What it looks like | Suitable topics |
|---|---|---|
| Multi-view alignment | Front, side, or top views share a projection baseline | product, architecture, composition |
| Dimension chain | Dimension lines and extension lines layered outside the object | scale, specs, precise relationships |
| Line-style division | Visible edges, hidden edges, center lines use different line styles | structure, internal relationships |
| Section window | Local shell gives way, exposing a hatched cross-section | principle, material, interior |
| Exploded assembly | Parts separate along the assembly axis, still matching up | craft, module, collaboration |
| Detail callout | One node enlarged, position marked beside it | precision joints, key features |
| Frame and title block | Drawing name, version, scale note in fixed positions | proposal, iteration, archive |
| Revision cloud | Changed area circled, old and new versions correspond | update, comparison, correction |
| Construction guides | Geometric baselines appear first, partly recede after the drawing is done | from idea to structure, method |
| Blueprint edges | Blue paper shows faint exposure differences and creases | making, history, physical drawing |

Rules:

- Pick 2–3 per piece, at least one not in "the most cliché version" below; choose signals from the topic.
- Numbers, proportions, and part relationships must be justified. Without engineering material, mark clearly "schematic"; values can be omitted, but random dimensions can't fake a professional feel.

## The most cliché version of this style

- Picture: blue grid background, white lines sweeping left to right, a mechanical object in the center, dense dimensions and meaningless numbers all around.
- Sound: current buzz whenever a line draws, beep when numbers tick, a metal clank on completion.
- The brief's style field states which were dropped, or why the classic version is kept. You can use grid-free detail callouts, revision comparison, or folded drawings to build focus.

## Fit

- Purpose: product principle explainer, structure showcase, proposal comparison, craft promo, tech intro.
- Content: architecture, engineering, modular services, and concepts that can be honestly expressed as structural relationships.
- Not suitable: product pieces needing photorealistic material judgment, mood-driven lifestyle pieces, or explanations that package unknown internal structure as fact.

## Technical route

- **Flat drafting**: SVG, Canvas both fine; DOM can carry standalone titles and notes. Path intersection, section clipping: consider Paper.js; line styles and text hierarchy designed for this piece's drawing.
- **Multi-view and assembly**: if an authorized model exists, explore Three.js orthographic camera, edge lines, and section rendering. Multi-views should come from the same geometric object; avoid hand-drawing three mutually contradictory views.
- **Paper texture**: express blueprint density with local texture or lightweight shader; PixiJS can assist masks; keep the information layer clear first, then add paper grain.
- Independently restore part position, leader endpoints, and reveal state at any moment; paper texture fixed seed. Set `--dpr` by dashed lines and small text readability, keep `--subframes` light, `--grain` mustn't break the visible/hidden line distinction.

These are optional routes; no CAD engine, drawing standard, or specific plotting code is assumed; where professional standards apply, follow the source material.

## Material and rendering

- Craft basis: traditional cyanotype reproduction leaves a blue ground and light lines through exposure and washing. A printed drawing is a flat material; the lines themselves don't glow.
- Visible outlines most prominent, dimensions and guides next, grid weakest. Line widths differ visibly; don't make viewers guess hierarchy with a pile of near-white lines.
- Section hatching keeps stable direction and spacing within one material region; edges clip cleanly; adjacent parts may use different directions to distinguish, not as 3D shading.
- Dimension text sits above the line or inside the break; leader endpoint touches the object accurately. When the camera moves, text moves with the drawing, not floating on screen.
- Creases and exposure differences only lightly affect the ground paper; foreground subject also follows drafting line styles; don't paste a realistic render in the middle of the blueprint.

## Palette

The values below are examples; read the idea, don't copy verbatim.

- Deep-blue blueprint: background `#153C68` / main line `#E5F0EB` / revision `#EDBB72`.
- Light-background working drawing: background `#E8EEEA` / main line `#244B66` / revision `#B34E40`.
- Dark teal proposal: background `#163F46` / main line `#D7E9DD` / accent `#E5C06D`.
- Derivation: take a stable dark or low-saturation light from the brand color for the ground; keep line-to-ground contrast. Accent marks only the currently sectioned, selected, or revised category of information, keeping the same meaning across the piece.

## Type

Latin and numbers: IBM Plex Mono, Roboto Mono; CJK use Source Han Sans, self-hosted OFL fonts. Numbers keep tabular figures; leave spacing between unit and value. Titles one size larger than annotations; set annotation size from final mobile size first, then decide how many dimensions fit one shot.

## Motion

- Graphic reveal organized by comprehension order: whole outline first, then a connection revealed; not every time from the grid.
- Exploded assembly moves along a real or clearly schematic axis; start and end positions match. Parts move steadily, barely rebounding, avoiding a toy scatter.
- Dimension lines appear after the corresponding structure stabilizes; update annotations when structure updates. Exit can switch views, retract the section, or flip to the next drawing version.

## How the picture stays alive

- Drawing reading is still-dominant; completed dimensions and outlines don't flicker.
- Explaining a mechanical relationship: one mechanism slowly completes a small working stroke; center line and connection point stay consistent.
- Revision scenes may let the section plane move slowly, or the detail callout's viewing range pan along the object; only one focus changes at a time.

## Shot grammar

| Camera movement | What it expresses | Suitable content |
|---|---|---|
| Fixed camera perpendicular to drawing | Objective, easy to compare | dimensions, structure, versions |
| Push from full drawing to one node | Explaining a key joint | product detail, principle |
| Move along projection lines from one view to another | Different observation faces of same object | architecture, multi-view |
| Fixed scale, layers unfold in sequence | How layers fit together | assembly, module, section |

## Sound palette

Tier 1 can use short wood taps, low pulses, and sparse dry noise, corresponding to positioning, movement, and layer switching. Need pencil, tracing paper, measuring-tool foley: tier 2 Tone.js with licensed samples. Voice only meaningful seatings; dimension text appearing needn't beep per character; with voiceover, lower fine high frequencies.

Groove and harmony (examples, not limited to): even sparse pulses, mechanical rhythm with rests, or gentle chamber-music phrasing. Technical content can have warmth; no need to unify into an alarm-like sci-fi track.

## Native techniques

- After outline completes, dimensions and leaders are filled in by group: suited to structure establishment and intro (classic).
- Section line crosses the shell, exposes the cross-section, then turns into a detail callout: suited to internal principle.
- Same part corresponds between front and side views along the projection baseline: suited to explaining spatial relationships.
- Revision cloud wraps the change, old lines recede, new lines take position: suited to version upgrade and proposal comparison.
- Exploded view gathers along the assembly axis while annotations return to the title block: suited to moving from composition to whole conclusion.

## Variation space

- Structure: dig in around one key node; multi-views answer questions one by one; two proposal drawings side by side.
- Opening: a section line needing explanation appears first; start from a local mismatch; show the full drawing then remove one layer.
- Ending: keep a readable final version; keep only the key structural relationships; drawing retracts, cutting to the next chapter's detail.

## Pitfalls

- Random numbers and dimensions look professional but contradict each other: fill from source material; delete unknown items or mark schematic.
- Three views don't match in shape: share a geometric basis; verify at least corresponding lengths and hole positions.
- Leader endpoints detach from the object during animation: compute endpoints with object position together.
- All lines equally bright: first set apart the hierarchy of outline, annotation, and guide.
- Section hatching passes through cavities: clip by solid regions; keep cavities blank.
- Small text unreadable after zooming out: reduce simultaneous annotations, open a separate detail view; don't just raise resolution.
- Blue ground plus glow hides the blueprint texture: remove the halo, check whether the drawing still holds up.
