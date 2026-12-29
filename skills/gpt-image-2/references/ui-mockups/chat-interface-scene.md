# Chat Interface / Dialogue Bubble Scene Template

This file is used to generate mockups of "chat app interface + dialogue bubbles + character avatars", for:

- WeChat / iMessage / WhatsApp / Discord style chat screenshots
- Dialogue flow sticker pack
- Fictional "fake chat" script visuals between characters
- Customer service conversation mockup
- Counseling / teaching scenario dialogue demo
- AI assistant chat interface demo

Difference from `live-commerce-ui.md`:

- Live UI: person footage primary, UI overlaid on top
- Chat interface: chat bubbles + avatars primary, the image is the in-app conversation flow

## Applicable Scope

- One-on-one chat screenshot mockup
- Group chat screenshot mockup
- AI-human conversation flow screenshot
- Two-role / multi-role interactive script
- Story-driven screenshots (e.g., "dialogue between two people advancing the plot")

## When to Use

- The user mentions "chat screenshot / dialogue mockup / WeChat chat / iMessage / group chat mockup"
- The user wants two or more characters to "exchange a chat"
- The user wants a conversation flow with sticker-pack character
- The user wants an AI assistant / customer service dialogue demo

Do not use:

- Social platform post (use `social-interface-mockup.md`)
- Livestream room interface (use `live-commerce-ui.md`)

## Priority Order for Missing Information

1. Platform style: iMessage, WeChat, WhatsApp, Discord, generic IM, AI assistant
2. Color mode: light / dark
3. Conversation roles: how many, who each is
4. Conversation topic: specific scenario (argument / confession / business talk / role-play / AI Q&A)
5. Whether rich media is needed: stickers, stickers, transfer cards, voice clips, etc.
6. Whether I may auto-fill the conversation content

## Main Template: Two-Person Chat Screenshot

📖 Description

Realistic chat page of two people in an IM app, including top header, scrolling conversation flow, bottom input bar.

📝 Prompt

```json
{
  "type": "mobile two-person chat screenshot mockup",
  "goal": "Generate a high-fidelity chat screenshot for content creation, script demo, character dialogue visuals",
  "platform": {
    "name": "{argument name=\"platform\" default=\"iMessage\"}",
    "color_mode": "{argument name=\"color mode\" default=\"light\"}",
    "language": "{argument name=\"interface language\" default=\"Chinese\"}"
  },
  "header": {
    "status_bar": "top status bar, time '{argument name=\"status time\" default=\"21:42\"}', signal, Wi-Fi, battery",
    "navigation": {
      "back": "back arrow",
      "contact_avatar": "{argument name=\"contact avatar\" default=\"contact avatar\"}",
      "contact_name": "{argument name=\"contact name\" default=\"Lin Shen\"}",
      "online_status": "{argument name=\"online status\" default=\"online\"}",
      "right_actions": ["voice call icon", "video call icon"]
    }
  },
  "conversation": {
    "self_alignment": "right",
    "other_alignment": "left",
    "message_count": "{argument name=\"message count\" default=\"8\"}",
    "messages": [
      {
        "role": "other",
        "type": "text",
        "text": "{argument name=\"msg 1\" default=\"Are you there? I've been thinking about that thing\"}",
        "timestamp": "21:38"
      },
      {
        "role": "self",
        "type": "text",
        "text": "{argument name=\"msg 2\" default=\"Here, go ahead\"}",
        "timestamp": "21:39"
      },
      {
        "role": "other",
        "type": "text",
        "text": "{argument name=\"msg 3\" default=\"I've decided to submit the proposal tomorrow\"}",
        "timestamp": "21:39"
      },
      {
        "role": "self",
        "type": "voice",
        "duration": "00:08",
        "timestamp": "21:40"
      },
      {
        "role": "other",
        "type": "sticker",
        "description": "cute cat OK sticker",
        "timestamp": "21:40"
      },
      {
        "role": "self",
        "type": "image",
        "description": "mind map written on a whiteboard",
        "timestamp": "21:41"
      },
      {
        "role": "other",
        "type": "text",
        "text": "{argument name=\"msg 7\" default=\"I agree with this direction too, see you at nine tomorrow\"}",
        "timestamp": "21:41"
      },
      {
        "role": "self",
        "type": "text",
        "text": "{argument name=\"msg 8\" default=\"OK, coffee's on me tomorrow morning\"}",
        "timestamp": "21:42"
      }
    ]
  },
  "footer": {
    "input_bar": {
      "left_icons": ["camera", "image", "voice"],
      "placeholder": "{argument name=\"input placeholder\" default=\"Enter message\"}",
      "right_icons": ["emoji", "+"]
    },
    "home_indicator": "bottom home indicator"
  },
  "style": {
    "rendering": "high-fidelity mobile chat interface screenshot, portrait ratio, looks like a real phone screenshot",
    "consistency": "bubble colors, avatar positions, timestamp style strictly follow platform style"
  },
  "constraints": {
    "must_keep": [
      "bubble left/right alignment matches role",
      "timestamps advance logically, no out-of-order",
      "text clear and readable",
      "avatar matches nickname"
    ],
    "avoid": [
      "too low contrast between bubble background and text color",
      "time display not logical within one day",
      "image and voice clip misaligned"
    ]
  }
}
```

