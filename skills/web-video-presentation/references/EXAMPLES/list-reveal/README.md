# Anchor: list-reveal (list-style progressive reveal)

> ⚠️ **This is a structural sketch, not a template to copy.** First go through
> the Part 0 five questions of [`../../CHAPTER-CRAFT.md`](../../CHAPTER-CRAFT.md).
> This anchor gives the "structural skeleton of a list-style chapter" (single
> grid N slots + one slot filled per step + positions do not rearrange) — keep
> this **structure**, **swap the action choice for this project's theme +
> content**. Copying it end to end in reverse = the homogenization anti-pattern in
> Part 5 item 8 of [`../../CHAPTER-CRAFT.md`](../../CHAPTER-CRAFT.md) ("whole
> chapter uses one entrance animation").

## Position

When the voiceover says "three things / four reasons / N features", **reveal one
item per step**. The most common chapter type in the middle of a video, **most
easily turned into a PPT** — that's why an anchor is needed.

## Suited scenarios

- "Where is <subject> strong -> three things"
- "Choosing <X> -> four angles"
- "Why I like <X> -> five reasons"
- Any "topic + N parallel sub-items" structure

## Assumed outline.md chapter section (abstract)

```markdown
## 4. <chapter-id> — <topic N things> (N+1 steps)

- **step 1** (~3s) — masthead intro "<N things>"
- **step 2** (~6s) — #1: <title> + <detail extracted from article>
- **step 3** (~6s) — #2: <title>
- ...
- **step N+1** (~6s) — #N: <title>
```

## Key pacing decisions

| step | Visual layout |
|---|---|
| 1 | Center intro big text + numbers 01/02/.../N placeholder (**content not shown**, pure placeholder) |
| 2 | "01" slot filled: title + short description + accent number; the rest still ghost |
| 3 | "02" filled; 01 already active and demoted; the rest still ghost |
| ... | Current slot filled; previous ones demoted; later ones ghost |

## Core implementation of CHAPTER-CRAFT.md Part 0 principle 8

> "The layout doesn't rearrange, only the cell content changes"

The whole chapter has **one grid layout**; the React node positions of the N
slots don't change at all. What changes is each slot's content state (ghost /
active / past). This way:
- Cells don't rearrange -> visually stable
- Each click only changes "one slot" -> the viewer's eye clearly locks onto the newly revealed item

**Anti-pattern**: re-rendering the whole layout on each click -> already-revealed
items also shake / re-enter -> viewers don't know where to look.

## File structure

```
list-reveal/
├── README.md
├── chapter.tsx     ← complete chapter example — bound to the newsroom theme by default
└── chapter.css
```

## Key moves (floor line)

| Dimension | How this anchor implements it |
|---|---|
| Type size | Title 64px / oversized 144px serif |
| Slot state | dashed -> oversized red highlight -> dimmed number (**positions do not rearrange**) |
| Number | hero-num font (large serif number) |
| Dominant action | mask reveal (title) + number slam (accent red) |
| Accompanying action | subtitle stagger 200ms + accent horizontal line scaleX |
| Persistent subtle motion | active slot's number accent glow `infinite` breathing |
| Intro | masthead double rule + serif big text |

> **When writing a new chapter**: copy the structure (single grid N slots, one
> slot filled per step, positions don't rearrange); freely design the dominant
> action form for this chapter's content + this theme's character.

## When switching to other themes

- `bauhaus-bold` -> number swapped to Archivo Black + big color block; hard-cut slam
- `terminal-green` -> number `[01]` `[02]` `[03]` style; typewriter entrance
- `chalk-garden` -> chalk underline hand-drawn + wiggle entrance
- `midnight-press` -> number blur clear slow sharpening + warm orange glow slow breathing

**Structure unchanged**: N+1 steps, single grid N slots, one slot filled per step.

## Want a concrete subject application

- What a tech review / hands-on comparison video looks like with this anchor ->
  the `## 2. why-strong` chapter in
  [`../case-tech-review/outline-snippet.md`](../case-tech-review/outline-snippet.md)
