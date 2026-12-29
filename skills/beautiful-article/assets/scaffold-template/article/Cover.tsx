// Cover.tsx — article cover (independent of Article, placed above the TOC + body + colophon)
//
// This file is article-specific (on the same footing as Article.tsx / sections/*.tsx).
// In Phase 4 First Spread, the main agent replaces the [cover content area] below with a
// design customized for the **theme + article thesis**. **Do not touch the shell
// (3:4 ratio, positioning, PDF pagination)**.
//
// Hard constraints (see references/cover.md for details):
//   1. **Fixed 3:4 ratio (screen + PDF)**: do not change aspectRatio; when printing,
//      .ra-cover automatically occupies the first page alone, and keeping the screen
//      version's 3:4 composition avoids Chromium print clipping the inner layout.
//      Let inner elements adapt with percentages / aspect-ratio / inset; do not write
//      absolute px heights.
//   2. **Image + text together**: there must be a visual element plus short text
//      (title + optional subtitle / small label). **Text-only covers are forbidden**.
//      You choose the visual technology (see constraint 5).
//   3. **Faithful to the theme**: colors / font sizes / font weights / borders / rhythm
//      **may use only `--ra-*` tokens**. The cover must refresh along with the theme;
//      do not hardcode colors / font names / pixel font sizes.
//   4. **Faithful to the content**: the cover's main visual and text must echo the
//      article's thesis (at a glance the reader should be able to tell what the article
//      is about).
//   5. **Technology free choice**: inline SVG / CSS geometry / Canvas / complex React
//      components / typographic art / multi-layer gradient / mask / clip-path / any
//      combination — pick whatever works; the final result just needs to look good.
//      **The only prohibition**: remote images (offline-first); base64 raster is allowed
//      only when the Plan Checkpoint "illustration mode" is user-assets / ai-generated.
//   6. **The cover does not carry body content**: do not stuff the Lead's first paragraph,
//      TOC, or reading time in here — the cover only handles "recognition + style signal
//      + arousing the desire to read"; the body starts in the Article below.

export function Cover() {
  return (
    <section
      className="ra-cover"
      aria-label="Article cover"
      data-ra-cover=""
      style={{
        // ── Shell (do not touch) ──
        position: "relative",
        width: "100%",
        // On screen it looks like "a standing book": width capped at 48rem (768px); at
        // the same time the width is **derived from the viewport height**
        // (100vh - 8rem) * 3/4, ensuring the entire 3:4 cover **fits one screen with no
        // scrolling**. 8rem (128px) leaves ample breathing room for the top bar / margins /
        // site nav (a typical case: site nav 60 + container top padding 32 + border 1 ≈
        // 93px, still leaving a 35px margin). The 3:4 ratio is kept intact by aspect-ratio.
        maxWidth: "min(100%, 48rem, calc((100vh - 8rem) * 3 / 4))",
        margin: "0 auto var(--ra-space-7, 3rem) auto",
        aspectRatio: "3 / 4",
        overflow: "hidden",
        // Transparent background: let the outer .ra-root / .gx-reader's --ra-color-bg
        // "paper color" show straight through. The whole visual is one continuous sheet of
        // paper; the cover no longer "carries its own block of color". The cover's
        // recognizability is carried by the inner illustration + border + content layout.
        // If your cover **really needs** an overall tint (e.g. a Memphis theme with large
        // color blocks covering it), you may switch to any theme token such as surface /
        // surface-2 / accent-soft.
        background: "transparent",
        color: "var(--ra-color-fg, inherit)",
        borderRadius: "var(--ra-radius-md, 0)",
        border: "1px solid var(--ra-color-border, currentColor)",
        // let geometric decorations such as ::before spread across the full area
        isolation: "isolate",
      }}
    >
      {/*
        ─── Cover content area · write here ───
        The default placeholder looks like this:
          • A layer of thematic geometric decoration (SVG grid + one accent circle +
            outlined diagonal line)
          • Centered placeholder title, subtitle, small label
        When building, **replace it with a cover customized for the article + theme**. The
        placeholder exists so that "even if replacement is forgotten, it won't render into a
        mess", but **it cannot be delivered as-is**.
      */}
      <CoverPlaceholder />
    </section>
  );
}

// ────────────────────────────────────────────────────────────────────
// Placeholder implementation — the main agent replaces <CoverPlaceholder /> with this
// article's real cover. Deleting this function is fine; keeping it makes the fallback
// placeholder more friendly.
// ────────────────────────────────────────────────────────────────────
function CoverPlaceholder() {
  return (
    <>
      {/* The default placeholder uses SVG for convenience only; it does **not** mean "SVG
       * should be used" — you are fully free to delete this <svg> and switch to CSS
       * gradient layers, Canvas, complex React components, typographic collages, or any
       * other way that produces a good-looking visual. You choose the visual technology;
       * as long as the result looks good. */}
      <svg
        viewBox="0 0 1200 1600"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          color: "var(--ra-color-border, currentColor)",
          opacity: 0.55,
          zIndex: 0,
        }}
      >
        <defs>
          <pattern id="ra-cover-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path
              d="M 80 0 L 0 0 0 80"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="1200" height="1600" fill="url(#ra-cover-grid)" />
        <circle
          cx="900"
          cy="1180"
          r="220"
          fill="var(--ra-color-accent, currentColor)"
          opacity="0.18"
        />
        <line
          x1="80"
          y1="1400"
          x2="560"
          y2="1400"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>

      {/* Text layer */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          display: "grid",
          alignContent: "center",
          justifyItems: "start",
          padding:
            "var(--ra-space-7, 3rem) var(--ra-space-8, 4rem) var(--ra-space-7, 3rem) var(--ra-space-8, 4rem)",
          gap: "var(--ra-space-3, 0.75rem)",
        }}
      >
        <span
          style={{
            fontSize: "var(--ra-text-xs, 0.75rem)",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--ra-color-muted, inherit)",
            opacity: 0.85,
          }}
        >
          COVER · 3 : 4 · Placeholder
        </span>
        <h1
          style={{
            margin: 0,
            fontSize: "clamp(1.6rem, 4.6vw, var(--ra-text-4xl, 3rem))",
            lineHeight: 1.05,
            fontWeight: "var(--ra-font-weight-bold, 700)",
            color: "var(--ra-color-fg, inherit)",
            maxWidth: "70%",
          }}
        >
          Design the cover here, following the article thesis + theme
        </h1>
        <p
          style={{
            margin: 0,
            fontSize: "var(--ra-text-sm, 0.95rem)",
            color: "var(--ra-color-muted, inherit)",
            maxWidth: "70%",
            lineHeight: 1.4,
          }}
        >
          Read <code>references/cover.md</code> and the selected theme's
          <code>theme-profiles/&lt;id&gt;.md</code> first, then replace
          <code>CoverPlaceholder</code> with this article's own image-and-text composition.
          You choose the visual technology (SVG / CSS / Canvas / complex React components /
          any mix); as long as the result looks good; remote images are the only prohibition.
        </p>
      </div>
    </>
  );
}
