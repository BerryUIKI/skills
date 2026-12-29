# E-commerce Live Commerce / Social Live UI Mockup Template

This file is used to generate complex visuals of "person portrait + livestream platform overlay interface".

Suitable for:

- E-commerce live commerce interface
- Social media livestream screenshot
- Host selling mockup
- Livestream UI composite with chat bubbles + gift popups + product cards

## Usage Rules

The key point of this template is not fixing one specific host, but breaking the image into a stable structure so the user can:

- Specify a real-person photo
- Specify a celebrity name
- Specify a person description
- Fully random-generate a host persona

Likewise, product cards, chat messages, background brands, gift content can all:

- Be specified by the user
- Use default values
- Be random-generated within a reasonable range

## Priority Order for Missing Information

When the user only says "make an e-commerce live UI mockup", ask in this order:

1. Host source: real photo / celebrity name / person description / random generation
2. Product info: what is being sold
3. Platform style: closer to Douyin / Xiaohongshu / Taobao Live / generic live mockup
4. Language: Chinese or English interface

If the user does not want to answer item by item, offer an explicit "auto-fill mode":

- Randomly fill in secondary info
- Keep only the core parts specified by the user

## Template 1: Generic E-commerce Live UI Mockup

📖 Description

Generate a realistic social media livestream interface overlaid on a person portrait, with customizable chat messages, gift popups, and product purchase cards.

📝 Prompt

```json
{
  "type": "e-commerce live UI mockup",
  "goal": "Generate a high-fidelity live selling screenshot-style visual; the subject is the host portrait, overlaid with complete livestream interface elements, suitable for social sharing, concept mockup, or selling visual proposal demo",
  "subject": {
    "source_mode": "{argument name=\"host source mode\" default=\"celebrity-name\"}",
    "reference_photo": "{argument name=\"host reference photo\" default=\"none\"}",
    "celebrity_name": "{argument name=\"host name\" default=\"Elon Musk\"}",
    "description": "{argument name=\"host portrait description\" default=\"smiling, half-body portrait, wearing a black T-shirt printed with a white tech diagram\"}",
    "pose": "{argument name=\"host pose\" default=\"facing the camera, leaning slightly forward, as if speaking in a livestream room\"}",
    "expression": "{argument name=\"host expression\" default=\"relaxed, confident, conversational\"}"
  },
  "scene": {
    "background_style": "{argument name=\"background style\" default=\"tech company launch event backstage + livestream room set\"}",
    "left_background": "screen on the left showing the '{argument name=\"left background logo\" default=\"SPACEX\"}' text",
    "right_background": "red '{argument name=\"right background logo\" default=\"Tesla T logo\"}' and a dark car on the right",
    "lighting": "{argument name=\"lighting\" default=\"bright, commercial, studio-grade fill light, while retaining the livestream screenshot feel\"}"
  },
  "ui_overlay": {
    "platform_style": "{argument name=\"platform style\" default=\"generic Chinese live-commerce platform UI\"}",
    "top_header": {
      "host_info": "avatar, name '{argument name=\"host name\" default=\"Elon Musk\"}', subtitle '556k likes this session', red 'Follow' button",
      "rank_badge": "gold coin badge with 'No.1 on the site'",
      "viewer_stats": "3 top viewer avatars showing '123k', '86k', '57k', total '687k', 'X' close button",
      "right_links": "'More live >', 'Gift Gallery 0/24' (with blue 'Classic' tag)"
    },
    "mid_left_gifts": {
      "count": 2,
      "items": [
        "avatar 'Tech Fan', 'sent hearts', heart icon x 1314",
        "avatar 'Star Sea', 'sent rocket', rocket icon x 666"
      ]
    },
    "bottom_left_chat": {
      "system_message": "level 37 badge 'Space Wanderer joined the livestream'",
      "message_count": 7,
      "messages": [
        "Little Rocket: Elon! The future looks bright! 🚀",
        "future: When will the Tesla Model 2 come out?",
        "Star Dreamer: Can SpaceX reach Mars this year?",
        "AI Explorer: How is Neuralink progressing?",
        "Handsome User: Hi, Mr. Musk!",
        "Mars: First time in your livestream, so excited!",
        "User123: Tell us about AI — will it replace humans?"
      ]
    },
    "bottom_right_product_card": {
      "hot_tag": "orange 'Hot Sale x 1888'",
      "image": "{argument name=\"product image subject\" default=\"Tesla Cybertruck\"}",
      "title": "{argument name=\"product name\" default=\"Tesla Cybertruck electric pickup\"}",
      "price": "{argument name=\"product price\" default=\"¥ 1,618,000\"}",
      "button": "red 'Grab' button",
      "floating_animation": "semi-transparent hearts floating up along the right edge"
    },
    "bottom_bar": {
      "input_field": "'Say something...'",
      "icons": ["smiley", "three dots", "cart", "gift box", "share"]
    }
  },
  "style": {
    "visual_target": "realistic livestream screenshot mockup, not a pure UI design draft, nor a pure photography poster; the host real-person footage and platform interface blend naturally",
    "rendering": "realistic portrait photography + platform overlay UI + commercial-ad-grade clarity",
    "color_tone": "tech feel, commercial feel, and platform livestream atmosphere together",
    "composition": "portrait livestream screenshot composition; person at visual center, UI clearly readable, product card at lower right, chat area at lower left"
  },
  "constraints": {
    "must_keep": [
      "host is the visual center",
      "livestream UI clearly layered",
      "product card, chat area, gift area must all appear",
      "overall looks like a real livestream screenshot, not a simple collage"
    ],
    "avoid": [
      "UI text completely unreadable",
      "interface overly crowded",
      "distorted face",
      "product card perspective error",
      "chat box blending into the background"
    ]
  }
}
```

