# Style library

One file per style, writing only **rules that are invariant for this style**: essence, material, palette, type, motion, how the picture stays alive, shot grammar, sound palette, native techniques, pitfalls. **No specific stories, storyboards, or timelines**; these come from the user's topic and the purpose in `formats.md`.

## How to use (read this section first)

- **The style library is a starting point, not a multiple-choice quiz.** Its job is to give you a concrete, executable constraint set so you don't fall into the AI's default style; it's not a ceiling. Three uses are equally valid:
  1. **Use directly**: pick a style, follow its rules, redesign all content for the topic.
  2. **Adapt**: base one style, replace one or two of its rules (e.g. swap palette for brand colors, swap motion for stepping), and state what changed in the brief.
  3. **Custom**: when the topic needs a style not in the library, write a fresh rule set per `_template.md` into the brief. Benchmark works, medium traits, brand assets can all serve as basis.
- **Read only the 1–2 files you selected**; don't load the whole style library into context.
- **Recognition is enough; don't use all signals**: each style file lists 8–12 "identifying signals" and a "most cliché version". Pick 2–3 signals by topic, at least one not in the cliché; when making a second piece in the same style, swap a signal group. Palette values are all examples; re-derive by the rules from topic and brand.
- Keep style rules and content separate: switch topic and rules stay; story, structure, shots, opening, ending all re-thought; **don't swap the previous piece's copy and deliver it again**. The "variation space" at each style file's end is there to remind this.

## When the user doesn't specify a style: pick 3 directions

At step 3 style-frame confirmation, give the user 3 **clearly differentiated** directions, each with a key frame rendered in real code:
- **A Fit**: the style closest to the topic, brand, or assets.
- **B New language**: same content in a different visual language, chosen from **another group**.
- **C Bold**: a custom style, or two styles mixed, or a structurally bold telling. At least one direction isn't off-the-shelf in the library.

The three directions can't come from the same group, and can't be just a palette swap.

## Mixing

- **One primary, one auxiliary**: one style defines the whole piece's system (palette, type, motion personality); the other appears only in one segment or one signature moment.
- **Switch medium by segment**: for topics with a large era span, each segment may switch medium (see `mixed-media-era.md`), but there must be one thread through the whole piece: same hero, same transition grammar, or same score.
- When mixing, write clearly in the brief which rules follow which style; on conflict, the primary style wins.

## Directory

