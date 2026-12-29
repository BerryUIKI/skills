# Data Motion (data-motion)

> Numbers and charts are the protagonists themselves: bars grow, lines are drawn, numbers roll and settle; every change corresponds to one fact.
> References (learn the grammar only): data-journalism motion graphics (The Pudding, NYT, Bloomberg visualizations), Tufte's data-ink ratio, Hans Rosling-style animated charts. Do not copy specific charts.

## Essence / What It Is Not
- Essence: **every visual change encodes a data value** (length, area, position, color); remove all decoration that does not convey information; the chart tells the story while moving.
- Not: decorative "tech feel" fake charts; nor 3D pie charts.

## Recognition Signals: Pick 2–3 per Piece
| Signal | What It Looks Like | Suited Themes |
|---|---|---|
| Growing bars | Grow from 0, counting in sync | Comparison, ranking |
| Drawn line chart | The line draws itself over time, labels follow the line end | Trend, time |
| Rolling count | A number rolls to its final value, landing with a light thud | Single result |
| Highlight one, gray out the rest | One datum keeps its color, others recede to gray | Us vs. others |
| Axis rescale | Pull back and change the scale, big bars become small dots | Exponential growth, scale |
| Unit chart | One dot or small icon represents a unit, stacked into the whole | Headcount, sense of quantity |
| Area and proportion | Area of circles and squares shows share | Share, composition |
| Map | Points, heat zones, connections on a map | Geographic distribution |
| Ranking race | Bar chart swaps positions over time | Historical change |
| Annotation callout | A leader line points to a point, a conclusion written beside it | Inflection point, key event |

Rules:
- Pick 2–3 per piece, at least one of which does not appear in the "most cliché version" below.
- Select signals from the theme; do not use them all in order.
- Chart type is decided by the data: line for time series, bar for comparison, area or unit chart for composition. The signal picks how to tell the story within what the data allows.

## The Most Cliché Version of This Style
- Visuals: dark base, glowing bar-chart race, a rolling counter in the corner, one big inverted-color number at the end.
- Sound: denser and denser ticks plus an impact on the number landing.
- In the brief's style field, state which clichés this piece breaks down, or why it deliberately keeps them (e.g., the user explicitly wants the classic version). When keeping them, spend the effort on composition, camera, pacing, or one unexpected memorable detail.

## Fit
- Uses: data highlights, results shown in product promos, year-in-review.
- Content: growth, comparison, ranking, distribution, change over time. **Data must come from the user or a reliable source.**

## Technical Approach
Canvas 2D or SVG, write your own scale (`scale = v => lerp(r0, r1, (v - d0) / (d1 - d0))`). Curves are drawn with an SVG path + `stroke-dashoffset`, or point by point on Canvas up to the current progress. Numbers use a monospace font.

## Material and Rendering
- Remove redundant gridlines and borders; the axis keeps only necessary ticks, in a very light color.
- Bars and areas grow from 0; lines have a dot at the start and a label at the end.
- Highlight one datum, gray out the rest (the most powerful technique).
- Labels sit directly beside the data; no legend.

## Color Palette
The values below are examples; follow the idea, do not copy them verbatim.
- Base `#FAFAF7` / Ink `#1A1A1A` / Gray `#BDBAB3` / Accent `#E4572E`
- Base `#0E0F12` / White `#EDEDED` / Gray `#4A4D55` / Accent `#4FD1C5`
- Rule: color carries semantics only (highlight / rest, growth / decline), not decoration; at most two semantic colors.
- Derivation: light or dark base both work; color carries semantics only, at most two semantic colors (highlight and rest, growth and decline), drawn from the brand or the data meaning. Orange-red plus gray is the most common combination.

## Typography
Numbers use monospace or fonts with tabular figures (JetBrains Mono, IBM Plex Sans, Inter Tight tnum); titles use an editorial sans or serif.

## Motion
- Bars and areas: `glide` or spring `{2.4, 0.85}`, staggered 40–80 ms.
- Lines: drawn at a constant speed over time (the time axis is linear, so constant speed is correct here); the label follows as the line reaches the current point.
- Number rolling: `outExpo` 1.5–2.5 seconds, landing with a light thud.
- Ranking changes: elements swap positions smoothly (spring), no teleporting.

## How the Picture Comes Alive
- Mostly still: in this style motion encodes data; if things still sway after the data settles, it reads as if the values are changing.
- Only the "current" state may be alive: a breathing dot at the line end, a light pulse on the latest data point, the label following the line end.

## Camera Grammar
| Camera Movement | Expresses | Suited Content |
|---|---|---|
| Fixed camera | Let the data speak for itself | Most charts |
| Push in to one data point | Focus | Key number, inflection point |
| Pull back and rescale | Scale awe | Exponential growth, "it was this big all along" |
| Pan along the time axis | Time advancing | Long time series |

## Sound Palette
Tick (one per data point, getting denser), `impact` or `bell` on number landing, gentle pad. Tier 1 synthesis suffices.

Groove and harmony (examples, not exhaustive): straight beat, or let the data itself generate the rhythm (the density of value changes is the density of ticks); the scale rises as values rise and falls as they fall. Cumulative curves (each data group entering one voice) suit well.

## Native Techniques
- Highlight one, gray out the rest: suits "us vs. others".
- Pull back and rescale, former big bars become small dots: suits exponential growth, scale comparison.
- One number rolls to its final value, the picture inverts color: suits a single result.

## Variation Space
- Structure: one number telling one story; before/after comparison; ranking race.
- Opening: a huge question mark or 0; the axis expands from one point.
- Ending: the most important number freezes, with a small source line below.

## Pitfalls
- **Fabricating data**: flag any uncertain number for the user to verify; write the source on the picture.
- Bars not starting from 0 or a truncated axis mislead the audience. When truncation is unavoidable, write "the vertical axis does not start at 0" on the picture.
- A number staying too short to read: key numbers stay at least 2.5 seconds.
- Getting multiples wrong: "rose by 9 times" means 10× the original; "rose to 9× the original" is the true 9×. Conclusions on the picture must be computable from the numbers shown; actually recalculate during review.
- Placeholder data unlabeled: when the user gave no real data and this is just a demo of the effect, label every shot containing a chart "illustrative data"; real data must not carry this badge.
- The same numbers not matching up: final value in the thumbnail differs from the expanded one, or counting restarts from 0 after push-in or expansion.
- Unit, currency, or time range omitted, or inconsistent with what the user provided.
- Data appears before the axis: the order should be coordinate system first, then data grows, then only one thing is annotated.
