# Minimal UI (minimal-ui)

> On a clean stage, realistic interface elements morph, click, and drag; every change has a spring feel.
> References (learn the grammar only): Dribbble-caliber interface motion, product animations of Apple / Linear / Vercel, public "interface morph" prompt templates. Do not copy specific brands' interfaces and icons.

## Essence / What It Is Not
- Essence: **the interface itself is the protagonist**, used realistically on a clean, quiet stage: one element continuously morphs into the next state, the cursor truly clicks and drags, and every size and corner-radius change has a spring feel. The stage may be light, brand-colored, or dark, as long as it is quiet and does not compete with the interface.
- Not: cyber HUD, dark plus neon, skeuomorphism; nor a slide where a screenshot is merely panned.

## Recognition Signals: Pick 2–3 per Piece
| Signal | What It Looks Like | Suited Themes |
|---|---|---|
| Morph chain | One button continuously becomes loading, checkmark, card... without cutting the shot | Feature linking, process |
| Cursor operation | Cursor moves, hovers, presses, drags, with realistic acceleration | Interaction, tutorial |
| Floating card | White card with soft shadow lifting off the stage | Product debut |
| Leading and trailing edge stretch | When the indicator moves, the leading edge fast, trailing edge slow, stretched out | Switch, navigation |
| Push-in within real screenshot | Camera pushes to a button in the real product interface | Product promo |
| System controls | Toggle, slider, segmented control, keyboard shortcut hint | Tool products |
| Command palette / search | Query appearing character by character in an input box, result list pops up | Productivity tools, developers |
| Notification and toast | Hint sliding in from a corner, retracting after a few seconds | Status, reminder |
| Light/dark toggle | The same interface flipping between light and dark | Theme, settings |
| Phone or window frame | Interface housed in a minimal device or window frame | Multi-platform product |

Rules:
- Pick 2–3 per piece, at least one of which does not appear in the "most cliché version" below.
- Select signals from the theme; do not use them all in order.
- Real products prefer real screenshots (section 10 of stack.md); signals choose how to present it.

## The Most Cliché Version of This Style
- Visuals: light gray base + one centered white card + blue accent, button → loading spinner → checkmark, pull back to logo at the end.
- Sound: soft click, pop, plus a clean electronic pluck melody.
- In the brief's style field, state which clichés this piece breaks down, or why it deliberately keeps them (e.g., the user explicitly wants the classic version). When keeping them, spend the effort on composition, camera, pacing, or one unexpected memorable detail.

## Fit
- Uses: UI motion demos, product promo shorts, feature introductions, interface segments in portfolio.
- Content: App, SaaS, developer tools, AI products, design systems.

## Technical Approach
DOM / SVG (best text typography) or Canvas. Write styles directly in `render(t)`. Use `--subframes 4` when many quick morphs; `--dpr 2` with thin lines and small text. 60fps is smoother.

## Material and Rendering
- Rounded card (12–28px), 1.5–3px thin outline or none, soft shadow (only on the floating layer: `0 20px 60px rgba(0,0,0,.08)`).
- Icon stroke weight uniform (1.75–2px), no emoji.
- Cursor: simple vector arrow, scales to 0.88 on press with an expanding ring.
- One very light grain layer optional (`--grain 2–3`).

## Color Palette
The values below are examples; follow the idea, do not copy them verbatim.
- Background `#EFEDE8` / Card `#FFFFFF` / Ink `#111111` / Gray `#8A8780` / Accent `#3B5BFF`
- Background `#F5F4F1` / Card `#FFFFFF` / Ink `#0F0F10` / Accent (brand color)
- Rule: the accent color goes only to the currently operated element, or to the moment of successful state.
- Derivation: stage color (warm gray, cool gray, very light brand version, or dark all work) + card + ink + one accent. The accent prefers the brand color; blue is the most common.

## Typography
One clean interface font plus one monospace: Geist, Instrument Sans, Manrope, Inter Tight; monospace Geist Mono or JetBrains Mono. For Chinese, use Source Han Sans Medium / Bold.

## Motion
- Spring presets: indicator, toggle `{3.6, 0.8}`; container `{2.4, 0.75}`; large heading `{1.6, 0.95}`. At most a little overshoot.
- Leading and trailing edges separate (section 2 of recipes.md): the moving bar is stretched.
- When content in a container changes state, old content blurs and fades out 0.1s first, new content enters 0.08s later.
- Drag: while held, value follows cursor position; on release it springs back to snap to the value from the current position.

## How the Picture Comes Alive
- Cursor idle: slight drift or a light hover resting on the button; background progress bars and values keep running; a status dot (online, recording) pulses slowly.
- No decorative motion outside the interface; what is alive should all be states the interface naturally has.

## Camera Grammar
| Camera Movement | Expresses | Suited Content |
|---|---|---|
| Zoom following the current state | Focus on current operation | Every interface state |
| Slight tilt then level back | Energy of state switch | The morphing instant |
| Pull back to the full page | Whole, context | Ending, summary |
| Push into one button | Enter the next feature | Section switch |

## Sound Palette
Interface sounds first: click, tick, pop, swipe, `bell` on success. Music steps back (gain 0.3–0.4): plucked arpeggio (pentatonic), light kick, soft clap. Tier 1 synthesis suffices.

Groove and harmony (examples, not exhaustive): straight beat, light swing (playful interface), or 6/8; major pentatonic, Lydian; call-and-response (action → interface response) suits well; `mallet` (marimba, kalimba) may replace pluck. Dry, short, no sidechain or very light.

## Native Techniques
- Morph chain: button → loading → checkmark → card... one continuous shot. Suits feature linking.
- Over-drag stretching: suits sliders, volume, progress.
- Toggle dot becoming the next component's indicator bar: suits process handoff.

## Variation Space
- Structure: the complete path of a user accomplishing one thing; 10 states of one component; the same card going back and forth between light and dark.
- Opening: the frame the cursor presses the button; a cursor entering a blank picture.
- Ending: all states retract to the original button (loop); pull back to reveal the complete product interface and logo.

## Pitfalls
- Adding `will-change` to scaled elements makes text blurry.
- Old and new text stacked together.
- Shadow too heavy, outline too thick, looks cheap.
- Drawing a fake interface in CSS to impersonate the user's real product: real products need real screenshots.
