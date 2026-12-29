# Case: tech review

A hands-on comparison article about an AI / tool / product -> a real case of a
7-chapter, 36-step, 6-minute-30-second video.

> ## ⚠️ This is a structural sketch / historical case, not a template to copy
>
> The role of this directory is to let the agent see: "**how review-style
> chapters are split, how the information pool is extracted, how chapter length
> is set**". **The specific animation descriptions it contains** (such as "slow
> blur clear 1.5s ease-out / typewriter 80~100ms per char") **belong to the
> historical version** — the new outline **no longer writes animation / duration**
> (see [`../../OUTLINE-FORMAT.md`](../../OUTLINE-FORMAT.md)). When writing a new
> outline, only write "on-screen content + relation-name prefix + chapter-level
> information pool"; the animation choice is left to the chapter implementation
> phase per Part 0 five questions of
> [`../../CHAPTER-CRAFT.md`](../../CHAPTER-CRAFT.md).
>
> **What you should learn from this case**:
> 1. How review style splits into 7 chapters (hook -> strengths -> scenarios -> advanced -> close)
> 2. How chapter length is set (4~6 steps per chapter to prevent fatigue)
> 3. How the dual-source principle lands (hero from script / data corner tags from article)
>
> **What you should NOT learn**: animation choice, CSS implementation, duration
> values (these have been delegated to the chapter phase).

## Suited scenarios

- Hands-on experience article for an AI model / product / tool
- Multi-product comparison (A vs B vs C)
- Benchmark / benchmark score / user-vote data-driven content
- "Where it's strong / how to use it / how to use it well" structures

## Key decisions

| Dimension | This case's choice | General takeaway |
|---|---|---|
| Theme | `midnight-press` (cinematic slow take, blur clear, warm orange accent, scanline) | Review style suits a "restrained, weighty" dark tone; avoid playful / candy colors |
| Chapter split | 7 chapters: opening suspense / where it's strong / where it can be used / how to use it well / Skill intro / Skill mode / close | Standard review structure: hook -> strengths -> scenarios -> advanced -> close |
| Chapter length | 4~6 steps per chapter | Review content is information-dense; no more than 6 steps per chapter to prevent viewer fatigue |
| Dual-source application | Hero slogan from script; on-screen density (specific scores / vote counts / timestamps) from article | Review articles have a lot of data — hang it out with mono cues / corner tags / data overlays |
| Animation style | Slow blur clear / typewriter / ken burns slow push | midnight-press dark print character; chapters freely design by theme character at implementation |

## Files

- [`outline-snippet.md`](outline-snippet.md) — complete excerpt of the first 2
  chapters (5 + 5 steps), showing how the dual-source principle lands in the outline

> The full 7-chapter outline lives in the specific project that calls this Skill
> (`gpt-image2-video/outline.md`), not in the Skill repo — to avoid the Skill
> spec being polluted by any single project's content.

## Scenarios not in this case

Review style **usually doesn't need**:
- Slow-pace long takes (only cinematic openings / travel vlogs need them)
- Handwritten warm feel (education / parenting / recipes need them)
- Lots of illustration (design drafts / craft goods need them)

-> Pick another case anchor or design freely.
