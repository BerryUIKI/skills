# Technical Topic Mind Map Template

> ⚠️ **This template generates a raster image (PNG)**, not an editable mind map from XMind / MindNode / mermaid mindmap.
> For editable diagrams, use XMind / MindNode / Excalidraw / mermaid mindmap.

This file is used to generate engineering-style technical topic mind maps:

- Tech stack overview (frontend / backend / data / DevOps landscape)
- Interview knowledge mind maps (fundamentals / system design / algorithms)
- Research mind maps (summary after exploring a field)
- Learning roadmaps
- Topic glossary / concept relation map

Characteristics:

- Central node = topic (rounded rectangle / ellipse, with accent color)
- Primary branches = main categories (4-8, radial)
- Secondary / tertiary branches = subtopics (indented or nested)
- Different branches use different colors (role coding)
- Dark grid + monospace font (following the visual system)

## Applicable Scope

- Tech stack landscape
- Interview prep mind map
- Research / learning summary mind map
- Knowledge system organization
- Concept relation network

## When to Use

- The user mentions "mind map / mind map / brain map / knowledge system / learning roadmap / tech stack overview"
- The user wants the standard "center + radial" mind map structure
- The user accepts a raster image

Do not use:

- The user wants "engineering system architecture" → use `technical-diagrams/system-architecture.md`
- The user wants an "ER data model" → use `technical-diagrams/er-diagram.md`
- The user wants a "hierarchical flowchart / step-by-step" → use `infographics/step-by-step-infographic.md`
- The user wants an "outline / list-style slide" → use `slides-and-visual-docs/`

## Priority Order for Missing Information

1. Topic (central node content, "frontend engineer tech stack 2026 / system design interview essentials")
2. Primary branch count (recommend 4-8)
3. Subnodes under each primary (3-7 secondary per primary)
4. Whether tertiary / quaternary nesting is needed
5. Aspect ratio (default 16:9 landscape; 3:4 portrait when many branches)
6. Whether to highlight certain "key / must-know" nodes

## Main Template: Standard Radial Technical Mind Map

📖 Description

The topic node sits in the center, with 4-8 primary branches radiating outward; each primary branches into 3-7 subnodes, with tertiary nodes when needed. Each primary branch uses one color family across all its subnodes.

📝 Prompt