| Group | File | One-liner | Main technique | Common purposes | Mood |
|---|---|---|---|---|---|
| Graphic & typography | `swiss-editorial.md` | Grid, one font, one signal color, precise as a printing press | Canvas / DOM | portfolio, logo, data | rational, restrained |
|  | `kinetic-brutalist.md` | Huge type, hard cuts, high contrast; type is the picture | Canvas / DOM | quote beat-sync, portfolio | impact, restless |
|  | `risograph-print.md` | Risograph: misregistration, halftone dots, paper grain | Canvas + WebGL | promo, logo, typography | warm, hand-made |
|  | `editorial-collage.md` | Magazine collage: torn edges, tape, photo fragments, hand annotations | Canvas / DOM | promo, quote | lively, trendy |
|  | `art-deco.md` | Art Deco: steps, fans, parallel inlays; decoration organizes composition and opening/closing | Canvas / SVG / Three.js | brand promo, intro, logo | solemn, refined |
|  | `one-line.md` | Single-line drawing: continuous path traces outline, also connects relationships between things | Canvas / SVG | brand story, explainer, logo, loop | simple, light |
|  | `concept-morph.md` | Math/concept morph: preserve object correspondence, make reasoning visible in continuous change | Canvas / SVG / Manim | math explainer, science concept, algorithm principle | clear, focused |
| Interface & product | `minimal-ui.md` | Light, clean, spring-feel UI motion | DOM / SVG / Canvas | UI demo, promo | refined, friendly |
|  | `dark-keynote.md` | Keynote: dark stage, spotlights, big numbers, product hero shot | DOM / Canvas / Three.js | promo, data | grand, premium |
|  | `isometric-infographic.md` | Isometric small world, information built layer by layer | Canvas / SVG | explainer, promo | clear, playful |
|  | `data-motion.md` | Numbers and charts themselves are the hero | Canvas / SVG | data punch, promo | credible, crisp |
|  | `blueprint.md` | Engineering blueprint: projection, dimension lines, sections and assembly relationships, structure explained layer by layer | Canvas / SVG / Three.js | principle explainer, product structure, proposal comparison | precise, rational |
|  | `hologram-hud.md` | Holographic space interface: deep wireframes, scan sections, annotations anchored to objects | Three.js + SVG / DOM | tech concept, system explainer, intro | cool, futuristic |
| Retro & screen | `pixel-game.md` | 16-bit pixel: small canvas upscaled, stepping, palette | Canvas + WebGL | portfolio, loop, logo | nostalgic, cute |
|  | `pixel-diorama.md` | Pixel diorama: flat pixel characters walk into a lit, occluded, deep set | Three.js + Canvas | story promo, game concept, intro, loop | nostalgic, immersive |
|  | `crt-vhs.md` | CRT and videotape: scanlines, chromatic aberration, tracking noise | Canvas + WebGL | intro, nostalgia topic | nostalgic, eerie |
|  | `terminal-ascii.md` | Terminal: monospaced characters, cursor, ASCII graphics | Canvas | developer product, intro | geeky, calm |
|  | `glitch-digital.md` | Digital glitch: block offsets, pixel sorting, garbled rearrange; glitch lands on beats | Canvas + WebGL | intro, quote beat-sync, electronic music | rebellious, tense |
|  | `synthwave-neon.md` | Synthwave: the 80s imagined future, night, neon, chrome; signals picked by topic | Canvas + WebGL / Three.js | intro, music-driven | warm, retro-futurist |
| 3D & material | `glass-material.md` | Glass, metal, light; camera moves slowly in space | Three.js | product promo, logo | premium, precise |
|  | `soft-3d-toy.md` | Soft cute 3D: rounded, matte, clay and toy feel | Three.js | promo, mascot, explainer | warm, cheerful |
|  | `liquid-shader.md` | Liquid and fluid: melting blobs, molten metal, noise flow | WebGL shader | intro, transition, logo | psychedelic, flowing |
|  | `stained-glass.md` | Stained glass: metal seams divide translucent color pieces, colored light falls into space with backlight | Canvas / SVG / Three.js | craft culture, brand mood, logo | translucent, quiet |
|  | `tilt-shift-miniature.md` | Tilt-shift miniature: oblique top-down view, selective focus and local motion, shrinking a world | Three.js / layered Canvas | service flow, space overview, loop | delicate, focused |
| Generative & abstract | `generative-geometry.md` | Rule-generated arrays, waves, symmetric shapes | Canvas / WebGL | loop, portfolio, intro | hypnotic, orderly |
|  | `particle-field.md` | Tens of thousands of points: flow, converge, form type, burst | Canvas / WebGL / Three.js | signature moment, logo | grand, techy |
|  | `soft-organic.md` | Soft organic: grainy gradients, slowly morphing shapes, serif italic | WebGL / Canvas | brand mood piece, lifestyle promo | warm, quiet |
| Illustration & comic | `comic-pop.md` | Comic panels: bold ink lines, halftone, speed lines, big onomatopoeia | Canvas | quote beat-sync, game trailer, feature demo | hot-blooded, humorous |
|  | `flat-vector.md` | Flat illustration: small world of un-outlined color blocks, camera passes between scales | Canvas / SVG | principle explainer, brand story | clear, friendly |
|  | `guochao.md` | Guochao motifs: traditional patterns and colors, modern layout and rhythm | Canvas / SVG | festival marketing, domestic-brand promo, logo | festive, elegant |
|  | `painterly.md` | Oil brushwork: direction-field strokes, regional color groups, the painting alive | Canvas | brand mood piece, culture & art, intro | intense, nostalgic |
|  | `cel-anime-80s.md` | 80s cel anime: hand-painted backgrounds, hard-edge color layers, limited poses and camera-table shots | Canvas / PixiJS / Three.js | character promo, story intro, trailer | vivid, dramatic |
|  | `rubber-hose.md` | Rubber-hose animation: continuous curved limbs, squash and stretch, charge and reaction drive performance | Canvas / SVG | mascot, light comedy explainer, logo | witty, lively |
|  | `whiteboard-explainer.md` | Whiteboard hand-drawn explainer: strokes drawn in sequence, arrows explain relations step by step, a reviewable global figure kept | Canvas / SVG | principle explainer, process explanation, course clip | approachable, clear |
| Hand-made | `crayon-storybook.md` | Crayon, colored pencil, watercolor picture book | p5.js + p5.brush | story promo, explainer | childlike, warm |
|  | `ink-wash.md` | Ink wash: bleed, dry brush, whitespace | Canvas / WebGL | Eastern topic, intro | moodful, calm |
|  | `paper-cut.md` | Paper layering: cutouts, projection, paper grain, pop-up book | Canvas / Three.js | promo, festival, explainer | warm, intricate |
|  | `copperplate-engraving.md` | Copperplate engraving: conforming hatching, cross lines, paper plate | Canvas / SVG / WebGL | craft promo, explainer, product detail, intro | fine, calm |
|  | `ukiyo-e.md` | Ukiyo-e woodblock: key-block line, separate-block color layering, local gradients and oblique cropped view | Canvas / SVG / WebGL | craft culture, travel intro, brand story | balanced, forceful |
|  | `shadow-puppet.md` | Translucent shadow puppetry: dyed cutouts, joint manipulation and backlit cloth, layered pieces deepen | Canvas / SVG / PixiJS | culture promo, story explainer, logo | warm, dramatic |
|  | `illuminated-manuscript.md` | Illuminated manuscript: parchment, ink and gold forming the page, local stories happen inside decoration | Canvas / SVG / Three.js | literary intro, craft culture, short fable | reverent, quiet |
| Cinematic | `cinematic-title.md` | Film title: widescreen, film grain, slow push, large serif type | Canvas / DOM + WebGL | intro, trailer, logo | epic, steady |
|  | `mixed-media-era.md` | One medium per era, one thread strings the whole piece together | mixed | historical retrospective, portfolio | epic, moving |

## Adding a style

Copy `_template.md`, name it `<slug>.md`; after writing, add a row to the directory table above. When writing rules, ask yourself: swapping three completely different topics, do these rules still hold? Content that applies to one topic shouldn't go into a style file.
