---
name: gpt-image-2
description: Image generation / editing skill for GPT Image 2. Usable in three environments: (A) Garden local mode, which generates images directly through an OpenAI-compatible API and saves them to disk; (B) Host-Native mode, which treats this Skill as a prompt engineering guide and hands the rendered prompt to the host Agent's built-in image tool for generation; (C) Advisor mode, which falls back to a high-quality prompt advisor when the host has no image tool. Covers 18 major categories and 80+ structured templates, spanning posters, UI, product visuals, infographics, academic figures, technical architecture diagrams, comics, avatars, process boards, cinematic storyboards, IP merchandise, and editing workflows.
---

# GPT Image 2

This is a focused skill for GPT Image 2. It works in all three runtime environments, but behaves quite differently between them. **The very first step is to determine the current operating mode.**

It handles only two kinds of image tasks:

- Generate an image: `POST /images/generations`
- Edit an image: `POST /images/edits`

This file covers: operating modes, skill structure, environment variables, saving / naming rules, template index, and mode-aware workflow. All detailed templates live in `references/`, organized in layers:

- Level 1: category directories
- Level 2: per-template Markdown files

## Operating modes (required reading; determine this before doing anything)

This Skill ships a lightweight detection script. Run it once, then decide how to proceed based on the result:

```bash
node skills/gpt-image-2/scripts/check-mode.js
# To get structured output for a higher-level program:
node skills/gpt-image-2/scripts/check-mode.js --json
```

The output reports `mode = A` / `A?` / `B-or-C` along with `recommendation`. The three modes are defined below:

### Mode A · Garden local image generation

**Trigger condition**: the environment variable `ENABLE_GARDEN_IMAGEGEN` is truthy (`1` / `true` / `yes` / `on`) **and** `OPENAI_API_KEY` is present.

**Behavior**: run the full end-to-end flow "choose template -> write prompt -> call script -> save generated image to disk".

- Use `scripts/generate.js` for text-to-image and `scripts/edit.js` for editing an existing image.
- Prompts are saved by default to `garden-gpt-image-2/prompt/`, and images to `garden-gpt-image-2/image/`.
- This is the strongest mode: you are the "owner" of the image tool.

### Mode B · Host-Native delegation to the host image tool

**Trigger condition**: Garden is not enabled (`ENABLE_GARDEN_IMAGEGEN` unset / falsy), but **the current host Agent has a built-in image generation tool or image MCP**.

**Typical recognition signals** (you should self-check):

- Your toolset exposes something named `image_generation` / `imagegen` / `dalle` / `nano_banana` / `mcp__*image*` / `make_image`, or similar
- The user invokes this Skill inside a client that supports native image generation, such as ChatGPT / Codex / Gemini / Cursor
- The user explicitly says "use your own tool to generate the image"

**Behavior**: this Skill **degrades into a prompt engineering guide** —

1. Still follow the flow "choose template -> fill fields -> render the final prompt".
2. **Do not call `node scripts/generate.js`** (there is no API key; it will fail).
3. Call the host's built-in image tool directly, passing the rendered prompt as input.
4. If the user wishes, you may save the prompt file to `garden-gpt-image-2/prompt/`, but where the image goes is up to the host; this is not enforced.

### Mode C · Advisor pure prompt consultant

**Trigger condition**: Garden is not enabled, **and** the host Agent also has no image generation tool.

**Behavior**: this Skill degrades into a "high-quality prompt writing consultant" —

1. Follow the "choose template -> fill fields -> render the final prompt" flow; ask the user when information is missing.
2. **Print the final prompt directly to the user** + save a copy to `garden-gpt-image-2/prompt/<task-slug>-<timestamp>.md`.
3. Attach a short "how to use" suggestion (e.g., paste into ChatGPT / Midjourney / DALL·E / Sora / Nano Banana, your own backend, or a third-party GPT Image 2 gateway).
4. **Do not pretend an image was generated successfully.** Tell the user clearly: "A reusable high-quality prompt has been generated; please run it through your own image tool."

