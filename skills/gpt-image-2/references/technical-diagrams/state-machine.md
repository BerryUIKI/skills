# State Machine / Lifecycle Diagram Template

> ⚠️ **This template generates a raster image (PNG)**, not an editable state machine from mermaid / xstate.
> For editable diagrams, use mermaid stateDiagram / xstate visualizer.

This file is used to generate engineering-style state machine / lifecycle diagrams:

- Order state machine (pending payment / paid / shipped / completed / cancelled / refunded)
- Connection / session states (idle / connecting / connected / closing / closed)
- Workflow states (draft / submitted / approved / rejected)
- UI component states (hover / active / disabled / loading)
- Protocol state machines (TCP states, WebSocket states, HTTP cache states)

Characteristics:

- Rounded rectangle = state node
- Solid circle = initial pseudostate; bullseye / double circle = final state
- Directed edge = transition, labeled "event / condition"
- Self-loop = state holding itself
- Dark grid + monospace font (following the visual system)

## Applicable Scope

- Business object lifecycle (order / document / ticket)
- Protocol / connection states
- Workflow / approval states
- UI component / interaction states
- Device / session / task states

## When to Use

- The user mentions "state machine / state machine / lifecycle / lifecycle / state diagram / state transition"
- The user wants the UML state diagram style "state + transition"
- The user accepts a raster image

Do not use:

- Business flowchart (with decisions, actions) → use `technical-diagrams/flowchart-decision.md`
- Sequence diagram → use `technical-diagrams/sequence-diagram.md`

## Priority Order for Missing Information

1. State machine name ("order state machine / TCP state machine")
2. Initial state (usually unique) + final states (can be multiple)
3. Intermediate state list (recommend 4-12; beyond that consider splitting into sub-state machines)
4. Transitions: each transition's "source → target + trigger event + guard condition + action"
5. Whether there are self-loops
6. Whether composite states (nested states) are needed
7. Aspect ratio (default 4:3 or 16:9 landscape)

## Main Template: Standard UML State Machine Diagram

📖 Description

The diagram starts at the initial pseudostate (solid circle), flows through state nodes (rounded rectangles) and transition arrows (labeled with events), ending at final states (bullseye). State nodes may have self-loops (e.g., a "retry" self-loop).

📝 Prompt

