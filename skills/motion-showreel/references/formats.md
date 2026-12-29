# Purpose: What to shoot and how to structure the story

This file covers only **purpose**: what to convey, what structure to follow, what assets are needed, and what pitfalls to watch for. What the picture looks like, how it moves, and what sound it carries belong to **style**, see `styles/INDEX.md`. The same purpose can pair with different styles — a logo reveal can be Swiss editorial or pixel CRT.

Find the matching category and **read that section only**. Structure is a starting point; the concrete content must come from the user's topic.

| Purpose | One-liner | Typical duration / aspect | Common styles (common pairings only, not limits) |
|---|---|---|---|
| A Motion showreel | Showcase motion craft, dense switching of techniques | 12–20 s · 16:9 / 1:1 | swiss-editorial, kinetic-brutalist, particle-field, glitch-digital, comic-pop, mixed-media-era |
| B Product promo | Explain a product with real UI and selling points | 15–30 s · 16:9 / 9:16 | minimal-ui, dark-keynote, glass-material, isometric-infographic, flat-vector, soft-organic |
| C UI motion demo | One element morphing through a sequence of interface states | 10–16 s · 1:1 | minimal-ui |
| D Kinetic type / quote beat-sync | Type is the picture, following the beat | 8–30 s · 9:16 / 16:9 | kinetic-brutalist, swiss-editorial, editorial-collage, risograph-print, comic-pop, glitch-digital |
| E Logo reveal / intro | One idea finally landing as a logo | 4–8 s · 16:9 | any; common liquid-shader, particle-field, glass-material, cinematic-title, guochao |
| F Loop animation | No beginning or end, plays infinitely | 4–12 s · 1:1 / 9:16 | generative-geometry, liquid-shader, pixel-game |
| G Data punch | Impact of one number or a comparison | 6–15 s · 9:16 / 16:9 | data-motion, swiss-editorial, dark-keynote |
| H Greenscreen person + code scene | User supplies the person; scene and effects are built in code | 10–20 s · 9:16 | any; common editorial-collage, kinetic-brutalist, comic-pop |
| I Era retrospective | Tell an evolution chronologically, changing medium per phase | 45 s–2 min · 16:9 | mixed-media-era, cinematic-title, painterly |
| J Voiceover explainer / chaptered long-form | Organize graphic narration around the user's script or recording | per confirmed duration, up to 20 min · 16:9 / 9:16 | chosen by topic; all styles apply |

---

## A Motion showreel

The most-requested type; the original prompt is usually just "make a 15-second motion video, like a portfolio piece, go all out." The ceiling is high but the result is uncontrollable. The job is to translate "go all out" into a concrete structure.

- **Structure** (8 bars): Hook (strong graphic motion on the first beat) → 2–3 segments of different techniques (typography, UI, geometry, or particles), 2 bars each → acceleration → breath-in → signature moment → end card (name or one line), or seamless loop back to the start.
- **Key points**: switch technique per segment, but color, type, and motion personality carry through the whole piece per the chosen style; otherwise it becomes a template collection. Transitions between segments grow out of the content (craft.md section 5).
- **Pitfalls**: more techniques easily scatter the piece; each segment lasts only about 2 s, so text carries 1–3 words; there must be an end card at the end.

## B Product promo

- **Assets first**: product screenshots, UI, logo, real feature names and selling points. When the user gives a URL or repo, use Playwright to capture the real page (2× DPR), record element coordinates, and push the camera to the real button. **Do not invent features, data, customers, or testimonials**; ask or leave blank if missing.
- **Structure** (16 bars, ~30 s): Hook (problem or contrast) → product reveal → 3 selling points (each with a UI shot, one line, one evidence action, e.g. a number ticking or a flow running through) → summary → end card (logo + slogan + URL or date). The 15-second version keeps one selling point.
- **Tech**: screenshots become floating screens; cursor clicks drive UI state changes. Remotion can be used for multi-scene long-form, but only if the user asks or already uses it; single HTML is the default.
- **Pitfalls**: screenshots blur when pushed in; too much text; brand colors changed.

## C UI motion demo

Follow the public "UI morphing" prompt template: only one element in the whole piece, no cut from start to finish.

- **Structure**: 8–12 interface states laid on the beat grid, e.g.: button → loading → checkmark → player → progress bar → slider → switch → tab → chart → command palette → notification → back to button.
- **Tech**: same container changes size, radius, color (recipes.md section 3); the cursor actually drags (section 4); the indicator bar's leading and trailing edges are separate (section 2). Content switching inside the container has its own entrance and exit.
- **Pitfalls**: adding `will-change` to scaled text blurs it; old and new text overlap; cursor position or speed mismatches at the loop seam.

