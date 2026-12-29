# PDF output (optional)

Converts the delivered single-page HTML (`article/article.html`) to PDF. **This is an optional step in Phase 8 Delivery**, triggered when the user chooses "Pass · export HTML + PDF together" at Checkpoint 3; if not chosen, it is left alone.

> HTML remains the main deliverable: it opens offline, shares, and lets you experience Raw interaction fully in the browser. PDF is a supplement for scenarios needing archival / printing / email attachment / offline reading; **Raw interactions render only as their initial state in the PDF**.

---

## Quick usage

```bash
# Workspace root
npm run html                                                    # first ensure article/article.html exists
bash <path-to-beautiful-article>/scripts/html-to-pdf.sh         # default article/article.html → article/article.pdf
bash <path-to-beautiful-article>/scripts/html-to-pdf.sh in.html out.pdf  # custom paths
```

This bash call may also be placed in the workspace `package.json` scripts so the user runs `npm run pdf` (the path is the absolute path of the Skill on the user's machine, **not hardcoded in the scaffold template** to avoid hardcoding).

---

## Prerequisites

One chromium-family browser is installed locally (the script auto-detects, in the following order):

```text
chromium / chromium-browser / google-chrome / google-chrome-stable / chrome
brave-browser / microsoft-edge
/Applications/Google Chrome.app/...
/Applications/Chromium.app/...
/Applications/Microsoft Edge.app/...
/Applications/Brave Browser.app/...
/Applications/Arc.app/...
/usr/bin/chromium / /snap/bin/chromium
```

**If no browser is found** → the script does not crash; it gives fallback guidance: the path of the temporary HTML with print CSS injected is printed, and the user can manually `Cmd+P` / `Ctrl+P` in any browser → "Save as PDF".

It does not depend on Node / npm packages / puppeteer / playwright / weasyprint — deliberately uses only the browser already installed on the system, zero environment setup.

---

## Design rationale (important · read before adjusting styles)

### 1. Why inject print CSS (rather than modify reacticle)

reacticle's TOC is a **two-column grid** on desktop (`.ra-article-layout--with-toc` is `display: grid`, two columns: TOC | article), collapsing to a single-column `display: block` only on mobile (≤999px).

PDF reading habit is **vertical arrangement** (TOC first / body after), aligned with the mobile experience. The cleanest implementation: at PDF generation time **inject an `@media print` CSS** forcing `display: block`, equivalent to reusing the mobile branch. This way:

- **reacticle untouched**: this script can generate a reasonable PDF with any reacticle version.
- **User's Article.tsx untouched**: the user's source is fully unaffected.
- **CSS applies in print only**: viewing the HTML in the browser still shows the two-column grid.

### 2. Which rules are injected

The CSS is extracted into a standalone file **`scripts/pdf-print-overrides.css`** (same directory as the script), in three groups:

```text
A · TOC layout (TOC on top / body below)
  A1) .ra-article-layout--with-toc { display: block }   → collapse to single column
  A2) .ra-toc { position: static; page-break-after: always } → unsticky + occupies the first page
  A3) .ra-toc__list { column-count: 2 }                 → long TOC in two columns saves paper
  A4) .ra-toc__item { break-inside: avoid }             → TOC items not split between columns
  A5) .ra-article-layout--with-toc > .ra-article        → body flows naturally after the TOC
  A6) .ra-toc a / .ra-article a { text-decoration: none } → turn off printed link underlines

B · Pagination behavior (long articles' large blank pages)
  B1) .ra-section / .ra-subsection { break-inside: auto !important }
        → undo break-inside: avoid-page in reacticle's print.css.
          For a long Section, that rule pushes the whole section to the next page, leaving most of the previous page blank.
  B2) h1-h4 + .ra-section__head + .ra-subsection__head { break-after: avoid }
        → headings not orphaned (stuck alone at the page bottom with blank below)
  B3) .ra-hero / .ra-lead / .ra-conclusion { break-inside: avoid }
        → short opening / closing blocks atomic, not split
  B4) p / li / blockquote { orphans: 3; widows: 3 }
        → paragraphs do not leave 1-2 orphan lines
  B5) figure / .ra-table / .ra-codeblock / .ra-formula / .ra-image / .ra-raw
        { break-inside: avoid }
        → charts, tables, code blocks, Raw blocks kept whole as far as possible; the browser still auto-fallback-paginates when too tall

C · Cover (if the article has a 3:4 cover, make it occupy the first PDF page)
  C1) .ra-cover { break-after: always; break-inside: avoid }
        → keeps the 3:4 book cover on screen and in PDF; in print the TOC starts on the second page
        → see references/cover.md for details
```

For the full annotated CSS, see `scripts/pdf-print-overrides.css` directly. To adjust styles (e.g., change page-break strategy / modify the two-column threshold / add a print watermark), **edit this file directly**; no need to touch the bash script.

> **Why the CSS is a standalone file**: the BSD awk bundled with macOS errors on a multi-line string like `-v inject="$INLINE_CSS"` with `newline in string` (GNU awk is fine). Extracting the CSS to a file and having awk read it with `getline < file` works in both awks. It also makes the CSS a real resource that can be edited / linted / diffed independently.

reacticle's own `print.css` still applies (white background, black text / hidden export bar / `break-inside: avoid`, etc.); this script only supplements the TOC layout piece.

### 3. Rendering pipeline

```
article.html  ──── awk inject print CSS ────  /tmp/article-print.html
                                                  │
                                                  ▼
                  detected browser --headless --print-to-pdf
                                                  │
                                                  ▼
                                          article.pdf
```

Chrome flags:

- `--headless=new` (older versions fall back to `--headless`): headless mode.
- `--no-pdf-header-footer` / `--print-to-pdf-no-header`: remove the browser's own URL / date / page number (which would invert the colophon's role).
- `--virtual-time-budget=5000`: give the page JS 5 seconds to initialize, letting Raw components, KaTeX, Prism, etc. finish rendering before capture.
- `--hide-scrollbars` / `--disable-gpu` / `--no-sandbox`: clean rendering.

