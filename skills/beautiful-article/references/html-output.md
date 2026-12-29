# HTML output and build

The workspace is a Vite + React + TS project consuming `reacticle` (latest published version) from npm. The article source is in `article/Article.tsx` (mounted by `article/main.tsx`, where the theme is fixed).

## Commands (run in the workspace root)

| Command | Effect |
|---|---|
| `npm run dev` | Starts the preview (write and watch side by side in Phase 4 / 5). |
| `npm run build` | `tsc --noEmit` type check **+** builds a self-contained single-page HTML to `dist/index.html` (CSS + JS inlined). Type errors fail the build, keeping errors out of the deliverable. |
| `npm run html` | Reuses `npm run build` (including type check), then copies the single-page HTML to `article/article.html` (**deliverable**). |
| `npm run typecheck` | Type check only. |

The single file is produced by `vite-plugin-singlefile`: all CSS + JS inlined, **openable and shareable offline**.

## Switching theme

Change one word in `<ThemeProvider theme="...">` in `article/main.tsx` (it must be a runtime theme id already registered in the component library: `tufte` / `press`).

## PDF (optional · triggered by Checkpoint 3)

Details in `references/pdf-output.md`. One-line usage:

```bash
npm run html                                                   # first produce article/article.html
bash <path-to-beautiful-article>/scripts/html-to-pdf.sh        # → article/article.pdf
```

The script auto-detects the system's chromium-family browser, injects `@media print` overrides into the HTML head (TOC collapses from a two-column grid to a vertical layout, TOC occupies the first page), then prints headless to PDF. No npm dependencies, no Node.

> Raw interactions render only as their initial state in the PDF. A PDF of the `interactive-explainer` type has limited value; the user may decide at Checkpoint 3 whether to export it.

If you want a "copy as prompt / action item" button, attach `ExportBar` in the article (unrelated to PDF).

## Delivery self-check

- `npm run html` succeeds, and `article/article.html` opens offline in the browser.
- No console errors; readable on desktop and mobile, with no text overflow / occlusion / blank anomalies.
