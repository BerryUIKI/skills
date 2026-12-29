# Anchor: hook-chapter (hook opening)

> ⚠️ **This is a structural sketch, not a template to copy.** First go through
> the Part 0 five questions of [`../../CHAPTER-CRAFT.md`](../../CHAPTER-CRAFT.md).
> This anchor gives the "structural skeleton of a hook opening" — you keep its
> step-splitting logic, type size relationships, layout principles, **swap the
> action choice for this project's theme + content**. Copying it end to end in
> reverse = the homogenization anti-pattern in Part 5 item 8 of
> [`../../CHAPTER-CRAFT.md`](../../CHAPTER-CRAFT.md) ("whole chapter uses one
> entrance animation").

## Position

The most common chapter type for a video opening: **throw N suspicious images /
counterexamples / screenshots -> introduce the topic -> cut to a big-text hero
takeover**.

## Suited scenarios

- Suspense opening: first throw 3~4 images that make people doubt / confused, then reveal the cause
- "Today let's talk about X's few flop moments": see the flops first, then cut to the topic
- Product launch "problem-feel" opening: see the pain-point screenshots first, then reveal the new feature

## Assumed outline.md chapter section (abstract)

```markdown
## 2. hook — <chapter title> (6 steps)

- **step 1** (~4s) — N suspicious image placeholders (dashed ghost cards)
- **step 2** (~5s) — #1 revealed: <counterexample 1 description> (owning the visual)
- **step 3** (~5s) — #2 revealed: <counterexample 2 description> (owning the visual)
- **step 4** (~5s) — #3 revealed: <counterexample 3 description> (owning the visual)
- **step 5** (~4s) — three images shrink into the side bar at once, <big topic text> takeover in the middle
- **step 6** (~3s) — cut to the next hook (struck through by a brush)
```

## Key pacing decisions

| step | Pacing intent | Visual |
|---|---|---|
| 1 | Throw suspense — N unknowns | Dashed ghost cards, one per third of the screen |
| 2-N | **Each image owns the visual** — the point isn't "filling a count"; it's making viewers stare at each image wondering "is this real?" | Large image occupies ~70% of the screen, small text beside notes the image source |
| N+1 | Takeover — reveal the topic | Three shrink to left mini cards, oversized text in the middle |
| Last | Hook close | Brush strikes out the old concept, leads to the next chapter |

## Why 2-N can't stagger up at once

The voiceover **reads them out one by one** — must be 1 item = 1 step
([CHAPTER-CRAFT.md Part 0 principle 8](../../CHAPTER-CRAFT.md#progressive-reveal-never-show-everything-at-once)).
Staggering up at once = viewers glance and finish, while the presenter is still
reading the first one = PPT intuition.

## File structure

```
hook-chapter/
├── README.md       ← this file
├── chapter.tsx     ← complete chapter example — bound to the newsroom theme by default
└── chapter.css
```

## Key moves (floor line)

| Dimension | How this anchor implements it |
|---|---|
| Assets | `<img src="/hook/<asset>.png" />` real screenshots |
| Type size | hero = 144px serif (`var(--t-display-1)`) |
| Dominant action | brush-stroke + stamp slam (newsroom character) |
| Accompanying action | accent red bar scaleX + subtitle stagger 200ms |
| Persistent subtle motion | accent red bar glow `infinite` breathing; image ken burns slow push |
| Card style | drop-shadow + slight 1deg rotation |
| Takeover | three images shrink in + hero oversized text bursts out + accent red bar runs through |

> **When writing a new chapter**: copy the structure and type size
> relationships; freely design the animation form for this chapter's content +
> this theme's character. **Persistent subtle motion hung on demand**, not
> required — see the "Avoid the AI tell" section of
> [`../../CHAPTER-CRAFT.md`](../../CHAPTER-CRAFT.md) about the anti-pattern of
> "every step hangs ken burns / persistent flicker".

## When switching to other themes

- `bauhaus-bold` -> brush strike swapped for hard-cut big color block; hero font swapped to Archivo Black
- `terminal-green` -> three images swapped for "FILE_001/002/003" placeholder boxes; hero uses typewriter
- `chalk-garden` -> chalk-feel dashed line + slow wiggle entrance
- `midnight-press` -> blur clear slow-take entrance + ken burns + scanline;
  takeover changed to "main title blur sharpening + warm orange glow breathing"

**Structure (N+2 steps, solo rhythm, takeover, close) stays unchanged.**

## Want a concrete subject application

- What a tech review / hands-on comparison video looks like with this anchor
  opening -> [`../case-tech-review/`](../case-tech-review/)
