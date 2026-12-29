# Vintage Archive / Editorial Infographic Poster Template

This file is used to generate vintage-style infographic posters themed around historical figures / scientific concepts / classic theories, presented in a 1940s Bell Labs archive / old newspaper / blueprint / museum publication style.

Typical uses:

- Tribute posters to scientists / thinkers (Shannon / Turing / Curie / Lu Xun...)
- Classic theory visualizations (information theory / quantum mechanics / evolution)
- Course / publication / museum educational posters
- Knowledge explainer SNS / Moments sharing graphics
- Vintage-style cultural merchandise / souvenirs

Characteristics (how this differs from existing poster / infographics templates):

| Template | Style |
|---|---|
| `editorial-cover.md` (existing) | Modern magazine cover |
| `infographics/legend-heavy-infographic.md` (existing) | High-density explainer (modern or natural) |
| `infographics/bento-grid-infographic.md` (existing) | Bento grid modular (modern) |
| **This template** (new) | **Vintage archive / blueprint / old newspaper / museum educational poster** |

**Keywords**: 1940s style, aged paper, ink linework, engraved portrait, navy + charcoal, measurement ticks, formula, archival stamp.

## Applicable Scenarios

- Historical figure + thought / theory tribute posters
- Vintage blueprint / old newspaper / museum publication educational graphics
- Scientific concept visualization (with formula / chart / timeline)
- Cultural merchandise / educational publishing / academic tribute

## When to Use

- The user mentions "vintage infographic / tribute poster / old newspaper style / blueprint style / museum poster"
- The poster theme is a historical figure / classic theory
- Want "high text density + vintage texture"

Do not use:

- Modern flat infographic → use `infographics/legend-heavy-infographic.md`
- Modern bento grid → use `infographics/bento-grid-infographic.md`
- Simple magazine cover → use `editorial-cover.md`
- Daoist / mysticism graphic → go with classical Chinese gongbi (use natural language directly; this template is not forced)

## Priority Order for Asking for Missing Information

