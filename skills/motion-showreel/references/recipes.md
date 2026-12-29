# Ready-made recipes

All are **pure-function recipes depending only on t** that can be moved straight into `render(t)`. Examples assume needed functions are already imported from `motion.js`; `ctx` is the 2D context returned by `setupCanvas`, `U = Math.min(W, H) / 1080`. These are technique skeletons; color, size, and rhythm must be redesigned per the brief.

Index: 1 per-glyph mask · 2 leading/trailing edge stretch · 3 shape morph chain · 4 cursor-driven · 5 zoom-through transition · 6 mask wipe · 7 particle type · 8 stateless emitter · 9 counter · 10 SVG stroke-on · 11 seamless loop · 12 WebGL post · 13 motion trail · 14 beat-driven · 15 Canvas pseudo-3D blocks

---

## 1. Per-glyph mask (glyphs bounce up from below baseline)

```js
function maskedWord(word, x, baseY, size, tIn, { gap = 0.045, tOut = null, color = '#111' } = {}) {   // tOut = null: never leaves
  ctx.font = `800 ${size}px Display`;
  const glyphs = [...word], w = glyphs.map(g => ctx.measureText(g).width);
  let cx = x;
  glyphs.forEach((g, i) => {
    const kIn = spring(t - tIn - i * gap, { freq: 2.6, damp: 0.72 });
    const kOut = tOut == null ? 0 : ease.inCubic(seg(t, tOut + i * gap * 0.6, tOut + i * gap * 0.6 + 0.25));
    ctx.save();
    ctx.beginPath(); ctx.rect(cx - 2, baseY - size * 0.9, w[i] + 4, size * 1.02); ctx.clip();   // window: cap height + a little headroom
    ctx.fillStyle = color;
    ctx.fillText(g, cx, baseY + (1 - kIn) * size * 1.05 - kOut * size * 1.05);
    ctx.restore();
    cx += w[i];
  });
  return cx - x;   // whole-word width, convenient for laying out following elements
}
```

Split by character for CJK scripts; when the whole phrase enters together, replace `glyphs` with the word array. Adjust the window's top and bottom boundaries to the font's actual glyph height; render one frame first to see whether anything is cropped.

## 2. Leading/trailing edge stretch (indicator bars, progress bars, point→line)

```js
// Indicator bar moves from a to b: leading edge fast, trailing edge slow, stretched while moving, restored on landing
const moves = [[0, 100], [2.0, 620], [3.0, 300]];             // [time, target x]
const fast = { freq: 3.6, damp: 0.8 }, slow = { freq: 2.2, damp: 0.85 };
const towardRight = (i) => i === 0 || moves[i][1] >= moves[i - 1][1];
// When moving right, the right edge leads; when moving left, the left edge leads
const right = springTo(t, moves.map(([tt, x], i) => [tt, x + 80, towardRight(i) ? fast : slow]));
const left  = springTo(t, moves.map(([tt, x], i) => [tt, x,      towardRight(i) ? slow : fast]));
ctx.fillRect(left, y, right - left, 6 * U);
```

## 3. Shape morph chain (one element becomes a sequence of UI states)

```js
// Each state: [x, y, w, h, radius]; color interpolated separately
const S = [
  [W/2 - 160, H/2 - 40, 320, 80, 40],     // button
  [W/2 - 40,  H/2 - 40, 80,  80, 40],     // loading circle
  [W/2 - 300, H/2 - 60, 600, 120, 60],    // Dynamic Island
  [W/2 - 360, H/2 - 220, 720, 440, 36],   // card
];
const T = [0, b(2), b(4), b(6)];
const box = springTo(t, S.map((s, i) => [T[i], s]), { freq: 2.4, damp: 0.78 });
const k = T.findLastIndex(x => t >= x);                     // current state index
const col = mix(COLORS[Math.max(0, k - 1)], COLORS[k], spring(t - T[k]));
ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(...box.slice(0, 4), box[4]); ctx.fill();
// Content inside the container: each state's own entrance (fade in and rise after T[k] + 0.12s) and exit (blur fade-out 0.1s before the next T)
```

