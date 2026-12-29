import { Article, Hero, Lead, Raw } from "reacticle";
import { SectionOpening } from "./sections/01-opening";

// Article.tsx is the ASSEMBLER, owned by the main agent. It imports and orders
// Section components — it must NOT contain Section bodies inline.
//
// Iron rule: each Section is an independent component file (article/sections/NN-*.tsx);
// writing multiple Sections directly here is strictly forbidden. This lets multiple
// agents each write one section file in parallel, while the main agent handles merging
// and stability here. See references/section-build.md for details.
//
// width (narrow/regular/wide/full) + toc are confirmed at the Plan Checkpoint and are
// decoupled from the theme (see references/layout.md).
export function ArticleDoc() {
  return (
    <Article toc width="regular">
      <Hero
        title="Article title"
        subtitle="Subtitle: frame what this article solves in one sentence"
        meta={[{ label: "Date", value: "2026-06-08" }]}
      />
      <Lead>Lead: frame the topic and the judgment the reader should take away in one or two sentences.</Lead>

      <SectionOpening />
      {/* Add more section components here in order: <SectionContext /> <SectionMechanism /> ... */}

      {/*
        ─── Colophon ───
        Every Beautiful Article must keep this block, placed before </Article> and after
        all Sections / the Conclusion. It is the article's "imprint", telling the reader
        which workflow generated it.

        Constraints:
          • Do not delete it. Do not move it next to the Hero or float it into a corner.
          • The text format is fixed: Made with beautiful-article (linked to the github repo) · <theme> theme
          • The theme name (the __THEME__ placeholder below) is written by the scaffold;
            when switching themes, update both this place and <ThemeProvider theme="...">
            in main.tsx.
          • Styling may use only --ra-* tokens, adapting to the theme; keep it low-contrast,
            small-sized, and centered.
      */}
      <Raw title="">
        <footer
          style={{
            marginTop: "var(--ra-space-7, 3rem)",
            paddingTop: "var(--ra-space-4, 1rem)",
            borderTop: "1px solid var(--ra-color-border, currentColor)",
            color: "var(--ra-color-muted, inherit)",
            fontSize: "var(--ra-text-xs, 0.78rem)",
            textAlign: "center",
            letterSpacing: "0.02em",
            opacity: 0.85,
          }}
        >
          Made with{" "}
          <a
            href="https://github.com/ConardLi/garden-skills"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "inherit",
              textDecoration: "underline",
              textUnderlineOffset: "0.2em",
            }}
          >
            beautiful-article
          </a>{" "}
          · __THEME__ theme
        </footer>
      </Raw>
    </Article>
  );
}
