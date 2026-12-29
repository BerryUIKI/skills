# Campaign Key Visual Template

This file is used to generate "a campaign main visual set", emphasizing "extendable, reusable, serializable":

- Quarterly campaign main visual
- Holiday campaign main image
- Unified visual across cross-platform ads
- Co-branding campaign main image

Characteristics:

- Main visual emphasized as "extendable" to banner / story / short-video cover
- Consists of 1 anchor visual + 1 layout system
- Campaign claim emphasized
- Strictly unified palette

## Applicable Scenarios

- Brand-new campaign main visual system
- Holiday / Double 11 / big-promo campaign
- Co-branding campaign

## When to Use

- The user mentions "campaign / big promotion / quarterly event / KV / series main visual"
- The visual should extend into banner / story / poster

Do not use:

- Single brand poster (use `brand-poster.md`)
- Web hero (use `banner-hero.md`)

## Priority Order for Asking for Missing Information

1. Campaign theme
2. Campaign time window
3. Campaign claim (slogan / statement)
4. Brand color + campaign-exclusive color
5. Main visual center (person / product / concept graphic)
6. Whether derivative layouts need to be shown

## Main Template: Campaign Key Visual + Derivatives

📖 Description

The main image is the anchor visual, with the campaign claim in the center, and derivative layouts (1:1, 9:16, 16:9) shown as small previews below.

📝 Prompt

```json
{
  "type": "Campaign Key Visual main visual system",
  "goal": "Generate a visual system graphic that serves as the campaign main image and showcases its derivative versions",
  "campaign": {
    "name": "{argument name=\"campaign name\" default=\"AURORA Spring Drop 2026\"}",
    "claim": "{argument name=\"campaign claim\" default=\"New spring voices, hear every heartbeat\"}",
    "duration": "{argument name=\"duration\" default=\"2026.4.20 - 2026.5.15\"}"
  },
  "visual_system": {
    "color_palette": "{argument name=\"color palette\" default=\"sakura pink + misty blue + off-white\"}",
    "anchor_visual": {
      "description": "{argument name=\"anchor visual\" default=\"young woman wearing the new wireless headphones, background of falling sakura petals\"}",
      "composition": "Person at the left one third of the frame, enough whitespace for the claim"
    },
    "graphic_motif": "{argument name=\"motif\" default=\"recurring small sakura mark + dot rhythm beats\"}"
  },
  "claim_typography": {
    "font_style": "{argument name=\"font style\" default=\"modern serif + rounded details\"}",
    "color": "dark gray + sakura pink accents"
  },
  "derivative_layouts": {
    "enabled": "{argument name=\"derivatives enabled\" default=\"true\"}",
    "items": [
      "1:1 social cover",
      "9:16 short-video cover",
      "16:9 banner"
    ],
    "rule": "The three derivative layouts displayed in a row below the main image"
  },
  "logo_placement": {
    "position": "bottom-right"
  },
  "constraints": {
    "must_keep": [
      "Anchor visual and derivative layouts visually consistent",
      "Claim text legible at every ratio",
      "Strictly unified palette",
      "Brand logo appears in every version"
    ],
    "avoid": [
      "Derivative layouts drifting in style",
      "Claim illegible at small size",
      "Extra colors appearing in the palette",
      "Anchor visual subject extending beyond the frame"
    ]
  }
}
```

### Parameter Strategy

- Must ask: campaign name, claim, palette, anchor visual
- Can default: derivative layout list, logo position, typeface
- Can randomize: concrete form of the motif decoration

### Auto-Completion Strategy

- User gives theme + milestone (spring / summer / Double 11 / Christmas); palette and motif chosen automatically
- Claim defaults to 12-18 characters
- Derivative layouts default to 3 ratios

## Variant 1: Co-Branding Campaign

📝 Prompt

```json
{
  "type": "Co-branding campaign main visual",
  "campaign": {
    "name": "{argument name=\"co-brand campaign\" default=\"AURORA × MUJI Limited\"}",
    "claim": "{argument name=\"claim\" default=\"The voice of everyday life, quiet power\"}"
  },
  "visual_system": {
    "color_palette": "gray-white + warm beige + a touch of brand color",
    "anchor_visual": {
      "description": "The two brands' products placed side by side + everyday scene"
    }
  },
  "constraints": {
    "must_feel": "Restrained, shared context, neither side overpowering the other"
  }
}
```

## Variant 2: Pure Graphic Campaign

📝 Prompt

```json
{
  "type": "Pure graphic campaign main visual",
  "visual_system": {
    "anchor_visual": {
      "description": "{argument name=\"motif\" default=\"geometric form evolved from the brand wordmark\"}"
    },
    "graphic_motif": "{argument name=\"pattern\" default=\"repeating grid + rhythm dots\"}"
  },
  "constraints": {
    "must_feel": "Strong concept, abstract, belongs to brand assets"
  }
}
```

## Variant 3: Auto-Completion Mode

📝 Prompt

```json
{
  "type": "Campaign KV auto-completion template",
  "mode": "auto-fill",
  "rule": "The user gives campaign theme + time; claim, palette, anchor, and derivatives are decided automatically",
  "constraints": {
    "must_feel": "Ready to enter the ad delivery system"
  }
}
```

## Pitfalls to Avoid

- Do not let derivative layouts split from the main image in style
- Do not let the claim cross the subject (whitespace required)
- Do not use more than 2 typeface families in one KV system
- Do not draw every ratio with the same composition (real recomposition required)
- Do not let the motif overpower the subject