### Parameter Strategy

- Must ask: platform, both parties' identities, conversation topic
- Can default: status bar time, bottom input bar icons, online status
- Can randomize: a few atmosphere messages (stickers, emoji), but must not overshadow the main conversation

### Auto-fill Strategy

When the user says "help me make up a conversation":

- Keep within 6-10 messages
- Content should have a beginning, development, turn, and close; not all "yeah OK"
- Keep each message at a reasonable IM length (≤ 35 characters best)
- Timestamps must be consecutive and logical

## Variant 1: Group Chat Mockup

📝 Prompt

```json
{
  "type": "group chat mockup",
  "platform": {
    "name": "{argument name=\"platform\" default=\"WeChat\"}",
    "color_mode": "light"
  },
  "group": {
    "name": "{argument name=\"group name\" default=\"Product Team Daily\"}",
    "member_count": "{argument name=\"member count\" default=\"12\"}"
  },
  "conversation": {
    "messages": [
      {"role": "member", "name": "Lily", "text": "Today's requirement review is set for 4, right?"},
      {"role": "member", "name": "Chen", "text": "Yes, Meeting Room A"},
      {"role": "self", "text": "I updated the doc to the group"},
      {"role": "system", "text": "recalled a message"},
      {"role": "member", "name": "PM Wang", "text": "@all be on site 5 minutes early"}
    ]
  },
  "constraints": {
    "must_feel": "like a real work group"
  }
}
```

## Variant 2: AI Assistant Chat Interface

Suitable: AI product feature demo screenshots, promo images, teaching images.

📝 Prompt

```json
{
  "type": "AI assistant chat interface mockup",
  "platform": {
    "name": "{argument name=\"product name\" default=\"generic AI assistant\"}",
    "color_mode": "{argument name=\"color mode\" default=\"light\"}"
  },
  "header": {
    "title": "{argument name=\"chat title\" default=\"New conversation\"}",
    "model_label": "{argument name=\"model label\" default=\"Claude Opus 4.7\"}",
    "right_actions": ["new conversation", "history"]
  },
  "conversation": {
    "messages": [
      {
        "role": "user",
        "text": "{argument name=\"user question\" default=\"Help me organize the meeting minutes below into action items\"}"
      },
      {
        "role": "assistant",
        "type": "structured",
        "content": [
          "1. Action item one: owner / deadline",
          "2. Action item two: owner / deadline",
          "3. Action item three: owner / deadline"
        ]
      },
      {
        "role": "user",
        "text": "{argument name=\"follow up\" default=\"Generate another email to send to the team\"}"
      },
      {
        "role": "assistant",
        "type": "code-block",
        "language": "markdown",
        "preview": "email body preview: greeting opening, structured points in the middle, signature at the end"
      }
    ]
  },
  "footer": {
    "input_bar": {
      "placeholder": "{argument name=\"input placeholder\" default=\"Ask anything...\"}",
      "right_button": "Send"
    },
    "tools_row": ["upload file", "web", "code", "image"]
  },
  "constraints": {
    "must_feel": "like a real AI product screenshot, not a pure design draft"
  }
}
```

## Variant 3: Auto-fill Mode

For when the user only says "make a chat screenshot".

📝 Prompt

```json
{
  "type": "Chat interface auto-fill template",
  "mode": "auto-fill",
  "platform_default": "iMessage light mode",
  "scene_generation": "default to a natural-life conversation, no forced plot",
  "rule": "if the user does not specify identities, default to a casual conversation between two friends",
  "constraints": {
    "must_feel": "natural, like a real phone screenshot"
  }
}
```

## Pitfalls to Avoid

- Do not align both parties to one side; sender and receiver must be distinguished
- Do not put avatars on the self-message side (except platform-specific exceptions)
- Do not mix UI elements from two platforms (e.g., iMessage blue bubbles + WeChat bottom bar)
- Do not let timestamps go backward or be discontinuous
- Do not add personal emotional expressions in "customer service / AI assistant" scenarios
- Do not make every message plain text; it looks unreal. Interleave images / stickers / voice clips appropriately
