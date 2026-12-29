# Tech stack: Page contract, determinism, and pitfalls per technique

Index: 1 Page contract · 2 Determinism · 3 Choose technique by picture · 4 Canvas 2D · 5 DOM / SVG · 6 WebGL post · 7 Three.js · 8 p5.js · 9 Fonts · 10 Assets · 11 Multi-aspect · 12 Performance and render time

---

## 1. Page contract

```js
window.DUR = 16;                  // seconds, render.mjs uses it to compute total frame count (exported by timeline.js)
window.render = (t) => { ... };   // draw the t-th second; deterministic; may return a Promise (e.g. waiting for a video frame to decode)
window.READY = true;              // set only after fonts, images, models, textures all load
```

- The render tool serves the project directory over HTTP (so ES modules, fonts, glTF load); viewport = `--size`, DPR = `--dpr`. The page reads `?w=&h=` via `stageSize()` and lays out to that size.
- JS errors in the page and missing required scripts 404 exit the tool immediately with the error printed; optional files 404 only warn.
- `--out` resolves relative to the working directory of the run command, computed separately from the project arg; if you haven't cd'd into the project first, pass `<slug>/qa/...` or an absolute path.
- Preview: `npx serve <slug>` or any static server, open `index.html?w=1920&h=1080`, call `render(3.2)` in the console to see the 3.2 second. You can also temporarily add a `?play=1` branch driving `render(performance.now()/1000 % DUR)` via rAF for debugging, but **this branch must not run at render time**.

### Text and hard cuts in sub-frame sampling (optional)

When using motion blur settings like `--subframes 2`, two samples may straddle a copy switch point, mixing old and new text in one frame. Projects that need to avoid this can explicitly enable sampling context:

```js
window.RENDER_CONTEXT = true;
window.render = (t, frame = {}) => {
  const copyTime = frame.frameTime ?? t;
  // Copy content and hard-cut state are determined by copyTime.
  const caption = copyTime < 2 ? 'BEFORE' : 'AFTER';
  // Object motion, text displacement, and intentional fades still use t, preserving motion blur.
  drawScene(t, caption);
};
```

When enabled, the renderer additionally passes `{ frameTime, fps }`: `t` is the current sub-frame time, `frameTime` is the exact time of this output frame, including segment-export start. Ordinary preview and manual calls may still pass only `t`, so the second argument keeps a default and fallback. Legacy projects not enabled are still called with the original single-argument `render(t)`; default sampling, frame rate, and effects don't change. Don't round all animation times to integers, and don't turn intentional cross-fades into hard cuts.

### Default workspace and lightweight debug preview

Production defaults to running `node <skill>/scripts/editor.mjs <slug> --size <film size> --fps <film fps>`, proactively opening the workspace; the user confirms the preview before MP4 is generated, see `editor.md`. The `preview.mjs` below is kept as a lightweight debug tool and doesn't auto-replace workspace review.

`preview.mjs` adds controls in memory, doesn't modify project source; legacy projects can use it directly. The new scaffold also includes `preview.js` for preview through a plain static server; when wiring manually, copy the file and add `<script type="module" src="./preview.js"></script>` in `body`. Controls run only when `?preview=1` and not `render=1`; they don't change the page's `render(t)`.

```bash
node <skill>/scripts/preview.mjs <slug> --size 1920x1080 --fps 30
# specify a project-internal track (path relative to project):
node <skill>/scripts/preview.mjs <slug> --size 1080x1920 --audio audio/final.wav
```

Open the printed local address and click play. Supports pause, scrub, left/right frame stepping, and preview speed; with a track, picture is driven by `audio.currentTime`, without one by the preview clock. Without a specified track, it looks up `audio/final.wav`, `audio/narration.wav`, `audio/music.wav`. If the track isn't generated yet, do a silent motion preview; don't claim audio-visual alignment from it.

The picture fits the window proportionally to the specified width/height and leaves room for controls; resizing the window doesn't change the extraction size. Scene layout still uses `stageSize()` per the page contract; don't rely on the preview window's `innerWidth` or `vw/vh`.

Preview controls and live state only call `render(t)`; formal rendering still extracts frames at deterministic time; `?render=1` creates no player, controls, or animation loop. Speed affects preview only; it doesn't change the original script, audio files, or export specs. Check subject state, shot continuity, and keyword events on representative continuous clips; don't substitute frame-rate numbers for visual review.

## 2. Determinism

The renderer calls `render(t)` in any order, any number of times: multiple workers segmenting in parallel, single-frame preview, re-rendering one segment only, motion-blur sub-frames. Any state hidden from the previous frame makes re-renders differ.