When content switches, add `ctx.filter = 'blur(6px)'` to old content and fade out 0.1 s; new content enters 0.08 s later, so old and new text don't overlap.

## 4. Cursor-driven

```js
// Cursor path: keyframes + easing per segment; press state determined by ranges
const cur = tween(t, [[0, [W*0.7, H*0.8]], [b(1.5), [W/2, H/2], glide], [b(3.5), [W/2 + 240, H/2], ease.inOutCubic]]);
const down = (t > b(1.8) && t < b(2.0)) || (t > b(2.5) && t < b(3.6));     // click + drag
const press = down ? 0.88 : 1;                                             // cursor shrinks when pressed
// Drag: during drag the value comes from cursor position; after release a spring returns to the snapped value
const raw = clamp((cur[0] - trackX) / trackW);
const value = t < b(3.6) ? raw : springTo(t, [[b(3.6), raw], [b(3.6) + 0.001, Math.round(raw * 4) / 4]]);
```

Place a `click` SFX on the click frame (written into timeline CUES). The cursor itself uses a simple vector arrow; add a spreading ring when pressed.

## 5. Zoom-through transition (camera rushes into a point; the next shot is inside)

```js
// p: transition progress 0→1; target: the point in scene A to rush into (e.g. center of letter O); Z: total zoom factor on entry
function zoomThrough(p, target, drawA, drawB, Z = 60) {
  const e = ease.inOutExpo(p);
  if (e < 0.5) {                                   // First half: A zooms exponentially around target
    const z = Math.pow(Z, e * 2);
    ctx.save(); camera(ctx, W, H, { x: target[0], y: target[1], zoom: z }); drawA(); ctx.restore();
  } else {                                         // Second half: B scales up from tiny to 1; B's center is that point
    const z = Math.pow(Z, (e - 0.5) * 2) / Z;
    ctx.save(); camera(ctx, W, H, { x: W / 2, y: H / 2, zoom: z }); drawB(); ctx.restore();
  }
}
```

Key points: fill A's "hole" with B's primary color, so color is continuous at the midpoint handoff; place a whoosh peak on the frame p ≈ 0.5; `--subframes 4` helps a lot.

## 6. Mask wipe (reveal the next shot with a shape from the scene)

```js
const p = snap(seg(t, t0, t0 + 0.6));
drawA();
ctx.save();
ctx.beginPath();
// diagonal cut wipe: a parallelogram sweeps left to right
const x = lerp(-W * 0.4, W * 1.2, p), slant = H * 0.35;
ctx.moveTo(-W, 0); ctx.lineTo(x + slant, 0); ctx.lineTo(x, H); ctx.lineTo(-W, H); ctx.closePath();
ctx.clip(); drawB(); ctx.restore();
```

Replace the path with a giant glyph (`ctx.font` + `ctx.fillText` with `globalCompositeOperation = 'destination-in'`) for "type as window".

## 7. Particle type (stateless)

