# Network Topology Diagram Template

> ⚠️ **This template generates a raster image (PNG)**, not an editable network topology from NetBox / Cisco Packet Tracer / draw.io.
> For editable diagrams, use NetBox / Lucidchart / draw.io / Cisco Packet Tracer.

This file is used to generate engineering-style network topology diagrams:

- Company / data center network topology
- Multi-region / multi-zone deployment topology
- Microservice / service mesh topology
- VPC / subnet / routing table topology
- Edge / CDN / multi-cloud interconnect topology

Characteristics:

- Device nodes use typed glyphs: router (diamond with X cross) / switch (multi-port rectangle) / server (small chassis with vents) / firewall (brick wall) / cloud (cloud shape) / DB (cylinder)
- Physical links thick lines, logical links dashed
- Large dashed boxes enclose zones / VLANs / VPCs
- Bandwidth / protocol labeled on links (e.g., "10 Gbps" / "BGP" / "TLS 1.3")
- Dark grid + monospace font (following the visual system)

## Applicable Scope

- Data center / server room network topology
- Cloud architecture network topology (VPC / subnet / NAT / IGW)
- Multi-region / multi-cloud interconnect
- Service mesh topology
- Edge / CDN / public entry topology

## When to Use

- The user mentions "network topology / network topology / deployment topology / VPC / subnet / data center / server room / service mesh"
- The user wants the standard network diagram "with network device glyphs + zone grouping + link bandwidth labels"
- The user accepts a raster image

Do not use:

- The user wants "application-layer system architecture" → use `technical-diagrams/system-architecture.md`
- The user wants a "business process" → use `technical-diagrams/flowchart-decision.md`
- The user wants a "sequence diagram" → use `technical-diagrams/sequence-diagram.md`

## Priority Order for Missing Information

1. Topology name ("AWS VPC topology / company server room topology / multi-region deployment")
2. Main zones / subnets / VPCs (recommend 2-5 regions)
3. Devices / instances per zone (router / switch / server / DB / load balancer)
4. Connections between zones (VPN / Peering / IGW / Direct Connect)
5. Link protocol / bandwidth (optional)
6. Whether to label IP ranges / CIDR
7. Aspect ratio (default 16:9 landscape)

## Main Template: Standard Cloud / Data Center Network Topology

📖 Description

The diagram partitions large dashed-box areas by zone / VPC; device nodes (with typed glyphs) sit in each zone, connected by thick lines (labeled with bandwidth / protocol); cross-zone connections use dedicated gateway / VPN nodes. Overall engineering feel on a dark grid background.

📝 Prompt

