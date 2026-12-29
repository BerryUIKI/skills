# Art Deco (art-deco)

> Steps, fan shapes, and parallel line bundles unfold around a clearly ordered axis; the decoration itself organizes the picture.
> References (learn the grammar only): Art Deco architecture facades, travel posters, metal inlay and lacquer craft. Don't copy specific building outlines, poster compositions, trademarks, or font files.

## Essence / What it is not

- Essence: **turning the machine age's order into decoration**. Repeated lines have spacing, steps have hierarchy, the axis controls the center of gravity; pattern, type, and subject behave like the same set of architectural members, opening, closing, rising, and falling all obey this structure.
- Not: a gold border added to `dark-keynote`, nor any arbitrary black-gold luxury poster. Radial lines and symmetry needn't appear every time, but geometric decoration must participate in the composition, not just be a sticker.

## Identifying signals: pick 2–3 per piece

| Signal | What it looks like | Suitable topics |
|---|---|---|
| Stepped outline | Steps, tower crowns, or letter frames narrowing level by level | ascent, milestones, hierarchy |
| Fan unfold | A fan's ribs opening in sequence from a shared hub | unveiling, choice, convergence |
| Parallel bundles | Equally spaced lines turning together at corners, forming tracks | transit, connection, flow |
| Geometric inlay | Thin metal strips dividing lacquer, stone, or flat color fields | craft, brand, precision |
| Vertical stretch | Tall doorways, narrow long letterforms, upward layering | architecture, ambition, monument |
| Off-axis poster composition | Subject advances along a diagonal, leaving a clear title area | travel, speed, modern life |
| Nested arches | Door frames inside door frames, scale decreasing inward | entry, layers, exploration |
| Corner polylines | Right angles, chamfers, short folds bounding the edges | nameplates, certificates, information zoning |
| Geometric foliage | Leaves, feathers organized into repeated fans and arcs | nature, lifestyle, seasons |
| Brushed directional sheen | Metal strips show a narrow highlight only along one craft direction | texture, product, detail |

Rules:

- Pick 2–3 per piece, at least one not in "the most cliché version" below; choose signals from the topic.
- Set the main axis, proportions, and whitespace first, then place decoration. Line widths and spacing stay consistent within the same hierarchy; full-piece left-right mirroring isn't required.

## The most cliché version of this style

- Picture: black background with gold lines, a centered sunburst, symmetric fans on both sides, after the door opens a wide-tracked title appears, ending with gold dust sprinkled.
- Sound: big-band brass tutti, every door opening paired with cymbals, every end card a grand chord.
- The brief's style field states which were dropped, or why the classic version is kept. You can start from a travel poster's diagonal speed, pale lacquer, or local inlay.

## Fit

- Purpose: brand promo, event intro, logo reveal, portfolio chapter, milestone showcase.
- Content: architecture, transit, craft, cultural events, and modern brands that want order and ritual.
- Not suitable: dense operational tutorials, explanations needing many long sentences, or topics founded on loose hand-drawn casualness.

## Technical route

- **Graphics and typography**: SVG or Canvas suit steps, fans, parallel lines, and masks. Consider Paper.js to organize repeated paths and curve joints; validate the geometric rhythm first, then add surface texture.
- **Metal and lacquer**: for flat-poster-first, explore Canvas gradients or PixiJS local material masks. Need door-frame thickness, inlay-strip sides, and moving highlights before considering Three.js.
- **Motion organization**: process axis, tracks, and opening/closing direction by member group; libraries can assist geometry and interpolation, but don't take a library's live playback state as frame basis.
- Independently restore all members' position and lighting at any moment; brush texture fixed seed. Check thin metal lines first at final size; increase `--dpr` by edge quality, try `--subframes` from a low value, add `--grain` only when print or lacquer truly calls for it.

These are candidate directions; the geometric generation algorithm, material implementation, and library combination are not prescribed.

## Material and rendering

- Craft basis: metal inlay strips, lacquer, and stone each have boundaries. Establish zones first, then decide which area has reflection; a uniform metal gradient across the whole screen turns inlay into plastic stickers.
- Metal strips have hierarchy in width; corner joins are clean; at crossings it's clear who continues and who stops, avoiding line ends piercing through each other.
- Lacquer keeps large flat dark planes, few and broad reflections; brushed metal's texture direction follows the member. Print versions use flat ink tone, no need to simulate real metal.
- Highlight is determined by light source and surface direction; strips on the same door respond together; each line doesn't sweep its own light.
- Subject or logo also organizes its outline by geometric structure; when official brand assets exist, keep their shape and put decoration on the supporting structure.

