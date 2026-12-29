# Copperplate Engraving (copperplate-engraving)

> Fine engraved lines follow the form's folds; light and dark emerge between density and spacing; the paper plate can be magnified, annotated, and printed layer by layer.
> References (learn the grammar only): copperplate hatching and burin strokes, classical natural-history plates, hand-colored prints. Don't copy specific plates, compositions, specimen poses, or decorative borders.

## Essence / What it is not

- Essence: **express light and dark through line density and weight**. Curves follow the object's surface; shadows add cross-hatching, highlights leave paper color exposed; the burin enters the plate, deepens, lifts, leaving a line thin at both ends and thicker in the middle. The picture's volume grows from these lines.
- Not: woodcut with white gouges on black ground, loose pen sketch, nor a photo with a sepia filter. Paper aging and classical borders are optional decoration only; they can't replace conforming hatching.

## Identifying signals: pick 2–3 per piece

| Signal | What it looks like | Suitable topics |
|---|---|---|
| Conforming hatching | Lines curve along leaf, vessel, or terrain; sparse bright, dense dark | form, craft, nature |
| Cross-hatching | Shadows add another group of fine lines in a different direction, volume emerging gradually | depth, reveal, change |
| Burin stroke | A line thickens then tapers; force varies at turns | precision, craft, power |
| Plate impression | A faint pressed mark along the plate edge, visible in oblique light | publishing, collection, process |
| Detail magnification circle | Local part enlarged into a circle beside it, leader still points to original position | micro, structure, product detail |
| Numbering and leaders | Small numbers, thin leaders, short notes arranged around the subject | explainer, classification, composition |
| Transparent hand tint | A little color laid over line engraving, underlying lines still clear | emphasis, state, season |
| Proof-print layers | Same form appears from outline, light hatching to full shadows, one step at a time | process, accumulation, refinement |
| Local revision | A patch of old lines ground away, new structure engraved | revision, before/after, evolution |
| Plate caption | Serif title, italic name, and whitespace side notes form a clear reading order | natural history, culture, knowledge |

Rules:

- Pick 2–3 per piece, at least one not in "the most cliché version" below.
- Choose signals from the topic; don't use all in order.
- Conforming hatching and line-weight variation always hold; magnification circle, caption, impression, and tint are chosen by content; not every piece needs to be an old book plate.

## The most cliché version of this style

- Picture: yellowed paper with an insect centered, a ring of Latin labels around, a quill passes over, finally an ornate lace border added.
- Sound: harpsichord throughout, a scrape with every line appearing.
- The brief's style field states which were dropped, or why deliberately kept (e.g. user wants the classic version). When keeping, put variation on observation angle, detail choice, or the process of line formation.

## Fit

- Purpose: craft and culture promo, natural-history explainer, product detail showcase, intro, logo reveal.
- Content: nature, architecture, geography, precision objects, knowledge publishing; modern products and fictional worlds can also use this drawing style.
- Not suitable: dense UI operation demos, continuous high-speed beat-sync, or content needing many labels read on small screens at once.

## Technical route

- **Flat line engraving**: Canvas 2D or SVG as starting point. Start from the topic's vector outline; explore arranging hatching direction by region, changing spacing and weight with shading, then controlling reveal with masks.
- **Path processing**: curve cleanup, intersection, shape clipping: consider Paper.js; more generative drawing can use p5.js. They provide drawing capability; the engraving organization still follows this piece's form.
- **Large-area hatching and paper-ink texture**: when many lines or complex masks are involved, explore WebGL, or use PixiJS to organize texture, masks, custom filters. Paper, engraving, optional tint layered; confirm the line engraving itself holds, then add material.
- **Copperplate close-up**: only when content truly needs to show the plate, impression, or oblique light, consider Three.js material and lighting; flat-plate-first pieces can use 2D throughout.
- Follow existing deterministic rendering conventions: at any moment the line reveal state restorable independently; paper grain and engraving perturbation fixed seed. Check thin lines at final size first, then decide whether to raise sampling resolution; keep motion blur and extra grain light, avoid wiping out hatching.

These are candidate directions; chosen by topic and complexity; the specific hatching algorithm, layer organization, and animation implementation are explored by the Agent.

## Material and rendering

- Craft basis: the burin leaves grooves in the copperplate; grooves hold ink, which becomes lines on paper after pressing. Picture focus is line force and arrangement; copper's metal reflection belongs only to the plate, not the printed paper.
- Hatching follows the form: round surfaces curve, flat planes have direction, lines stop naturally at occlusion. A whole screen covered in one-angle diagonal flattens the structure.
- Shadows gradually densify or cross-hatch; highlights leave paper color exposed. Detail-rich subjects leave light/dark layers; don't fill every region.
- Paper clean, slight fiber and faint impression; paper grain moves with the paper, engraving with the object. Foreground and background follow the same line-engraving rules.
- Tint may cross the outline slightly, occasional watermark at edges, but stays transparent; let engraving carry structure and shading.

