# Section build and multi-agent parallelism

## Iron rule: one Section = one component file

Each Section **must** be a standalone component file; writing multiple Sections directly into one component is strictly forbidden.

```text
article/
  Article.tsx          # assembler (owned by the main agent): imports + orders Sections
  sections/
    01-opening.tsx     # export function SectionOpening() { return <Section .../> }
    02-context.tsx
    03-mechanism.tsx
  raw-blocks/
    01-token-flow.tsx  # large / reused Raw isolated here, imported by the corresponding section
```

- Each `sections/NN-*.tsx` exports one component, internally using `<Section index="NN" title="...">…</Section>`.
- `Article.tsx` only assembles:
  ```tsx
  import { Article, Hero, Lead, Conclusion } from "reacticle";
  import { SectionOpening } from "./sections/01-opening";
  import { SectionContext } from "./sections/02-context";
  export function ArticleDoc() {
    return (
      <Article toc width="regular">
        <Hero ... /><Lead>…</Lead>
        <SectionOpening />
        <SectionContext />
        <Conclusion>…</Conclusion>
      </Article>
    );
  }
  ```
- File-level isolation + reacticle has no bare CSS (styles all go through theme tokens) → multiple agents editing different section files **will not break each other**.

## Section numbering is assigned uniformly by the main agent (avoid numbering chaos)

The `index` of `Section` / `Subsection` is a **hand-written string**; the component neither auto-numbers nor validates it — it just displays it verbatim. So if any section file writes a wrong number (typical: in parallel mode a subagent cannot see its place in the whole article and invents "a 5.1 hanging under chapter 8"), it leaks all the way into the deliverable. Rules:

- **Global numbering belongs to the main agent (assembler).** After the final order is set in `Article.tsx`, the main agent calibrates each Section's `index` to `01 / 02 / 03 …` accordingly, and aligns each Subsection's number prefix to its owning Section (chapter 08 can only have `8.1 / 8.2 …` beneath it).
- **Subagents do not assign global numbers.** When dispatching work, the main agent tells it directly "you are chapter `<NN>`"; the subagent uses this `<NN>` for the `Section index` and this section's Subsection prefixes; when unsure, leave the outline's placeholder, and the main agent reviews everything in the end.
- **Must verify after assembly**: against the TOC display and `outline.md` order, confirm numbers are continuous and monotonic and subsection prefixes are correct (folded into the Technical Reviewer's "section numbering self-consistent across the whole article" checklist in final review).

## Two dev modes (chosen by the user at Checkpoint 2)

The first Section is completed and accepted by the **main agent** first in either mode (the style anchor). The difference starts from the second Section:

### A · single-agent sequential (default, most stable)

The main agent writes `02 → 03 → …` in order; most consistent style, acceptable at any time.

### B · multi-agent parallel (fastest)

Subagents **each own one** `sections/NN-*.tsx` file and develop in parallel. The **main agent owns merging and stability**:

- Maintains the imports and Section order in `Article.tsx` (the single assembly point, avoiding conflicts), and per the final order **uniformly calibrates each Section's `index` and each Subsection's number prefix** (see the previous section "Section numbering is assigned uniformly by the main agent").
- After each parallel round, runs `npm run typecheck` + `npm run build`, fixing build errors.
- Backs up theme and style consistency (color / font / spacing via tokens; character does not drift).
- Resolves duplication / connection issues (whether adjacent sections' arguments carry over).

Slight style variation is expected under parallelism; theme tokens back up visual consistency.

### The parallel subagent prompt must include

```text
You own the file article/sections/<NN>-<id>.tsx; change only this one file, exporting one Section component.
You are chapter <NN> of the whole article (this number is assigned by the main agent; you cannot see your place in the whole article, do not assign another yourself).
Read: this section's passage in the Outline section of plan/plan.md + Brief section (retention ratio) +
      corresponding content of source/source.md + selected theme theme-profiles/<id>.md +
      references/component-policy.md + references/raw-policy.md +
      the first section file as a code-style reference (not a plagiarism target).
Hard rules:
- One file = one Section component; do not touch Article.tsx or other section files.
- Body is the main body; components on demand (default core components first); Raw written on the spot with --ra-* tokens.
- Meet this section's outline task and retention ratio; connect with preceding and following sections.
- Numbering: <Section index="<NN>">; all <Subsection> number prefixes in this section must equal <NN>
  (e.g., if <NN>=08, subsections are 8.1 / 8.2 …); do not copy numbers from other chapters.
- Self-check against the Section checklist in references/review-checklist.md when done.
Do not modify Article.tsx (the main agent handles assembly and numbering calibration uniformly), and do not change the theme.
```

## Each Section completed (mandatory QC · SubAgent · message return)

Per the hard QC protocol, create a **Section Reviewer** SubAgent that checks against the checklist: outline task done / retention ratio matches / connects with neighbors / not over-componentized / body sufficient / Raw and images have a clear purpose / **this section's numbering self-consistent** (`Section index` equals `<NN>`, each `Subsection` prefix equals `<NN>`).

**The SubAgent returns pass/fail + fix points by message** (one-line OK on pass; list fix points on fail); **do not write `review/section-NN-review.md` files**. After receiving fail items, the main agent fixes the corresponding section file directly, then reports this section's delivery. Full prompt template: the Section section of `references/review-checklist.md`.
