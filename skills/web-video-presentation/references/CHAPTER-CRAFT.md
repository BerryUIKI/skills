# Chapter development guide (required reading for every chapter)

---

## This is a video, not a PPT

What you are making is a **video web page** — the presenter clicks + voiceover +
screen recording, sent out for viewers to watch. The standard for judging
whether each step is done right is very simple:

- **Doesn't look like a PPT** — the viewer feels they are watching a video, not
  flipping through slides (no header or footer on the page; the main visual
  element stands out)
- **Looks pleasant** — palette, typeface, and pacing all relax the viewer; no
  large blocks of plain text, no text too small to read
- **Has visual impact** — the screen shows something happening, not just piled-up
  text; no listing every element at once; key elements appear progressively as
  the recording advances

---

## Visual demos must be drawn boldly with CSS / SVG / Canvas / JS

> **This is the bottom line.**
>
> Every chapter must have at least 1~2 places with "moving figures / demo
> elements". **A whole chapter of plain text = fails review = go back and redo.**

The strongest source of video feel — the user **sees** the thing being explained
played out on the screen:

- Numbers counting up / bars growing / rankings swapping
- Flow nodes lighting up in sequence / connections drawing themselves
- A comparison split open / a spotlight sweeping over / shapes morphing
- Particles gathering into shape / noise background flowing / character rain
- Simulated terminal interaction
- Simulated AI chat window
- Simulated file directory tree

**Combine them however you like — but every chapter must use them; a whole
chapter of plain text is not allowed.**

---

## Progressive reveal: never show everything at once

The whole page content is driven by a **global `step` counter** — click the
blank area or press the arrow key to advance one step. When designing each
step, keep asking yourself: **what does this step show, what does the next show**.

**The most important rule**:

> When the voiceover says "first is X, second is Y, third is Z" — a **list /
> enumeration** — **it is strictly forbidden** to stagger X / Y / Z all up in
> one step.

The right approach:

- One item = one step
- X lights up alone only in its own step
- When talking about Y, X is dimmed and kept as context + Y lights up
- When talking about Z, X / Y are both dimmed + Z lights up

**Judgment standard**: will the presenter read them out one by one? Yes -> must
reveal one by one.

---

## Content selection: focus on the key points, do not copy the source verbatim

A video is **audio + picture**:

- **Voiceover** handles explaining the information linearly
- **Picture** amplifies the beat's key points and brings out the rhythm

On each step's screen, hang only the **1~3 things most worth amplifying** for
that beat — one hero slogan / one number / one comparison + the necessary visual
demo.

Don't try to carry every character of the source onto the screen. That is paper
reading, not a video.

---

## Dual sources: pacing follows the script, details go back to the source article

> **Pacing / order / beat splitting** follow the **`script.md` voiceover
> script** — **the key order must not change**. **On-screen details / data /
> quotes / cases** are pulled back from the **`article.md` source article**.

`outline.md` already extracted an "information pool" in the opening section of
each chapter for reference. But **when implementing the chapter you must also
go back and read the matching section of `article.md`** — it holds far more
detail than the voiceover script (specific numbers, quoted lines, case
dimensions, source dates). Hang these on the screen so that **on-screen
information density > voiceover information density**.

> **If you only used the script's content for the chapter** — the screen is just
> typing the voiceover out — that is a PPT, not a video.
>
> Chapter implementation must go back to the source article for details; don't
> treat it as a bother.

---

## Typography / color / animation / whitespace — basic aesthetics for video demos

Video viewers are far from the screen and their attention drifts, so:

- **Large type** — hero text starts at least 80px, legible from afar
- **Lots of whitespace** — leave generous whitespace on all four sides of the
  stage; don't fill the screen
