# Textbook line (textbook-line)

> One navy ink, serif lettering, white-ground hairline frames. Like a STEM textbook figure: clean, proper, photocopy-proof.
> Reference (grammar only): system block diagrams and flowcharts in classic CS and communications textbooks.

## What it is / what it is not

- Essence: the whole figure uses a single navy ink. Boxes are white-ground hairline frames; data and storage carry only a faint blue layer. Notes and edge labels are italic serif, reading like marginal notes in textbook text.
- Not `journal-plain` with a different color. `journal-plain` is black sans-serif with colorblind-safe category colors; here it is monochrome serif, categories distinguished by shape only.

## Recognition signals

| Signal | What it looks like |
|---|---|
| One ink | Lines, text, arrows all navy `#15305a` |
| Serif body | Labels serif; notes and edge labels italic |
| Hairline right angle | 0.9 width, right-angle corners with no radius, solid small arrows |
| Square | Nodes and groups are right-angled |
| Faint blue for data only | `data`, `store` have a faint blue layer; `module` white |
| Crimson correction | Focal node outline switches to crimson, like a teacher's mark |

## Tasteless version

Navy plus gold, gradient title bars, and 3D-shadow "hardcover textbook cover". Textbook figures look good because they are plain.

## Fit

- Destinations: journals, theses, lecture notes, textbooks, technical docs. Still legible in black-and-white copy.
- Content: system block diagrams, algorithm flow, protocol layers, concept relations.
- Not for figures needing five or six categories by color; switch to `ml-paper-pastel` or `journal-plain`.

## Rules

- Fonts: serif (Times New Roman and metric-compatible); Chinese uses the system Song. Group titles bold.
- Colors: ink navy, accent crimson; at most two hues per figure.
- Groups are thin solid frames, no backing fill.

## What you may change

- Ink (`color.ink`, `color.line`) to pure black or dark brown, minding contrast with the paper.
- Accent (`color.focal`).
- In `color.override`, the faint blue backing for data and storage can be set to `#ffffff` for pure line drawing.

## Pitfalls

- When a journal requires sans-serif (Nature recommends Arial), use `journal-plain`.
- If all nodes are `module`, the whole figure is a wash of white frames; assign `kind` by meaning and let shape distinguish.
