# Step-by-Step / Process Infographic Template

This file is used to generate "step-by-step / process / how-to / tutorial" style infographics:

- Recipe / baking step graphics
- Operation tutorials / app usage flows
- Fitness exercise breakdowns
- Makeup / skincare routines
- Travel / reimbursement / application flows
- Parenting / DIY operational steps

Characteristics:

- Each step has an obvious number
- Each step paired with a simple illustration / icon
- Guidance arrows / connecting lines between steps
- Usually 3-7 steps, at most 9
- Illustration-like, warm, and easy to understand (**clearly different from an "engineering-precision flowchart"**)

## Applicable Scenarios

- Recipe / operation / tutorial showcases
- Content of the "learn X in N steps" kind
- DIY / craft / makeover steps
- Parenting / fitness / makeup steps
- User onboarding / beginner guides

## When to Use

- The user mentions "steps / process / how-to / tutorial / N steps / operation guide / recipe / makeup steps"
- The reader should be able to follow along step by step
- The user wants a visual that is "illustration-like, warm, easy to understand" (not engineering-like)

Do not use:

- The user wants an "engineering-precision flowchart" (diamond decisions, Yes/No branches) → use `technical-diagrams/flowchart-decision.md`
- The user wants a "comic storyboard" → use `storyboards-and-sequences/recipe-process-flowchart.md`
- The user wants a "method pipeline paper figure" → use `academic-figures/method-pipeline-overview.md`
- The user wants "bento-grid high-density information" → use `infographics/bento-grid-infographic.md`

## Priority Order for Asking for Missing Information

1. Topic + number of steps (e.g., "learn pasta in 3 steps / set up a dev environment in 5 steps / complete daily skincare in 7 steps")
2. Concrete content of each step (title + one or two sentences)
3. Palette tone (warm food / fresh skincare / cartoon tutorial / blackboard teaching)
4. Layout (vertical waterfall / horizontal row / winding path / circular loop)
5. Whether to include a cover / finished image (a "finished dish" image at the start or a "final showcase" at the end)
6. Aspect ratio (Xiaohongshu 3:4 / Official Account 16:9 / 1:1)

## Main Template: Step Tutorial Infographic

📖 Description

The whole image is arranged in 3-7 numbered steps. Each step contains: number badge + step title + step illustration + brief text explanation, with steps connected by arrows / lines.

📝 Prompt

```json
{
  "type": "Step tutorial infographic",
  "goal": "Generate a strongly illustrated, warm, easy-to-follow tutorial graphic the reader can follow step by step",
  "canvas": {
    "aspect_ratio": "{argument name=\"aspect_ratio\" default=\"3:4 portrait\"}",
    "background": "{argument name=\"background\" default=\"warm cream #FAF6EE with slight paper texture\"}"
  },
  "header": {
    "main_title": "{argument name=\"main_title\" default=\"Learn Homemade Japanese Omelet Rice in 5 Steps\"}",
    "subtitle": "{argument name=\"subtitle\" default=\"Success with zero prior experience · 20 minutes\"}",
    "optional_finished_image": "{argument name=\"finished_image\" default=\"a small finished-dish thumbnail in the top-right corner + decorative border\"}"
  },
  "palette": {
    "primary": "{argument name=\"primary\" default=\"warm orange #E89F71\"}",
    "secondary": "{argument name=\"secondary\" default=\"sage green #9FB89E\"}",
    "neutral": "{argument name=\"neutral\" default=\"deep brown #4A3A2E\"}",
    "rule": "Limit to 3-4 main colors; illustration style consistent across every step"
  },
  "layout": {
    "style": "{argument name=\"layout_style\" default=\"vertical-zigzag\"}",
    "options_explained": {
      "vertical-stack": "pure vertical waterfall, one row per step",
      "vertical-zigzag": "Z-shaped snake flow, odd and even steps alternating left and right",
      "horizontal-row": "3-5 steps side by side horizontally",
      "circular": "Steps distributed around a ring (suitable for loops)",
      "winding-path": "Winding path, steps distributed along the path (suitable for cooking / travel)"
    }
  },
  "steps": {
    "count": "{argument name=\"step_count\" default=\"5\"}",
    "structure_per_step": [
      "Large number badge (circle / rounded square, uniform color, large bold number typeface)",
      "Step title (4-8 words, bold)",
      "Illustration icon / small scene (hand-drawn feel, single object or action)",
      "1-2 lines of explanation"
    ],
    "items_example": [
      "01 Prepare ingredients: 3 eggs, one bowl of rice, 1/4 onion, diced ham",
      "02 Sauté onion: melt butter, cook onion until translucent",
      "03 Mix in rice: add rice and ham, season and stir-fry",
      "04 Make the egg sheet: beat eggs in another pan, make a soft-set egg sheet",
      "05 Wrap and plate: put fried rice on the egg sheet, fold into a boat shape, squeeze ketchup"
    ]
  },
  "connectors": {
    "style": "{argument name=\"connector_style\" default=\"hand-drawn curved arrows\"}",
    "rule": "There must be visual guidance between steps: arrows / dashed lines / footprints / flying ingredient elements are all acceptable"
  },
  "footer": {
    "tip": "{argument name=\"tip\" default=\"💡 Swap ketchup for Korean chili sauce for a more rice-friendly flavor\"}",
    "credit": "{argument name=\"credit\" default=\"@your_handle\"}"
  },
  "constraints": {
    "must_keep": [
      "Illustration style consistent across steps (choose one of hand-drawn / flat / cartoon; do not mix)",
      "Number badges identical in design (color, font size, shape)",
      "Clear visual connections between steps",
      "No more than two lines of text per step",
      "Illustrations the same size, or graded by importance"
    ],
    "avoid": [
      "Engineering-diagram style (right angles, supervisor color panels, diamond decision boxes)",
      "Different illustration styles from step to step",
      "Fewer than 3 steps (too short to be a tutorial) or more than 9 (too long to read)",
      "No numbers / inconsistent numbering style",
      "Step explanations over 3 lines (turns into long prose)",
      "Cold typefaces such as Helvetica (prefer handwritten / rounded / friendly fonts)"
    ]
  }
}
```

