# Article -> voiceover script style guide

Convert a formal article into a voiceover script that "doesn't sound awkward
when read aloud", defaulting to **Bilibili style**. Other platform style variants
are at the end.

> **Three bottom lines** (fail any one and rewrite the whole script):
>
> 1. **Information retention >= 60%** (see next section) — the voiceover script
>    is "rephrasing", not "summarizing". Cutting redundancy / decoration is
>    fine; cutting facts / data / cases / argument chains is not.
> 2. **Remove the AI tell** — even when sentences are short, colloquial, and
>    second-person, an AI cadence (fake empathy / fake depth / self-promotion /
>    universal templates / piled-up parallelism) still sounds machine-made the
>    moment it's read aloud. **Voiceover fears the AI tell more than writing does.**
> 3. **Keep the source language** — unless the user explicitly asks for
>    translation, `script.md` must keep the main language of the user's input.
>    An English article gets an English voiceover script; a Chinese article gets a
>    Chinese one; in mixed Chinese-English text, keep the original terms, quotes,
>    product names, code, and proper nouns. "Bilibili style / YouTube style /
>    colloquial" only adjusts pacing, structure, and naturalness of expression;
>    **it does not change the language**.
>
> The 8 principles cover **form**; the "five types of AI tell" cover **voice**.
> Both rest on the highest constraint of "information retention".

---

## Highest principle: information retention >= 60% (no more than 40% cut)

> This **takes priority over** all 8 principles below and the five AI-tell
> types. First make sure nothing is lost, then tune form / voice.

**Judgment standard**:

- `len(script.md) / len(article.md) >= 0.6` (Chinese counted by character;
  code blocks / Markdown markup / quote sources are not counted)
- Key facts (numbers / names / dates / claims) **match one by one**; no whole
  passage may disappear
- The article's **argument chain** (premise -> conclusion / cause-effect /
  contrast) must be kept; wording may change but steps may not be skipped

**Allowed to compress heavily**: boilerplate openings / repeated summaries /
academic buildup / full bibliographic format of citations / polite closings.

**Forbidden to compress**:

- Key data and numbers (even if "translated into a feeling", keep the original
  number itself as a side note)
- Concrete cases / examples / stories
- Intermediate steps in multi-step arguments
- Counterarguments / limitations / edge cases (most easily cut off in one
  sweep by AI)

**If the source really is too long** (e.g. a 5000+ char article for a 3-minute
video) -> don't force it in by compression; **tell the user**: "the source is X
chars; at 60% retention you need at least ~Y minutes of video, either extend the
video or split it into multiple episodes." **Don't** cut it down to 30% on your
own and pretend it's done.

---

## 8 principles of Bilibili style (form level)

### 1. Colloquial: replace every formal expression with a sentence that sounds natural spoken aloud

| Formal | Voiceover |
|---|---|
| In conclusion | So you see |
| Has extraordinary significance | This thing really matters |
| Shows significant improvement in ... | Got clearly stronger at ... |
| This tool aims to | This thing is for |
| In my view | I think |
| As can be seen | See? That's why |
| In contrast | Conversely |
| According to relevant sources | I looked it up |
| For details please refer to | Go look up the details yourself |

Judgment standard: **say it out loud; would you feel "this person is putting on
airs"?** If yes, change it.

### 2. Short sentences: <= 20 chars per sentence

Split long sentences into short ones; prefer commas over compound clauses.

| Original | Rewrite |
|---|---|
| "Although it has improved significantly in text rendering, it still makes mistakes in some complex scenarios." | "Text rendering is genuinely better. But in complex scenarios it still slips up." |
| "Our comparison tests found this model clearly beats the previous generation at instruction following." | "I ran a set of comparison tests. On instruction following it's way ahead of the last generation." |

The speaker won't run out of breath. Neither will the person watching the screen.

### 3. Second person: use "you / we" often, "user / reader" rarely

| Original | Rewrite |
|---|---|
| Users can achieve this through the interface | You just call this one interface |
| The reader will find | You'll find |
| Developers should note | Be careful when you write it |
| This article introduces | Let's take a look |

Make the person in front of the screen feel **you're talking to them**, not
reading a bulletin.

### 4. Opening hook (cold open)

The first sentence must **grab people**. Three generic hooks:

- **Suspense**: "Is this real?" / "Guess what" / "I thought it was a bug, but then..."
- **Contrast**: "This used to take 3 hours, now it's 30 seconds." / "Last week everyone was raving about it, today it flopped."
- **Benefit**: "After this one, you save the money on the plugin." / "Learn this move and you'll never be picked on in meetings again."

**Banned** (the first two feel like a PPT, the last two are fake AI empathy):

