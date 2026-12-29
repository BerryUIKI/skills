# System Architecture Diagram Template

> ⚠️ **This template generates a raster image (PNG), not an editable SVG / draw.io / mermaid diagram**.
> If you need editable, alignable, version-controlled engineering diagrams, use mermaid / draw.io / excalidraw / Figma.
> If you only need visuals at the "README hero / blog illustration / document figure / PPT cover" level, this template fits.

This file is used to generate engineering-style system architecture diagrams:

- Overall system architecture (frontend + backend + DB + cache + queue + external services)
- Microservice architecture overview
- Multi-region / multi-AZ deployment architecture
- AI system / data pipeline architecture
- Cloud-native architecture diagram

Characteristics:

- Dark background (#0F172A slate-900) + fine grid
- Node = rounded rectangle + semi-transparent dark fill + 1.5px border + monospace label
- Color coding by role (user layer / business layer / data layer / infrastructure / security / middleware / external)
- Directed data-flow arrows: solid arrow = sync, dashed = async / callback
- Regions enclosed in large dashed boxes (VPC / cloud zone / Trust boundary)
- Font: JetBrains Mono / SF Mono monospace

## Applicable Scope

- System overview architecture
- Microservice / distributed system architecture
- Multi-region / multi-cloud deployment architecture
- Data pipeline / AI system architecture
- Document / blog illustration / README hero

## When to Use

- The user mentions "system architecture / microservice / distributed / deployment architecture / data pipeline / AI system architecture / cloud architecture"
- The user wants an "engineering-style, dark, grid, like baoyu-diagram" look
- The user accepts a raster image (does not require editability)

Do not use:

- Business process / decision diagram → use `technical-diagrams/flowchart-decision.md`
- Sequence diagram / API call flow → use `technical-diagrams/sequence-diagram.md`
- Network topology (datacenter / routers / devices) → use `technical-diagrams/network-topology.md`
- ER diagram / data model → use `technical-diagrams/er-diagram.md`
- Paper method pipeline → use `academic-figures/method-pipeline-overview.md`
- Neural network architecture → use `academic-figures/neural-network-architecture.md`

## Priority Order for Missing Information

1. System name + one-line positioning ("draw the overall architecture of the XX platform")
2. Main layers / regions (e.g., "frontend / gateway / business services / data layer / infrastructure")
3. Nodes per layer (8-15 total nodes max; beyond that it gets crowded)
4. Main data-flow direction (user request → ... → response)
5. Whether there are external services (third-party API / SaaS)
6. Whether "security / auth / monitoring" components need separate marking
7. Theme color preference (default dark; whether a light variant is needed)
8. Aspect ratio (default 16:9 landscape; architecture diagrams are rarely portrait)

## Main Template: Layered Dark System Architecture Diagram

📖 Description

The diagram is divided by layer / region; each layer holds a group of nodes in the same color family; arrows connect nodes to express data flow; the overall look is engineering-style on a dark grid background.

📝 Prompt

```json
{
  "type": "Technical system architecture diagram (dark engineering style)",
  "goal": "Generate an engineering-style system architecture diagram for README / blog / design docs",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"16:9\"}",
    "background": "{argument name=\"background\" default=\"deep slate #0F172A with subtle 1px grid lines #1E293B at 32px spacing\"}",
    "outer_padding": "60px"
  },
  "title_strip": {
    "title": "{argument name=\"title\" default=\"System Architecture Overview\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"v1.0 · 2026\"}",
    "position": "top-left, large mono font (JetBrains Mono / SF Mono), light gray text"
  },
  "color_semantics": {
    "rule": "colors coded by role, not by technology",
    "palette": [
      { "role": "User / Client / Edge", "color": "cyan #22D3EE", "use_for": "end users, Web, Mobile, CLI" },
      { "role": "Gateway / API / BFF", "color": "blue #60A5FA", "use_for": "API gateway, load balancer, CDN, BFF" },
      { "role": "Business Services", "color": "emerald #34D399", "use_for": "microservices, application layer, business logic" },
      { "role": "Data / Persistence", "color": "violet #A78BFA", "use_for": "database, cache, object storage, search" },
      { "role": "Middleware / Queue", "color": "orange #FB923C", "use_for": "MQ, Kafka, Redis Stream, Pub/Sub" },
      { "role": "Infra / Platform", "color": "amber #FBBF24", "use_for": "K8s, container runtime, cloud platform" },
      { "role": "Security / Auth", "color": "rose #FB7185", "use_for": "auth, secrets, audit, firewall" },
      { "role": "External / 3rd Party", "color": "slate #94A3B8", "use_for": "external SaaS, third-party API" }
    ]
  },
  "regions": {
    "rule": "enclose nodes belonging to the same deployment unit in a large dashed box, with a region label above the box",
    "items": [
      { "id": "R1", "label": "{argument name=\"region1_label\" default=\"Public Edge\"}", "color_border": "cyan dashed" },
      { "id": "R2", "label": "{argument name=\"region2_label\" default=\"VPC · ap-northeast-1\"}", "color_border": "amber dashed" },
      { "id": "R3", "label": "{argument name=\"region3_label\" default=\"Data Plane\"}", "color_border": "violet dashed" }
    ]
  },
  "nodes": {
    "count_total": "{argument name=\"node_count\" default=\"10\"}",
    "items": [
      { "id": "N1", "label": "Web App", "role": "User / Client", "region": "R1" },
      { "id": "N2", "label": "Mobile App", "role": "User / Client", "region": "R1" },
      { "id": "N3", "label": "CDN", "role": "Gateway / API", "region": "R1" },
      { "id": "N4", "label": "API Gateway", "role": "Gateway / API", "region": "R2" },
      { "id": "N5", "label": "Auth Service", "role": "Security / Auth", "region": "R2" },
      { "id": "N6", "label": "Order Service", "role": "Business Services", "region": "R2" },
      { "id": "N7", "label": "User Service", "role": "Business Services", "region": "R2" },
      { "id": "N8", "label": "Kafka", "role": "Middleware / Queue", "region": "R2" },
      { "id": "N9", "label": "PostgreSQL", "role": "Data / Persistence", "region": "R3" },
      { "id": "N10", "label": "Redis", "role": "Data / Persistence", "region": "R3" }
    ]
  },
  "node_style": {
    "shape": "rounded rectangle, corner radius 8px",
    "size": "auto-fit text + 24px horizontal padding, ~ 140px wide × 56px tall typical",
    "fill": "background color of role × 12% opacity (semi-transparent)",
    "border": "1.5px solid in role color (full opacity)",
    "label": "label text in JetBrains Mono / SF Mono 12pt, color = role color (lighter shade) for readability on dark bg",
    "icon": "small icon in top-left corner of node (optional, generic geometric glyph for the role — circle for service, cylinder for DB, hex for queue)"
  },
  "edges": {
    "sync_call": {
      "style": "solid line 1.5px in slate #64748B, with small filled triangle arrowhead at the target end",
      "use_for": "sync request / call"
    },
    "async_event": {
      "style": "dashed line 1.5px in slate #64748B, with hollow triangle arrowhead",
      "use_for": "async event / message pub-sub / callback"
    },
    "data_flow_label": {
      "rule": "optionally mark small labels on edges (e.g. 'POST /orders' / 'order.created event') in mono 9pt, blended with canvas background"
    },
    "rule_routing": "route edges orthogonally (horizontal / vertical) where possible; if diagonal is unavoidable, keep it ≤ 30°; edges must not pass through nodes"
  },
  "legend": {
    "enabled": "{argument name=\"legend_enabled\" default=\"true\"}",
    "position": "bottom-right",
    "content": "color → role mapping (8 swatches), and edge style → meaning (sync solid vs async dashed)",
    "style": "small panel with semi-transparent background, mono font 10pt"
  },
  "constraints": {
    "must_keep": [
      "dark background + fine grid",
      "colors coded by role, not by technology brand (e.g. PostgreSQL in violet because it is data, not because of PG's official blue)",
      "uniform node corner radius and size baseline",
      "monospace font throughout the diagram",
      "edges do not cross nodes, labels do not overlap edges",
      "region dashed-box color matches region meaning",
      "legend must be drawn (even if simplified)"
    ],
    "avoid": [
      "rainbow / high-saturation neon colors (all colors except cyan must be muted)",
      "emoji as node icons (use minimal geometric glyphs)",
      "pasting technology logos directly (unless it is a trademark comparison note)",
      "3D cubes / perspective effects / glass texture",
      "one color used for both 'security' and 'business'",
      "more than 15 nodes (split into multiple sub-diagrams)",
      "claiming the diagram is editable / exportable as SVG (it is a raster image)",
      "fancy / handwritten fonts (break the engineering feel)"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: `title`, node list (with role assignment per node), main edges
- **Can default**: `background` (dark grid), `color_semantics` (8-role palette), `node_style`, `legend_enabled` (true)
- **Can randomize**: node placement (auto-layout by region / role), icon glyph shapes

### Auto-fill Strategy

- Given a simplified "Web + API + DB" three layers, automatically use 3 regions (Edge / Service / Data) + 5-7 nodes
- Regions unspecified → default to auto-clustering by role + adding region boxes
- Light variant unspecified → default dark; switch to Variant 1 when the user asks for light
- Given specific technology ("use PostgreSQL"), the node label writes the technology name directly, but color is still chosen by role

## Variant 1: Light Mode System Architecture Diagram

```json
{
  "modify": {
    "background": "warm off-white #F8FAFC with very faint grid #E2E8F0",
    "node_fill": "role color × 8% opacity",
    "node_border": "1.5px solid role color (full opacity)",
    "label_color": "role color (full opacity, dark enough for white bg) — e.g. cyan label uses cyan-700 not cyan-300",
    "title_color": "deep slate #0F172A",
    "edges_color": "slate #475569",
    "vibe": "looks like a light-theme document illustration (fits Notion / GitHub / white-background docs)"
  }
}
```

Applicable: white-background doc sites, print docs, light alternative paired with the dark version.

## Variant 2: Minimal Monochrome System Architecture Diagram

```json
{
  "modify": {
    "color_semantics": "all roles use slate #94A3B8 except 'highlight current focus' uses single accent (e.g. cyan #22D3EE)",
    "use_case": "emphasize the structure itself, not role classification (e.g. teaching, concept illustration)",
    "vibe": "restrained, non-distracting, like minimal illustrations in The Verge / Stripe blog"
  }
}
```

Applicable: conceptual illustration (no role emphasis needed), blog hero, teaching.

## Variant 3: Hero / Marketing Style System Architecture Diagram

```json
{
  "modify": {
    "background": "deep blue-purple gradient + distant star specks + main nodes with soft glow",
    "node_style": "nodes keep rounded corners and monospace font, with subtle glow added (drop shadow + glow)",
    "title": "larger, with a tagline added",
    "use_case": "product website hero / investor deck / launch keynote visual",
    "vibe": "visual impact in the style of Stripe / Linear / Vercel websites"
  }
}
```

Applicable: product website, tech brand website hero, product launch keynote visual.

## Pitfalls to Avoid

- More than 15 nodes → visually crowded; suggest splitting into multiple diagrams ("high-level architecture" + "detailed module diagram")
- Real PostgreSQL / Redis / Kafka logos → IP risk + breaks unified look
- Colors by technology (e.g. PG blue, Redis red) → loses role semantics
- Emoji node icons
- 3D perspective / glass texture / gradient-filled nodes
- Edges crossing nodes / label collisions / wild diagonal lines
- No legend → readers cannot tell color meanings
- No region boxes (even if layers exist logically) → loses "deployment unit" information
- Pretending it is an exportable editable SVG → do not mislead the user
- Cramming neural network structure / business process / sequence into this diagram (use the corresponding template)
