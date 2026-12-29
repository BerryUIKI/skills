#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────
# scaffold.sh — one-click scaffold that creates a video-presentation project.
#
# Usage:
#   bash scripts/scaffold.sh <target-dir> [--theme=<id>]
#   bash scripts/scaffold.sh --list-themes
#
# Examples:
#   bash <path-to-web-video-presentation>/scripts/scaffold.sh ./presentation
#   bash <path-to-web-video-presentation>/scripts/scaffold.sh ./talk --theme=paper-press
#   bash <path-to-web-video-presentation>/scripts/scaffold.sh --list-themes
#
# After running, see SKILL.md "Phase 2.4 implement a chapter" + references/CHAPTER-CRAFT.md
# to learn how to write each chapter. Flip to references/EXAMPLES/ for complete chapter
# anchors when stuck.
#
# To switch themes afterward, overwrite one file:
#   cp <path-to-web-video-presentation>/themes/<id>/tokens.css \
#      <project>/src/styles/tokens.css
# ─────────────────────────────────────────────────────────────
set -euo pipefail

SKILL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TEMPLATES="$SKILL_DIR/templates"
THEMES_DIR="$SKILL_DIR/themes"
DEFAULT_THEME="midnight-press"

list_themes() {
  echo "Available themes (from ${THEMES_DIR}):"
  echo
  for dir in "$THEMES_DIR"/*/; do
    [[ -d "$dir" ]] || continue
    local meta="$dir/theme.json"
    [[ -f "$meta" ]] || continue
    # No jq; extract fields with simple grep + sed
    local id name desc
    id=$(grep -E '"id"' "$meta" | head -n1 | sed -E 's/.*"id":[[:space:]]*"([^"]+)".*/\1/')
    name=$(grep -E '"nameZh"' "$meta" | head -n1 | sed -E 's/.*"nameZh":[[:space:]]*"([^"]+)".*/\1/')
    desc=$(grep -E '"descriptionZh"' "$meta" | head -n1 | sed -E 's/.*"descriptionZh":[[:space:]]*"([^"]+)".*/\1/')
    printf "  • %-18s %s\n      %s\n\n" "$id" "$name" "$desc"
  done
  echo "Select one with --theme=<id>. Default: ${DEFAULT_THEME}."
}

# ── Parse arguments ──
TARGET=""
THEME="$DEFAULT_THEME"
for arg in "$@"; do
  case "$arg" in
    --list-themes)
      list_themes
      exit 0
      ;;
    --theme=*)
      THEME="${arg#--theme=}"
      ;;
    --*)
      echo "✗ Unknown argument: $arg" >&2
      exit 1
      ;;
    *)
      if [[ -z "$TARGET" ]]; then TARGET="$arg"; fi
      ;;
  esac
done

TARGET="${TARGET:-presentation}"
THEME_DIR="$THEMES_DIR/$THEME"
THEME_TOKENS="$THEME_DIR/tokens.css"