### Mode decision table

| Condition | Mode | Call a script? | Save prompt to disk? | Save image to disk? |
|---|---|---|---|---|
| `ENABLE_GARDEN_IMAGEGEN=1` + key present | **A** | ✅ `generate.js` / `edit.js` | ✅ automatic | ✅ automatic |
| `ENABLE_GARDEN_IMAGEGEN=1` but no key | A? | ❌ (need a key first) | — | — |
| Not enabled + host has an image tool | **B** | ❌ (use host tool) | Optional | Up to the host |
| Not enabled + host has no image tool | **C** | ❌ | ✅ required | ❌ (impossible) |

### When the mode is uncertain

- If you cannot tell whether you are B or C, **ask the user directly**: "Should I generate the image using the image tool in your environment, or just write the prompt for you?"
- If a Mode A script call fails (401 / network / quota) -> report the error and ask "Switch to B / C?"

## User input tools

When this Skill needs to ask the user a question, follow these rules:

1. Prefer the user input tool provided by the current runtime.
2. If no such tool exists, ask using short plain-text numbered questions.
3. Merge questions that can be merged into a single ask whenever possible.

## Skill structure

- `scripts/check-mode.js`: **run this first** to detect the operating mode (A / B / C)
- `scripts/generate.js`: text-to-image (Mode A only)
- `scripts/edit.js`: edit based on an original image / mask (Mode A only)
- `scripts/shared.js`: shared request, saving, and environment variable loading logic
- `references/`: layered structured prompt templates (used by all three modes A / B / C)

## Environment variables

Read the configuration in the following order:

1. CLI arguments
2. `process.env`
3. `<cwd>/.env`
4. `<cwd>/.gateway.env`
5. `~/.gateway.env`

Core variables:

- `ENABLE_GARDEN_IMAGEGEN` — **mode switch**. Enables Mode A when `1` / `true` / `yes` / `on`; unset or any other value enters Mode B / C.
- `OPENAI_API_KEY` — required in Mode A; not needed in B / C.
- `OPENAI_BASE_URL` — defaults to `https://api.openai.com/v1`; can point to a third-party compatible gateway.
- `OPENAI_IMAGE_MODEL` — defaults to `gpt-image-2`; can be changed to a model supported by the gateway (e.g., `gpt-image-1` / `dall-e-3`).

The default implementation works against an OpenAI-compatible API and does not hard-code any third-party gateway.

## Default output directories

If the user has not explicitly specified an output path, use the following under the current workspace:

- Prompt directory: `garden-gpt-image-2/prompt/` (**recommended in all three modes A / B / C** for reuse and version management)
- Image directory: `garden-gpt-image-2/image/` (**Mode A only**; in Mode B the host decides, and Mode C produces no image)

If the directory does not exist, the script (Mode A) must create it automatically; in Mode B / C, run `mkdir -p` manually before writing the prompt.

## Default naming rules

If the user has not explicitly specified a file name, the script should automatically generate a file name related to the current task and append the current timestamp to avoid name collisions.

Naming rules:

- Prompt: `garden-gpt-image-2/prompt/<task-slug>-<timestamp>.md`
- Image: `garden-gpt-image-2/image/<task-slug>-<timestamp>.png`

Where:

- `<task-slug>`: a relevant short name automatically extracted from the current user request
- `<timestamp>`: the current timestamp, e.g. `20260424-153045`

Examples:

- `garden-gpt-image-2/prompt/live-commerce-ui-20260424-153045.md`
- `garden-gpt-image-2/image/live-commerce-ui-20260424-153045.png`
- `garden-gpt-image-2/prompt/vr-headset-exploded-view-20260424-153102.md`
- `garden-gpt-image-2/image/vr-headset-exploded-view-20260424-153102.png`

## Prompt saving rules

| Mode | Prompt must be saved? | Notes |
|---|---|---|
| Mode A | ✅ required | Always saved to disk when entering an actual generation / editing flow |
| Mode B | Recommended | Saved by default for reuse; skip if the user says "not needed" |
| Mode C | ✅ required | The user takes the prompt to run it themselves; not saving means the work is wasted |