### 4. What happens to Raw interaction in the PDF?

A PDF is a **static document**; all Raw interactions (sliders, buttons, animation, canvas, video) render in their **initial state** only. Design guidance:

- **interactive-explainer type**: limited PDF value (the core is "operating"); the user may skip PDF export at the Plan stage.
- **Other types**: Raw usually serves as auxiliary diagrams (flow chart / SVG / trend chart); the initial state is already readable, so the PDF is fine.
- **If Raw content depends on hover / click to show**: consider "print friendliness" when writing Raw, e.g., expose key content by default, or use a `print:` style that forces hover states to expand in print.

---

## Troubleshooting

### Browser not found

The script prints the temporary HTML path (print CSS already injected); just manually Cmd+P.

### TOC not paginated in the PDF / squeezed together with the body

Some older Chromium versions differ in support for `page-break-after: always`. You may:

- Upgrade Chrome to the current major version.
- Or, when manually Cmd+P, choose "two-sided / scaling / custom margins" in the print dialog.

### Weird PDF pagination / large blank pages / heading stuck alone at the page bottom

Usually some "atomic block" being forced not to split pushes the whole block to the next page. Check `pdf-print-overrides.css`:

- Is **B1** in effect (check the `.ra-section` `break-inside` value in DevTools Print Preview)? The reacticle `print.css` rule has no `!important`, so our `!important` should win in theory.
- Does your own **Raw block** have inline `style={{ breakInside: 'avoid' }}` or similar CSS — remove it.
- If you want "heading never stuck at the page bottom" anyway, change `break-after: avoid` in B2 to `break-before: avoid; break-after: avoid` (more aggressive, but occasionally sacrifices some paper utilization).

### Raw not fully rendered in the PDF / chart blank

- Increase `--virtual-time-budget` (edit the script, from 5000 to 10000+).
- Check whether the Raw's JS renders synchronously within DOMContentLoaded (async-loaded remote images / data may be captured before they arrive).
- Refactor the Raw: use an SSR-friendly initial state + client hydrate enhancement, not "only viewable after JS".

### PDF fonts differ from the browser view

The theme uses `@font-face` remote fonts? Headless Chrome does not wait for remote fonts by default. You may:

- Use system font fallback (recommended; most themes already do).
- Or inline the font as `data:` in the HTML (vite-plugin-singlefile already handles static assets, but woff fonts depend on how the theme writes them).

### Want custom page margins / paper size

Chromium's `--print-to-pdf` does not support command-line page size / margin parameters. The current CSS uses `@page { margin: 0 }` to let the theme paper color fill the whole page, then `.ra-root { padding: 0.45in }` provides content margins. If margins need changing, first adjust the `.ra-root` print padding in `scripts/pdf-print-overrides.css`.

If the user truly needs customization, recommend:

1. Print via the browser GUI (Cmd+P) — it has margin / paper / scaling options.
2. Or fork an `html-to-pdf-puppeteer.sh` script to support customization separately. The current script outputs by Chrome's default page size (Letter in the US / A4 elsewhere).

---

## Relationship to the Skill flow

| Phase | Trigger | Action |
|---|---|---|
| Phase 8 Delivery | User chooses "Pass · export HTML + PDF together" at Checkpoint 3 | Run `npm run html` → run `bash <skill>/scripts/html-to-pdf.sh` → deliver `article.html` + `article.pdf` |
| Other Checkpoint 3 option | User chooses "Pass · export HTML for delivery" | Do not run PDF |
| User wants a PDF later | Any time | Manually run `bash <skill>/scripts/html-to-pdf.sh` in the workspace root |

---

## What it does not do

- ❌ Does not force-install any PDF-related npm package in the scaffold (keep the scaffold lightweight).
- ❌ Does not check "export PDF" by default at Checkpoint 3 (PDF is not the main deliverable).
- ❌ Does not judge "whether a PDF is needed" for the user — that is the user's independent choice at Checkpoint 3.
- ❌ Does not modify reacticle to support PDF (CSS injection is lighter and decoupled from reacticle version).