## Template 2: Brand Founder Selling Livestream Mockup

📖 Description

Suitable for high-trust live selling scenarios where the "brand founder / tech entrepreneur / celebrity principal" appears on camera.

📝 Prompt

```json
{
  "type": "Brand founder live selling mockup",
  "subject": {
    "identity": "{argument name=\"host identity\" default=\"tech company founder\"}",
    "name": "{argument name=\"host name\" default=\"Elon Musk\"}",
    "description": "{argument name=\"host portrait description\" default=\"high-trust real-person half-body portrait, slight smile, as if explaining product highlights\"}"
  },
  "product": {
    "name": "{argument name=\"product name\" default=\"flagship smart EV\"}",
    "category": "{argument name=\"product category\" default=\"tech hardware\"}",
    "price": "{argument name=\"product price\" default=\"¥ 399,999\"}",
    "selling_points": [
      "{argument name=\"selling point 1\" default=\"autonomous driving assist\"}",
      "{argument name=\"selling point 2\" default=\"minimal smart cockpit\"}",
      "{argument name=\"selling point 3\" default=\"long range\"}"
    ]
  },
  "ui": {
    "product_card": "high-trust selling card showing main image, title, price, prominent buy button",
    "chat_style": "viewers ask about price, release time, features",
    "gift_style": "tech-circle, fan-oriented gift copy"
  },
  "constraints": {
    "goal": "make the whole image look like the brand founder truly selling live, not a simple concept poster"
  }
}
```

## Template 3: Random Host + Random Product Auto-fill Mode

📖 Description

For when the user only says "make me a live selling interface image" without a specific person or product.

📝 Prompt

```json
{
  "type": "Live selling auto-fill template",
  "mode": "auto-fill",
  "subject": {
    "host_generation_mode": "random-but-plausible",
    "description": "auto-generate a host persona suitable for on-camera livestreaming, with a clear persona, professional feel, and camera presence"
  },
  "product": {
    "generation_mode": "random-but-coherent",
    "rule": "auto-generate products consistent with the host persona and scene; avoid obviously mismatched pairings"
  },
  "ui": {
    "chat_messages": "auto-generate product-related messages that real livestream viewers would say",
    "gift_messages": "auto-generate a few gift popups to enhance the livestream atmosphere",
    "product_card": "auto-generate reasonable product name, price, and hot-sale tag"
  },
  "constraints": {
    "must_feel": [
      "realistic",
      "clear platform feel",
      "rich information but not cluttered",
      "suitable as a case mockup"
    ]
  }
}
```

## How to Generate Variants from This Template

### Variant 1: User Provides a Photo

- Set `subject.source_mode` to `reference-photo`
- Use the user's image as the subject reference
- Keep other UI fields to the template structure

### Variant 2: User Provides a Celebrity Name

- Use `celebrity-name`
- Keep the description field as auxiliary appearance notes

### Variant 3: User Gives Only a Person Description

- Use `text-description`
- Let the `description` field in the template take the lead

### Variant 4: User Gives Nothing

- Use `auto-fill`
- Ask only a few necessary questions about core fields
- Other fields can be random-filled
