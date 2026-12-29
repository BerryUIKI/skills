# Cinematic Title (cinematic-title)

> Widescreen, film grain, slow push-in, large serif type emerging from darkness, like a film opening or trailer.
> References (learn the grammar only): film title design (Saul Bass graphic intros, modern studio typographic intros), trailer rhythm (still → impact → title card). Don't copy specific film title designs or pictures.

## Essence / What it is not
- Essence: **the ritual of a film opening**. The picture looks shot and color-graded by a camera, not drawn directly on a screen; rhythm is slow and weighty, impacts few and heavy; enough breathing room between type and picture. Wide aspect, film grain, title cards are common means; pick from the signals below by topic.
- Not: an ordinary video with black bars added arbitrarily; nor a trailer template abusing lens flares.

## Identifying signals: pick 2–3 per piece
| Signal | What it looks like | Suitable topics |
|---|---|---|
| Widescreen bars | 2.39:1, or bars tighten on downbeat | cinematic feel, ritual |
| Film texture | grain, slight halo, vignette | era, texture |
| Title-card rhythm | black → one line of type → black | trailer, suspense |
| Slow push | Camera keeps pushing in slowly | tension, weight |
| Large serif type | Wide-tracked serif title | epic, classic |
| Saul Bass graphic | Paper-cut flat shapes and lines | graphic intro, suspense |
| Light and dust | Floating dust in light shafts, light leaks | atmosphere, reveal |
| Object macro | Extreme close-up of one object, shallow depth | detail, clue |
| Handwritten or typewriter | Subtitles typed letter by letter | documentary, era |
| End credits crawl | Credit-list style scrolling type | thanks, ending |
| Countdown leader | Old film numeric countdown | retro, start |

Rules:
- Pick 2–3 per piece, at least one not in "the most cliché version" below.
- Choose signals from the topic; don't use all in order.

## The most cliché version of this style
- Picture: orange-teal grade, black bars, lens flare, serif title developing from light, a braam then black.
- Sound: sub boom, braam, rising string riser, piano single notes.
- The brief's style field states which were dropped for this piece, or why deliberately kept (e.g. user wants the classic version). When keeping, spend effort on composition, camera, rhythm, or one unexpected signature moment.

## Fit
- Purpose: intro, trailer, brand mood piece, logo end card, launch countdown.
- Content: epic, story, history, major launch, game, commemoration.

## Technical route
Canvas / DOM typography + picture content (graphic, particles, 3D, by topic) + WebGL post (vignette, slight halo, slight chromatic aberration) + `--grain 6–10`. Aspect: add 2.39:1 bars to the 16:9 picture (~12% top and bottom); bars can animate (open / tighten) at key moments.

## Material and rendering
- Grade: highlights warm, shadows cool (orange-teal) or monochrome; high contrast, black levels lowered.
- Light: light in the picture has a source (window, fire, screen); volumetric light allowed (radially blurred beams).
- Title card: large serif, wide tracking, centered or lower-left (film subtitle position); may have an extremely slow scale (1.0 → 1.05 over the card's whole duration).
- Lens flare at most once, only with a real strong light source.

## Palette
The values below are examples; read the idea, don't copy verbatim.
- Orange-teal: shadow `#0E1A22` / midtone `#3A4A50` / highlight `#F2C48D` / type `#F4EEE4`
- Monochrome warm: `#0B0806` / `#5A4632` / `#E9D8BC`
- Cold: `#05080C` / `#2B3A48` / `#C9D6E3` / a touch of red `#B3261E`
- Derivation: film grade comes from the topic: orange-teal, monochrome warm, cold plus a touch of red, black and white, faded Kodak warm all work; type color unified across the piece. Orange-teal is the most common set.

## Type
Serif or wide-tracked display: Cormorant Garamond, Cinzel (use cautiously), Playfair Display, Bodoni Moda, Big Shoulders (industrial); CJK Source Han Serif Heavy, commercially usable FangZao-style serif.

## Motion
- Slow: title card fade-in 0.6–1.2 s (fade allowed here, but paired with slow scale and light change); camera push lasts the whole segment.
- Impact: one big `impact` paired with a black-cut switch or title card slam, 2–3 per piece.
- Rhythm: still (long shot) → accelerate (cut points densen) → impact → title card → black.

## How the picture stays alive
- Still-dominant: the long shot's slow push is itself motion.
- May stay alive: floating dust in light shafts, mist flow, a very slow sheen across the title, lens flare shifting slowly as it pushes in.

## Shot grammar
| Camera movement | What it expresses | Suitable content |
|---|---|---|
| Very slow push | Solemn, anticipation | opening, title card |
| Pull focus out of darkness | reveal | subject entrance |
| Fast-cut montage | energy rising | trailer climax |
| Bars tighten / open | emotional turning point | climax, ending |

## Sound palette
Trailer sound: sub drone, low `boom`, braam (low brass feel: multiple low-octave saws stacked + strong filter sweep, approximated with `pad` low register + `drive`), rising riser, complete silence before impact, piano single notes (tier 2 Salamander sample best).

Groove and harmony (examples, not limited to): half-time or no beat; minor, harmonic minor, major chords a third apart (grand reveal), sustained bass. Curve can be breath-in → burst, or accumulation (thickening until the title appears), or sudden depletion (whole ensemble stops suddenly, leaving one piano note). Large space (`S.space({ room: 0.9 })`), no sidechain.

## Native techniques
- Black → one sound → one line: suited to opening.
- On impact, bars snap tight, picture cuts to next shot: suited to climax.
- Title develops from light: suited to end card (classic).
- Saul-Bass-style flat shapes cut the picture, title card sits between shapes: suited to graphic intro.

## Variation space
- Structure: three-act title cards (past / present / future); one question runs through the piece, last line answers; countdown to launch date.
- Opening: one sound in total black; a beam sweeps across dust.
- Ending: title locks, a date below; after black, a tail note.

## Pitfalls
- Every screen "epic" means no epic: there must be still passages.
- Grain too heavy, picture too dark, nothing visible on mobile: check on mobile-size extracted frames.
- Abuse of lens flares and slow motion.
