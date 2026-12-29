# Source → Markdown

Whatever the input is, Phase 1 first converts it into a unified `source/source.md`, writing risks into `source/extraction-notes.md`.

## Artifacts

`source.md` must contain: title · source · author / date / link (if available) · body · tables · image placeholders · code blocks · quotations · appendices / footnotes.

`extraction-notes.md` must record: input type · extraction method · information likely lost · layout that cannot be reliably reconstructed in PDF/DOCX · whether images / tables / footnotes / code are complete · material or context the user needs to supplement · **source language, whether translation is needed, target language, translated filename and translation notes**.

## Language and translation

After extraction, determine the language of `source.md` and decide per the target language recorded in Phase 0:

- Target language not specified, or matches the source → **no translation**; final article language = source language.
- Target language specified and differs from the source → produce `source/source.<lang>.md` (e.g., `source.zh.md` / `source.en.md`) as the **factual base** for Phase 2 and onward; keep the original `source.md` for reference.
  - Translation requirements: **idiomatic, translationese removed** — restructure sentences per target-language conventions, no word-for-word rendering, no stiff foreign syntax / stacked passives / foreign punctuation; keep terms / numbers / code / formulas / quotations accurate; heading levels, structure, and retention ratio unchanged.
  - Translation is done once at the source layer; later editing, tone rewriting, and componentization proceed from the translated version.

## Handling principles for different inputs

| Input | Handling | Self-check focus |
|---|---|---|
| URL | Fetch the web page body; clean navigation / ads / recommendations | Whether the main content was captured; links and images preserved |
| PDF | Extract text / sections / tables / image placeholders | Broken line wraps, mixed-in headers/footers, lost tables |
| DOCX | Extract heading levels / paragraphs / tables / image placeholders | Styles matter little; structure and content completeness matter |
| Markdown | Keep original headings / code blocks / tables | Do not over-rewrite the source |
| Plain text | Identify structure and mark uncertain spots | Do not invent hierarchy on your own |
| Screenshot / image | Convert to image placeholder + description, record usage | Record in extraction-notes; wait for user confirmation |

## Extraction script selection

The skill provides two extraction paths: the MarkItDown main path + a lightweight fallback. In Phase 1 the Agent should first judge input type, retention requirements, and the local environment, then choose a script.

### 1. MarkItDown main path

For PDF / DOCX / PPTX / HTML / complex documents, especially when the user requires 80-100% retention, prefer `scripts/source-to-markdown-markitdown.py`:

```bash
python3.10 <path-to-beautiful-article>/scripts/source-to-markdown-markitdown.py <input> -o source/source.md
```

MarkItDown requires Python 3.10+. It is an optional enhancement dependency, not forcibly installed with the component library or scaffold. If absent, prompt the user to install on demand:

```bash
python3.10 -m pip install "markitdown[pdf,docx]"
```

If there is no `python3.10` command but `uv` is available, an environment with MarkItDown can be launched temporarily:

```bash
uv run --python 3.12 --with "markitdown[pdf,docx]" python \
  <path-to-beautiful-article>/scripts/source-to-markdown-markitdown.py <input> -o source/source.md
```

Do not install `markitdown[all]` by default, unless the user explicitly needs extra formats such as PPTX / XLSX / audio / YouTube / Azure. The full install is heavier and more likely to introduce environment problems.

### 2. Lightweight fallback

If MarkItDown is unavailable, the Python version is insufficient, conversion fails, or the input is only Markdown / TXT / simple HTML, use `scripts/source-to-markdown.py`:

```bash
python3 <path-to-beautiful-article>/scripts/source-to-markdown.py <input> -o source/source.md
```

The script probes available parsing libraries (pdfminer / pdfplumber / python-docx / BeautifulSoup); when a library is missing it prints install suggestions and degrades gracefully. The script does **mechanical extraction** only; body cleanup, placeholder marking, and risk recording are still done by the agent. A URL may also be fetched directly with the agent's web-crawling capability, then cleaned.

### 3. Agent decision rules

- PDF / DOCX / PPTX / complex HTML: try MarkItDown first.
- Markdown / TXT: use the fallback directly, keeping the original structure; do not over-process.
- URL: first fetch the body with the agent's web-crawling capability; if already saved as an HTML file, choose MarkItDown or fallback by complexity.
- 100% retention: after extraction, self-check more strictly; if necessary, run both MarkItDown and fallback, comparing whether tables, code, footnotes, or image placeholders were missed.
- Either script's output is only a `source.md` draft; the Agent must continue cleaning noise, supplementing image placeholders, and writing `source/extraction-notes.md`.

## Source Phase self-check (main agent inline · 5-item checklist)

Source material QC is **not a hard SubAgent checkpoint**. The main agent has to read through `source.md` anyway before Phase 2; check against these 5 items in place and fix per the verdict (no separate review file needed):

1. **Completeness**: Was it truncated? Does the volume match the original (no half-extraction / hero-only capture of long PDFs / long pieces)?
2. **Structure**: Are heading levels preserved, or flattened into a body block (so chapters can be split later)?
3. **Key carriers**: Are tables / code / formulas / quotations / footnotes preserved and undamaged (tables not squeezed into one line, code indentation intact, formulas not turned into garbled characters)?
4. **Noise**: Did navigation / ads / cookie banners / recommended reading / headers, footers, or page numbers get mistakenly written into the body? Is the encoding damaged (garbled text, ligatures like `ﬁ`, soft-hyphen line breaks, scrambled reading order in two-column PDFs)?
5. **Uncertain items**: Are images marked as placeholders? Have all uncertain items been written into `extraction-notes.md`?

> ⚠️ Items 1/4 above can be caught by reading the markdown alone, but **the silently lost tables/paragraphs in 2/3** (quietly deleted or swallowed) cannot be seen from the markdown alone — they must be checked against `original.*`.

## Escalating to a standalone Source Reviewer (complex / low-confidence sources only)

**Only** when `extraction-notes.md` marks a "low-confidence / complex PDF/DOCX / uncertain conversion / key source requiring 100% retention" do you escalate to a standalone SubAgent, which **must do a diff-style check against the original**, writing `review/source-review.md`:

```text
Act as Source Reviewer. Read both source/original.* (original) and source/source.md (converted product).
Do a diff-style check item by item: against the original, does source.md miss tables / paragraphs / footnotes / code / images,
mix in noise, or suffer structural collapse or encoding damage?
Output only "a difference list in appearance order + must-fix items"; do not judge whether the article looks good, and do not change files for me.
```