### Parameter Strategy

- **Must ask**: `step_count`, the title of each step (i.e., actual `items_example` content)
- **Can default**: `background`, `palette` (chosen by topic — warm orange for food, macaron for skincare, mint for tech tutorials), `layout_style` (vertical-zigzag by default), `connector_style`
- **Can randomize**: the specific illustration shapes per step, whether the connector is arrows or dashed lines, decorations (splashes / star specks / small tags)

### Auto-Completion Strategy

- When the user only gives a topic (e.g., "learn pasta in 5 steps"): automatically fill in the concrete content of 5 steps, pick a warm food palette, and add a small finished-dish image
- User says "Xiaohongshu style" → add hand-drawn decorations + macaron palette
- User says "beauty / skincare" → switch palette to dusty pink + cream
- User says "fitness" → switch palette to mint + coral, illustrations show body actions
- User says "DIY / craft" → add tool emoji / material list
- User says "tech tutorial" → switch palette to mint + slate, illustrations use screenshot frames

## Variant 1: Horizontal 3-5 Step Flow

```json
{
  "type": "Horizontal step tutorial infographic",
  "modify": {
    "aspect_ratio": "16:9 landscape",
    "layout_style": "horizontal-row",
    "step_count": "3-5",
    "rule": "Steps equal-width side by side, connected by thick arrows; number above each step, explanation below"
  }
}
```

Suitable for: web hero, PPT single page, product onboarding pages.

## Variant 2: Winding Path Flow

```json
{
  "type": "Winding-path step tutorial infographic",
  "modify": {
    "layout_style": "winding-path",
    "background": "illustration-style map base (grass / kitchen / city road)",
    "rule": "Steps distributed along a winding path; footprints / ingredients / tools drawn on the path; each step on a small card by the roadside",
    "vibe": "Travel journal, cooking adventure, children's tutorial"
  }
}
```

Suitable for: children's tutorials, travel planning, story-driven step showcases.

## Variant 3: Circular Loop Steps

```json
{
  "type": "Circular loop step infographic",
  "modify": {
    "layout_style": "circular",
    "step_count": "4-8",
    "rule": "Steps arranged on a large ring, clockwise, arrows running along the ring; topic word + summary in the center",
    "vibe": "PDCA / seasonal cycle / lifecycle / monthly routine"
  }
}
```

Suitable for: PDCA cycles, monthly planning cycles, fitness routines, seasonal loops.

## Pitfalls to Avoid

- Too many steps (>9) or too few (<3)
- Mixed illustration styles (one step hand-drawn, the next flat)
- Number badges designed differently on every step
- No visual connection (steps look like scattered cards)
- Engineering-diagram diamond decisions / right-angle arrows → loses illustration warmth
- Cold typefaces such as Helvetica / Arial
- Step explanations over 3 lines → becomes long prose, losing the infographic quality
- Building a real flowchart from this template (for flowcharts use `technical-diagrams/flowchart-decision.md`)
