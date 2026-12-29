# Sequence Diagram Template

> ⚠️ **This template generates a raster image (PNG)**, not an editable sequence diagram from PlantUML / mermaid.
> For editable diagrams, use mermaid / PlantUML / draw.io.

This file is used to generate engineering-style sequence diagrams:

- API call sequence (frontend → backend → DB)
- Auth / OAuth / multi-step handshake sequence
- Inter-microservice message sequence
- Distributed transaction / Saga / 2PC sequence
- Client-server-third-party protocol sequence

Characteristics:

- A row of actor boxes across the top (with name + type icon)
- A vertical dashed lifeline under each actor
- Horizontal message arrows connect actors (solid arrow sync, dashed arrow async / return)
- Activation bars (thin rectangles) on lifelines show the actor processing
- Messages can be numbered (1, 2, 3...)
- Dark grid background + monospace font

## Applicable Scope

- API call sequence
- Auth / OAuth flow
- Microservice message sequence
- Distributed transaction / Saga / 2PC
- Third-party protocol / SDK call flow

## When to Use

- The user mentions "sequence diagram / sequence diagram / call sequence / API flow / OAuth flow / distributed transaction"
- The user wants the standard UML sequence diagram style "actor + lifeline + message arrows"
- The user accepts a raster image

Do not use:

- Business process / decision → use `technical-diagrams/flowchart-decision.md`
- State machine → use `technical-diagrams/state-machine.md`
- System architecture → use `technical-diagrams/system-architecture.md`

## Priority Order for Missing Information

1. Sequence name ("OAuth 2.0 authorization code flow / order placement sequence / Saga transaction")
2. Participating actors (left-to-right order)
3. Message sequence (chronological, marking sender → receiver, message content, sync / async)
4. Whether there are failure / retry branches
5. Whether there are self-calls (actor invoking its own internal method)
6. Whether message numbering is needed (common in papers / protocol descriptions)
7. Aspect ratio (default 16:9 landscape; 4:3 when many actors)

## Main Template: Standard UML Sequence Diagram

📖 Description

A row of actor boxes across the top; below each actor a vertical dashed lifeline; horizontal message arrows connect actors; activation bars marked on lifelines; message numbers + labels clear.

📝 Prompt