## D Kinetic type / quote beat-sync

- **Structure**: split copy into "one word per beat" or "one line per bar"; key words land on downbeats. After the full line appears, hold long enough to read (craft.md section 7).
- **Tech**: Canvas or DOM; per-glyph mask entrance (recipes.md section 1). For portrait, keep type inside the safe area.
- **Pitfalls**: too many words, holds too short; Chinese fonts not subsetted produce boxes when rendered.

## E Logo reveal / intro

- **Structure** (4–8 s): prep (elements hinting the logo) → burst → formation → lockup (logo + brand name, held ≥1.5 s).
- **Assets**: **must use the real logo file**; SVG preferred, so paths can be split for stroke-on or piecewise assembly. If unavailable, stop and ask; do not fake it with color blocks.
- **Pitfalls**: logo proportions or colors distorted; lockup too short.

## F Loop animation

- **Structure**: one full breath (gather → scatter → gather); the last frame equals the first.
- **Tech**: write all motion as functions of an integer-multiple frequency of `θ = TAU * t / DUR`; noise sampled on a circle (recipes.md section 11). Avoid frame-accumulating simulation.
- **Acceptance**: `inspect.mjs qa … --loop` (or `LOOP=1 sh build.sh`); the seam step (last frame → first frame) must be as smooth as an ordinary between-frame step. Sound can be absent; if present, it must also loop.

## G Data punch

- **Structure**: setup (problem or one side of the comparison) → number count-up (1.5–2.5 s) → landing (impact or invert) → one explanation line (held ≥2.5 s) → source (small text).
- **Tech**: counter (recipes.md section 9) with tabular figures; comparison expressed by size; bars grow from 0.
- **Pitfalls**: **numbers must come from the user or a reliable source**; mark uncertainty for the user to verify.

## H Greenscreen person + code scene

Code can't draw realistic people or complex action well, so let the video model handle only the person; everything else is built in code.

1. The user generates the person clip with a video model (Seedance, Kling, Jimeng, Grok, etc.): **pure green background**, full body in frame, no exiting frame. This step is done by the user; this Skill does not call video models.
2. Keying: `ffmpeg -i dancer.mp4 -vf "chromakey=0x19FF0A:0.16:0.08,despill=type=green,format=yuva444p10le" -c:v prores_ks -profile:v 4444 dancer_alpha.mov`. Take the color value from an extracted frame; key one frame first to check edges.
3. Background, headlines, stickers, split-screen are rendered by code into one layer, changing on the beat.
4. Composite: `ffmpeg -i bg.mp4 -i dancer_alpha.mov -filter_complex "[0][1]overlay=(W-w)/2:H-h" …`. When elements need to sit in front of the person, export the person as an image sequence and select frames by t in the page.
5. On delivery, state clearly which visuals come from the video model and which from code.

## I Era retrospective

Follow the widely shared code-version "history of video games": 2 minutes, mixed media, synthesized score, picture cut to the music.

- **Structure**: opening (one element running through the piece, e.g. a pixel dot, a light point, a word) → 4–7 phases, 8–20 s each, each drawn in that era's medium → climax (all phases converge) → ending (echoing the opening).
- **Key points**: one thread through the whole piece (same hero, same transition language, one score whose instrumentation upgrades segment by segment). Without it, it becomes a style platter. Composition skeleton aligns each segment; the recurring element's action follows whole-film time; transitions borrow the next medium's own way of appearing; the pace can accelerate throughout. Style rules in `styles/mixed-media-era.md`.
- **Production**: over 60 s, first make a low-res sample (`--size 960x540`) to confirm overall rhythm, then refine segments separately; test slow-rendering segments (3D, shaders) with `--start --duration` alone.
- **Pitfalls**: **facts must be accurate**: years, names, originators all verified; if uncertain, don't write it; list items for user confirmation.

## J Voiceover explainer / chaptered long-form

- TTS script must be provided by the user; user recording may also be used, or a chaptered long-form without voiceover. This purpose does not rewrite an article into a voiceover script.
- With voiceover, prepare real audio and segment timestamps first, organize the picture by semantics, pauses, and emphasis, then add BGM and SFX; without voiceover, music beat drive remains. See `narration.md` for details.
- Long-form may vary composition and shot density by chapter, keeping common fonts, colors, and graphic meanings. Don't force the high-density frame-per-beat of short films across the whole piece.
- Up to 1200 s; conflicts with the user-specified duration are confirmed first. Over 2 minutes, build, cache, and review per chapters following `long-form.md`, retaining all short-film technical and style capabilities.
