#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────
# html-to-pdf.sh — Convert a Beautiful Article single-page HTML to PDF
#
# Usage:
#   bash <skill>/scripts/html-to-pdf.sh [input.html] [output.pdf]
#   bash <skill>/scripts/html-to-pdf.sh                       # default article/article.html → article/article.pdf
#   bash <skill>/scripts/html-to-pdf.sh --help
#
# Prerequisite: one of Chromium / Google Chrome / Brave / Microsoft Edge installed
# locally (the script auto-detects). No npm packages, no Node needed.
#
# Design notes (see references/pdf-output.md):
#   1. reacticle's default TOC is a two-column grid on desktop; the PDF needs a
#      vertical layout with TOC on top, body below.
#   2. The script injects an @media print CSS override into the HTML head: collapse
#      the TOC to one column, unsticky it, two-column long TOC to save paper,
#      force a page break after the TOC, hide headers/footers other than the
#      colophon, etc.
#   3. Render with the headless browser --print-to-pdf (runs page JS; Raw
#      interactions render as their initial state); output standard A4 / theme
#      paper-color full-bleed background + 0.45in content margins, no
#      browser-built-in headers/footers.
#   4. Failure fallback: print guidance to manually Cmd+P → Save as PDF in a
#      browser, and leave the injected HTML in the temp directory for the user
#      to print themselves.
# ─────────────────────────────────────────────────────────────
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CSS_FILE="$SCRIPT_DIR/pdf-print-overrides.css"

INPUT="${1:-article/article.html}"
OUTPUT="${2:-article/article.pdf}"

if [[ "$INPUT" == "--help" || "$INPUT" == "-h" ]]; then
  sed -n '2,21p' "$0"
  exit 0
fi

if [[ ! -f "$INPUT" ]]; then
  echo "✗ Input file not found: $INPUT" >&2
  echo "  First run npm run html in the workspace to produce article/article.html." >&2
  exit 1
fi

mkdir -p "$(dirname "$OUTPUT")"

# ── Detect an available chromium-family browser ─────────────────────
find_browser() {
  local candidates=(
    chromium
    chromium-browser
    google-chrome
    google-chrome-stable
    chrome
    brave-browser
    microsoft-edge
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    "/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary"
    "/Applications/Chromium.app/Contents/MacOS/Chromium"
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"
    "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"
    "/Applications/Arc.app/Contents/MacOS/Arc"
    "/usr/bin/chromium"
    "/usr/bin/google-chrome"
    "/snap/bin/chromium"
  )
  for c in "${candidates[@]}"; do
    if command -v "$c" >/dev/null 2>&1; then
      echo "$c"; return 0
    fi
    if [[ -x "$c" ]]; then
      echo "$c"; return 0
    fi
  done
  return 1
}

# ── Inject the @media print overrides into a temp HTML ─────────────
# Design: the CSS lives in scripts/pdf-print-overrides.css (see the top
# comment of that file); here we only "wrap its content in <style> and
# tuck it before </head>". This way:
#   • macOS BSD awk does not accept a multi-line string passed via -v
#     ("newline in string"); reading the file with awk getline works in
#     both awks.
#   • The CSS file can be edited / linted / reused independently, without
#     being eaten by shell escaping.
TMP_DIR="$(mktemp -d -t beautiful-article-pdf.XXXXXX)"
TMP_HTML="$TMP_DIR/article-print.html"

if [[ ! -f "$CSS_FILE" ]]; then
  echo "✗ Print override CSS not found: $CSS_FILE" >&2
  echo "  This file should sit in the same directory as the script (scripts/pdf-print-overrides.css)." >&2
  exit 2
fi

awk -v css_file="$CSS_FILE" '
  /<\/head>/ && !done {
    print "<style id=\"ra-pdf-overrides\">"
    while ((getline line < css_file) > 0) print line
    close(css_file)
    print "</style>"
    done = 1
  }
  { print }
' "$INPUT" > "$TMP_HTML"

if ! grep -q 'ra-pdf-overrides' "$TMP_HTML"; then
  echo "✗ Injection failed: </head> not found in the input HTML." >&2
  echo "  Your article.html may not be a Vite + reacticle single-page build." >&2
  exit 3
fi

# ── Locate the browser ──────────────────────────────────────────────
BROWSER="$(find_browser || true)"
if [[ -z "$BROWSER" ]]; then
  echo "⚠ No chromium-family browser found (chromium / google-chrome / brave / edge)."
  echo
  echo "  Fallback: the HTML with print CSS injected is at:"
  echo "  $TMP_HTML"
  echo
  echo "  Open it in a browser → Cmd+P / Ctrl+P → set destination to 'Save as PDF' → save."
  echo "  The injected print style puts the TOC on top and the body below, aligned with PDF reading habits."
  exit 3
fi

echo "▸ Browser: $BROWSER"
echo "▸ Input: $INPUT"
echo "▸ Output: $OUTPUT"

# ── Render ──────────────────────────────────────────────────
# Chromium-based browsers all support --headless --print-to-pdf.
# --no-pdf-header-footer: remove the browser's own URL / date / page number (already in the colophon).
# --virtual-time-budget: give page JS some time to initialize Raw components (5s fallback).
# --hide-scrollbars: avoid scrollbar residue in the PDF.
"$BROWSER" \
  --headless=new \
  --disable-gpu \
  --no-sandbox \
  --hide-scrollbars \
  --no-pdf-header-footer \
  --virtual-time-budget=5000 \
  --print-to-pdf-no-header \
  --print-to-pdf="$OUTPUT" \
  "file://$TMP_HTML" 2>/dev/null || {
    # Older Chrome does not recognize --headless=new; fall back to the old flag
    "$BROWSER" \
      --headless \
      --disable-gpu \
      --no-sandbox \
      --hide-scrollbars \
      --print-to-pdf-no-header \
      --print-to-pdf="$OUTPUT" \
      "file://$TMP_HTML" 2>/dev/null
  }

# Clean up temp (the injected HTML is kept as fallback evidence; clean last)
rm -rf "$TMP_DIR"

if [[ -f "$OUTPUT" ]]; then
  SIZE="$(du -h "$OUTPUT" | cut -f1)"
  echo "✓ PDF output: ${OUTPUT} (${SIZE})"
  echo
  echo "  If TOC / pagination are not ideal, see the troubleshooting section of references/pdf-output.md."
else
  echo "✗ Browser reported success but the output file does not exist: $OUTPUT" >&2
  exit 4
fi