- **Comfortable palette** — **colors and font families must use theme tokens**
  (so swapping themes doesn't break things); font size / spacing / duration are
  freely chosen per chapter by content (see "Minimal constraints at the code
  layer" below)
- **Comfortable + slick animation** — entrance clean and crisp; once stopped it
  doesn't steal attention; slickness comes from **design ingenuity**
  (content-driven demo animation), not from **brute speed** or **dense flicker**

---

## Avoid the AI tell

AI-generated web pages share a few common "visual fingerprints"; **all of them
are banned**:

- Purple-pink / blue-purple diagonal gradient background
- Rounded cards + colored left-border decoration
- Gradient buttons + large-rounded pills
- Emoji used as icons
- Fake data / fake logo / fake "100k users"
- Every step of the chapter uses the same entrance animation (whole-scene fade /
  whole-scene blur)
- Every step has ken burns / glow breathing / persistent flicker
- Every screen has a mono corner tag / number in the bottom-right corner

Admit what is **missing** — use a placeholder card (a card reading "image ·
16:9 description", reserving space at the real aspect ratio). **Don't** fill
with emoji, don't find unrelated images to fill, don't invent numbers. **Having
nothing is a hundred times better than faking it.**

---

## What the framework already provides (understand it; do not rewrite)

- **Fixed 16:9 stage**: content designed at 1920x1080; the outer transform
  scale shrinks it to any viewport, with black letterbox around it — **no
  responsive breakpoints**
- **Centered stage + generous whitespace**: leave at least an 80px safe area on
  all four sides
- **Hidden progress bar**: fully transparent at the bottom of the screen by
  default; appears only when the mouse hovers the bottom edge; supports clicking
  to jump to chapters (the recorder's camera sees no chrome controls)
- **Global step-driven**: click the stage blank area / keyboard left-right arrow
  to advance; chapters are pure functions of `step`, no timers, no imperative
  state

---

## Minimal constraints at the code layer

Red lines you must not cross; anything else is up to you:

### Tokens are required (the baseline for surviving theme swaps)

- **Colors**: `--shell` / `--surface` / `--surface-2` / `--surface-3` /
  `--text` / `--text-2` / `--text-mute` / `--text-faint` / `--rule` /
  `--accent` / `--accent-soft` / `--accent-glow` —
  **hardcoded hex / rgb / color names are banned**
- **Font families**: `--font-display-cn` / `--font-display-en` / `--font-body`
  / `--font-mono` — **hardcoded font names are banned**
- **Theme character signatures** are wired in automatically through primitive
  classes; **do not redefine them in chapter CSS**:
  - `.hero-num` (hero number style — theme decides serif / mono / heavy black)
  - `.rule` (divider — theme decides 1px solid / 4px solid / 2px dashed)
  - `.card` (card — theme decides radius + shadow character)
  - `.stage-frame` (stage base color / radius / shadow / decoration pattern /
    vignette all automatic; the chapter does nothing)

### Hardcoded or token, free by content (unlocks chapter free design)

- **Font size**: write 80px if you want 80px; `var(--t-h1)` is fine too
- **Spacing / padding / margin**: write concrete values by the on-screen rhythm
- **Animation duration / easing / keyframe**: write concrete values by the
  animation intent (**rhythm character** references the theme's `mood` in
  `theme.json` — a slow theme shouldn't get a 200ms fast animation)
- **Border width / non-character radius / letter spacing**: write freely
- **gap / grid layout sizes**: write by the on-screen composition

### Other engineering red lines

- Do not use `setTimeout` / `setInterval` to drive animation — use CSS keyframes
- Interactive elements inside the chapter (buttons / custom controls) must
  carry `data-no-advance`, otherwise clicking them will be misread by the stage
  as a step advance
- Chapter code is physically isolated: independent folder per chapter,
  independent CSS class prefix, no cross-chapter imports
- **Every chapter must have a `narrations.ts`** (same directory as
  `<Chapter>.tsx`):
  - Array length **=** the largest N appearing in `if (step === N)` in the
    chapter code + 1
  - Each element = one string, the voiceover text for that step (from the
    matching `script.md` section, **semantically consistent** — punctuation /
    sentence breaks may be tuned for TTS, but key phrases must not be dropped)
  - A transition step with no audio at all uses an empty string `""`; Auto mode
    carries it through by word-count estimation
  - This is the **single source of truth for audio synthesis + Auto-mode auto
    advance**; writing it wrong or missing it makes the recording out of sync
    with the voice
- **Animation duration must be <= the step's voiceover duration** — Auto mode
  advances strictly on audio end, with no "wait for the animation to finish"
  fallback. Animation too long -> choose one of three: **write longer voiceover /
  split the step / speed up the animation**. Detailed mechanism in
  [`AUDIO.md`](AUDIO.md)

---

## Completion checklist (mandatory after every chapter; cannot skip)

> ⚠️ **Hard process**: after chapter implementation you **must** complete the
> self-check -> fix -> report three steps. **"Implementation done -> report to
> the user directly" is banned.**
>
> **Execution order** (falling back by capability):
>
> 1. **Prefer Agent Teams**: spin up an independent reviewer agent, pass it this
>    chapter's code path + the "Completion checklist" list in this file, and
>    have it **verify item by item + produce conclusions** (which pass / which
>    fail + evidence).
> 2. **Then subAgent**: if the current agent has no Teams capability but can
>    spawn a subagent, use a subagent for the same flow.
> 3. **Neither**: the current agent verifies **strictly item by item** itself;
>    a quick glance is not allowed to pass.
>
> **After getting the self-check conclusions**: first **fix the code** per the
> failing items, then report to the user "done + self-check conclusions + what
> was changed". **Reporting the raw conclusions without fixing = violation.**

After writing a chapter and clicking through it in the browser, check item by
item:

- [ ] **At least 1~2 CSS / SVG / Canvas / JS visual demos per chapter** — none = go back and add
- [ ] **The dominant action differs between steps** — one animation for the whole chapter = go back and redo
- [ ] Large type, comfortable whitespace, comfortable palette
- [ ] Lists / enumerations revealed one by one, **1 item = 1 step**
- [ ] On-screen information is more than the voiceover script (went back to the source article for details to hang on)
- [ ] No purple-pink gradient / rounded colored borders / emoji / fake data / fake logo
- [ ] Missing assets use placeholders, not fakes
- [ ] **All colors and font families go through tokens** (no hardcoded hex / font names); hero numbers / cards / divider / stage connect to the theme character via primitive classes — missing these two = breaks when swapping themes
- [ ] When delivering the chapter, **proactively tell the user**: "these assets are still missing from this chapter"
- [ ] No small type, no large blocks of plain text (if they appear, must go back and fix)
- [ ] No header or footer in any form; only key content shown (if they appear, must go back and fix)
- [ ] **`npx tsc --noEmit` passes** — if it fails, reporting "done" is banned
- [ ] Chapter code physically isolated: independent CSS class prefix (`.cd-` / `.mg-` / ...), no cross-chapter imports, no shared files outside `chapters.ts` modified
- [ ] **`narrations.ts` exists** and `narrations.length` === the largest N used in `if (step === N)` in the chapter code + 1 (mismatch = Auto-mode recording misaligns)
- [ ] **Each narration's text is semantically consistent** with the matching `script.md` section (key phrases / numbers / quotes all preserved; punctuation and breaks may be tuned for TTS) — the recorded voiceover should be heard by viewers as the same script passage
- [ ] **Each step's visual animation duration <= voiceover duration** (voiceover `word count / 4` ≈ seconds) — exceeding it gets cut off on the spot by Auto mode, jumping to the next step mid-animation

Any unchecked -> go back and fix. **Don't** "leave it to fix later".