```json
{
  "type": "Engineering-style state machine / lifecycle diagram (UML state diagram)",
  "goal": "Generate a state machine diagram for business docs / protocol spec / teaching illustration",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"16:9\"}",
    "background": "deep slate #0F172A with subtle 1px grid #1E293B at 32px spacing",
    "outer_padding": "60px"
  },
  "title_strip": {
    "title": "{argument name=\"title\" default=\"Order Lifecycle State Machine\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"e-commerce order from creation to completion\"}",
    "position": "top-left, JetBrains Mono / SF Mono, light gray"
  },
  "states": {
    "count": "{argument name=\"state_count\" default=\"7\"}",
    "items": [
      { "id": "S0", "type": "initial", "label": "" },
      { "id": "S1", "type": "state", "label": "Pending\\nPayment", "category": "active" },
      { "id": "S2", "type": "state", "label": "Paid", "category": "active" },
      { "id": "S3", "type": "state", "label": "Shipped", "category": "active" },
      { "id": "S4", "type": "state", "label": "Completed", "category": "success_terminal" },
      { "id": "S5", "type": "state", "label": "Cancelled", "category": "fail_terminal" },
      { "id": "S6", "type": "state", "label": "Refunded", "category": "fail_terminal" },
      { "id": "ST", "type": "final", "label": "" }
    ]
  },
  "state_style": {
    "initial": {
      "shape": "filled solid circle, ~16px diameter",
      "color": "cyan #22D3EE solid"
    },
    "final": {
      "shape": "concentric double circle (bullseye), outer ~18px, inner solid 10px",
      "color": "rose #FB7185"
    },
    "state": {
      "shape": "rounded rectangle, corner radius 12px (more rounded than process), 160×72px typical",
      "fill": "category color × 12% opacity",
      "border": "1.5px solid in category color",
      "label": "state name in mono 12pt, centered, light text on dark fill",
      "optional_internal_label": "optionally add small text at the bottom inside the state: 'entry / action' / 'do / activity' / 'exit / cleanup' (UML extension)"
    }
  },
  "category_color_map": {
    "active": "emerald #34D399",
    "waiting": "amber #FBBF24",
    "success_terminal": "blue #60A5FA",
    "fail_terminal": "rose #FB7185",
    "error": "rose #FB7185",
    "neutral": "slate #94A3B8"
  },
  "transitions": {
    "items": [
      { "from": "S0", "to": "S1", "label": "create()" },
      { "from": "S1", "to": "S2", "label": "pay() [valid card]" },
      { "from": "S1", "to": "S5", "label": "timeout / cancel()" },
      { "from": "S2", "to": "S3", "label": "ship()" },
      { "from": "S2", "to": "S6", "label": "refund() [user request]" },
      { "from": "S3", "to": "S4", "label": "deliver() [confirmed]" },
      { "from": "S3", "to": "S6", "label": "return() [defect]" },
      { "from": "S4", "to": "ST", "label": "" },
      { "from": "S5", "to": "ST", "label": "" },
      { "from": "S6", "to": "ST", "label": "" },
      { "from": "S1", "to": "S1", "label": "retry_payment", "self_loop": true }
    ],
    "transition_style": {
      "default": "thin solid arrow 1.5px slate #94A3B8 with filled triangle arrowhead",
      "self_loop": "small loop curving above the state, returning to itself",
      "label_format": "<event> [guard] / <action>, e.g. 'pay() [valid card] / lock_inventory()', mono 9-10pt at the middle of the edge, blended with canvas background to avoid overlap"
    },
    "rule_routing": "prefer orthogonal or ≤30° diagonals, avoid edges crossing nodes"
  },
  "composite_states": {
    "enabled": "{argument name=\"composite_enabled\" default=\"false\"}",
    "rule": "if true, can group sub-states inside a larger rounded rectangle labeled 'Active' / 'Suspended' etc.; sub-states are 'state' type nested within the composite border"
  },
  "legend": {
    "enabled": true,
    "position": "bottom-right",
    "content": "category color → meaning (active / terminal-success / terminal-fail / error); shape → role (initial filled circle / final bullseye / state rectangle); self-loop notation",
    "style": "small panel, semi-transparent bg, mono 10pt"
  },
  "constraints": {
    "must_keep": [
      "initial is solid circle / final is bullseye, not mixed",
      "state nodes uniform shape (rounded rectangle) and size baseline",
      "transitions must have labels (except into final)",
      "guard conditions enclosed in [...]",
      "actions separated by /",
      "self-loops use loop shape, not straight line",
      "category colors consistent (do not color success red, fail green)",
      "dark grid + monospace font",
      "legend mandatory"
    ],
    "avoid": [
      "using diamonds / parallelograms as states (confused with flowchart)",
      "transitions without labels",
      "drawing final states as ordinary rounded rectangles",
      "non-standard guard / action syntax (missing [] or /)",
      "more than 12 states (crowded; consider composite state or splitting)",
      "emoji as state icons",
      "3D / gradient / glass texture",
      "claiming it is an editable SVG"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: `title`, initial state, final states, intermediate state list, all transitions (with from/to/label)
- **Can default**: `background` (dark grid), `category_color_map`, `legend_enabled` (true)
- **Can randomize**: state node placement (auto-layout by transition relations to minimize edge crossings)

### Auto-fill Strategy

- Given "order state machine" without details, use the default 7-state version (pending payment / paid / shipped / completed / cancelled / refunded)
- Guard/action unspecified → label writes only the event name
- States given but no transitions → ask back about key transitions (cannot fabricate business rules)
- User says "too many states" → enable `composite_enabled` + enclose related states in composite
- User asks for light mode → use Variant 1

## Variant 1: Light State Machine

```json
{
  "modify": {
    "background": "warm off-white #F8FAFC + faint grid #E2E8F0",
    "state_fill": "category color × 8% opacity",
    "state_border": "1.5px solid (deeper shade for white bg)",
    "label_color": "deep slate #0F172A",
    "transition_color": "slate #475569",
    "vibe": "white-background docs / print"
  }
}
```

## Variant 2: Protocol State Machine (TCP / WebSocket / HTTP cache)

```json
{
  "modify": {
    "title_format": "<protocol> State Machine (e.g. TCP State Machine)",
    "state_label_emphasis": "use uppercase / protocol spec terms (e.g. LISTEN / SYN_SENT / ESTABLISHED / TIME_WAIT)",
    "transition_label_emphasis": "use 'received packet / sent packet' format: e.g. 'recv: SYN / send: SYN+ACK'",
    "use_case": "network protocol teaching, spec docs, interview prep material"
  }
}
```

Applicable: TCP / UDP / WebSocket / HTTP / OAuth state descriptions.

## Variant 3: UI Component States (button / input / dialog)

```json
{
  "modify": {
    "title_format": "<Component> Interaction States",
    "state_label_emphasis": "use UI state terms: default / hover / active / focus / disabled / loading / error / success",
    "transition_label_emphasis": "use UI events: mouseenter / click / focus / blur / API resolve / API reject",
    "category_color_map_extra": "default = slate, hover = cyan, active = emerald, disabled = slate desaturated, loading = amber, error = rose, success = blue",
    "use_case": "design system docs, component library README, designer / developer alignment"
  }
}
```

Applicable: design systems, component library docs, UI / UX state specs.

## Pitfalls to Avoid

- State nodes as diamonds / parallelograms → confused with flowchart
- Transition without event label → state machine semantics lost entirely
- Final state as ordinary rectangle → non-UML
- Guard condition without [] → non-standard
- Emoji as state icons
- More than 12 states → crowded, must split or use composite
- Self-loop as straight line → visual error
- Success / fail colors reversed
- Making a "state machine" into a "flowchart" (nodes should be states, not actions)
- Too many nodes / edges piercing through each other