- ❌ Self-introduction openings like "Hi everyone, today we'll talk about"
- ❌ PPT-title feel like "In this video we'll explore"
- ❌ Preamble buildup like "Before we start, let's first go over the background"
- ❌ Fake-empathy hook like "I know you've been torn up about X lately / don't you feel the same way"
- ❌ Self-weighting hook like "What I'm about to say might flip your worldview"

The hook must hit the viewer in the face **within 3 seconds**. Whether you're
close to them is judged after they listen, not announced the moment you open
your mouth.

### 5. Rhythm pauses: separate each complete idea with `---`

Each time you finish one focused idea = one step boundary = one `---`. One idea
per line, no stacking.

```markdown
So honestly, this thing is just wild.

---

For example, the other day I asked it to draw a poster, and it came out in three seconds.

---

But you know what's most outrageous? Even the Chinese characters in it were correct.
```

The content between `---` is one step in the later `outline.md`.

### 6. Translate numbers into feelings

Viewers **zone out** at specific percentages and big numbers. Unless the number
itself is the core content (e.g. "up 20x" as the shock point), translate it into
a feeling.

| Original | Rewrite |
|---|---|
| Accuracy up 47% | Almost twice as fast |
| Covers 120 countries / regions | Pretty much everywhere in the world |
| User count passed 120 million | It's already a household app now |
| Inference speed 3.4x faster | Way quicker than before; no waiting |