```json
{
  "type": "Engineering-style technical mind map (radial mind map)",
  "goal": "Generate a radial mind map as a visualization for knowledge organization / interview prep / learning roadmap / tech stack landscape",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"16:9\"}",
    "background": "deep slate #0F172A with subtle 1px grid #1E293B at 32px spacing",
    "outer_padding": "60px"
  },
  "title_strip": {
    "title": "{argument name=\"title\" default=\"Frontend Engineer Tech Stack\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"2026 edition\"}",
    "position": "top-left, JetBrains Mono / SF Mono, light gray"
  },
  "central_node": {
    "label": "{argument name=\"central_label\" default=\"Frontend\\nEngineer\"}",
    "shape": "rounded rectangle (corner radius 16px) or ellipse",
    "size": "260×120px",
    "fill": "amber #FBBF24 × 18% opacity",
    "border": "2px solid amber #FBBF24",
    "label_style": "mono bold 16pt, centered, light text",
    "position": "image center"
  },
  "primary_branches": {
    "count": "{argument name=\"primary_count\" default=\"6\"}",
    "items": [
      { "id": "B1", "label": "Languages", "color": "cyan #22D3EE", "angle_position": "top-left" },
      { "id": "B2", "label": "Frameworks", "color": "blue #60A5FA", "angle_position": "top-right" },
      { "id": "B3", "label": "State & Data", "color": "emerald #34D399", "angle_position": "right" },
      { "id": "B4", "label": "Build & Tooling", "color": "violet #A78BFA", "angle_position": "bottom-right" },
      { "id": "B5", "label": "Testing", "color": "rose #FB7185", "angle_position": "bottom-left" },
      { "id": "B6", "label": "Performance", "color": "orange #FB923C", "angle_position": "left" }
    ],
    "branch_node_style": {
      "shape": "rounded rectangle (corner radius 10px)",
      "size": "180×56px",
      "fill": "branch color × 14% opacity",
      "border": "1.5px solid branch color",
      "label": "mono bold 13pt, centered, light text",
      "position": "evenly distributed around central node, ~ radius 380-440px"
    },
    "connector_style": "thick branch-colored line 2px from central node to primary node, slight curve"
  },
  "secondary_nodes": {
    "rule": "3-7 secondary nodes under each primary, branching out along the primary branch direction",
    "items_per_primary_example": {
      "B1_Languages": ["TypeScript", "JavaScript (ES2024+)", "WebAssembly", "CSS / Sass"],
      "B2_Frameworks": ["React 19", "Next.js 15", "Vue 3", "Svelte 5", "Solid"],
      "B3_State_Data": ["TanStack Query", "Zustand", "Jotai", "URQL / Apollo", "tRPC"],
      "B4_Build_Tooling": ["Vite", "Turbopack", "Bun", "pnpm + Turborepo", "Biome"],
      "B5_Testing": ["Vitest", "Playwright", "Storybook", "MSW"],
      "B6_Performance": ["Core Web Vitals", "RUM", "Bundle analysis", "Image / Font opt"]
    },
    "secondary_node_style": {
      "shape": "rounded rectangle (corner radius 8px)",
      "size": "auto-fit text + 12px padding, ~ 140×40px typical",
      "fill": "branch color × 8% opacity",
      "border": "1.2px solid branch color (slightly desaturated)",
      "label": "mono regular 11pt"
    },
    "connector_style": "thin branch-colored line 1.2px from primary to secondary, curved"
  },
  "tertiary_nodes": {
    "enabled": "{argument name=\"tertiary_enabled\" default=\"false\"}",
    "rule": "if true, secondaries may expand into 2-3 tertiary nodes (smaller rounded rectangles + thinner connectors), but avoid visual overload; recommend expanding only under 1-2 secondaries"
  },
  "highlights": {
    "must_know": {
      "enabled": "{argument name=\"must_know_enabled\" default=\"false\"}",
      "rule": "if true, prefix key / must-know nodes with '★' and thicken the border to 2.5px",
      "examples": ["★ React 19", "★ TypeScript", "★ Vite"]
    }
  },
  "legend": {
    "enabled": true,
    "position": "bottom-right",
    "content": "branch color → category mapping; star → must-know",
    "style": "small panel, semi-transparent bg, mono 10pt"
  },
  "constraints": {
    "must_keep": [
      "single, centered central node",
      "primary branches evenly distributed around the center (avoid dense on one side, empty on the other)",
      "each branch color family runs through all its subnodes",
      "secondary nodes strictly follow the extension direction of their primary",
      "dark grid background + monospace font",
      "node size hierarchy (central > primary > secondary > tertiary)",
      "connectors do not cross (unless unavoidable)"
    ],
    "avoid": [
      "all nodes same size → hierarchy lost",
      "primaries clustered on one side → visual imbalance",
      "secondary color inconsistent with its primary",
      "many crossing connectors → readability collapses",
      "using emoji as node icons (unless the topic requires it)",
      "more than 8 primaries (crowded; consider splitting into sub-diagrams)",
      "all nesting levels opened up → visual overload",
      "3D / gradient / glass texture",
      "claiming it is an editable SVG"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: `title`, `central_label`, primary branch list (with names), secondary list per primary
- **Can default**: `background` (dark grid), `primary_branches.color` (default 6-color combo), `tertiary_enabled` (false), `must_know_enabled` (false)
- **Can randomize**: angle_position per primary (auto-equidistant by count), slight node nudges to avoid overlap

### Auto-fill Strategy

- Given "topic + 4-6 branches", use the default secondary count (4 per branch)
- User asks for "frontend tech stack mind map" → use default 6 branches (Languages / Frameworks / State&Data / Build / Testing / Performance)
- Colors unspecified → auto-assign the 6-color combo by role order
- User says "add key markings" → enable `must_know_enabled`
- User asks for light mode → use Variant 1

## Variant 1: Light Mind Map

```json
{
  "modify": {
    "background": "warm off-white #F8FAFC + faint grid #E2E8F0",
    "node_fill": "branch color × 6% opacity",
    "node_border": "1.5px solid (deeper shade for white bg)",
    "label_color": "deep slate #0F172A",
    "connector_color": "branch color (deeper shade)",
    "vibe": "white-background documentation / print friendly"
  }
}
```

## Variant 2: Hierarchical Tree Chart (left to right)

```json
{
  "modify": {
    "layout": "replace radial with a 'left-to-right tree': central node on the far left, primaries vertically arranged in the second column on the right, secondaries in the third column, and so on",
    "use_case": "better suited for 'learning roadmap / knowledge hierarchy' (rather than 'landscape overview')",
    "vibe": "more like XMind's logical chart view"
  }
}
```

Applicable: learning roadmaps, knowledge hierarchy, decision-tree knowledge.

## Variant 3: Organization / Team Structure Mind Map

```json
{
  "modify": {
    "central_label": "team / company / org name",
    "primary_branches": "departments / functions (Engineering / Design / Product / Ops / Marketing)",
    "secondary_nodes": "specific roles / team members (use 'Name · Title' format)",
    "highlights_extra": "team leads marked with ★ + bold border",
    "use_case": "team intro deck, org chart"
  }
}
```

Applicable: team / org structure display, newcomer onboarding docs.

## Pitfalls to Avoid

- Primary branches clustered on one side → visual imbalance
- All nodes same size → hierarchy lost
- Many crossing connectors → illegible
- Secondary color inconsistent with its primary → visual chaos
- All nesting levels opened → visual overload
- Emoji as node icons (unless topic-related, e.g., "food mind map")
- More than 8 primaries → crowded, consider splitting topics
- 3D / gradient / glass texture
- Central node not centered / not unique
- Making a "system architecture / ER diagram" into a mind map (semantic mismatch)
- Font too small / monospace lost (breaks engineering feel)
