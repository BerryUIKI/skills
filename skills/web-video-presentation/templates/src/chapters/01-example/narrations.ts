import type { Narration } from "../../registry/types";

/**
 * Per-step narration for this chapter.
 *
 * Length === number of steps the chapter component renders.
 * Index i === the spoken text for `step === i` in `Example.tsx`.
 *
 * Audio synthesis uses this file directly (see scripts/extract-narrations.ts).
 * Auto-play mode plays `public/audio/<chapter-id>/<i+1>.mp3` at each step
 * and advances when the audio ends (+ a tiny trail pad).
 *
 * Empty string ("") = no audio for this step (silent transition);
 * Auto mode falls back to a short estimate so the presentation still
 * progresses.
 *
 * Rule of thumb: visual animation duration MUST be ≤ narration duration.
 * If your animation needs more time, write longer narration, split the
 * step, or speed the animation up — there is no "minimum hold" knob.
 */
export const narrations: Narration[] = [
  // step 0 — magazine cover
  "This is the example chapter's first step. Replace this line with the voiceover copy for this step.",
  // step 1 — split layout
  "Second step. Each array element corresponds to the screen where step === N in the chapter. The lengths must match exactly.",
  // step 2 — pull-quote close
  "Third step. This array is the single source of truth for audio synthesis + auto-play; it can no longer drift from the chapter code.",
];
