# ER Diagram / Data Model Diagram Template

> ⚠️ **This template generates a raster image (PNG)**, not an editable ER diagram from dbdiagram.io / draw.io.
> For editable diagrams, use dbdiagram.io / draw.io / DBeaver.

This file is used to generate engineering-style ER diagrams / data model diagrams:

- Database table structure diagrams (PG / MySQL / SQLite)
- Domain model diagrams (DDD entities + relations)
- Document database schema (MongoDB / DynamoDB)
- API data contract schema diagrams
- Microservice boundaries + data ownership diagrams

Characteristics:

- Entity box = rounded rectangle split into two zones: upper zone table name / lower zone field list
- Field row = field name + type + PK / FK marker
- Relationship line = 1:1 / 1:N / N:M (crow's foot or UML multiplicity)
- Dark grid + monospace font (following the visual system)

## Applicable Scope

- Database table structure
- Domain model / DDD entities
- API schema documentation
- Database design review
- Microservice data ownership diagrams

## When to Use

- The user mentions "ER diagram / Entity-Relationship / data model / database design / schema diagram / table structure"
- The user wants the standard "entity + fields + relations" ER diagram style
- The user accepts a raster image

Do not use:

- The user wants "system architecture" → use `technical-diagrams/system-architecture.md`
- The user wants a "class diagram / UML class diagram" (with methods) → no dedicated template yet; reuse this template and add method rows
- The user wants a "mind map" → use `technical-diagrams/mind-map-tech.md`

## Priority Order for Missing Information

1. Database / domain name ("e-commerce data model / SaaS user management schema")
2. Entity list (recommend 4-12; beyond that consider splitting into sub-diagrams)
3. Fields per entity (field name + type + PK/FK + nullable)
4. Relations between entities (1:1 / 1:N / N:M, whether cascading)
5. Whether enums / indexes / constraints are included
6. Aspect ratio (default 4:3 or 16:9)

## Main Template: Standard ER Diagram (dark engineering style)

📖 Description

The whole diagram consists of several entity boxes: the upper half shows the table name + table tag (📦 entity), the lower half lists fields (with type + PK/FK markers); entities are connected by relationship lines whose endpoints use crow's foot to express 1 / N.

📝 Prompt

```json
{
  "type": "Engineering-style ER diagram / data model diagram",
  "goal": "Generate an engineering-style ER diagram for use in database design docs / API schema / domain model review",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"4:3\"}",
    "background": "deep slate #0F172A with subtle 1px grid #1E293B at 32px spacing",
    "outer_padding": "60px"
  },
  "title_strip": {
    "title": "{argument name=\"title\" default=\"E-commerce Data Model\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"core entities · v1.0\"}",
    "position": "top-left, JetBrains Mono / SF Mono, light gray"
  },
  "entities": {
    "count": "{argument name=\"entity_count\" default=\"6\"}",
    "items": [
      {
        "id": "E1",
        "name": "users",
        "category": "user",
        "fields": [
          { "name": "id", "type": "uuid", "marker": "PK" },
          { "name": "email", "type": "varchar(255)", "marker": "UQ" },
          { "name": "password_hash", "type": "varchar(255)", "marker": "" },
          { "name": "created_at", "type": "timestamp", "marker": "" },
          { "name": "updated_at", "type": "timestamp", "marker": "" }
        ]
      },
      {
        "id": "E2",
        "name": "orders",
        "category": "transaction",
        "fields": [
          { "name": "id", "type": "uuid", "marker": "PK" },
          { "name": "user_id", "type": "uuid", "marker": "FK→users.id" },
          { "name": "status", "type": "enum", "marker": "" },
          { "name": "total_cents", "type": "bigint", "marker": "" },
          { "name": "created_at", "type": "timestamp", "marker": "" }
        ]
      },
      {
        "id": "E3",
        "name": "order_items",
        "category": "transaction",
        "fields": [
          { "name": "id", "type": "uuid", "marker": "PK" },
          { "name": "order_id", "type": "uuid", "marker": "FK→orders.id" },
          { "name": "product_id", "type": "uuid", "marker": "FK→products.id" },
          { "name": "quantity", "type": "int", "marker": "" },
          { "name": "unit_price_cents", "type": "bigint", "marker": "" }
        ]
      },
      {
        "id": "E4",
        "name": "products",
        "category": "catalog",
        "fields": [
          { "name": "id", "type": "uuid", "marker": "PK" },
          { "name": "sku", "type": "varchar(64)", "marker": "UQ" },
          { "name": "name", "type": "varchar(255)", "marker": "" },
          { "name": "price_cents", "type": "bigint", "marker": "" },
          { "name": "stock", "type": "int", "marker": "" }
        ]
      },
      {
        "id": "E5",
        "name": "categories",
        "category": "catalog",
        "fields": [
          { "name": "id", "type": "uuid", "marker": "PK" },
          { "name": "name", "type": "varchar(128)", "marker": "" },
          { "name": "parent_id", "type": "uuid", "marker": "FK→categories.id (self)" }
        ]
      },
      {
        "id": "E6",
        "name": "product_categories",
        "category": "join",
        "fields": [
          { "name": "product_id", "type": "uuid", "marker": "PK,FK→products.id" },
          { "name": "category_id", "type": "uuid", "marker": "PK,FK→categories.id" }
        ]
      }
    ]
  },
  "entity_style": {
    "shape": "rounded rectangle, corner radius 6px",
    "fill": "category color × 10% opacity",
    "border": "1.5px solid in category color",
    "header_strip": "topmost ~28px height: filled with category color × 25% opacity, contains table name in bold mono 12pt + small icon glyph",
    "field_row_style": "below header: each field row = 'field_name : type [marker]' in mono 10pt, alternating row tint for readability",
    "marker_color": "PK = amber bold, FK = blue, UQ = violet, NN = subtle gray"
  },
  "category_color_map": {
    "user": "cyan #22D3EE",
    "transaction": "emerald #34D399",
    "catalog": "violet #A78BFA",
    "join": "slate #94A3B8",
    "system": "amber #FBBF24",
    "external": "rose #FB7185"
  },
  "relationships": {
    "items": [
      { "from": "E1", "to": "E2", "cardinality": "1:N", "label": "places" },
      { "from": "E2", "to": "E3", "cardinality": "1:N", "label": "contains" },
      { "from": "E4", "to": "E3", "cardinality": "1:N", "label": "appears_in" },
      { "from": "E4", "to": "E6", "cardinality": "1:N", "label": "" },
      { "from": "E5", "to": "E6", "cardinality": "1:N", "label": "" },
      { "from": "E5", "to": "E5", "cardinality": "0..1:N", "label": "parent_of (self)" }
    ],
    "line_style": {
      "default": "solid line 1.5px slate #94A3B8",
      "endpoint_notation": "use crow's foot notation: '1' = single perpendicular tick, 'N' = three-pronged 'crow's foot', '0..1' = open circle + tick, '0..N' = open circle + crow's foot",
      "label_format": "relationship verb in mono 9pt placed near the middle of the line, e.g. 'places' / 'contains'"
    },
    "rule_routing": "lines avoid crossing entities; orthogonal routing preferred; self-relations curve to the side"
  },
  "extras": {
    "indices_section": {
      "enabled": "{argument name=\"indices_enabled\" default=\"false\"}",
      "rule": "if true, below each entity add a small 'Indices' section listing index names (e.g. 'idx_users_email')"
    },
    "color_legend": {
      "enabled": true,
      "position": "bottom-right",
      "content": "category color → role mapping + marker meaning (PK / FK / UQ / NN) + cardinality notation"
    }
  },
  "constraints": {
    "must_keep": [
      "unified entity box shape (rounded rectangle + header strip)",
      "field rows in monospace, type right-aligned or colon-separated",
      "clear PK / FK / UQ markers (color + text)",
      "relationship lines use crow's foot or UML multiplicity to express 1:1 / 1:N / N:M",
      "FK fields inside the table must be marked FK→target_table.field",
      "dark grid background + monospace font",
      "legend mandatory"
    ],
    "avoid": [
      "using diamonds as entities (semantic error)",
      "using proportional fonts for field rows (breaks alignment)",
      "FK without target → relation loses context",
      "relationship line without cardinality endpoint",
      "more than 12 entities (crowded; split by sub-domain)",
      "join table same color as ordinary tables (should be distinguished with the 'join' gray)",
      "using emoji as field markers",
      "claiming it is an editable SVG"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: `title`, entity list (with fields + PK/FK markers), relation list (with cardinality)
- **Can default**: `background` (dark grid), `category_color_map`, `indices_enabled` (false)
- **Can randomize**: entity placement (auto-layout to reduce edge crossings)

### Auto-fill Strategy

- Given "e-commerce schema", use the default 6 entities
- Cardinality unspecified → ask back (relation semantics cannot be guessed)
- Category unspecified → auto-classify by table name (users → user, orders → transaction, products → catalog, *_join → join)
- User asks for light mode → use Variant 1
- User says "include indexes" → enable `indices_enabled`

## Variant 1: Light ER Diagram

```json
{
  "modify": {
    "background": "warm off-white #F8FAFC + faint grid #E2E8F0",
    "entity_fill": "category color × 8% opacity",
    "entity_border": "1.5px solid (deeper shade for white bg)",
    "label_color": "deep slate #0F172A",
    "vibe": "friendly for white-background documentation sites"
  }
}
```

## Variant 2: DDD Domain Model Diagram (with methods / behaviors)

```json
{
  "modify": {
    "entity_label_format": "add a stereotype tag above the table name: <<entity / value object / aggregate root>>",
    "field_section_split": "entity split into two parts: fields on top, methods below (separated by a '——' divider), method format 'methodName(args): returnType'",
    "category_color_map_extra": "aggregate root = amber, entity = emerald, value object = violet, domain service = cyan",
    "use_case": "DDD tactical design review, domain modeling workshop"
  }
}
```

Applicable: DDD project domain modeling, UML class diagrams, business modeling.

## Variant 3: Microservice Data Ownership Diagram (bounded context)

```json
{
  "modify": {
    "extras": "use large dashed boxes (bounded context) to enclose entities belonging to the same service, labeled 'User Service' / 'Order Service', etc.",
    "cross_service_relations": "cross-service relations in red dashed lines (hinting at anti-pattern or explicit service-boundary crossing)",
    "use_case": "microservice decomposition, bounded context design, Conway's Law alignment"
  }
}
```

Applicable: microservice design, bounded context partitioning, data ownership review.

## Pitfalls to Avoid

- Field rows in proportional font → type / markers misaligned
- FK without target → relation context lost
- Relation line without cardinality → ER semantics lost entirely
- More than 12 entities → visual overload, must split
- Diamond as entity → semantic error
- Using emoji as field markers
- Join table mixed color with ordinary tables
- Claiming it is an editable SVG
- Stuffing "system architecture" into an ER diagram (use the matching template)
- Omitting field types → losing engineering value