```js
// Init (before READY, once only, result fixed): write text on an offscreen canvas, sample the grid to get target points
function sampleText(text, font, w, h, step) {
  const c = new OffscreenCanvas(w, h), g = c.getContext('2d');
  g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2);
  const d = g.getImageData(0, 0, w, h).data, pts = [];
  for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) if (d[(y * w + x) * 4 + 3] > 128) pts.push([x, y]);
  return pts;
}
const TARGETS = sampleText('MOTION', `900 ${300 * U}px Display`, W, H, Math.round(6 * U));   // call after fonts finish loading

// In render(t): each particle i's position depends only on i and t
TARGETS.forEach(([tx, ty], i) => {
  const r = rng(i + 1), sx = r() * W, sy = r() * H, delay = r() * 0.6;   // start and delay determined by index
  const k = spring(t - tForm - delay, { freq: 1.8, damp: 0.8 });        // converge
  const boom = ease.outExpo(seg(t, tBurst, tBurst + 0.8));              // burst
  const ang = r() * TAU, dist = (200 + r() * 600) * U;
  const drift = (noise1(t * 0.7 + i * 0.13) - 0.5) * 30 * U * (1 - k);  // floating before converging
  const x = lerp(sx, tx, k) + drift + Math.cos(ang) * dist * boom;
  const y = lerp(sy, ty, k) + drift + Math.sin(ang) * dist * boom;
  ctx.fillRect(x, y, 3 * U, 3 * U);
});
```

Canvas handles a few thousand particles; at ten thousand, switch to WebGL point sprites or Three.js `InstancedMesh` (same idea: write the formula in the vertex shader, pass t via uniform).

## 8. Stateless emitter (sparks, trails, confetti)

```js
// Particle i born at born = i / rate, life life; position is analytic, no previous frame needed
function emitter(t, { rate = 120, life = 1.2, origin, speed = 600, gravity = 900, seed = 3, tStart = 0, tEnd = Infinity }) {
  const first = Math.max(0, Math.floor((t - life - tStart) * rate)), last = Math.floor((Math.min(t, tEnd) - tStart) * rate);
  for (let i = first; i <= last; i++) {
    const born = tStart + i / rate, age = t - born; if (age < 0 || age > life) continue;
    const a = -Math.PI / 2 + (hash(i, seed) - 0.5) * 1.2, v = speed * (0.5 + hash(i, seed + 1));
    const x = origin[0] + Math.cos(a) * v * age, y = origin[1] + Math.sin(a) * v * age + 0.5 * gravity * age * age;
    ctx.globalAlpha = 1 - age / life; ctx.fillRect(x, y, 4 * U, 4 * U);
  }
  ctx.globalAlpha = 1;
}
```

## 9. Counter

```js
const v = Math.round(lerp(0, 12800, ease.outExpo(seg(t, t0, t0 + 2.0))));
const land = pulse(t, t0 + 2.0, 0.15);                         // lands with a thump
ctx.save(); ctx.translate(cx, cy); ctx.scale(1 + land * 0.08, 1 + land * 0.08);
ctx.font = `800 ${220 * U}px Display`; ctx.textAlign = 'center';
ctx.fillText(v.toLocaleString('en-US'), 0, 0); ctx.restore();
// Sound: play tick as the number changes during count-up (sparser over time), impact on landing
```

## 10. SVG stroke-on (logo, hand-drawn annotation)

```html
<svg viewBox="0 0 400 200"><path id="p" pathLength="1" d="..." fill="none" stroke="#111" stroke-width="6" stroke-dasharray="1"/></svg>
```
```js
const k = ease.inOutCubic(seg(t, t0, t0 + 1.2));
document.getElementById('p').style.strokeDashoffset = 1 - k;
```

Stagger multiple paths: each path's start `t0 + i * 0.08`. After stroking, spring the fill color on.

## 11. Seamless loop

```js
const th = TAU * (t % DUR) / DUR;                          // write all motion as a function of th
const x = Math.cos(th * 2 + i * 0.3) * R;                  // integer-multiple frequency → head and tail join naturally
const n = noise2(Math.cos(th) * 1.5 + 10, Math.sin(th) * 1.5 + 10, i);   // sampling noise on a circle = periodic noise
```

