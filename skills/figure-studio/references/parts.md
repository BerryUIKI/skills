# Parts library

Things that recur in method figures: tensors, feature maps, matrices, token sequences, the encoder trapezoid, trainable and frozen badges. A part is a parameterized drawing routine drawn with the current style's pen, so the same tensor cube is a clean block in a paper style and hand-drawn in a hand-drawn style.

## Icon parts

Written on the node's `glyph`. The node draws as this icon, with the label below it.

| `glyph` | Draws as | Common `kind` |
|---|---|---|
| `tensor` | Cube, a tensor or batch of data | `data` |
| `featuremap` | A few offset square sheets, a feature map | `data` |
| `matrix` | A 4×4 grid with some cells filled, a matrix or attention map | `data` |
| `tokens` | A row of small squares, a token sequence | `data` |
| `vector` | A vertical strip of cells, a vector or embedding | `data` |
| `image` | Image placeholder with mountains and sun | `data` |
| `doc` | Folded-corner document | `data` `artifact` |
| `chat` | Speech bubble, a prompt or conversation | `data` |
| `agent` | Robot avatar | `actor` `module` |
| `user` | Person silhouette | `actor` |
| `db` | Cylinder with a ring, a database | `store` |
| `gear` | Gear, processing or tool | `module` `external` |
| `cloud` | Cloud, an external service | `external` |

```json
{ "id": "x", "kind": "data", "label": "Input patch", "glyph": "tokens" }
```

## Box parts

These three change the box's own shape; the label stays inside.

| `glyph` | Draws as |
|---|---|
| `stack` | Two layers peeking behind the box, a multi-layer stacked model |
| `encoder` | Trapezoid narrowing along the flow |
| `decoder` | Trapezoid widening along the flow |

```json
{ "id": "enc", "kind": "module", "label": "Vision Encoder", "glyph": "encoder", "state": "frozen" }
```

## Status badges

Written on the node's `state`; the badge draws at the node's top right.

| `state` | Badge | Meaning |
|---|---|---|
| `trainable` | Flame | Takes part in training |
| `frozen` | Snowflake | Parameters frozen |
| `active` | Lightning | Currently active |
| `error` | Warning triangle | Errored or failed path |
| `muted` | No badge, faded overall | Background information, not the focus of this figure |

In `ml-paper-pastel`, trainable nodes also switch to a warm color and frozen ones to a cool color, a common practice in ML papers. Grayscale styles keep the badge only.

## Operators

A node with `kind` `operator` draws as a small circle; when the label is one of the symbols below, it draws the matching mark:

| Label | Mark |
|---|---|
| `+` `⊕` | Plus, addition or residual |
| `×` `⊗` `*` | Times, multiplication |
| `-` | Minus |
| `·` `⊙` | Dot, dot product |
| `||` `concat` | Two bars, concatenation |

Other labels of one to three characters write as-is inside the circle, such as `σ`, `Σ`.

```json
{ "id": "add", "kind": "operator", "label": "+" }
```

## Moderation in using parts

- Within one figure, either use parts for all data or plain boxes for all; do not mix. Mixing flat boxes and 3D icons freely is a common reason a method figure looks amateur.
- Use an icon only when it helps the reader recognize "what this is". An icon on every node makes the figure busy.
- Domain-specific icons for biology or chemistry are not here, and none are fetched from outside. When needed, ask the user to provide one, or use a plain box with text.