General rules (apply to all three modes):

1. If the user explicitly provides a prompt file path, that file can be used directly as input.
2. If the user gives a text prompt directly, the final prompt must still be saved first to `garden-gpt-image-2/prompt/`.
3. If the user explicitly specifies `--prompt-output`, respect the user-specified path.
4. Otherwise, save automatically using the default naming rules.

## Image saving rules (Mode A only)

1. If the user explicitly specifies `--image` or `--output`, respect the user-specified path.
2. Otherwise, save by default to `garden-gpt-image-2/image/`.
3. The file name should be semantically related to the current task and carry a timestamp.

In Mode B the host image tool decides the saving method; Mode C produces no image.

## Quick usage

### 0. Detect the operating mode (**first step of any task**)

```bash
node skills/gpt-image-2/scripts/check-mode.js
```

The output tells you whether you are in Mode A / B / C, which determines whether `generate.js` / `edit.js` are called afterward. Steps 1-4 below apply only under **Mode A**.

### 1. Text-to-image (Mode A)

```bash
node skills/gpt-image-2/scripts/generate.js \
  --prompt "A cute baby sea otter" \
  --size 1024x1024 \
  --quality high
```

### 2. Generate from a prompt file (Mode A)

```bash
node skills/gpt-image-2/scripts/generate.js \
  --promptfile garden-gpt-image-2/prompt/poster-20260424-153045.md
```

### 3. Edit an existing image (Mode A)

```bash
node skills/gpt-image-2/scripts/edit.js \
  --image assets/source.png \
  --prompt "Replace the background with a clean studio scene"
```

### 4. Local editing with a mask (Mode A)

```bash
node skills/gpt-image-2/scripts/edit.js \
  --image assets/source.png \
  --mask assets/mask.png \
  --prompt "Replace only the masked area with a glass vase"
```

### 5. "Usage" for Mode B / C

There is no command-line entry point — at this point this Skill is only a **prompt engineering guide**:

- **Mode B**: render the final prompt -> call the host's built-in `image_generation`-style tool (pass the prompt as a parameter) -> obtain the image.
- **Mode C**: render the final prompt -> save it to `garden-gpt-image-2/prompt/<task-slug>-<timestamp>.md` -> show the content directly to the user -> tell the user which image tools can reuse it directly.

## How JSON templates work

When a JSON template is provided in `references/`, use it according to the following rules:

1. First locate the closest category directory in `SKILL.md`.
2. Then find the specific template file.
3. `{argument ...}` in a template denotes a replaceable parameter.
4. Fill in directly any value explicitly provided by the user.
5. For values the user did not provide but the template marks with `default`, the default value can be used initially.
6. If missing information would significantly affect the result, proactively ask the user.
7. The user may also explicitly say "randomly generate for me"; in that case you may keep the default value or randomize reasonably within what the template allows.

## Asking rules

When a template lacks key variables, do not ask vaguely "What style do you want?". Ask precisely according to the template fields.

For example, when a live-streaming UI template lacks a subject, prioritize asking:

- Who is the streamer?
- Should I use a real photo, a celebrity name, a character description, or fully random generation?

When product information is missing, ask:

- What is the product name?
- Is the product price specified?
- Would you like me to auto-fill the comments and gift messages?

## Template index

Read only the closest specific template file for the task type; do not read the entire `references/` folder all at once.

### 1. Overall methodology document

Read first:

- `references/prompt-writing.md`

Applicable when:

- You have not yet decided how to structure the JSON template
- You need to judge which fields to ask about, which can default, and which can be randomized
- You need to abstract a case into a reusable template

### 2. UI Mockups (`references/ui-mockups/`)

Suited for "interface + content" mockup visuals. Currently available:

- `live-commerce-ui.md` — e-commerce live-stream selling screenshot mockup (streamer + chat area + gift area + product card)
- `social-interface-mockup.md` — social platform post detail page mockup (Twitter/X, Xiaohongshu, Weibo, Threads, etc.)
- `product-card-overlay.md` — landing page hero / product detail main image (person + product + selling points + price)
- `chat-interface-scene.md` — chat / conversation interface mockup (iMessage, WeChat, group chat, AI assistant)
- `short-video-cover-ui.md` — short-video cover / live thumbnail (YouTube, Douyin, Bilibili, VTuber stream)
- `landing-page-case-study.md` — dark SaaS / marketing case study **long page** UI mockup (multiple sections + scrolling narrative + data cards + CTA)

### 3. Product Visuals (`references/product-visuals/`)

Suited for images where "the product is the visual center". Currently available:

- `exploded-view-poster.md` — product exploded-view poster (vertically stacked components + callouts + top logo + bottom brand area)
- `white-background-product.md` — e-commerce pure-white-background main image (single product / multiple angles / minimalist marketing overlay)
- `premium-studio-product.md` — high-end studio commercial product shot (magazine-ad-grade atmosphere)
- `packaging-showcase.md` — gift box / packaging showcase (outer box + contents display)
- `lifestyle-product-scene.md` — lifestyle product scene (product appears in a real-world setting)
- `ecommerce-marketing-board.md` — Chinese-style e-commerce super-complex sales board (main image + detail page + selling points + usage steps + scenes + TVC storyboard combined in one image)

### 4. Maps (`references/maps/`)

Suited for "map-style visuals" (infographics have been split out into their own category 17). Currently available:

- `food-map.md` — hand-drawn city food map (numbered points + legend + central mascot)
- `travel-route-map.md` — travel route map (multi-day itinerary / single-day city walk / outdoor route)
- `illustrated-city-map.md` — illustrated city-feature map (landmarks + rivers and mountains + cultural elements)
- `store-distribution-map.md` — brand store / service coverage distribution map
- `itinerary-day-trip-map.md` — **day trip** split poster (left parchment itinerary card + right fantasy-realistic map, 5-7 stops strictly aligned)

### 5. Slides & Visual Docs (`references/slides-and-visual-docs/`)

Suited for visual documents that "explain one thing per page". Currently available:

- `dense-explainer-slides.md` — Irasutoya × Kasumigaseki-style mixed-density explainer slide
- `policy-style-slide.md` — policy / government announcement / whitepaper-style explanatory slide
- `visual-report-page.md` — business report executive summary / investor briefing / annual report overview page
- `educational-diagram-slide.md` — teaching schematic (concept / mechanism / process breakdown)

### 6. Poster & Campaigns (`references/poster-and-campaigns/`)

Suited for "brand key visual + campaign + banner + magazine cover". Currently available:

- `brand-poster.md` — brand main poster (product / person / pure-text claim)
- `campaign-kv.md` — campaign key visual + derived layout system
- `banner-hero.md` — web hero / landing page / app banner (horizontal composition + CTA)
- `editorial-cover.md` — magazine / journal / publication cover
- `biomimetic-concept-poster.md` — biomimetic industrial design concept poster (natural prototype -> evolution strip -> hero render -> multi-view technical drawings)
- `vintage-editorial-infographic.md` — retro archive / 1940s editorial infographic poster (person + formula + timeline + model, Bell Labs style)
- `character-catalog-poster.md` — same character, multiple versions infographic poster (zodiac / element / dynasty / personality series cards)
- `lineup-comparison-poster.md` — product lineup comparison infographic poster (30+ SKUs in one image + legend + tier key)

### 7. Portraits & Characters (`references/portraits-and-characters/`)

Suited for "people visuals". Currently available:

- `professional-portrait.md` — professional-grade business portrait (LinkedIn / team page / media illustration)
- `founder-portrait.md` — founder editorial portrait (dramatic lighting + reserved title space)
- `virtual-host.md` — VTuber / virtual host profile card + live preview
- `character-sheet.md` — comprehensive character design sheet (three views + expressions + outfits + color palette)
- `pose-reference-sheet.md` — N×N pose / action dictionary reference sheet (same character in multiple poses: dance / combat / fitness)