Use `inspect.mjs loop out/final.mp4` to check the seam: it compares the step "last frame → first frame" against ordinary between-frame steps on both sides (it doesn't require identical first and last frames: `render(DUR) = render(0)`, the last frame is one frame earlier than the first). Then play two loops continuously.

## 12. WebGL post (CRT / chromatic aberration / vignette / halftone all in this layer)

```html
<canvas id="src" style="display:none"></canvas><canvas id="out"></canvas>
```
```js
const src = document.getElementById('src'), out = document.getElementById('out');
const ctx = setupCanvas(src, W, H);                                  // content still drawn normally on src
out.width = src.width; out.height = src.height; out.style.width = W + 'px'; out.style.height = H + 'px';
const gl = out.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false });
const vs = `#version 300 es
in vec2 p; out vec2 uv; void main(){ uv = p * 0.5 + 0.5; uv.y = 1.0 - uv.y; gl_Position = vec4(p, 0, 1); }`;
const fs = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D tex; uniform float t, hit; uniform vec2 res;
vec2 curve(vec2 u){ u = u * 2.0 - 1.0; u *= 1.0 + 0.06 * dot(u.yx, u.yx); return u * 0.5 + 0.5; }   // CRT curved face
void main(){
  vec2 u = curve(uv);
  if (u.x < 0.0 || u.x > 1.0 || u.y < 0.0 || u.y > 1.0) { o = vec4(0, 0, 0, 1); return; }
  float ca = 0.0015 + hit * 0.008;                                   // chromatic aberration: strengthened on impact
  vec3 c = vec3(texture(tex, u + vec2(ca, 0)).r, texture(tex, u).g, texture(tex, u - vec2(ca, 0)).b);
  c *= 0.82 + 0.18 * sin(u.y * res.y * 3.14159);                     // scanlines
  c *= 1.0 - 0.35 * pow(length(uv - 0.5) * 1.3, 2.0);                // vignette
  o = vec4(c, 1);
}`;
const prog = gl.createProgram();
for (const [type, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
  const sh = gl.createShader(type); gl.shaderSource(sh, s); gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));   // throw loudly if compilation fails
  gl.attachShader(prog, sh);
}
gl.linkProgram(prog); gl.useProgram(prog);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

