# Flowchart / Decision Diagram Template

> ⚠️ **This template generates a raster image (PNG)**, not an editable flowchart from mermaid / draw.io.
> For editable diagrams, use mermaid / draw.io / excalidraw / Figma.

This file is used to generate engineering-style business flowcharts / decision diagrams:

- Business flowcharts (user registration, payment flow, order lifecycle)
- Decision-tree flows (with Yes / No branches)
- Algorithm / data processing flows
- Internal approval / ticket / application flows
- Exception handling / error recovery flows

Characteristics:

- Standard BPMN-like shape semantics:
  - Circle / rounded rectangle = start / end
  - Rectangle = process step
  - Diamond = decision point (with Yes / No branches)
  - Parallelogram = input / output
- Top-to-bottom or left-to-right
- Dark grid background + monospace font (following the technical-diagrams visual system)
- Decision branch color coding (Yes green, No red / gray)

## Applicable Scope

- Business flowcharts
- Decision-tree flows
- Algorithm / data flows
- Error handling / exception flows
- Documentation / blog illustrations

## When to Use

- The user mentions "flowchart / flowchart / decision diagram / decision tree / business process / algorithm flow"
- The user wants "standard BPMN shape semantics with Yes/No decision branches"
- The user accepts a raster image

Do not use:

- The user wants a "step tutorial illustration" (warm, cartoonish) → use `infographics/step-by-step-infographic.md`
- The user wants a "sequence diagram" (actors + messages) → use `technical-diagrams/sequence-diagram.md`
- The user wants a "state machine" (state + transition) → use `technical-diagrams/state-machine.md`
- The user wants "system architecture" (multi-component deployment) → use `technical-diagrams/system-architecture.md`
- The user wants a "comic storyboard process" → use `storyboards-and-sequences/recipe-process-flowchart.md`

## Priority Order for Missing Information

1. Process name ("user registration flow / refund flow / XX algorithm flow")
2. Start / end (what triggers it? what ends it?)
3. Main steps (recommend 5-12; beyond that consider splitting into sub-flows)
4. Decision points (where are branches needed? branch conditions?)
5. Whether there are exception branches / failure loops
6. Flow direction (top-down / left-right)
7. Aspect ratio (top-down 3:4 or 9:16; left-right 16:9)

## Main Template: Standard BPMN-Style Flowchart

📖 Description

The whole diagram flows by BPMN shape semantics "start → process → decision → end", laid out top-to-bottom; decision points use diamonds + two-way branches, arrows labeled Yes/No. Overall engineering feel on a dark grid background.

📝 Prompt