### 8. Scenes & Illustrations (`references/scenes-and-illustrations/`)

Suited for illustration-style visuals that combine "atmosphere + story + mood". Currently available:

- `healing-scene.md` — heartwarming everyday / seasonal scene illustration
- `concept-scene.md` — cinematic concept environment / IP key art
- `picture-book-scene.md` — children's book / picture-book page / holiday card
- `minimalist-mood-scene.md` — minimalist negative-space mood image / literary wallpaper

### 9. Editing Workflows (`references/editing-workflows/`)

Suited for image-editing tasks based on existing images (corresponds to `scripts/edit.js`). Currently available:

- `background-replacement.md` — background replacement (product / portrait / outdoor / studio scene)
- `local-object-replacement.md` — local object replacement (with or without a mask)
- `object-removal.md` — removal of clutter / passers-by / wires / blemishes
- `product-retouching.md` — product retouching (gloss / labels / shadows / defects)
- `portrait-local-edit.md` — local portrait edit (hairstyle / clothing / makeup / accessories)

### 10. Avatars & Profile (`references/avatars-and-profile/`)

Suited for "personal image" visuals such as stylized avatars / personas / grids / stickers / portrait series. Currently available:

- `style-transfer-selfie.md` — transform the person in a reference photo into any style: cosplay / gothic / vintage film / idol portrait, etc.
- `character-grid-portrait.md` — same character n×n grid portrait (multiple professions / expressions / dynasties / styles)
- `themed-3d-icon.md` — Kawaii 3D / Minecraft / skeuomorphic 3D app-icon-style avatar
- `sticker-set.md` — sticker set / emoji pack (independent elements + outline + labels)
- `cultural-portrait-series.md` — dynasty / mythology / literature / ethnic series portrait

### 11. Storyboards & Sequences (`references/storyboards-and-sequences/`)

Suited for "narrative sequence" visuals such as multi-panel storyboards / comics / relationship diagrams / process steps. Currently available:

- `four-panel-comic.md` — 4-panel comic / satire comic / gag comic (setup, development, twist, punchline + speech bubbles)
- `manga-spread-page.md` — single-page / spread manga storyboard (irregular panels + dialogue + inner monologue)
- `anime-key-visual.md` — single-image anime KV / light novel cover / IP poster
- `character-relationship-diagram.md` — character relationship diagram poster (cards + relationship lines + legend)
- `recipe-process-flowchart.md` — recipe / tutorial / process step diagram (numbered + illustrations + captions)
- `product-tvc-storyboard.md` — product TVC commercial storyboard board (9-panel live-action look + shot descriptions + durations)
- `cinematic-storyboard-grid.md` — **cinematic narrative storyboard** contact sheet (3×4 / 4×4, continuous narrative + cinematic stills)
- `process-photo-board.md` — live-action cinematic process board (gear donning / makeup / training / operation breakdown, numbered + step progression)

### 12. Grids & Collages (`references/grids-and-collages/`)

Suited for "multi-panel grids / collages / project pitch boards" visuals. Currently available:

- `banner-grid-2x2.md` — 2×2 marketing banner set (four unified series designs in one generation)
- `lookbook-grid.md` — 7-day lookbook / 9-grid self-care / TOP N list image
- `mixed-style-multi-panel.md` — mixed-style collage (same subject rendered in different art styles)
- `anime-pitch-board.md` — anime / game / film project pitch board (KV + characters + worldview + copy)
- `ad-banner-multi-grid.md` — multi-industry / multi-theme mixed ad banner grid (each cell an independent industry + style + copy)

### 13. Branding & Packaging (`references/branding-and-packaging/`)

Suited for "brand identity system / mascot / packaging design" visuals. Currently available:

- `brand-identity-board.md` — brand identity system board (logo + color palette + typeface + application mockups)
- `mascot-brand-kit.md` — mascot multi-panel brand identity kit (main figure + three views + expressions + applications)
- `cosmetic-packaging.md` — cosmetics / skincare single bottle / series / gift-box packaging
- `beverage-label-design.md` — beverage / food / condiment label design (guochao Chinese trend / Japanese / Western)
- `full-mascot-brand-doc.md` — **18+ module large-scale brand identity + mascot end-to-end document** (DNA / moodboard / sketches / line art / 3D / colors / materials / applications overview in one image)
- `character-merch-board.md` — IP character + merchandise / packaging / posters / social profile multi-element comprehensive brand board

### 14. Typography & Text Layout (`references/typography-and-text-layout/`)

Suited for types where "text itself is the primary visual", such as type-led / bilingual layouts. Currently available:

- `title-safe-poster.md` — large-type claim poster (Japanese high-energy / Swiss minimalism / vintage print)
- `bilingual-layout-visual.md` — Chinese-English / Chinese-Japanese bilingual layout visual (cultural / academic / cross-cultural brand)

### 15. Assets & Props (`references/assets-and-props/`)

Suited for "asset sets / game assets" visuals such as icon sets / game screenshots. Currently available:

- `retro-skeuomorphic-icons.md` — skeuomorphic / Y2K / pixel icon set (cohesive unified style, sold as a set)
- `game-screenshot-mockup.md` — in-game screenshot mockup (HUD + subtitles + quest panel)

### 16. Academic Figures (`references/academic-figures/`)

Suited for figures for "papers / top-conference submissions / academic posters / defense slides / thesis proposal defense / journal graphical abstracts". Overall: white background + publication fonts + geometric precision + low-saturation engineering colors (mainly deep blue / gray-blue / charcoal gray, ≤3 primary colors) + printable in single color. **Fabricating quantitative data is strictly prohibited** (values / contour lines / color scale ranges / formulas).

CS / CV / ML topics:

- `method-pipeline-overview.md` — method overview / pipeline figure (multi-stage blocks + data flow; variant 4 provides a three-segment engineering roadmap arranged left / center / right)
- `neural-network-architecture.md` — neural network architecture diagram (layer blocks + tensor shape + skip connections)
- `qualitative-comparison-grid.md` — multi-method qualitative comparison grid (**rows = samples, columns = methods**)

General engineering / natural sciences / defense:

- `scientific-schematic.md` — concept / principle / experimental setup schematic (high freedom, natural-language template)
- `mechanism-diagram.md` — mechanism diagram / causal chain / transformation pathway (central object + multi-stage transformation + result area; includes three variants: three-segment causal chain / self-sustaining loop / multi-branch competition)
- `multi-condition-comparison.md` — **multi-condition / multi-case comparison figure** (side-by-side results of the same object under different conditions, 2×2 / 1×N / M×N; emphasizes strict consistency across panels)
- `publication-chart.md` — publication-ready data chart (bar / line / scatter / heatmap / box)

Overview / abstract / defense opening page:

- `graphical-abstract.md` — journal graphical abstract (horizontal 4-segment / central expansion / square / portrait four variants)
- `research-overview-poster.md` — proposal / defense / presentation opening-page research overview (three layers top-middle-bottom + five modules; includes central radial / two-column left-right / minimalist three variants)

> Selection strategy: for CS/CV/ML papers, prefer `method-pipeline-overview` + `qualitative-comparison-grid`; for engineering / energy / chemical / materials topics, prefer `method-pipeline-overview` variant 4 + `mechanism-diagram` + `multi-condition-comparison`; for journal abstract figures use `graphical-abstract`; for the opening page of defense slides use `research-overview-poster`.

### 17. Infographics (`references/infographics/`)

Suited for "information visualization big images" such as infographics / high-density popular science / hand-drawn infographics / KPI dashboards. Currently available:

- `legend-heavy-infographic.md` — high-legend-density popular science / causal chain / evolution / anatomy diagram (bilingual)
- `hand-drawn-infographic.md` — **hand-drawn style** infographic (macaron / morandi / chalkboard / kraft paper; natural-language template)
- `bento-grid-infographic.md` — bento-grid modular infographic (high-density multi-module widget arrangement)
- `comparison-infographic.md` — binary / multi-variable comparison infographic (A vs B / tier packages / myth vs truth)
- `step-by-step-infographic.md` — step tutorial infographic (illustrative, warm; not an engineering flowchart)
- `kpi-dashboard-infographic.md` — KPI dashboard-style infographic (annual review / Wrapped / business dashboard)

### 18. Technical Diagrams (`references/technical-diagrams/`)

Suited for engineering schematics such as "system architecture / flow / sequence / state machine / ER / mind map / network topology". Unified dark grid background + monospaced font + role-coding palette; every template ships with a light variant.

⚠️ Note: this directory produces **PNG bitmaps**, **not editable SVG**; if you need editability, use mermaid / draw.io / excalidraw / Figma instead. Currently available:

- `system-architecture.md` — system architecture diagram (frontend + backend + DB + cache + queue + external)
- `flowchart-decision.md` — flowchart / decision diagram (BPMN shape semantics + Yes/No branches)
- `sequence-diagram.md` — sequence diagram (actor + lifeline + message arrows + activation bars)
- `state-machine.md` — state machine / lifecycle diagram (state + transition + guard / action)
- `er-diagram.md` — ER diagram / data model diagram (entities + fields + PK/FK + crow's foot relationships)
- `mind-map-tech.md` — technical topic mind map (central node + radial branches)
- `network-topology.md` — network topology diagram (device glyphs + zone / VPC + bandwidth / protocol labels)

## Prompt workflow (mode-aware)

Regardless of A / B / C, **the first 6 steps are shared**; the difference is only in how steps 7-8 "produce the image".

1. **Run `check-mode.js` to determine the mode** (A / B / C).
2. Decide whether the task is generation or editing.
3. Identify which category directory it belongs to (see the "Template index" below).
4. Read only the corresponding specific template file; **do not read the whole references/ folder at once**.
5. Follow the template format strictly: most templates use a JSON main template (preferred for structured tasks); a few templates (`infographics/hand-drawn-infographic.md`, `academic-figures/scientific-schematic.md`, etc.) use a mixed form of "structured natural language + parameters", because forcing JSON would restrict creative freedom.
6. Map user input to template parameters; when key information is insufficient, proactively raise targeted clarification questions.

At this point the prompt is rendered. The flow then branches by mode:

7-A. **Mode A**: save the final prompt to `garden-gpt-image-2/prompt/`, call `scripts/generate.js` or `scripts/edit.js`, and the image lands in `garden-gpt-image-2/image/`.
7-B. **Mode B**: pass the final prompt directly to the host's image tool call; save a prompt copy to `garden-gpt-image-2/prompt/` as needed.
7-C. **Mode C**: save the final prompt to `garden-gpt-image-2/prompt/<task-slug>-<timestamp>.md`, and show the complete prompt to the user in the conversation, with a short "how to use / recommended tools" suggestion.

8. After the task ends, tell the user in one sentence: what the current mode is, where the prompt was saved, and where the image (if any) was saved.

## Important constraints

General:

- The JSON in template files is a **prompt structure template**, not an API request body template.
- In all three modes, what ultimately goes to the image model is "the rendered prompt string" — it can be flattened JSON or structured natural-language paragraphs; use it as-is in the template.
- Unless the user explicitly asks, **do not copy the "mode explanations" from SKILL.md into the final prompt** — that is meta-information for the Agent.

Mode A only:

- The generation script uses a JSON body
- The editing script uses multipart form data
- The response is parsed preferentially as `data[0].b64_json`, with `data[0].url` also supported
- Unless the upstream API explicitly requires it, no extra special query parameters are introduced

## When to ask questions

Ask only when the following information is missing and would significantly affect the result:

- No prompt objective
- No original image when editing
- The subject identity or visual type determines the result direction
- Product / price / copy / UI text is a core part of the image
- The user has expressed multiple conflicting goals at once

Otherwise, prefer making reasonable defaults yourself and continuing to execute.
