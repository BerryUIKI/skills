# Formulas in labels

A node's `label` and `note`, edge labels, annotations, and the text fields of every kind may wrap a LaTeX segment in `$...$`. The engine typesets it itself; no MathJax and no network needed.

```json
{ "id": "att", "kind": "module", "label": "Attention", "note": "$\\sigma(QK^\\top/\\sqrt{d_k})V$" }
```

In JSON, write a backslash twice: `\\frac`, `\\mathbf`.

## What is supported

| Form | Examples |
|---|---|
| Sub/superscript | `x_i` `x_{t-1}` `W^Q` `Q_k^\top` `x'` |
| Greek letters | `\alpha` … `\omega`, `\Gamma` … `\Omega`, `\ell` `\nabla` `\partial` `\infty` |
| Fractions, roots | `\frac{1}{N}` `\sqrt{d_k}` |
| Fonts | `\mathbf{h}` `\mathbb{R}` `\mathcal{L}` `\mathrm{KL}` `\text{Top-}k` `\operatorname{softmax}` |
| Accents | `\hat{y}` `\tilde{x}` `\bar{h}` `\vec{v}` `\dot{x}` |
| Operators and relations | `\sum` `\prod` `\int` `\in` `\le` `\ge` `\neq` `\approx` `\times` `\cdot` `\oplus` `\otimes` `\to` `\Rightarrow` |
| Function names | `\log` `\exp` `\min` `\max` `\arg\max` `\softmax`, upright |
| Space | `\,` `\;` `\quad` `\qquad` |

Not supported: matrices and multi-line environments (`\begin{...}`), `\left`/`\right` auto-sized delimiters (drawn as ordinary brackets), color and font-size commands. When you need these, put the formula in the caption.

## What it looks like

- In the SVG it is real text: variables are Times-style serif italic; `\text{}`, digits, and function names use the label's own font; fraction bars and roots are lines. After a paper-style export, text remains editable in Illustrator.
- Width is measured with the label font's advance table, and the box stretches to the formula's true width; a row with a fraction grows taller automatically and the baseline drops so it does not poke out of the box.
- In hand-drawn styles the formula is also real text, not outlined.
- PPTX, draw.io, and Excalidraw cannot typeset formulas, so they export to Unicode: `hₜ∈ℝᵈ`, `QKᵀ`, `xₜ₋₁`. Characters without a matching Unicode sub/superscript write as `_{CE}`. Fractions write as `(1/N)`, roots as `√(d)`.

## When writing

- Keep formulas short. One symbol or one short expression per label; put long derivations in the caption.
- Spell the same quantity consistently across the figure; do not write `\mathbf{h}_t` as `h_t` one moment and `\mathbf{h}_t` the next.
- A literal dollar sign writes `\$`.