```json
{
  "type": "Engineering-style flowchart / decision diagram",
  "goal": "Generate a business flowchart using standard BPMN shape semantics, usable as README / blog / documentation illustration",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"3:4 portrait\"}",
    "background": "deep slate #0F172A with subtle 1px grid #1E293B at 32px spacing",
    "outer_padding": "60px"
  },
  "title_strip": {
    "title": "{argument name=\"title\" default=\"User Registration Flow\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"with email verification\"}",
    "position": "top-left, JetBrains Mono / SF Mono, light gray"
  },
  "flow_direction": "{argument name=\"flow_direction\" default=\"top-to-bottom\"}",
  "shape_legend": {
    "start_end": {
      "shape": "filled solid circle (start) and target / bullseye circle (end), or fully rounded pill rectangle with label 'Start' / 'End'",
      "color": "cyan #22D3EE for start, rose #FB7185 for end"
    },
    "process": {
      "shape": "rectangle with corner radius 8px",
      "color": "emerald #34D399 border + 12% fill"
    },
    "decision": {
      "shape": "diamond (rotated square)",
      "color": "amber #FBBF24 border + 12% fill",
      "labels": "Yes / No on outgoing arrows; arrow color: emerald for Yes, slate for No"
    },
    "io": {
      "shape": "parallelogram (skewed rectangle)",
      "color": "violet #A78BFA border + 12% fill",
      "use_for": "user input, data writes, external API input/output"
    },
    "subprocess": {
      "shape": "rectangle with corner radius 8px and a smaller secondary rectangle inside (BPMN sub-process notation)",
      "color": "blue #60A5FA border + 12% fill",
      "use_for": "encapsulate sub-processes to keep the main diagram compact"
    }
  },
  "nodes": {
    "count": "{argument name=\"node_count\" default=\"9\"}",
    "items": [
      { "id": "S", "type": "start_end", "label": "Start" },
      { "id": "N1", "type": "io", "label": "User submits email + password" },
      { "id": "N2", "type": "process", "label": "Validate input format" },
      { "id": "N3", "type": "decision", "label": "Email already exists?" },
      { "id": "N4a", "type": "process", "label": "Show error: account exists" },
      { "id": "N4b", "type": "process", "label": "Create user record" },
      { "id": "N5", "type": "process", "label": "Send verification email" },
      { "id": "N6", "type": "decision", "label": "User clicks link within 24h?" },
      { "id": "N7a", "type": "process", "label": "Mark account verified" },
      { "id": "N7b", "type": "process", "label": "Soft-delete record" },
      { "id": "E", "type": "start_end", "label": "End" }
    ]
  },
  "edges": {
    "rule": "edges routed orthogonally along the main axis (vertical when top-to-bottom); decision branches spread horizontally",
    "items": [
      { "from": "S", "to": "N1" },
      { "from": "N1", "to": "N2" },
      { "from": "N2", "to": "N3" },
      { "from": "N3", "to": "N4a", "label": "Yes" },
      { "from": "N3", "to": "N4b", "label": "No" },
      { "from": "N4a", "to": "E" },
      { "from": "N4b", "to": "N5" },
      { "from": "N5", "to": "N6" },
      { "from": "N6", "to": "N7a", "label": "Yes" },
      { "from": "N6", "to": "N7b", "label": "No" },
      { "from": "N7a", "to": "E" },
      { "from": "N7b", "to": "E" }
    ],
    "edge_style": {
      "default": "solid line 1.5px slate #64748B with filled triangle arrowhead",
      "yes_branch": "thin solid line in emerald #34D399 + label 'Yes' near origin in mono 9pt",
      "no_branch": "thin solid line in slate #64748B + label 'No'",
      "exception_branch": {
        "enabled": "{argument name=\"exception_branch_enabled\" default=\"false\"}",
        "style": "dashed rose #FB7185 line, label 'Exception' / 'Error'"
      }
    }
  },
  "swim_lanes": {
    "enabled": "{argument name=\"swim_lanes_enabled\" default=\"false\"}",
    "rule": "if true, divide canvas into vertical / horizontal lanes labeled by actor (e.g. 'User', 'Frontend', 'Backend', 'Email Service'); place each node in its actor's lane"
  },
  "legend": {
    "enabled": true,
    "position": "bottom-right",
    "content": "shape → role mapping (start/end, process, decision, io, subprocess) and edge → meaning",
    "style": "small panel, semi-transparent bg, mono 10pt"
  },
  "constraints": {
    "must_keep": [
      "strict BPMN shape-semantic correspondence",
      "decision node has ≥ 2 branches",
      "every decision branch labeled 'Yes' / 'No' or a specific condition",
      "edges orthogonally routed, labels not overlapping edges",
      "dark background + monospace font",
      "at least 1 start and 1 end",
      "legend mandatory"
    ],
    "avoid": [
      "emoji nodes",
      "drawing decision points as circles / squares (must be diamonds)",
      "drawing processes as diamonds (confusing semantics)",
      "edges flying diagonally / crossing through nodes",
      "more than 15 nodes (split into sub-processes)",
      "decision branches without labels",
      "fancy fonts / gradient fills",
      "drawing the flowchart illustration-style (for step tutorials use step-by-step-infographic)",
      "claiming it is an editable SVG (it is a raster image)"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: `title`, start + end, node list (with type), decision branch conditions
- **Can default**: `flow_direction` (top-to-bottom), `background` (dark grid), `shape_legend`, `legend_enabled` (true)
- **Can randomize**: node placement (auto-layout by flow_direction)

### Auto-fill Strategy

- Given 5-7 steps without decisions → default no decisions (pure linear flow)
- User says "include exception handling" → enable `exception_branch_enabled` + add dashed rose line
- User says "multi-role / cross-department / cross-service" → enable `swim_lanes_enabled`
- User says "flow very long, over 12 steps" → ask whether to split into sub-processes
- User asks for light mode → use Variant 1

## Variant 1: Light Flowchart

```json
{
  "modify": {
    "background": "warm off-white #F8FAFC + faint grid #E2E8F0",
    "node_fill": "shape role color × 8% opacity",
    "node_border": "1.5px solid full opacity (use deeper shade for white bg)",
    "label_color": "deep slate #0F172A",
    "edge_color": "slate #475569",
    "vibe": "suitable for white-background documentation sites / print"
  }
}
```

## Variant 2: Swim Lanes Cross-Role Flowchart

```json
{
  "modify": {
    "swim_lanes_enabled": true,
    "lane_layout": "vertical lanes (each actor a vertical column)",
    "lane_labels": ["User", "Frontend", "Backend API", "Database", "Email Service"],
    "rule": "place each node in its actor's lane; use thick arrows for edges crossing lanes",
    "use_case": "cross-department approval, cross-service interaction, repeated user-system interaction"
  }
}
```

Applicable: cross-department approval flows, cross-service interaction flows, flows needing clear "who does what".

## Variant 3: Algorithm Pseudocode Visualization Flow

```json
{
  "modify": {
    "title": "Algorithm: <name>",
    "node_label_format": "node labels use pseudocode snippets rather than natural language",
    "rule_extra": "keep loop nodes (curved backward arrows denote loops); variable assignments use the ← symbol",
    "vibe": "suitable as a visual version of a paper's algorithm box"
  }
}
```

Applicable: algorithm visualization, visual version of a paper's algorithm section, teaching handouts.

## Pitfalls to Avoid

- Decision diamonds drawn as squares or circles (semantic confusion)
- Decision branches without Yes / No labels
- More than 15 nodes (visual overload, recommend splitting)
- Emoji node icons
- Edges flying diagonally / crossing nodes / label collisions
- Illustration-style cartoons (use step-by-step-infographic.md)
- 3D / gradient / glass texture
- Multiple starts or ends not clearly marked
- In swim lanes, cross-lane arrows not made prominent
- Stuffing "system architecture" into a flowchart (nodes are components, not actions)