## Palette

The values below are examples; read the idea, don't copy verbatim.

- Warm paper black ink: paper `#F2EBDD` / ink `#27231F` / a little ochre tint `#B88952`.
- Cold white blue ink: paper `#F3F5F2` / ink `#293D4D` / a little gray-green tint `#91A996`.
- Neutral paper and brand color: paper `#EEECE5` / ink `#30302E` / one cinnabar tint `#B85D51`.
- Derivation: choose paper color that sets off thin lines first, then a single deep enough ink from topic or brand; accent for the local being discussed. Shading mainly from lines; tint stays transparent; pure monochrome also holds.

## Type

Latin titles: EB Garamond, Libre Baskerville; short names in the same family italic; CJK Source Han Serif. Prefer OFL fonts and self-host. Titles one clear size larger than labels; leaders and notes keep separate whitespace; don't shrink font size for antique effect. With lots of text, keep letterforms clear; leave line-engraving texture to the illustration.

## Motion

- Can reveal layer by layer: outline, light hatching, cross shadows; or start from the full image, magnifying details one by one. Order serves the narration; no need to replay the plate-making process every time.
- Line reveal has a steady advance; local stroke-off slightly slower; a big elastic rebound breaks the burin's force feel.
- When the subject moves, hatching follows form change; avoid a fixed net pattern draped over a moving image. Choose small, clear motions; simplify complex action first.

## How the picture stays alive

- The plate itself is still-dominant; when the camera holds, leave reading time; engraving and paper grain don't jitter continuously.
- When a life feel is needed, let a small leaf area unfold, a wheel turn slowly, lines following the surface; rest stays quiet.
- Plate-making scenes can let oblique light pass slowly over impressions, or let newly laid tint edges settle gradually; ink lines on paper don't flicker with the light.

## Shot grammar

| Camera movement | What it expresses | Suitable content |
|---|---|---|
| Pull back from engraving detail to full view | Detail-to-whole relationship | craft, opening, scale reveal |
| Slow pan across paper | Observe in order | classification, geography, continuous explainer |
| Push in to one local part from subject | Focus attention | structure, product detail, micro |
| Fixed camera, local hatching or tint changes | Let the change itself be clear | before/after, state, reading |

## Sound palette

Tier 1 can use short plucks, light taps, low-density pad, plus a little dry engraving and paper foley; need real instrument texture: tier 2 Tone.js with clearly licensed samples. Sound organized per engraving group or action; avoid every thin line voicing. With voiceover, scrapes especially light, leave room for consonants and line starts.

Groove and harmony (examples, not limited to): restrained chamber-music phrasing, slow broken chords, or sparse modern electronic pulse. Natural subjects gentle, mechanical subjects precise, suspense subjects can use sustained bass; antique instruments aren't mandatory.

## Native techniques

- Hatching deepens layer by layer, outline becomes a voluminous object: suited to craft process, knowledge unfolding step by step (classic).
- Magnify a local part and move it to the page margin, leaving a leader pointing back to the original: suited to explaining structure while keeping detail-whole relationship.
- Grind away local old lines, engrave new ones: suited to proposal revision, structure change, historical evolution.
- In a monochrome figure, tint only the part being discussed: suited to locating focus, stating state.
- Same group of curves continues from one surface's hatching into another form: suited to transitions between related topics; keep both forms clear first.

## Variation space

- Structure: explain layer by layer around one object; patrol along a long plate; compare different versions of the same object.
- Opening: in the finished plate, one detail moves first; pull back from extreme-close hatching; start from a local part needing explanation.
- Ending: full plate left for reading; remove auxiliary annotations, keep only subject; let the last detail connect to the next figure.

## Pitfalls

- Hatching direction unrelated to form: clarify surface orientation and light direction first, let lines explain volume.
- All lines equal weight, length, spacing: add justified weight and density variation, but keep the whole piece consistent.
- Grays out when shrunk, moiré on move: reduce line density, open spacing, raise sampling resolution if needed; check against final encoded video and mobile size.
- Lines pass through foreground objects: handle occlusion with the form, don't just overlay a generic texture.
- Treat yellowing, stains, lace border as the style itself: remove decoration first and check whether engraving holds; then decide paper era feel by topic.
- Copper-colored highlights left on paper: distinguish plate-making scene from printed final; paper light/dark expressed by ink lines.
- Small text, leaders, fine hatching crowded together: leave annotation area, explain in batches; camera doesn't move away before notes are read.
- Fabricate scientific names, scale bars, or structure to look like a plate: facts come from user or reliable material; fictional content marked schematic.