if [[ ! -d "$THEME_DIR" || ! -f "$THEME_TOKENS" ]]; then
  echo "✗ Theme '${THEME}' not found. Available themes:" >&2
  echo >&2
  for dir in "$THEMES_DIR"/*/; do
    [[ -d "$dir" ]] || continue
    echo "    • $(basename "$dir")" >&2
  done
  exit 1
fi

if [[ -d "$TARGET" && -n "$(ls -A "$TARGET" 2>/dev/null || true)" ]]; then
  echo "✗ Target directory '${TARGET}' already exists and is non-empty; aborted." >&2
  exit 1
fi

if ! command -v npm >/dev/null; then
  echo "✗ npm is required but was not found in PATH." >&2
  exit 1
fi

echo "▸ Creating a Vite + React + TS project in $TARGET"
echo "▸ Using theme: $THEME"
npm create vite@latest "$TARGET" -- --template react-ts >/dev/null

cd "$TARGET"
echo "▸ Installing dependencies (may take a while)..."
npm install >/dev/null 2>&1

echo "▸ Installing tsx (used by the extract-narrations script)..."
npm install --save-dev tsx >/dev/null 2>&1

echo "▸ Replacing the default boilerplate with the demo skeleton"

# Remove the Vite default boilerplate we don't want
rm -f \
  src/App.tsx src/App.css \
  src/main.tsx src/index.css \
  src/assets/react.svg \
  public/vite.svg \
  README.md
rmdir src/assets 2>/dev/null || true

# Copy scaffold files to the project root
mkdir -p \
  src/styles src/hooks src/components src/registry \
  src/chapters/01-example \
  public scripts

cp "$TEMPLATES/vite.config.ts" .
cp "$TEMPLATES/index.html" .

cp "$TEMPLATES/src/main.tsx" src/main.tsx
cp "$TEMPLATES/src/App.tsx"  src/App.tsx

# tokens.css comes from the selected theme
cp "$THEME_TOKENS"                          src/styles/tokens.css
cp "$TEMPLATES/src/styles/base.css"         src/styles/base.css
cp "$TEMPLATES/src/styles/animations.css"   src/styles/animations.css
cp "$TEMPLATES/src/styles/fonts.css"        src/styles/fonts.css

cp "$TEMPLATES/src/hooks/useStageScale.ts"   src/hooks/useStageScale.ts
cp "$TEMPLATES/src/hooks/useStepper.ts"      src/hooks/useStepper.ts
cp "$TEMPLATES/src/hooks/useAudioPlayer.ts"  src/hooks/useAudioPlayer.ts
cp "$TEMPLATES/src/hooks/useAutoMode.ts"     src/hooks/useAutoMode.ts

cp "$TEMPLATES/src/components/Stage.tsx"          src/components/Stage.tsx
cp "$TEMPLATES/src/components/MaskReveal.tsx"     src/components/MaskReveal.tsx
cp "$TEMPLATES/src/components/ProgressBar.tsx"    src/components/ProgressBar.tsx
cp "$TEMPLATES/src/components/ProgressBar.css"    src/components/ProgressBar.css
cp "$TEMPLATES/src/components/AutoStartGate.tsx"  src/components/AutoStartGate.tsx
cp "$TEMPLATES/src/components/AutoStartGate.css"  src/components/AutoStartGate.css
cp "$TEMPLATES/src/components/AutoToggle.tsx"     src/components/AutoToggle.tsx
cp "$TEMPLATES/src/components/AutoToggle.css"     src/components/AutoToggle.css

cp "$TEMPLATES/src/registry/types.ts"    src/registry/types.ts
cp "$TEMPLATES/src/registry/chapters.ts" src/registry/chapters.ts

cp "$TEMPLATES/src/chapters/01-example/Example.tsx"     src/chapters/01-example/Example.tsx
cp "$TEMPLATES/src/chapters/01-example/Example.css"     src/chapters/01-example/Example.css
cp "$TEMPLATES/src/chapters/01-example/narrations.ts"   src/chapters/01-example/narrations.ts

# Audio pipeline scripts (extract-narrations + synthesize-audio runner +
# pluggable TTS providers under tts-providers/).
cp "$TEMPLATES/scripts/extract-narrations.ts"  scripts/extract-narrations.ts
cp "$TEMPLATES/scripts/synthesize-audio.sh"    scripts/synthesize-audio.sh
chmod +x scripts/synthesize-audio.sh

mkdir -p scripts/tts-providers
cp "$TEMPLATES/scripts/tts-providers/README.md"   scripts/tts-providers/README.md
cp "$TEMPLATES/scripts/tts-providers/minimax.sh"  scripts/tts-providers/minimax.sh
cp "$TEMPLATES/scripts/tts-providers/openai.sh"   scripts/tts-providers/openai.sh

# Wire the audio scripts into npm so contributors don't have to remember
# the exact command. Uses node to merge into the existing package.json.
node -e '
const fs = require("fs");
const p = JSON.parse(fs.readFileSync("package.json", "utf8"));
p.scripts = Object.assign({}, p.scripts, {
  "extract-narrations": "tsx scripts/extract-narrations.ts",
  "synthesize-audio":   "bash scripts/synthesize-audio.sh",
});
fs.writeFileSync("package.json", JSON.stringify(p, null, 2) + "\n");
'

# Leave a marker so the project's starting theme can be looked up later
{
  echo "$THEME"
} > .theme

# Run a typecheck once to confirm the wiring is OK
echo "▸ Running typecheck ..."
if npx tsc --noEmit; then
  echo "✓ typecheck passed"
else
  echo "✗ typecheck failed — see the errors above" >&2
  exit 1
fi

cat <<EOF

✓ Done. Next steps:

  1. cd $TARGET
  2. npm run dev      # default http://localhost:5174 (port switches automatically if taken)

Current theme: ${THEME} (see .theme)

Then:

  • Click anywhere on the stage to advance the global step counter.
  • Hover the bottom edge to reveal the progress bar; hover the top-right corner to reveal the playback mode toggle.
  • Replace src/chapters/01-example/ with your own chapters
    (flow in SKILL.md "Phase 2.4 implement a chapter" — a complete version per chapter
    done in one pass, no skeleton / refinement two-step; the animation choice is decided by
    the chapter agent per CHAPTER-CRAFT.md Part 0 principle 7 + Part 1 five questions).
  • Register every new chapter in src/registry/chapters.ts.
  • **Every chapter must have a narrations.ts** (same directory as Example.tsx);
    array length = step count, the single source of truth for audio synthesis + Auto mode.
  • When the chapter changes, bump the trailing version number of STORAGE_KEY in src/hooks/useStepper.ts.

Recording:

  • Manual mode: open http://localhost:5174 directly (click / arrow keys advance)
  • Semi-automatic: add ?audio=1 to the URL — audio follows the step, but you advance manually
  • Fully automatic recording: add ?auto=1 to the URL — press SPACE once to start, the whole piece plays + advances automatically
                Press M anytime to switch between the three modes.

Audio synthesis (optional, before recording):

  npm run extract-narrations    # Scan all chapter narrations.ts -> audio-segments.json
  npm run synthesize-audio      # Default minimax provider synthesizes -> public/audio/<id>/<step>.mp3
                                # Switch provider: PRESENTATION_TTS=<name> npm run synthesize-audio
                                # Custom / no mmx installed: see scripts/tts-providers/README.md

Required reading when writing chapters (single entry, paths inside the Skill repo):

  • $SKILL_DIR/references/CHAPTER-CRAFT.md
      Part 0 ten principles / Part 1 five opening questions / Part 2 relation -> action decision tree /
      Part 3 visual toolbox / Part 4 duration / Part 5 anti-AI-tell anti-patterns /
      Part 6 hard code rules / Part 7 completion checklist / Part 8 feedback quick reference
  • $SKILL_DIR/themes/$THEME/theme.json
      See descriptionZh / mood / bestFor — reference the theme character
      (animation / duration / font size / emoji are freely decided by the chapter agent per chapter)

Flip to when stuck:

  • $SKILL_DIR/references/EXAMPLES/
      Complete chapter anchors (hook / list style) — look at the "form", don't copy verbatim

To switch to another theme, overwrite tokens.css:
  cp $SKILL_DIR/themes/<id>/tokens.css src/styles/tokens.css

To create your own theme, see $SKILL_DIR/references/THEMES.md.

EOF