function post(t, hit = 0) {                                          // call at the end of render(t)
  gl.viewport(0, 0, out.width, out.height);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
  gl.uniform1f(gl.getUniformLocation(prog, 't'), t);
  gl.uniform1f(gl.getUniformLocation(prog, 'hit'), hit);
  gl.uniform2f(gl.getUniformLocation(prog, 'res'), H, H);            // scanline density follows picture height
  gl.drawArrays(gl.TRIANGLES, 0, 3); gl.finish();
}
```

Pixel style: use a low-resolution logical canvas for `src`, change texture filtering to `gl.NEAREST`. Halftone: draw grid dots by brightness in the fragment shader. Don't add grain here; use `--grain`.

## 13. Motion trail (fast motion without motion blur)

```js
// Sample backward in time a few times with decreasing alpha: a correctly oriented trail
for (let k = 4; k >= 0; k--) {
  const tt = t - k * 0.012;                 // back 12ms per sample
  ctx.globalAlpha = k === 0 ? 1 : 0.18 * (1 - k / 5);
  drawMover(tt);                            // draw only the fast-moving element
}
ctx.globalAlpha = 1;
```

## 14. Beat-driven

```js
import { b, CUES, BEAT } from './timeline.js';
const hits = CUES.filter(c => c.sfx === 'kick').map(c => c.t);
const kick = pulse(t, hits, 0.14);                // each downbeat: scale / brightness pulse
const beatIndex = Math.floor(t / BEAT);           // current beat index, can rotate color, layout
const onBeat = (t % BEAT) / BEAT;                 // progress within beat 0→1, can drive in-beat small actions
```

If the user supplied a track, copy `beats.json`'s `beats` / `downbeats` / `drops` into `timeline.js` (exported as arrays); both picture and `score.mjs` read from there.

**Beating the transition reveal point**: first measure how far into the transition the new picture first appears (`reveal`, 0–1), then back-compute the start; the beat frame is the frame where the new picture shows its face. The impact on the beat applies to the whole stage; both old and new layers scale together then spring back:

```js
import { b, revealOn } from './timeline.js';
const HIT = b(16), TD = 0.5;                       // shot change on beat 16; this iris transition is 0.5 s, new picture starts showing at 30%
const T0 = revealOn(HIT, TD, 0.3);                 // = HIT − 0.15 s
const p = seg(t, T0, T0 + TD);                     // transition progress 0→1
const punch = 1 + 0.03 * pulse(t, [HIT], 0.2);     // scale 3% on the beat frame, back to 1 in ~0.3 s
ctx.save(); camera(ctx, W, H, { zoom: punch });    // impact acts on both layers, not just the new one
drawOld(t); drawIris(p, () => drawNew(t));
ctx.restore();
```

After rendering, use `inspect.mjs strip --at <HIT>` to look at consecutive frames: the new picture should already be visible on the beat frame, and the whole screen shows a clear change.

## 15. Canvas pseudo-3D blocks (flat grid standing into space, no Three.js)

Cubes, columns, buildings, bar charts on a regular grid are enough with `motion.js`'s `camera3d` + `drawBoxes`: perspective projection + painter's algorithm, a few hundred blocks in a few milliseconds per frame, sharing the same canvas as 2D pictures, so "flat → solid" can be one continuous shot.

```js
import { camera3d, drawBoxes, glide, seg, spring, lerp, mix, TAU } from './motion.js';
import { BAR } from './timeline.js';
const S = 96 * U, F = 1400 * U;                                     // grid spacing; focal length fixed, push-in by shortening dist
const INK = { top: '#F8F7F3', px: '#8E8B85', nx: '#D2CFC8', pz: '#111', nz: '#3A3936' };   // one color per face = lighting
const tilt = glide(seg(t, t0, t0 + 1.6));
const cam = camera3d({ W, H, focal: F, dist: F * lerp(1, 0.92, tilt),
  pitch: lerp(Math.PI / 2, 35 * Math.PI / 180, tilt),               // π/2 = top-down: fully overlaps 2D layout
  yaw: lerp(0, 0.5, tilt), cx: W / 2 + W * 0.16 * tilt, cy: H / 2 + H * 0.2 * tilt });   // hero makes room for the headline
const boxes = [];
for (let i = -7; i <= 7; i++) for (let j = -7; j <= 7; j++) {
  const d = Math.hypot(i, j); if (d > 6.5) continue;                // circular island: clean outline, leaves sky for text
  const h = S * spring(t - t0, { freq: 1, damp: 0.95 }) * (0.4 + 2.4 * (0.5 + 0.5 * Math.cos(0.6 * d - TAU * (t - t0) / BAR)));
  const top = mix('#111', INK.top, Math.min(1, h / (S * 0.4)));    // at height 0 the top face is an ink square; brightens as it grows: no color jump
  boxes.push({ x: i * S, z: j * S, w: S * 0.5, h, color: { ...INK, top } });
}
drawBoxes(ctx, cam, boxes);
```

Key points:
- **Top-down = flat**: at `pitch = π/2` and height 0, blocks are squares on the 2D grid (1:1 scale when `focal = dist`). Cutting in from the 2D segment, align the last 2D frame with this frame, then start tilting; the viewer sees the "flat surface standing up", not a cut.
- Camera basis vectors are built directly from pitch / yaw; top-down doesn't degenerate like `lookAt(cross(forward, worldUp))`.
- Painter's algorithm sorts by horizontal distance to the camera, far to near; suitable for separated blocks; swap to Three.js for interpenetrating blocks or real lighting/shadows.
- In world coordinates y points up, ground y = 0; at yaw = 0 the camera is on the +z side, `pz` is the front face.
- When headline and blocks share the screen, first define the "text exclusion zone" (stack.md section 4); use `cx / cy` and the island radius to keep blocks out; render several stills to confirm.