| Forbidden | Replace with |
|---|---|
| `Math.random()` | `rng(seed)` (created in render with a fixed seed) or `hash(i, seed)` |
| `Date.now()` / `performance.now()` / rAF / `setTimeout` | only the parameter t |
| CSS `transition` / `animation` / Web Animations | write styles directly in render(t) (transform, opacity, clip-path…) |
| Frame-accumulated position, velocity (`x += v`) | analytic `x(t)`; springs use `spring` / `springTo` |
| Physics / fluid and other must-accumulate simulations | integrate from 0 at fixed step to t (can cache, but a single frame must compute correctly), or pre-bake into an array |
| `<video>` element natural playback | set `video.currentTime = t` and wait for the `seeked` event (render returns a Promise), or split into an image sequence with ffmpeg first |
| Viewport-dependent random layout | seed it, and depend only on W/H |

Run `render.mjs <slug> --determinism` after each major change.

## 3. Choose technique by picture

**Decide the visual style first, then pick the simplest technique that can produce it.** If one can do it, don't mix three; when mixing, stack by "content layer → texture layer", each layer runnable and checkable on its own.

| Technique | Good at | Bad at |
|---|---|---|
| Canvas 2D | pixels, flat shapes, geometry, typography, particles (up to a few thousand), hand-drawn lines; regular-grid pseudo-3D blocks (`camera3d` + `drawBoxes`, recipes.md section 15) | tens of thousands of particles, per-pixel texture, interpenetrating 3D objects |
| DOM / CSS / SVG | UI motion, real text typography, SVG stroke-on, product screenshot cards | thousands of elements, complex texture |
| WebGL fragment shaders | CRT, grain, chromatic aberration, halftone, liquid, noise fields, SDF shapes | drawing content and text directly (usually draw in Canvas first, feed in as a texture) |
| Three.js | 3D scenes, extruded text, instanced arrays, glass/metal materials, spatial camera | realistic people |
| p5.js + p5.brush | colored pencil, watercolor, crayon strokes | render speed (brushes are slow; measure single-frame time first) |
| Remotion / HyperFrames | multi-scene long-form the user already uses or named | 10-second shorts (single HTML is faster); don't introduce proactively |

## 4. Canvas 2D

