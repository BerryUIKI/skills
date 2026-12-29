import { Section, Aside, Raw } from "reacticle";

// One Section per file. In parallel builds a single subagent owns this file and
// must not touch Article.tsx or other section files. See references/section-build.md.
//
// Rules of thumb (references/component-policy.md + raw-policy.md):
//   - Prose is the body. Write paragraphs as <Section> children.
//   - Semantic components (Aside / Quote / Table / RiskList ...) are accents.
//   - Raw is freely used but hand-authored for THIS section, token-driven.
export function SectionOpening() {
  return (
    <Section index="01" title="Section 1">
      <p>Body paragraphs go in children — this should be the main body of the article; write as much prose as possible, explaining the background, reasoning, and conclusion clearly.</p>
      <p>Write another paragraph to keep the reading rhythm. Semantic components are used only when the content genuinely matches that structure.</p>

      <Aside tone="principle" label="Key judgment">A one-sentence core judgment that serves as the highlight for this section.</Aside>

      <Raw title="Inline SVG hand-authored for this section (colors taken from theme tokens)">
        <svg viewBox="0 0 240 60" width="100%">
          <polyline
            points="0,50 40,42 80,46 120,20 160,28 200,8 240,14"
            fill="none"
            stroke="var(--ra-color-accent)"
            strokeWidth="2"
          />
        </svg>
      </Raw>
    </Section>
  );
}