```json
{
  "type": "Engineering-style sequence diagram (UML sequence diagram)",
  "goal": "Generate an engineering-style sequence diagram for README / blog / protocol documentation illustration",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"16:9\"}",
    "background": "deep slate #0F172A with subtle 1px grid #1E293B at 32px spacing",
    "outer_padding": "60px"
  },
  "title_strip": {
    "title": "{argument name=\"title\" default=\"OAuth 2.0 Authorization Code Flow\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"with PKCE\"}",
    "position": "top-left, JetBrains Mono / SF Mono, light gray"
  },
  "actors": {
    "count": "{argument name=\"actor_count\" default=\"4\"}",
    "items": [
      {
        "id": "A1",
        "name": "{argument name=\"actor1_name\" default=\"User\"}",
        "type": "{argument name=\"actor1_type\" default=\"user\"}",
        "icon_glyph": "stick figure outline"
      },
      {
        "id": "A2",
        "name": "{argument name=\"actor2_name\" default=\"Web App\"}",
        "type": "{argument name=\"actor2_type\" default=\"client\"}",
        "icon_glyph": "browser window outline"
      },
      {
        "id": "A3",
        "name": "{argument name=\"actor3_name\" default=\"Auth Server\"}",
        "type": "{argument name=\"actor3_type\" default=\"service\"}",
        "icon_glyph": "shield outline"
      },
      {
        "id": "A4",
        "name": "{argument name=\"actor4_name\" default=\"Resource Server\"}",
        "type": "{argument name=\"actor4_type\" default=\"service\"}",
        "icon_glyph": "database / server outline"
      }
    ],
    "header_box_style": {
      "shape": "rounded rectangle, corner radius 6px",
      "fill": "type-coded color × 12% opacity",
      "border": "1.5px solid type-coded color",
      "size": "160px wide × 64px tall, all headers identical size, evenly spaced",
      "label": "actor name in mono 11pt + small icon glyph above name"
    },
    "type_color_map": {
      "user": "cyan #22D3EE",
      "client": "blue #60A5FA",
      "service": "emerald #34D399",
      "database": "violet #A78BFA",
      "external": "slate #94A3B8"
    }
  },
  "lifelines": {
    "rule": "draw a vertical dashed line under each actor header (1px dashed slate #475569), extending from the header bottom to the canvas bottom",
    "spacing": "lifelines evenly spaced, gap ≥ 200px"
  },
  "messages": {
    "count": "{argument name=\"message_count\" default=\"10\"}",
    "items": [
      { "id": "M1", "from": "A1", "to": "A2", "label": "1. Click 'Sign in'", "type": "sync" },
      { "id": "M2", "from": "A2", "to": "A3", "label": "2. GET /authorize?code_challenge=...", "type": "sync" },
      { "id": "M3", "from": "A3", "to": "A1", "label": "3. Show login page", "type": "return" },
      { "id": "M4", "from": "A1", "to": "A3", "label": "4. Submit credentials", "type": "sync" },
      { "id": "M5", "from": "A3", "to": "A2", "label": "5. Redirect with auth_code", "type": "return" },
      { "id": "M6", "from": "A2", "to": "A3", "label": "6. POST /token { code, code_verifier }", "type": "sync" },
      { "id": "M7", "from": "A3", "to": "A2", "label": "7. { access_token, refresh_token }", "type": "return" },
      { "id": "M8", "from": "A2", "to": "A4", "label": "8. GET /api/data (Bearer token)", "type": "sync" },
      { "id": "M9", "from": "A4", "to": "A4", "label": "9. validate token", "type": "self" },
      { "id": "M10", "from": "A4", "to": "A2", "label": "10. { data: ... }", "type": "return" }
    ],
    "message_style": {
      "sync": "solid line 1.5px slate #94A3B8, filled triangle arrowhead at target",
      "async": "solid line 1.5px slate #94A3B8, hollow triangle arrowhead",
      "return": "dashed line 1.5px slate #64748B, hollow triangle arrowhead",
      "self": "horizontal arrow that loops out to the right and back to the same lifeline (bracket shape)"
    },
    "label_format": "<number>. <message content>, e.g. '5. Redirect with auth_code', mono 10pt, centered above the arrow"
  },
  "activation_bars": {
    "enabled": "{argument name=\"activation_bars_enabled\" default=\"true\"}",
    "rule": "draw thin rectangles (4-6px wide) on actor lifelines covering the interval the actor processes a message; color in the actor's type color, semi-transparent",
    "vertical_extent": "from when the actor receives a message until it emits the return"
  },
  "annotations": {
    "notes": {
      "enabled": "{argument name=\"notes_enabled\" default=\"false\"}",
      "rule": "optionally draw a yellow sticky note (amber semi-transparent rounded rectangle) beside a sequence segment with a note, e.g. 'PKCE prevents code interception'"
    },
    "loops_alts": {
      "enabled": "{argument name=\"loops_alts_enabled\" default=\"false\"}",
      "rule": "use UML alt / loop frames: rounded rectangles enclosing several messages, labeled 'alt' / 'loop' + condition text at the top left"
    }
  },
  "legend": {
    "enabled": true,
    "position": "bottom-right",
    "content": "actor type → color, message style → meaning (sync solid arrow / async hollow / return dashed / self bracket)",
    "style": "small panel, semi-transparent bg, mono 10pt"
  },
  "constraints": {
    "must_keep": [
      "actor headers equal size, evenly spaced, horizontally aligned",
      "lifelines vertical, evenly spaced",
      "messages strictly ordered top-to-bottom by time",
      "every message has a number + concise label",
      "sync / return / async distinguished by different arrow styles",
      "dark grid background + monospace font",
      "legend mandatory"
    ],
    "avoid": [
      "actor headers of unequal size",
      "messages not in chronological order",
      "self-call drawn as a horizontal straight line (must be bracket / loop shape)",
      "return using solid arrow (breaks semantics)",
      "label overlapping lifeline",
      "emoji as actor icons",
      "more than 6 actors (crowded; consider splitting)",
      "more than 15 messages (visual overload; consider splitting into sub-sequences)",
      "claiming it is an editable SVG"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: `title`, actors list, messages sequence (with from/to/label/type)
- **Can default**: `activation_bars_enabled` (true), `type_color_map`, `notes_enabled` (false), `loops_alts_enabled` (false)
- **Can randomize**: actor icon glyph shapes, message label font-size nudge

### Auto-fill Strategy

- Given "draw the OAuth flow", default 4 actors + 10 messages (user → web → auth → resource)
- Sync/async unspecified → default sync; obvious callback / notification scenes default async
- User says "include failure retry" → enable `loops_alts_enabled` + wrap in alt block
- User says "add explanatory notes" → enable `notes_enabled`
- User asks for light mode → use Variant 1

## Variant 1: Light Sequence Diagram

```json
{
  "modify": {
    "background": "warm off-white #F8FAFC + faint grid #E2E8F0",
    "actor_header_fill": "type color × 8% opacity",
    "actor_header_border": "1.5px solid (deeper shade for white bg)",
    "label_color": "deep slate #0F172A",
    "lifeline_color": "slate #94A3B8 dashed",
    "vibe": "white-background docs / print friendly"
  }
}
```

## Variant 2: Protocol Handshake / OAuth / Auth-Specific Style

```json
{
  "modify": {
    "messages_emphasis": "add a 🔒-equivalent glyph or small 'TLS' / 'signed' label to security / token messages",
    "extras": "additionally mark the HTTP method (GET/POST/PUT) on messages with a tiny mono label",
    "annotation": "add PKCE / nonce / state explanation note, notes_enabled = true",
    "use_case": "protocols such as OAuth 2.0 / OIDC / SAML / mTLS"
  }
}
```

Applicable: protocol teaching, auth flow documentation.

## Variant 3: Distributed Transaction / Saga / 2PC Style

```json
{
  "modify": {
    "actor_types": "usually 4-5 service actors + 1 coordinator + 1 message broker",
    "messages_emphasis": "explicitly mark prepare / commit / rollback / compensate phases with different colors (commit green, rollback red, prepare blue)",
    "loops_alts_enabled": true,
    "alt_blocks": "alt 'commit phase' / 'rollback phase' enclose the corresponding messages",
    "use_case": "Saga / 2PC / TCC / outbox pattern teaching and documentation"
  }
}
```

Applicable: distributed transaction pattern teaching, architecture review, failure mode analysis.

## Pitfalls to Avoid

- Sequence diagram but messages not top-to-bottom by time → loses timeliness
- Diamond / circle as actor (must be rectangular header)
- Self-call drawn as straight line (must be bracket)
- Return using solid line (confused with sync)
- More than 6 actors → visually crowded, consider splitting
- More than 15 messages → visual overload
- Emoji as actor icons
- Actor avatars made into cartoon characters → loses engineering feel
- No activation bars → can't tell who is processing
- No message numbering (mandatory in teaching scenes)
- Drawing a "flowchart" as a sequence diagram (nodes should be actions, not actors)
