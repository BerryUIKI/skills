# Extracting a style from a reference figure

The user gives a figure they like and says "follow this style". The approach is to derive a new style pack on top of the closest built-in style, overriding only the items read from the reference.

What you take are general traits: palette, line weight, corner radius, fill method, font category, edge shape, spacing rhythm. **Do not copy the reference's content, composition, or brand marks.**

## Steps

**1. Measure the colors**

```bash
fig style extract ref.png --name my-lab --out styles
```

The script reads PNG pixels, measures the background, ink, and the few hues used, and writes `style.json`, `STYLE.md`, and `extract.json` under `styles/my-lab/`, printing a checklist to read. If the reference is a JPG or web screenshot, convert to PNG first (on macOS: `sips -s format png in.jpg --out ref.png`).

If the background is dark, base it on `console-dark`; otherwise on `ml-paper-pastel`. To use another base, add `--base editorial-hairline`.

**2. Look at the figure and fill the checklist**

What pixels cannot measure, you judge by eye. Against the reference, decide item by item, and write into `styles/my-lab/style.json` only the keys that differ from the base style:

| Trait | What to look at | Key to change |
|---|---|---|
| Line weight | Thin, regular, or bold | `pen.width`, `edge.width` |
| Corner radius | Square, small round, or capsule | `metrics.node.radius` |
| Fill | Light solid, none, or hatching | `fill.mode`; lightness of `color.node.fill` |
| Font category | Sans, serif, monospace, or handwriting | Text roles such as `type.label.font` |
| Edges | Right-angle, curve, or straight; filled or open arrow | `edge.geometry`, `edge.radius`, `edge.head` |
| Grouping | Light zone, dashed box, one horizontal rule, or none | `group.fill`, `group.stroke` |
| Spacing | Loose or tight | `metrics.gap`, `metrics.rowGap`, `metrics.node.padX`, `padY` |

Key meanings can be checked against the base style's `style.json`. A derived pack inherits via `extends`; keys not written follow the base style.

**3. Compare side by side**

```bash
fig sheet method.fig.json --styles my-lab,ml-paper-pastel --styles-dir styles --medium doc.wide
```

Put the comparison figure and the reference side by side. Where the difference is clear, go back to step 2 and adjust; **at most two rounds**. The goal is to look like the same family at a glance, not to match pixel by pixel.

**4. Write down what was taken**

In `styles/my-lab/STYLE.md`, list which traits were taken and which use approximations, then hand this note to the user.

## How to use it afterward

A derived pack is found automatically when it sits in the `styles/` directory next to the structure file:

```bash
fig finalize method.fig.json --style my-lab --medium paper.neurips
```

From elsewhere, use `--styles-dir <directory>`.

Derived styles pass the same quality gates as built-in ones. If the extracted palette lacks contrast or fails colorblind separation, the receipt errors out as usual; adjust the colors in `style.json` then, and do not bypass the gate.

## Moderation

- When the reference is someone else's paper or brand figure, learn only its visual language. Redrawing someone else's figure as-is is outside this flow.
- If the reference uses a paid font, replace it with a common font of the same category and say so in the note.
- One reference figure sets only a rough direction. When the user has two or three, follow the traits they share.