Exception: keep and emphasize **core shock numbers** ("100x difference before
and after", "3 seconds vs 3 hours").

### 7. No stacking structural words / no universal templates

The moment the voiceover piles on "first / next / finally" or "basically /
essentially / the underlying logic", the machine feel leaks straight out.

**Banned** (structural words):

- ❌ "First / Next / Finally"
- ❌ "Next, let's look at these three points"
- ❌ "To sum up, in this video we talked about this and that"
- ❌ "Now let's move to the second part"

**Banned** (universal templates, high-frequency AI fingerprint — see AI tell
type 4):

- ❌ "Basically ..." / "Essentially ..." / "The underlying logic is ..."
- ❌ "In one sentence ..." / "All in all ..." / "In other words ..."

**Approach**: fold these words into a natural transition, **or cut them
directly**.

- "First, text rendering" -> "First off, text rendering"
- "Next, the second point" -> "One more"
- "To sum up" -> "So you see"
- "Basically it's X" -> "It's X"
- "One sentence: Y" -> just say Y

Viewers don't need to know how many sections your video has. **Structural feel
comes from content rhythm, not from instructions.**

### 8. Concrete examples first

**Abstract** makes people zone out; **concrete** makes them sit up.

| Abstract | Concrete |
|---|---|
| It has strong capabilities | Give it a photo of a cat, ask it to go cyberpunk, it's out in 3 seconds |
| Superior performance | It runs on my 5-year-old old laptop |
| Good user experience | My mom used it for the first time, got the hang of it in 5 minutes |
| Wide application scenarios | Posters, PPTs, memes, PR sets — it can do it all |

**Rule for examples: start from "I".** "I ran a test", "I asked it to draw",
"my old laptop" are 100x warmer than "users can", "in general".

---

## Removing the AI tell: five cadence types that must be cleaned (voice level)

Doing the form right != no AI tell. The five below are the most stable
"fingerprints" of AI-written voiceover. **After writing once, do a dedicated
sweep and cut them one by one.**

> The only judgment standard: **would a real person say this out loud?** If not,
> change it.

### 1. Fake empathy: opening with "I understand you"

AI loves doing a round of emotional massage at the start before getting to the
point. But acting close the moment the voiceover opens = oily; viewers don't
know you yet, and you announce "I get you" — it sounds more like a salesperson.

❌ Typical patterns:

- "I know you've been torn up about X lately"
- "Don't you feel the same way"
- "Today's video is for those who have been ..."
- "I understand how you feel"
- "Your feelings are being seen"

✓ How to fix: lead with a fact / hook directly (see principle 4). Whether you're
close is judged after the viewer listens, not announced the moment you open your
mouth. If the source really needs empathy, express it in a concrete,
information-bearing way — "I fell into this pit too" is ten times more real than
"I get how you feel".

### 2. Fake depth: packaging a plain opinion with "precisely / on the contrary / precisely because"

AI is good at using transition words to manufacture an "aha" feeling. But look
closely: remove these words, the meaning is the same, even clearer.

❌ Typical patterns:

- "You think it's strong because the model is big, but on the contrary ..."
- "This is actually what makes it truly scary"
- "Precisely because it's simple enough, that's why ..."
- "You're exactly right"
- "It's not because X, it's because you're too Y"

✓ How to fix: drop the transition packaging and say the conclusion directly.
**Self-check method**: after removing the "precisely / on the contrary /
because", did the meaning change? If not, cut it. If the opinion gets plain
after removal — **it was plain to begin with**; cut it and add content, don't
prop it up with rhetoric.

### 3. Self-promotion: weighting yourself before the main point

AI likes clearing its throat before the key point, making viewers feel "what's
coming next is especially important". This is **more jarring in voiceover** —
the viewer is being sold time.

❌ Typical patterns:

- "I have to say this very seriously"
- "I need to expand on this"
- "What I'm about to say might flip your worldview"
- "You have to listen to this part to the end"
- "I'll say something that might calm you down a bit"
- "No dodging, no hiding, no skirting, no running away — today we'll get X fully on the table"

✓ How to fix: **say it directly**. A good opinion doesn't need preheating.
Worried viewers will swipe away — keep them with rhythm (short sentences +
hook), not with "weighting".

### 4. Universal templates: catchphrases that sound AI-written at once

These are fingerprints of AI-generated voiceover, frequent enough that viewers
can guess the next line with their eyes closed.

| Position | ❌ AI template | ✓ Voiceover version |
|---|---|---|
| Opening | "Basically ..." / "Essentially ..." / "The underlying logic is ..." | Say "It's X" directly |
| Transition | "In one sentence ..." / "In other words ..." / "All in all ..." | Say the line directly, don't preview it |
| Packaging | "In a certain sense" / "To some degree" | Cut it; it's meaningless |
| Ending | "That's all for this episode" / "Hope it helps" / "Thanks for watching" | Concrete CTA: "link pinned in comments" / "see you next time" |
| Interaction | "Want me to keep going on X?" / "Tell me in the comments" | Give a concrete action: "search X on GitHub" / "comment which pit you fell into" |

> **Note**: this overlaps with principle 7 "no stacking structural words" —
> principle 7 warns at the form layer, here at the voice layer; **both layers
> must pass**.

### 5. Piled-up parallelism: three sentences in a row with the same structure

AI writing Chinese has an obsessive-compulsive neatness. **Voiceover fears
parallelism more than writing does** — read three short sentences of the same
structure and the viewer's brain shuts off.

**Judgment standard**: >= 3 short sentences in a row with the same structure,
and the meaning stays the same after removing a few.

❌ Examples:

- "No dodging, no hiding, no skirting, no running away"
- "It draws, writes, makes posters, makes PPTs"
- "Your pain I understand, your tiredness I see, your effort I remember"
- "Efficient, precise, powerful"

✓ How to fix: keep the one or two with the most information, cut the rest; or
replace with one concrete example.

- "It draws, writes, makes posters, makes PPTs" ->
  "It draws — and the cyberpunk version of that cat photo you sent yesterday? It did that."

> Real speakers don't chase couplets in every paragraph. Roughness is allowed;
> let transition sentences just transition.

---

## A few details **not to do**

- ❌ **emoji**: unless the user explicitly asks, no emoji in the voiceover
  script. Emoji is text bullet comment, not speech
- ❌ **Parenthetical asides**: "This model (a transformer-based architecture)
  is great" — the words in parentheses can't be spoken; either fold them into
  the body or delete them
- ❌ **Book-title marks / quotes**: "The XX Report says, XX" -> rewrite to
  "I saw a report that says"
- ❌ **"Hahaha" and other verbal tics piled up**: once in a while works; one per
  paragraph becomes a seizure
- ❌ **Overdone internet memes**: memes have a half-year shelf life; they're
  awkward after that. Unless the topic itself is internet memes

---

## Platform style variants

If the user specifies another platform, adjust per the table below (the "five
AI tell types" apply to all platforms):

| Platform | Tone baseline | Sentence length | Hook rhythm | Information density |
|---|---|---|---|---|
| **Bilibili** (default) | Easygoing, has jokes, fast pace | <= 20 chars | 3-second hook | Medium (5 sec/idea) |
| **Douyin / WeChat Channels** | More rousing, shorter, more punchy | <= 12 chars | 1-second hook | High (3 sec/idea) |
| **YouTube long-form** | Calm, detailed, allows buildup | <= 30 chars | 30-second buildup OK | Low (10 sec/idea) |
| **Zhihu Video** | A bit more rigorous, logical feel | <= 25 chars | 5 seconds of background OK | Medium (5~7 sec/idea) |
| **Xiaohongshu** | Girlfriend-sharing feel, emotional | <= 15 chars | Get to the conclusion directly | Medium (5 sec/idea) |

> **Xiaohongshu girlfriend feel != fake empathy.** "Girls, listen up, this one
> was really a dud" is girlfriend feel (concrete + emotional); "I know you've
> been torn up lately" is AI fake empathy (vague + acting close on arrival). The
> difference is **whether there's a concrete scene**.

## Topic-type fine-tuning

Different topic types have different tone baselines:

- **Tech / tutorial**: can be a bit more "composed", but still colloquial. Use
  "let's try it" more than "suppose we ..."
- **Review / comparison**: must be willing to speak up. "This one doesn't
  work", "that one is overhyped". A neutral review puts people to sleep — but
  **speaking up != self-promotion**. "I used it for a week, it doesn't work"
  is speaking up; "I have to say seriously it doesn't work" is self-promotion
- **News / briefing**: fast pace, hard punchlines. The first opening line must
  give the most explosive point
- **Product / marketing**: avoid bragging. Don't say "perfect", "revolutionary";
  say "I used it for a week, it's genuinely handy"
- **Culture / history / popular science**: can slow the pace, open often with
  "imagine for a second"

---

## What to do after writing

### 1. Save + split beats

Save to `script.md`; keep the source as `article.md`. Any passage >= 5
sentences not split with `---`? Split it — `---` are the later step boundaries;
splitting more is better than less (merging steps is easier than splitting them).

> ⚠️ **Self-check is a hard process**: after writing `script.md`, the three-layer
> self-check below (form / voice / read aloud) **must** all be completed ->
> revise -> continue. **Going straight to the "produce outline" step after
> writing is banned.**
>
> **Execution order** (falling back by capability):
>
> 1. **Prefer Agent Teams**: spin up an independent reviewer agent, pass it
>    `script.md` + this section's three-layer checklist, and have it **verify
>    item by item + produce conclusions** (which fail + evidence + rewrite
>    suggestions).
> 2. **Then subAgent**: if the current agent has no Teams but can spawn a
>    subagent, use a subagent for the same flow.
> 3. **Neither**: verify yourself **strictly item by item**, especially the
>    "read aloud" layer must be followed literally.
>
> After getting the conclusions, **first revise the script per the failing
> items, then produce the outline**.

### 2. Form-layer self-check (8 principles)

- [ ] **Information retention >= 60%** (**highest priority**; fail and rewrite the whole script) — compute the ratio with `wc -m script.md` / `wc -m article.md`; check key numbers / cases / argument chain against the source one by one; no whole passage may disappear
- [ ] No emoji / original book-title marks / parenthetical asides / "per report XX shows" citation formats (can't be read aloud)
- [ ] Every sentence <= 20 chars (Bilibili baseline)?
- [ ] Second person?
- [ ] 3-second opening hook?
- [ ] Numbers translated into feelings? (**core shock numbers must keep original values**)
- [ ] No "first / next / finally" structural words?
- [ ] All concrete examples, not abstract descriptions?

### 3. Voice-layer self-check (five AI tell types) — **most important**

Sweep once item by item; **any one failing goes back to revise**:

- [ ] Does the text still have high-frequency AI words such as "basically / essentially / underlying logic / precisely / on the contrary / precisely because / all in all / to some degree"?
- [ ] Is the opening line a hook, **not** "I know you / don't you feel the same" fake empathy?
- [ ] Any **self-weighting** such as "I have to say seriously / I need to expand on this / it might flip your worldview / you must hear this part"?
- [ ] Any **parallelism** of >= 3 sentences in the same structure? Does the third one already annoy you when read?
- [ ] Is the ending a concrete CTA, **not** "hope it helps / that's all for this episode / thanks for watching" boilerplate?
- [ ] Any sentence packaged with "precisely / on the contrary / because"? **Does the meaning change after removing these words?** If not, cut them.

### 4. Read-aloud test (ultimate standard)

Pick 3 passages at random and read them aloud — don't read silently in your
head; **actually open your mouth**.

- The line where you feel "I can't say this" -> that line has the AI tell
- The line where you want to skip ahead -> that passage is parallelism / self-promotion
- The line where you want to laugh out loud (not because the content is funny,
  but because it's oily) -> that line is fake empathy

**Revise, then read again. Until all three passages read naturally.**

### 5. Produce the outline in the same working session

After `script.md` is saved + self-check passes, **don't stop and wait for the
user** — per [`OUTLINE-FORMAT.md`](OUTLINE-FORMAT.md), continue producing
`outline.md` in **the same thinking pass** (chapter split + per-step on-screen
content + chapter-level information pool), then enter Checkpoint Plan for the
user to align on 5 items in one pass (script / outline / theme / assets /
development mode).

> **Process change reminder**: the old flow split script / outline into two
> checkpoints; the new version merges them into one (see SKILL.md "Phase 1.2
> one-pass production"). The reason: after the outline no longer writes
> animation, its only dependencies are "split the script into beats + extract
> the information pool from the article", so it can be done together with the
> script.

---

> **Core reminder**: removing the AI tell is not lowering quality. Swap "AI
> reciting" for "person chatting"; the information is all there, the cadence is
> all changed. If the content gets dumb after the swap — **it was dumb to begin
> with**, not the fault of removing the AI tell; it's time to add content.
