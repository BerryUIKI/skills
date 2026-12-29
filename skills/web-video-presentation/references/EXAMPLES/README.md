# EXAMPLES — complete chapter / subject anchor

> ## ⚠️ This is a **structural sketch**, not a template to copy
>
> These examples are **not for you to copy verbatim**. Their role is to show
> "what a complete chapter roughly looks like, how animation is layered, which
> tokens the CSS uses, what the outline looks like".
>
> **Correct usage flow**:
>
> 1. Go through the five questions in Part 0 of [`../CHAPTER-CRAFT.md`](../CHAPTER-CRAFT.md)
> 2. Only flip to EXAMPLES when truly stuck on "what should my chapter's overall structure be"
> 3. **Keep its "form"** (step-splitting logic, type size relationships, layout
>    principles), **swap the action choice for this project's theme + content**
>
> The reverse — flip to EXAMPLES first and copy one end to end — is the
> homogenization anti-pattern in Part 5 item 8 of
> [`../CHAPTER-CRAFT.md`](../CHAPTER-CRAFT.md) ("whole chapter uses one entrance
> animation") (every user's video looks like N variations of the same template).

Two kinds of reference resources, so the agent has **concrete shapes to refer
to** when writing chapters, without designing from zero.

> **Not required to follow this.** Flip through when stuck; deviate boldly when
> pushing the design.

## Directory

### A. Chapter structure anchors (subject-agnostic)

| Example | Suited for | Files |
|---|---|---|
| [`hook-chapter/`](hook-chapter/) | **Hook opening** — images revealed one by one, then hero takeover | `chapter.tsx` + `chapter.css` |
| [`list-reveal/`](list-reveal/) | **List style** — the voiceover says "three things / N features", 1 step per item | `chapter.tsx` + `chapter.css` |

Each example is a **complete chapter**: **content-driven dominant action** +
necessary accompanying action (**persistent subtle motion not required; use
sparingly per Part 0 principle 7 of**
[`../CHAPTER-CRAFT.md`](../CHAPTER-CRAFT.md)), real assets (not placeholder
cards), strong type contrast, bound to the `newsroom` theme as a demo.

### B. Subject case anchors (subject-related)

| Example | Subject | Files |
|---|---|---|
| [`case-tech-review/`](case-tech-review/) | Tech review / hands-on comparison / benchmark videos | README + outline excerpt |

> The subject case shows **what a real outline looks like** (how article
> supplement fields are filled, how chapter split is decided). When you get a
> need similar to some case's subject, flip to it before writing your own outline.

## How to use

### When stuck writing a chapter

1. See which anchor is **closest in structure** to your chapter (hook vs list vs other)
2. Flip to `README.md` for the example's design thinking + pacing
3. Flip to `chapter.tsx` for the implementation: JSX structure, `step` splitting, components / class names used
4. Flip to `chapter.css` for which keyframes, tokens, and `infinite` persistent
   subtle motion the animation uses, and where it's written
5. When writing your own chapter, **keep the anchor's "form", swap the animation
   choice for this chapter's content + this theme's character**

### When switching themes

Each example's README ends with a "how to switch to other themes" note — usually
you only need to **swap the dominant action's form** (newsroom stamp slam ->
terminal typewriter -> chalk self-drawn); **structure, step split, type size
relationships stay unchanged**.

---

## ⚠️ These two anchors are a "floor", not a "ceiling"

These two examples already introduce stamp slams, stagger, accent red bar — but
they are still **relatively restrained versions**. **You are encouraged to go
bolder, more "video-like"**:

### Advanced moves (combine as you like)

| Dimension | What these two anchors give (floor) | Upgradeable to (no ceiling) |
|---|---|---|
| Background layer | Solid surface | + SVG turbulence filter paper texture drifting diagonally nonstop |
| Dominant action | Mask reveal + stamp slam | + Canvas particles gathering into hero text from off-screen |
| Accompanying action | Accent red bar scaleX | + SVG path stroke-dashoffset self-drawing underline / decoration pattern |
| Persistent subtle motion | Accent glow breathing | + multi-layer particle drift / scanline / ken burns slow push |
| Number hero | Direct display | + JS number count-up (`requestAnimationFrame` + easeOutQuart) |
| Flow / architecture | Text-only column | + SVG path self-drawing flow chart (each line staggered by stroke-dashoffset) |
| Comparison chart | Two text passages | + SVG dual-bar chart self-drawing + difference number count-up |
| Transition | Hard cut at chapter boundary | + clip-path inset horizontal wipe transition |

-> Full toolbox in [`../CHAPTER-CRAFT.md`](../CHAPTER-CRAFT.md) Part 2, "full
visual toolbox" (CSS / SVG / Canvas / JS four layers).

### Practical principle

When writing a chapter, **first implement the floor version matching the
anchor** (pick the dominant action per Part 0 five questions of
[`../CHAPTER-CRAFT.md`](../CHAPTER-CRAFT.md)), run it and confirm the character
is right, **then decide whether to add accompanying action / persistent subtle
motion**.

**Judgment standard**:
- If the dominant action differs enough across steps (PPT warning passes Part 0
  principle 7 self-check of [`../CHAPTER-CRAFT.md`](../CHAPTER-CRAFT.md)) = no
  need to add persistent subtle motion
- If the chapter's dominant action is too uniform = don't remedy by "adding
  persistent subtle motion"; **go to Part 1 five questions of**
  [`../CHAPTER-CRAFT.md`](../CHAPTER-CRAFT.md) **to swap the dominant action** —
  that's the right answer (see Part 5 item 8 "whole chapter uses one entrance
  animation")

## Chapter types not shown in EXAMPLES

- **Number hero** ("+47%" -> "almost twice as fast")
- **Comparison type** (before/after contrast / dual-bar chart)
- **Link card closing**

The visual primitives for these scenes are already covered in
[`../CHAPTER-CRAFT.md`](../CHAPTER-CRAFT.md) Part 3 visual toolbox (CSS / SVG /
Canvas / JS full stack); combine per the anchor's "form".