```json
{
  "type": "Engineering-style network topology diagram",
  "goal": "Generate an engineering-style network topology diagram for deployment docs / network architecture review / training material",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"16:9\"}",
    "background": "deep slate #0F172A with subtle 1px grid #1E293B at 32px spacing",
    "outer_padding": "60px"
  },
  "title_strip": {
    "title": "{argument name=\"title\" default=\"AWS Multi-AZ VPC Topology\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"production · ap-northeast-1\"}",
    "position": "top-left, JetBrains Mono / SF Mono, light gray"
  },
  "device_glyphs": {
    "rule": "use a unified minimal geometric glyph per device type; avoid real vendor icons",
    "types": [
      { "type": "router", "glyph": "diamond shape with X cross inside", "color": "amber #FBBF24" },
      { "type": "switch", "glyph": "rectangle with multiple port dots along the bottom edge", "color": "amber #FBBF24" },
      { "type": "firewall", "glyph": "stylized brick wall pattern (small rectangles in 2-3 rows)", "color": "rose #FB7185" },
      { "type": "load_balancer", "glyph": "trapezoid funnel with 3 lines coming in, 1 going out", "color": "blue #60A5FA" },
      { "type": "server", "glyph": "small rack rectangle with 3-4 horizontal slots", "color": "emerald #34D399" },
      { "type": "container", "glyph": "rounded square with sail / shipping container symbol", "color": "emerald #34D399" },
      { "type": "database", "glyph": "cylinder (3D-suggested)", "color": "violet #A78BFA" },
      { "type": "cloud_service", "glyph": "cloud outline with abbreviation inside (e.g. 'S3', 'CDN')", "color": "cyan #22D3EE" },
      { "type": "user", "glyph": "stick figure", "color": "cyan #22D3EE" },
      { "type": "internet", "glyph": "globe with latitude / longitude lines", "color": "slate #94A3B8" },
      { "type": "nat_gateway", "glyph": "small rectangle labeled 'NAT'", "color": "amber #FBBF24" },
      { "type": "vpn_gateway", "glyph": "small rectangle with key icon, labeled 'VPN'", "color": "rose #FB7185" }
    ]
  },
  "zones": {
    "count": "{argument name=\"zone_count\" default=\"4\"}",
    "items": [
      { "id": "Z1", "label": "Public Internet", "color_border": "slate #94A3B8 dashed", "cidr": "0.0.0.0/0" },
      { "id": "Z2", "label": "VPC · ap-northeast-1\\n10.0.0.0/16", "color_border": "amber #FBBF24 dashed", "cidr": "10.0.0.0/16" },
      { "id": "Z3", "label": "Public Subnet · 10.0.1.0/24 (AZ-a)", "color_border": "blue #60A5FA dashed", "parent": "Z2" },
      { "id": "Z4", "label": "Private Subnet · 10.0.2.0/24 (AZ-a)", "color_border": "emerald #34D399 dashed", "parent": "Z2" }
    ],
    "zone_label_position": "top-left of each zone box, mono 11pt with CIDR on second line"
  },
  "nodes": {
    "items": [
      { "id": "N1", "type": "user", "label": "End Users", "zone": "Z1" },
      { "id": "N2", "type": "internet", "label": "Internet", "zone": "Z1" },
      { "id": "N3", "type": "cloud_service", "label": "CloudFront\\n(CDN)", "zone": "Z1" },
      { "id": "N4", "type": "load_balancer", "label": "ALB", "zone": "Z3" },
      { "id": "N5", "type": "nat_gateway", "label": "NAT GW", "zone": "Z3" },
      { "id": "N6", "type": "container", "label": "ECS Tasks\\n(2 instances)", "zone": "Z4" },
      { "id": "N7", "type": "database", "label": "RDS PostgreSQL\\n(Multi-AZ)", "zone": "Z4" },
      { "id": "N8", "type": "cloud_service", "label": "S3\\n(static assets)", "zone": "Z1" }
    ],
    "node_label_format": "device name + optional second line with detail (count / class / role), mono 10pt below the glyph"
  },
  "connections": {
    "items": [
      { "from": "N1", "to": "N2", "type": "physical", "label": "" },
      { "from": "N2", "to": "N3", "type": "physical", "label": "HTTPS / TLS 1.3" },
      { "from": "N3", "to": "N4", "type": "physical", "label": "Origin pull" },
      { "from": "N4", "to": "N6", "type": "physical", "label": "HTTP" },
      { "from": "N6", "to": "N7", "type": "physical", "label": "TCP 5432" },
      { "from": "N6", "to": "N5", "type": "physical", "label": "egress" },
      { "from": "N5", "to": "N2", "type": "physical", "label": "" },
      { "from": "N3", "to": "N8", "type": "physical", "label": "Origin pull" }
    ],
    "line_style": {
      "physical": "solid line 2px slate #94A3B8 (carries actual traffic)",
      "logical": "dashed line 1.5px slate #64748B (logical relation, e.g. 'IAM allows access')",
      "redundant": "double-line in violet #A78BFA (HA pair, redundant link)",
      "encrypted": "solid line 2px emerald #34D399 with small lock glyph in middle"
    },
    "label_format": "protocol + optional bandwidth, e.g. 'HTTPS / 443' / '10 Gbps' / 'BGP' / 'TLS 1.3', mono 9pt at the middle of the link",
    "rule_routing": "orthogonal routing mainly; crossing zone boundaries when going cross-zone"
  },
  "annotations": {
    "ip_cidr_labels": {
      "enabled": "{argument name=\"ip_labels_enabled\" default=\"true\"}",
      "rule": "label CIDR per zone; label IP or hostname on key nodes"
    },
    "az_labels": {
      "enabled": "{argument name=\"az_labels_enabled\" default=\"true\"}",
      "rule": "label availability zones in cloud environments (AZ-a / AZ-b)"
    }
  },
  "legend": {
    "enabled": true,
    "position": "bottom-right",
    "content": "device glyph → device type; line style → connection type (physical / logical / redundant / encrypted); zone color → zone type",
    "style": "small panel, semi-transparent bg, mono 10pt"
  },
  "constraints": {
    "must_keep": [
      "glyph consistent per device type, no mixing",
      "zones clearly enclosed in large dashed boxes",
      "zone labels include CIDR / AZ (cloud) or VLAN ID (data center)",
      "link thickness / color coding reflect connection type",
      "dark grid background + monospace font",
      "legend mandatory"
    ],
    "avoid": [
      "using real vendor logos (actual Cisco / AWS / Azure icons) → copyright risk + breaks unified visual",
      "inconsistent device glyphs (one box, one real icon)",
      "emoji as device icons",
      "zone without dashed box → loses sense of area",
      "link without protocol label → loses engineering value",
      "more than 15 nodes (crowded; consider splitting into sub-diagrams)",
      "3D / gradient / glass texture",
      "claiming it is an editable SVG"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: `title`, zones list (with CIDR / names), nodes list (with type + zone), connections (with from/to)
- **Can default**: `background` (dark grid), `device_glyphs` (full default set), `ip_labels_enabled` (true), `az_labels_enabled` (true)
- **Can randomize**: node placement (auto-layout within zones)

### Auto-fill Strategy

- Given "AWS single-AZ VPC + ALB + ECS + RDS", use the default topology
- CIDR not provided → ask back (cannot fabricate IP ranges)
- User says "add multi-AZ HA" → duplicate private subnet to AZ-b, mark redundant links
- User says "add WAF / Shield" → add firewall glyph in front of the ALB
- User asks for light mode → use Variant 1

## Variant 1: Light Network Topology

```json
{
  "modify": {
    "background": "warm off-white #F8FAFC + faint grid #E2E8F0",
    "node_glyph_fill": "device color × 8% opacity",
    "node_glyph_border": "1.5px solid (deeper shade for white bg)",
    "label_color": "deep slate #0F172A",
    "zone_border_color": "deeper shade",
    "vibe": "white-background docs / print"
  }
}
```

## Variant 2: Service Mesh Topology

```json
{
  "modify": {
    "title_format": "Service Mesh Topology",
    "node_emphasis": "attach a small sidecar (proxy) glyph next to each service node to express the sidecar pattern",
    "connections_emphasis": "all service-to-service links pass through sidecars; label mTLS encryption",
    "extras": "optionally add a control plane node (Istio / Linkerd) in the top right; dashed links denote control flow",
    "use_case": "Istio / Linkerd / Consul / Cilium service mesh docs"
  }
}
```

Applicable: service mesh architecture, zero-trust networks, SRE training material.

## Variant 3: Multi-Cloud Interconnect Topology (hybrid cloud)

```json
{
  "modify": {
    "zones": "draw large boxes for multiple clouds side by side: 'AWS Region' + 'GCP Region' + 'On-Prem DC'",
    "interconnect": "connect clouds with thick 'Direct Connect' / 'Cloud Interconnect' / 'VPN' links, labeled with bandwidth / SLA",
    "extras": "optionally add a transit gateway / central routing hub in the middle of the canvas",
    "use_case": "hybrid cloud / multi-cloud architecture, DR topology, migration planning"
  }
}
```

Applicable: hybrid cloud architecture, multi-cloud deployment, DR topology.

## Pitfalls to Avoid

- Real vendor icons (copyright risk)
- Inconsistent device glyphs (different shapes for the same device)
- Emoji as device icons
- Zone without dashed box → loses sense of area
- Link without protocol / bandwidth label → loses engineering value
- More than 15 nodes → visual overload
- 3D / gradient / glass texture (breaks engineering feel)
- Central hub-and-spoke but the center node not labeled with its role
- Stuffing "application-layer" components into a network topology (use system-architecture)
- Pretending it is an exportable editable SVG
- Missing IP / CIDR info (core info for cloud network diagrams)
