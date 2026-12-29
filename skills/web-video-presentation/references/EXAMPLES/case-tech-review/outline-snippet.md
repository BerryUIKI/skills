# Outline excerpt · tech review case

> **Excerpt**: first 2 chapters (10 steps), showing the outline's shape in a
> tech-review subject. The full version, 7 chapters 36 steps, lives in the
> specific project that calls this Skill, not in the spec.

> **Theme**: `midnight-press` (cinematic slow take, blur clear, warm orange
> accent, scanline; restrained and weighty. **Banned**: slam shake / spring /
> emoji)
>
> **Total duration**: about 6 min 30 sec

---

## 1. coldopen — opening suspense (5 steps · ~30s)

- **step 1** (~5s) — dark opening distant particle cloud + hook subtitle "I
  scrolled past an image and froze for three seconds"
  · Animation: screen slow fades from pure black to dark warm base (1.5s ease-out) -> distant light-dust particle cloud drifts in slowly (1.0s stagger) -> subtitle mono typewriter types out char by char (100ms per char); persistent subtle motion: particle cloud drifts on nonstop Brownian motion + warm orange vignette glow breathing slowly on a 6s cycle + ken burns slow push
  · Means: CSS background slow fade + Canvas particle cloud slow drift + JS typewriter + filter: drop-shadow warm orange breathing + transform: scale nonstop ken burns

- **step 2** (~7s) — leaderboard slow-take depth-of-field focus + main score hero number blur clear rising
  · Animation: screenshot slow-take depth focus from blur(12px) + scale(1.05) (1.5s ease-out) -> main score slowly sharpens from blur(20px) (1.2s, 400ms stagger) -> crown SVG slowly mask reveals along the number's outer ring (1.5s); persistent subtle motion: main score warm orange glow breathing on 5s cycle + ken burns slow push
  · Means: filter: blur reversal + transform scale slow push + clip-path mask reveal along path + filter: drop-shadow breathing
  · Article supplement: main score (from article §1, specific number) + review window ("X month N day ~ Y day") + vote count (mono cue corner tag) — the voiceover only says "changed the top spot"; the screen hangs "how far ahead / how many votes"
  · **step 3** (~6s) — #2 comparison bar + "+gap score" slow rise and sharpening
  · Animation: first bar mask reveals slowly left-to-right to 100% (1.2s ease-out) -> second bar mask reveals same direction but only to ~70% (600ms stagger) -> gap score in the middle empty area slowly sharpens in from blur(15px) (staggered); persistent subtle motion: gap area warm orange glow slow breathing + accent horizontal line extending nonstop on 8s easing + faint scanline overlay slow drift
  · Means: clip-path inset slow reveal + filter: blur reversal + linear-gradient warm glow + linear-gradient scanline nonstop
  · Article supplement: #2 specific name (article §1) + gap score (specific number vs vague "much lower") + trend note ("first reversal in N weeks")

- **step 4** (~6s) — official quoted line pull-quote slow-take entrance (cinematic citation)
  · Animation: two huge quote-mark SVGs slowly sharpen in from opacity 0 + blur(15px) (1.0s, 200ms stagger, **no slam**) -> citation text mono typewriter char by char (80ms per char) -> signature slowly blur clear rises (0.8s); persistent subtle motion: quote marks warm orange slow glow breathing + lens ken burns slow push
  · Means: filter: blur reversal sharpening + JS typewriter + transform translateY slow push + filter: drop-shadow breathing
  · Article supplement: direct quoted line (from article §1, 1~2 sentences) + signature source ("— Source.AI") — the citation is the "authority endorsement" the voiceover omits entirely from the article

- **step 5** (~5s) — presenter intro + 4-item preview quick overview
  · Animation: first line self-intro blur clear slow entrance (1.2s ease-out) -> 4 placeholder cards focus in stagger from blur(15px) slowly (250ms stagger each, 1.0s slow take each), card interior mono numbers 01/02/03/04 + keywords; persistent subtle motion: each card warm orange edge line slow glow breathing (400ms stagger) + distant particles drifting nonstop
  · Means: filter: blur reversal + opacity slow fade + transform scale slow push + filter: drop-shadow multi-instance staggered breathing
  · Article supplement: keywords for the 4 items (from article chapter titles, simplified)

Voiceover excerpt:
> I scrolled past an image and froze for three seconds ... today I'll lay out four things clearly.

---

## 2. why-strong — where it's strong (5 steps · ~80s)

- **step 1** (~6s) — hero "where it's strong · four directions" + 4 ghost placeholder cards
  · Animation: hero characters overall slow-take depth focus from blur(20px) + opacity 0 (1.5s ease-out) -> below, warm orange long line extends slowly from center to both sides (0.8s) -> 4 ghost cards appear in sync from blur slow take (held at opacity 0.3 placeholder state); persistent subtle motion: warm orange underline 8s cycle slow glow pulse + ghost cards warm dark edge slow blink
  · Means: filter: blur reversal + transform scaleX slow extension + opacity stepped fill + filter: drop-shadow nonstop breathing
  · Article supplement: keywords for each of the 4 directions (mono cue tag, "01 X / 02 Y / 03 Z / 04 W")

- **step 2** (~16s) — #1/4 item filled in + large image slow-take takeover
  · Animation: card 1 slowly mask-fills in from ghost state (0.8s warm dark base + edge line glow lights up) -> center hero large image slow-take depth focus from blur(15px) (1.5s ease-out) -> mono cue tag slow blur clear entrance from dark corner (0.8s) -> subtitle typewriter char by char (80ms per char); persistent subtle motion: warm orange accent highlight bar nonstop breathing + large image ken burns slow push (0.5% scale, 12s cycle) + scanline slow drift
  · Means: filter: blur reversal + clip-path slow reveal + JS typewriter + transform scale nonstop ken burns + linear-gradient scanline nonstop
  · Article supplement: this item's specific performance (extract 1~2 data points / case tag from article §2) — the voiceover only says "it's strong at X"; the screen hangs "specifically strong by N% / beats M / review score K"

- **step 3** (~16s) — #2/4 item filled in + list/demo
  · Animation: card 2 slowly mask-fills (0.8s) -> mono cue tag blur clear slow entrance (0.8s) -> 4 rows of specifics typewriter line by line (0.8s per row, 350ms stagger) -> at each row's end, mono cursor blinks then a warm orange checkmark SVG path stroke slowly draws; persistent subtle motion: mono cursor blinks nonstop (800ms blink) + scanline slow drift
  · Means: JS typewriter + opacity blink cursor + SVG path stroke-dashoffset slow draw + linear-gradient scanline overlay nonstop
  · Article supplement: specific content of the 4 rows (from the sub-list in article §2 paragraph N) — the voiceover only says "good instruction following"; the screen types out row by row the 4 specific dimensions the article lists: "where the subject goes / how the background is composed / ..."

- **step 4** (~16s) — #3/4 item filled in + before/after slow-take comparison + nonstop cross-fade
- **step 5** (~16s) — #4/4 item filled in + multi-parameter preview + redacted note

Voiceover excerpt:
> Hands-on, it's strong in four directions ...

---

> **Observation**: every step's screen achieves "the voiceover says one thing,
> the screen hangs several things". For example step 2's voiceover is just "the
> first item is strong", while the screen presents at the same time: this item's
> keyword / large image instance / specific data point / subtitle supplement —
> this is the concrete landing of the dual-source principle.
