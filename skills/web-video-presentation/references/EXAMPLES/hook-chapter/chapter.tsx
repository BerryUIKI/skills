// ⚠️ This is anchor reference code; it is not compiled by any project.
//    When copying into a real project (presentation/src/chapters/NN-hook/),
//    change the two imports below to:
//      import { MaskReveal } from "../../components/MaskReveal";
//      import type { ChapterStepProps } from "../../registry/types";
import { MaskReveal } from "../../../templates/src/components/MaskReveal";
import type { ChapterStepProps } from "../../../templates/src/registry/types";
import "./chapter.css";

/**
 * hook-chapter · complete chapter example
 * ─────────────────────────────────────────
 * Bound to the newsroom theme by default (serif + banner red + print stamp motion).
 *
 * Key moves:
 * - Real assets: <img src="/hook/{name}.png" /> instead of placeholder
 * - Strong type contrast: hero uses --t-display-1 (>= 144px) + slight negative tracking
 * - Dominant action: mask reveal + stamp slam (fitted to the newsroom print character)
 * - Takeover: three images shrink in + oversized text bursts out + accent red bar runs through
 * - Close: brush strikes out the old concept
 *
 * When switching to another theme, freely swap the "stamp slam / brush" equivalent
 * action to that theme's character; keep the structure and type size rhythm.
 */
export default function HookChapter({ step }: ChapterStepProps) {
  // step 1 — three ghosts (refined: add kicker intro + accent red bar)
  if (step === 0) {
    return (
      <div className="hk-scene scene-pad">
        <div className="hk-kicker">
          <span className="hk-kicker-line" />
          <span className="hk-kicker-text">These days</span>
        </div>
        <div className="hk-grid" key={step}>
          {["01", "02", "03"].map((i, idx) => (
            <MaskReveal show key={i} delay={idx * 200} duration={900}>
              <div className="hk-ghost">
                <span className="hk-ghost-num">{i}</span>
                <span className="hk-ghost-label">image</span>
              </div>
            </MaskReveal>
          ))}
        </div>
      </div>
    );
  }

  // step 2-4 — each image owns the visual (real assets + corner stamp + narration)
  // ⚠️ This is a structural example. The concrete counterexample caption / src should
  //    come from this chapter's article supplement field in outline.md (dual-source
  //    principle) — don't copy the placeholder strings below.
  const reveals: Array<{ src: string; label: string; caption: string }> = [
    {
      src: "/hook/<asset-1>.png",
      label: "01 / 03",
      caption: "<counterexample 1 caption, from article §X>",
    },
    {
      src: "/hook/<asset-2>.png",
      label: "02 / 03",
      caption: "<counterexample 2 caption>",
    },
    {
      src: "/hook/<asset-3>.png",
      label: "03 / 03",
      caption: "<counterexample 3 caption>",
    },
  ];
  if (step >= 1 && step <= 3) {
    const r = reveals[step - 1];
    return (
      <div className="hk-scene scene-pad" key={step}>
        <div className="hk-solo-frame">
          <MaskReveal show duration={1100}>
            <div className="hk-solo-img-wrap">
              <img className="hk-solo-img" src={r.src} alt={r.caption} />
              <div className="hk-stamp">FAKE?</div>
            </div>
          </MaskReveal>
          <MaskReveal show delay={400} duration={900}>
            <div className="hk-solo-meta">
              <span className="hk-solo-label">{r.label}</span>
              <span className="hk-solo-caption">{r.caption}</span>
            </div>
          </MaskReveal>
        </div>
      </div>
    );
  }

  // step 5 — takeover: three shrink in + oversized text bursts out + accent red bar
  if (step === 4) {
    return (
      <div className="hk-scene scene-pad hk-takeover" key={step}>
        <div className="hk-mini-row">
          {reveals.map((r, idx) => (
            <img
              key={r.src}
              className="hk-mini"
              src={r.src}
              alt={r.caption}
              style={{ animationDelay: `${idx * 80}ms` }}
            />
          ))}
        </div>
        <span className="hk-accent-bar" />
        <h1 className="hk-hero">
          <MaskReveal show duration={1100}>
            {/* Hero copy comes from outline chapter step 5; this is just a placeholder */}
            &lt;big topic text takeover&gt;
          </MaskReveal>
        </h1>
      </div>
    );
  }

  // step 6 — hook close: brush strike
  return (
    <div className="hk-scene scene-pad hk-close" key={step}>
      <div className="hk-quote-wrap">
        <h2 className="hk-quote">&lt;next hook&gt;</h2>
        <span className="hk-brush" aria-hidden />
      </div>
    </div>
  );
}
