// ⚠️ This is anchor reference code; it is not compiled by any project.
//    When copying into a real project (presentation/src/chapters/NN-list/),
//    change the two imports below to:
//      import { MaskReveal } from "../../components/MaskReveal";
//      import type { ChapterStepProps } from "../../registry/types";
import { MaskReveal } from "../../../templates/src/components/MaskReveal";
import type { ChapterStepProps } from "../../../templates/src/registry/types";
import "./chapter.css";

/**
 * list-reveal · complete chapter example
 * ─────────────────────────────────────────
 * Bound to the newsroom theme by default.
 *
 * Key moves:
 * - Slots use hero-num (oversized serif) instead of plain text numbers
 * - Intro uses masthead double rule + serif big text
 * - Slot state switch has dedicated animation:
 *     ghost  -> active: mask reveal title + number slam (accent red)
 *     active -> past  : accent dimmed (filter)
 * - Key: all slots' React node positions don't rearrange, only className switches
 */
const ITEMS = [
  { num: "01", title: "Text rendering", body: "Text in the image can be written out correctly" },
  { num: "02", title: "Instruction following", body: "Can take very specific requirements" },
  { num: "03", title: "Photo realism", body: "Light / material / people close to real" },
];

export default function ListRevealChapter({ step }: ChapterStepProps) {
  // step 1 — intro
  if (step === 0) {
    return (
      <div className="lr-scene scene-pad lr-intro">
        <header className="lr-masthead">
          <span className="lr-rule" />
          <span className="lr-kicker">Part 1</span>
          <span className="lr-rule" />
        </header>
        <MaskReveal show duration={1100}>
          <h1 className="lr-intro-h">
            Where it's<span className="lr-em">strong</span>
          </h1>
        </MaskReveal>
        <MaskReveal show delay={400} duration={900}>
          <div className="lr-intro-sub">Three things — one by one</div>
        </MaskReveal>

        <div className="lr-grid">
          {ITEMS.map((it) => (
            <Slot key={it.num} state="ghost" item={it} />
          ))}
        </div>
      </div>
    );
  }

  const activeIdx = step - 1;
  return (
    <div className="lr-scene scene-pad">
      <header className="lr-masthead">
        <span className="lr-rule" />
        <span className="lr-kicker">Part 1 · Where it's strong</span>
        <span className="lr-rule" />
      </header>

      <div className="lr-grid">
        {ITEMS.map((it, i) => {
          const state =
            i < activeIdx ? "past" : i === activeIdx ? "active" : "ghost";
          return <Slot key={it.num} state={state} item={it} />;
        })}
      </div>
    </div>
  );
}

function Slot({
  state,
  item,
}: {
  state: "ghost" | "active" | "past";
  item: { num: string; title: string; body: string };
}) {
  return (
    <div className={`lr-slot lr-slot-${state}`}>
      <div className="lr-slot-num">{item.num}</div>
      <div className="lr-slot-content">
        {state !== "ghost" && (
          <>
            <MaskReveal show duration={900} key={`${item.num}-title`}>
              <div className="lr-slot-title">{item.title}</div>
            </MaskReveal>
            {state === "active" && (
              <MaskReveal show delay={350} duration={900}>
                <div className="lr-slot-body">{item.body}</div>
              </MaskReveal>
            )}
          </>
        )}
      </div>
    </div>
  );
}