- `setupCanvas(canvas, W, H)` sets canvas size by DPR and scales the context to CSS pixels. **Wrap every frame in `ctx.save()` / `ctx.restore()`; don't `setTransform(1,0,0,1,0,0)`**, or at `--dpr 2` only the upper-left quarter will be filled.
- Fill the whole background every frame (don't rely on a transparent background after `clearRect`).
- Text: `await loadFonts([...])` first; the size unit in `ctx.font` is CSS pixels. `measureText` gives glyph widths for kerning.
- Pixel style: offscreen canvas + `imageSmoothingEnabled = false` + integer-multiple upscale + rounded coordinates.
- Blur, glow: `ctx.filter = 'blur(8px)'` works but is slow; large glows go in WebGL.
- Composite modes (`globalCompositeOperation`: `multiply`, `screen`, `destination-in` for masks) are a typography-mask staple.
- **Text exclusion zone**: when headline shares the screen with busy content (3D blocks, particles, collage, arrays), first use `measureText` to compute the text rectangle (including ascenders/descenders, then expand ~0.15 em), and treat it as an area content can't enter: use the camera framing center (`cx / cy`), the subject outline (circular island, mask), or layer order to keep content out. Text over a same-color busy graphic reads as garbled in thumbnails; self-check can easily mistake it for a font or code error. Render at least one still per shot with headline to check the text edges specifically.

## 5. DOM / SVG

- Write all styles directly in render(t): `el.style.transform = ...`. Don't rely on CSS transitions.
- **Elements that will be scaled and contain text must not add `will-change: transform`**, otherwise text is rasterized then scaled and blurs.
- SVG stroke-on animation: `pathLength="1"` + `stroke-dasharray="1"` + set `stroke-dashoffset = 1 - k` in render.
- Shape morph: one `<div>` changes `width`, `height`, `border-radius`, `background` (content inside the morphing container gets its own entrance/exit separately).
- DOM has the best text typography quality (ligatures, kerning, CJK punctuation compression), suitable for large amounts of text.
- Screenshot assets use `<img>`, `decode()` ahead of time.

## 6. WebGL post

Method: content drawn on a 2D canvas → uploaded as texture each frame → full-screen triangle runs the fragment shader → output to the display canvas. Full template in recipes.md "WebGL post".

- `getContext('webgl2', { preserveDrawingBuffer: true, antialias: false })`; call `gl.finish()` after drawing each frame.
- Time-dependent effects pass `t` as a uniform; noise uses deterministic forms like `hash(uv + floor(t * fps))`.
- **Render one frame first to confirm the shader actually works** (compilation failure leaves a black frame or only raw content), then render the whole film.
- Slow under software rendering (SwiftShader); on macOS the render tool defaults to Metal.

## 7. Three.js

- Install into the project: `cd <slug> && npm i three`; use an importmap in `index.html`:
  ```html
  <script type="importmap">{ "imports": { "three": "./node_modules/three/build/three.module.js", "three/addons/": "./node_modules/three/examples/jsm/" } }</script>
  ```
  Don't rely on a CDN at render time.
- `new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })`, `setPixelRatio(devicePixelRatio)`, `setSize(W, H)`.
- In `render(t)`: set camera position/orientation, object transforms, material params, lights → `renderer.render(scene, camera)`. Don't use `THREE.Clock`; animation clips use `mixer.setTime(t)`.
- Post (EffectComposer, bloom, depth of field) is allowed, but confirm frame time per added layer.
- When loading glTF / textures / HDRI, `await` all before setting READY.

## 8. p5.js

- Use instance mode + `noLoop()`, drive in `window.render = t => { T = t; p.redraw(); }`; `draw()` only reads `T`. Reset `randomSeed`, `noiseSeed` each frame to fixed values.
- p5.brush is slow; measure single-frame time before deciding duration and frame rate; the stroke random seed uses `floor(t * 12)`, so strokes change only 12 times per second, looking like hand-drawn animation while the shot stays smooth frame to frame.

## 9. Fonts

- **Self-host**: put `.woff2` in `fonts/`, declare with `@font-face`, `loadFonts()` waits for it before READY. Don't link Google Fonts at render time.
- Pull open-source fonts: `https://github.com/google/fonts/tree/main/ofl/<family>` (OFL license).
- **CJK**: a full CJK font is several MB to a dozen MB. Subset to the glyphs used: the Google Fonts CSS API takes a `&text=` parameter returning only those glyphs, e.g. `https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@900&text=<URL-encoded text>`; download the font file it points to into `fonts/` and load locally. Re-subset when copy changes. Offline, fall back to system fonts: `"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif` (results differ across machines; note this in the delivery notes).
- Number count-up uses `font-variant-numeric: tabular-nums` (in Canvas, pick a font with tabular figures).

## 10. Assets

- User-supplied logo, screenshots, product images, fonts: copy to `assets/`, reference by relative path; don't hotlink.
- **Brand tasks must use the real logo**; if unavailable, stop and ask; don't fake it with a color block carrying the brand name.
- Product UI uses real screenshots (Playwright can capture the user-given URL at 2× DPR); don't draw a fake interface in CSS to pass as the real product.
- Use only assets you have rights to; state source and license clearly on delivery.

## 11. Multi-aspect

- All layout derives from `W`, `H`: unit `U = Math.min(W, H) / 1080`; positions use proportions or a grid.
- 9:16 and 16:9 aren't simple crops: portrait type must be larger and arranged vertically; leave ~12% safe area top and bottom (platform UI covers it). When producing multiple aspects, use one timeline, tune layout per aspect, then render separately (`--size 1080x1920`).
- Don't crop the 16:9 final directly into portrait.

## 12. Performance and render time

Over 2 minutes use the chapter builder in `long-form.md`, max 1200 s. The original `render.mjs --start --duration` is kept as an extraction tool; `build-long.mjs` adds persistent caching, retries, and resume on top. Audio synthesis is also per chapter; don't let multiple whole-film PCM buses exhaust memory. With voiceover, prepare real audio and segment times per `narration.md` before writing the shot timeline.

- The render tool prints milliseconds per sample. Estimate: **total time ≈ single-frame time × frames × sub-frames ÷ workers × 1.2**.
- Reference scale (Apple Silicon, 1080p): Canvas 2D simple scene 15–40 ms/frame, DOM typography 30–60 ms, WebGL post +20–80 ms, Three.js with post 80–300 ms.
- Workers default to 3; on many CPU cores can go 4–6; for heavy WebGL pages too many workers are slower.
- Preview the rhythm live in the workspace first; render MP4 only after user confirmation; `--subframes`, `--dpr`, frame rate export per the brief's final specs; don't change delivery specs for preview. Generate a low-res sample only when the user agrees an offline clip is needed.
- On render error, locate and fix in the workspace first; after user confirmation, re-render only that segment: `--start 6 --duration 3 --out out/seg.mp4`, then rebuild the whole film per confirmed specs.