## Palette

The values below are examples; read the idea, don't copy verbatim.

- Dark lacquer and brass: background `#162C2A` / metal `#C4A064` / type `#F3E9D5`.
- Ivory and cinnabar: background `#EEE3CC` / primary `#963F32` / dark line `#263C42`.
- Midnight and silver: background `#18243B` / primary `#BFC6D0` / accent `#93714F`.
- Derivation: take one primary from the brand, pair with a large stable background color, then give lines and type enough contrast. Gold and silver occupy only a small share of the structure; light-background, matte, or metal-free versions are equally valid.

## Type

Latin display options: Poiret One, Josefin Sans; auxiliary Jost; CJK use Source Han Sans or Source Han Serif, self-hosted OFL fonts. Display type may slightly loosen tracking; body keeps normal reading density. Thin fonts used at large size, labels in heavier weight; geometric letter frames mustn't crowd the text's breathing room.

## Motion

- Steps rise level by level in one direction, fans open around a clear axis, lines in tracks pass corners at constant speed. Members have a mechanical travel; stop cleanly.
- Main action accelerates smoothly and decelerates briefly; a small staggered offset among a group of members is allowed. Avoid every decoration bouncing on its own, breaking the ordered combination apart.
- Entrance can be done by occlusion, lift, or nesting; exit retreats along the established track, or the frame stays and only content changes.

## How the picture stays alive

- End card is still-dominant: title and frame stable; a narrow highlight may slowly pass along one metal edge.
- With a mechanical theme, a small group of ribs or ticks makes a low-amplitude reciprocating motion, its range not crossing into the reading area.
- Print-poster versions can be fully still, continuing rhythm by locally shifting the center of gravity; paper texture and ink tone needn't jitter continuously.

## Shot grammar

| Camera movement | What it expresses | Suitable content |
|---|---|---|
| Frontal fixed, members opening/closing | Ritual and order | intro, logo, information reveal |
| Slow move up the vertical axis | Hierarchy and ascent | milestones, architecture, growth |
| Pan along the diagonal main line | Speed and destination | transit, travel, connection |
| Pull back from an inlay detail | Craft making up the whole | brand, product detail |

## Sound palette

Tier 1 can use short plucks, rounded bass, light hand drums, and a few metal taps to express members opening/closing and seating. Need brass, reeds, or brushed-drum texture: tier 2 Tone.js with licensed samples; don't substitute harsh synth blips for real brass. Reflection needn't be voiced; sound follows structural change. With voiceover, reduce mid-frequency tutti.

Groove and harmony (examples, not limited to): light syncopation and swing, solemn slow chords, or straight restrained modern electronic rhythm. The era feel is decided jointly by picture and instrumentation; not every piece needs a jazz party.

## Native techniques

- Fans or nested doors unfold around the main axis revealing content: suited to unveiling, intro (classic).
- Parallel inlay strips turn from frame border into road or connecting line: suited to transit, organizational relationships, service networks.
- Stepped outlines change width layer by layer to form the next group of shapes: suited to hierarchy, growth, stage progression.
- Speed lines in a diagonal poster gather into a title-label boundary: suited to cutting from process to conclusion.
- Same composition switching between flat print and shallow relief: suited to craft, material versions, brand detail.

## Variation space

- Structure: reveal level by level around one axis; pass through several topics along a diagonal route; compare different versions in one frame.
- Opening: an off-angle inlay strip appears first; a stepped notch appears in a large color field; subject already present, decoration responds afterward.
- Ending: keep the full geometric nameplate; decoration retreats to corners letting content lead; naturally reconnect to the opening along the last track.

## Pitfalls

- Style unrecognizable once gold is removed: check in monochrome first whether steps, bundles, and proportions hold up.
- Decoration more complex than subject: lower decoration hierarchy, let viewers read content first, then craft.
- Every shot forced center-symmetric: allow diagonal and off-axis composition; keep consistency through repeated proportions.
- Line width thickens/thins with zoom: clarify which are real members and which are flat layout, and handle separately.
- Large glows and gold dust cover the geometric relationships: control highlight range, preserve dark planes and hard edges.
- Title tracking too wide, CJK compressed horizontally: adjust with suitable fonts and whitespace; don't distort letterforms.