1. Subject figure / concept (Claude Shannon / Turing / Lu Xun...)
2. Core theory / formula / model (determines the central diagram)
3. Historical period and archive style (**1940s Bell Labs / 1900 old newspaper / vintage blueprint / museum publication / academy manuscript**)
4. Whether a timeline is needed (affects the theory's historical lineage)
5. Whether a portrait is needed (if real faces are not allowed → use a face-blocking censor / engraved silhouette)
6. Ratio (**16:9 landscape board / 3:4 portrait poster**)
7. Main language (English / Chinese / bilingual)

## Main Template: Vintage Archive Infographic Poster (Figure + Model + Formula + Timeline)

📖 Description

Wide poster: left archive sidebar + central hero model + right formula box + middle-lower theory sections + bottom timeline, including portrait + multiple charts + vintage paper texture.

📝 Prompt

```json
{
  "type": "vintage editorial infographic poster",
  "goal": "Generate a vintage archive / 1940s publication-style explainer poster, densely combining figure / theory / formula / application timeline in one image",
  "subject": "{argument name=\"subject\" default=\"Claude Shannon and information theory\"}",
  "style": {
    "era": "{argument name=\"era\" default=\"1940s Bell Labs archival poster\"}",
    "look": "{argument name=\"paper look\" default=\"aged cream paper, blueprint drafting grid, thin ink linework, muted navy and charcoal printing, subtle stains and paper wear, technical illustration mixed with newspaper editorial design\"}",
    "rendering": "high-detail diagrammatic collage with engraved portrait, scientific charts, labeled panels, and hand-drawn signal graphics"
  },
  "poster": {
    "headline": "{argument name=\"headline\" default=\"Claude Shannon — The Architecture of Information\"}",
    "subheadline": "{argument name=\"subheadline\" default=\"How uncertainty became measurable, and communication became engineering.\"}",
    "topRightMeta": {
      "note": "{argument name=\"meta note\" default=\"NOTE TOSELF No. 6713–2\"}",
      "date": "{argument name=\"meta date\" default=\"MAY 1948\"}",
      "subject": "{argument name=\"meta subject\" default=\"A Mathematical Theory of Communication\"}"
    }
  },
  "layout": {
    "sections": [
      {
        "title": "left archival sidebar",
        "position": "far left vertical column",
        "count": 5,
        "labels": [
          "{argument name=\"sidebar 1\" default=\"BELL LABORATORIES MURRAY HILL, N.J.\"}",
          "{argument name=\"sidebar 2\" default=\"ENGINEERING THE INTANGIBLE\"}",
          "{argument name=\"sidebar 3\" default=\"CLAUDE E. SHANNON 1916–2001\"}",
          "{argument name=\"sidebar 4\" default=\"TOOLS OF THE INFORMATION AGE\"}",
          "{argument name=\"sidebar 5\" default=\"quote panel with hand-set type\"}"
        ]
      },
      {
        "title": "{argument name=\"model title\" default=\"THE COMMUNICATION MODEL\"}",
        "position": "upper middle wide panel",
        "count": 5,
        "labels": ["1 INFORMATION SOURCE", "2 ENCODER", "3 CHANNEL", "4 DECODER", "5 DESTINATION"]
      },
      {
        "title": "{argument name=\"formula title\" default=\"ENTROPY: THE MEASURE OF UNCERTAINTY\"}",
        "position": "upper right box",
        "count": 4,
        "labels": [
          "{argument name=\"formula\" default=\"H(X) = −Σ p(x) log2 p(x)\"}",
          "PROBABILITY DISTRIBUTION p(x)",
          "MORE EVEN → MORE MAXED UNCERTAINTY",
          "MORE LOPSIDED → LESS UNCERTAINTY"
        ]
      },
      {
        "title": "lower theory panels",
        "position": "middle to lower band",
        "count": 3,
        "labels": [
          "{argument name=\"theory A\" default=\"A ENTROPY — uncertainty before a message is known\"}",
          "{argument name=\"theory B\" default=\"B NOISE — randomness that corrupts transmission\"}",
          "{argument name=\"theory C\" default=\"C Redundancy & Error Correction — structure added so signals can survive failure\"}"
        ]
      },
      {
        "title": "{argument name=\"timeline title\" default=\"THEORY THAT TRANSFORMED CIVILIZATION\"}",
        "position": "bottom horizontal timeline",
        "count": 8,
        "labels": [
          "{argument name=\"era 1\" default=\"1840s TELEGRAPHY\"}",
          "{argument name=\"era 2\" default=\"1876+ TELEPHONE NETWORKS\"}",
          "{argument name=\"era 3\" default=\"1930s–40s DIGITAL COMPUTERS\"}",
          "{argument name=\"era 4\" default=\"1950s–60s SATELLITE COMMUNICATION\"}",
          "{argument name=\"era 5\" default=\"1970s INTERNET PROTOCOLS\"}",
          "{argument name=\"era 6\" default=\"1980s–90s DATA COMPRESSION\"}",
          "{argument name=\"era 7\" default=\"1990s–2000s CRYPTOGRAPHY\"}",
          "{argument name=\"era 8\" default=\"2010s+ AI & INFORMATION SYSTEMS\"}"
        ]
      }
    ],
    "centerpiece": "{argument name=\"centerpiece description\" default=\"a large abstract cloud of blue and gray signal noise, dots, lines, and waveforms behind the communication model, with arrows moving left to right through the five stages\"}"
  },
  "visualElements": {
    "portrait": {
      "subject": "{argument name=\"portrait subject\" default=\"Claude Shannon\"}",
      "placement": "left-center",
      "style": "{argument name=\"portrait style\" default=\"black-and-white archival seated portrait at a desk with the face intentionally obscured by a pale square censor block, wearing suit and tie, writing on paper\"}"
    },
    "objectsLeft": [
      "{argument name=\"object 1\" default=\"rotary telephone on desk\"}",
      "{argument name=\"object 2\" default=\"open notebook or papers\"}",
      "{argument name=\"object 3\" default=\"technical console with CRT screen and knobs behind portrait\"}",
      "{argument name=\"object 4\" default=\"small icon row of 4 tools: oscilloscope, signal meter, relay, punched tape\"}"
    ],
    "centerModel": [
      "book and symbols under source",
      "binary digits under encoder",
      "large noisy channel cloud with wave overlays",
      "binary digits and interpretation under decoder",
      "light bulb icon under destination"
    ],
    "chartsAndDiagrams": [
      "bar chart for entropy probabilities",
      "two low vs high entropy mini bar charts",
      "tree diagram and entropy notation",
      "signal distortion sketches labeled thermal noise / cross talk / distortion",
      "error-correction binary pipeline from original message to recovered message"
    ],
    "bottomDecor": ["small waveform legend with sine wave, digital signal, and noise", "archival stamp or footer on lower right"]
  },
  "color": {
    "background": "{argument name=\"paper color\" default=\"warm ivory paper\"}",
    "primaryInk": "{argument name=\"primary ink\" default=\"dark navy\"}",
    "secondaryInk": "{argument name=\"secondary ink\" default=\"charcoal gray\"}",
    "accent": "{argument name=\"accent ink\" default=\"faded steel blue\"}"
  },
  "composition": "symmetrical wide poster with dense boxed annotations, fine border lines, and a museum-quality educational infographic feel",
  "textDensity": "very high, with many small labels, formulas, captions, and historical notes in a carefully organized grid",
  "aspectRatio": "{argument name=\"aspect ratio\" default=\"16:9 landscape\"}",
  "constraints": {
    "must_keep": [
      "Vintage 1940s print texture (aged paper / grid / pen line / ink color)",
      "All 4 core elements — formula / model / timeline / portrait — appear and are legible",
      "Palette strictly limited to ivory + 1 primary ink + 1 secondary ink + 1 accent",
      "If a real person is used, the face gets censor block / engraved silhouette / blur treatment"
    ],
    "avoid": [
      "Modern flat icons / gradients → immediately break the vintage texture",
      "Formula errors or omissions (LaTeX characters must be described clearly in the prompt)",
      "Timeline over 8 nodes making each node illegible",
      "Portrait area too large crushing the information density (should be ≤ 25% of total area)",
      "Neon / fluorescent colors"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: subject, headline, concrete formula / model / timeline content
- **Can default**: era, paper look, portrait style, centerpiece description
- **Can randomize**: sidebar 5 short lines, bottom decor

### Auto-Completion Strategy

- User gives the subject figure → core model / formula / timeline inferred automatically
- Portrait treatment unspecified → default to censor block covering the face (avoid real-face generation failure)
- Paper / ink colors unspecified → use template default ivory + navy + charcoal + steel blue

## Variant 1: Chinese Scholar / Writer Tribute Edition (Lu Xun / Qian Xuesen / Shen Kuo...)

📝 Prompt

```json
{
  "type": "vintage editorial infographic poster, Chinese scholar tribute edition",
  "subject": "{argument name=\"chinese subject\" default=\"Lu Xun and the Modern Vernacular Chinese Movement\"}",
  "style_override": {
    "era": "publication from the 1920s New Culture Movement era",
    "look": "aged beige xuan paper with woodblock-print effect, vermilion seal stamps, vertical traditional or simplified Chinese mixed with English translation notes",
    "ink": "ink black + vermilion red + gray-blue"
  },
  "language_override": "Primarily Chinese + small English notes",
  "extra_elements": ["traditional seal", "vertical title", "brush signature", "thread-bound book border decoration"]
}
```

### When to Choose This Variant

- Chinese scholars / writers / historical figures
- Education / publishing / cultural tribute
- Want an "Oriental literati style" rather than a "Western archive style"

## Variant 2: 3:4 Portrait Hardcover Poster (Suited to Print / Merchandise Sales)

📝 Prompt

```json
{
  "type": "vintage editorial infographic poster, vertical print edition",
  "aspectRatio_override": "3:4 portrait poster",
  "layout_override": {
    "structure": "top hero portrait + middle theory section + bottom timeline; sidebar moved to bottom strip",
    "headline_position": "very top, large serif"
  },
  "use_case": "Limited-edition print poster / cultural merchandise"
}
```

### When to Choose This Variant

- Merchandise sold (A2 / A3 printed poster)
- Educational institution classroom display
- Want a "wall-ready" finished product

## Variant 3: Museum Exhibition Panel Edition (Bilingual, More Educational)

📝 Prompt

```json
{
  "type": "museum exhibition panel infographic",
  "language": "bilingual (English + primary language)",
  "extra_sections": ["Acknowledgments", "Further Reading", "QR code square (museum app)"],
  "must_keep": ["All annotations bilingual", "Acknowledgments / sources must appear at the bottom"]
}
```

### When to Choose This Variant

- Real museum / exhibition publication
- Educational institution course panel
- Academic tribute scenario

## Pitfalls to Avoid

- ❌ Gradients / neon / modern flat icons → immediately break the vintage feel
- ❌ Figure drawn too large, occupying 50%+ of the area → model / formula / timeline should dominate, portrait auxiliary
- ❌ Formula errors or missing formula (core theory must be legible)
- ❌ Timeline nodes > 10 → illegible; keep to 6-8
- ❌ Letting the model generate a real human face → prefer censor block / engraving / blur
- ❌ Using only one font size → vintage posters need 4-5 hierarchy levels
- ❌ Using modern web fonts (describe as serif / hand-set / engraved type)
- ❌ Misspelling the subject's name (names appearing repeatedly must be spelled out explicitly in the prompt)
