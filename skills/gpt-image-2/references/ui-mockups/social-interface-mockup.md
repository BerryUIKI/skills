# Social Platform Interface Mockup Template

This file is used to generate high-fidelity mockups of "social media app interface + content", such as post pages, post detail pages, comment sections on Weibo / Twitter(X) / Xiaohongshu / Threads / Instagram.

Not for real screenshots, but for:

- Concept product visual
- "fake accounts" for characters / historical figures / virtual IPs on social platforms
- Marketing demo
- Content creative showcase

## Applicable Scope

- Single post detail page (tweet / post)
- Comment section mockup
- Social platform profile header
- Dark / light mode UI mock
- Multi-image 3x3 grid / multi-image card mockup

## When to Use

- The user mentions "social media mockup / tweet mockup / Weibo mockup / Twitter mockup / Moments mockup / Xiaohongshu mockup"
- The user wants a celebrity / character / virtual identity to "post something on a platform"
- The user wants operations material blending UI + content, not a real screenshot

Scenarios where this template must not be used:

- User only wants a person avatar
- User wants a real feature screenshot
- User wants a live selling interface (go to `live-commerce-ui.md`)

## Priority Order for Missing Information

When the user only says "make a social platform mockup", ask in this order, merging where possible:

1. Platform style: Twitter/X, Xiaohongshu, Weibo, Threads, Instagram, generic social app
2. Color mode: dark or light
3. Account subject: real person / celebrity / fictional character / historical figure / brand account
4. Post content: core copy
5. Whether images are needed, and the image topic
6. Whether I may auto-fill engagement stats (likes, reposts, comment copy)

If the user says "help me fill it in", ask only platform style + subject identity + post topic; other fields auto-filled.

## Main Template: Single Post Detail Page

📖 Description

Simulates a "social platform post detail page" screenshot mockup, including:

- Top status bar and navigation
- Post author info (avatar / display name / handle / verified badge)
- Post body and optional hashtags
- Multi-image card (optional)
- Engagement stats and action row
- Bottom reply bar and bottom Tab Bar

📝 Prompt

```json
{
  "type": "mobile social platform post detail page mockup",
  "goal": "Generate a high-fidelity social platform post detail page screenshot for content mockup or concept demo",
  "platform": {
    "name": "{argument name=\"platform\" default=\"Twitter / X\"}",
    "color_mode": "{argument name=\"color mode\" default=\"dark\"}",
    "language": "{argument name=\"interface language\" default=\"Chinese\"}"
  },
  "header": {
    "status_bar": "top status bar, showing time '{argument name=\"status time\" default=\"19:28\"}', signal, Wi-Fi, battery icons",
    "navigation": "back arrow + title '{argument name=\"page title\" default=\"Post\"}'"
  },
  "post": {
    "author": {
      "avatar": "{argument name=\"avatar description\" default=\"half-body portrait of an ancient Chinese emperor in a red robe and black hat\"}",
      "display_name": "{argument name=\"display name\" default=\"Zhu Yuanzhang\"}",
      "verified_badge": true,
      "handle": "{argument name=\"handle\" default=\"@Emperor_Ming\"}",
      "extra_badges": "{argument name=\"author extra badges\" default=\"Royal Verified\"}"
    },
    "content": {
      "text": "{argument name=\"post text\" default=\"Ascended the throne today, beginning the Hongwu era. May we build the Great Ming together, my lords!\"}",
      "hashtags": "{argument name=\"hashtags\" default=\"#Hongwu Era #Coronation #GreatMing\"}",
      "media_grid": {
        "count": "{argument name=\"image count\" default=\"3\"}",
        "images": [
          "{argument name=\"image 1\" default=\"frontal portrait of the emperor on a golden dragon throne\"}",
          "{argument name=\"image 2\" default=\"wide shot of ten thousand people paying homage before the palace courtyard\"}",
          "{argument name=\"image 3\" default=\"scene of the emperor riding a horse leading the army forward\"}"
        ]
      }
    },
    "metadata": {
      "timestamp": "{argument name=\"timestamp\" default=\"1:36 PM · Jan 23, 1368\"}",
      "engagement": "{argument name=\"engagement stats\" default=\"5,432 Reposts · 8,765 Quotes · 20.1K Likes · 102.3K Views\"}"
    },
    "actions": "bottom row of action icons: reply, repost, like (red heart with count '1'), share, upload"
  },
  "comments_preview": {
    "show": "{argument name=\"show top comment\" default=\"true\"}",
    "top_comment": {
      "avatar": "random regular user avatar",
      "name": "{argument name=\"top commenter\" default=\"Old Zhang of the Red Scarves\"}",
      "text": "{argument name=\"top comment text\" default=\"Your Majesty is wise! May the Great Ming prosper forever!\"}"
    }
  },
  "footer": {
    "reply_bar": {
      "avatar": "current logged-in user's small avatar",
      "placeholder": "{argument name=\"reply placeholder\" default=\"Reply to Zhu Yuanzhang...\"}"
    },
    "navigation_bar": "bottom tabs: Home, Search, Notifications (with red dot '1'), Messages"
  },
  "style": {
    "rendering": "high-fidelity mobile UI screenshot, ~1:2 portrait ratio, looks like a real phone screenshot",
    "consistency": "overall palette strictly follows the platform's official style"
  },
  "constraints": {
    "must_keep": [
      "platform UI elements clearly layered",
      "avatar, display name, verified badge, handle all rendered correctly",
      "body text clear and readable"
    ],
    "avoid": [
      "looks like image collage rather than real UI",
      "wrong ratio making it look like a desktop web page",
      "avatar mismatched with nickname"
    ]
  }
}
```

### Parameter Strategy

- Must ask: platform, color mode, account subject, post copy
- Can default: status bar time, bottom Tab Bar copy, action row icons
- Can randomize: engagement stats numbers, popular comment copy, secondary hashtags

### Auto-fill Strategy

When the user says "help me fill it in":

- Time defaults to afternoon
- Views and likes estimated by post heat (K for niche content, W for hot topics)
- Comments in a real community tone, no empty template phrases
- Hashtags consistent with post topic, no irrelevant traffic words

## Variant 1: Light Mode + Chinese Xiaohongshu Style

📝 Prompt

```json
{
  "type": "Xiaohongshu-style image-text post detail page mockup",
  "platform": {
    "name": "Xiaohongshu",
    "color_mode": "light",
    "language": "Chinese"
  },
  "header": "top: search bar + avatar + Follow button",
  "post": {
    "author": {
      "display_name": "{argument name=\"display name\" default=\"Xiaoman Maya\"}",
      "tag": "{argument name=\"author tag\" default=\"Outfits | Café Hopping\"}"
    },
    "title": "{argument name=\"post title\" default=\"Shanghai Weekend City Walk Route\"}",
    "cover_image": "{argument name=\"cover image\" default=\"young woman walking sideways on a street\"}",
    "swipeable_images_count": 4,
    "body_text": "{argument name=\"body text\" default=\"Anfu Rd → Wukang Rd → Wuyuan Rd, 3 km total...\"}",
    "tags": ["#WeekendPhotos", "#CityWalk", "#ShanghaiWeekend"]
  },
  "interaction_bar": "like, save, comment, share, all with numbers",
  "comments_preview": {
    "count": 3,
    "messages": [
      "Want the detailed guide!",
      "I walked this route too, very photogenic",
      "Outfit links please 🔗"
    ]
  },
  "constraints": {
    "must_feel": "like a real Xiaohongshu image-text note, not a poster"
  }
}
```

## Variant 2: Brand Account Official Announcement

Suitable for brand, app, company account style.

📝 Prompt

```json
{
  "type": "brand official account announcement mockup",
  "platform": {
    "name": "{argument name=\"platform\" default=\"Twitter / X\"}",
    "color_mode": "{argument name=\"color mode\" default=\"light\"}"
  },
  "post": {
    "author": {
      "display_name": "{argument name=\"brand name\" default=\"Anthropic\"}",
      "verified_badge": "official-gold",
      "handle": "{argument name=\"handle\" default=\"@AnthropicAI\"}"
    },
    "content": {
      "text": "{argument name=\"announcement text\" default=\"Today we're introducing Claude Opus 4.7 — our most capable model yet for coding and complex reasoning.\"}",
      "media_grid": {
        "count": 1,
        "images": ["product launch key visual with large '{argument name=\"product name\" default=\"Claude Opus 4.7\"}' text"]
      }
    },
    "metadata": {
      "engagement": "high engagement volume, e.g. '12K Reposts / 36K Quotes / 158K Likes / 2.3M Views'"
    }
  },
  "constraints": {
    "must_feel": "like an official account formal release",
    "avoid": "obviously personal, colloquial wording"
  }
}
```

## Variant 3: Auto-fill Mode

For when the user only says "make me a social platform mockup".

📝 Prompt

```json
{
  "type": "Social post mockup auto-fill template",
  "mode": "auto-fill",
  "platform_generation": "if unspecified, default Twitter / X, dark mode, Chinese interface",
  "author_generation": "randomly generate a realistic, inoffensive account subject",
  "content_generation": "build around a concrete, vivid topic, not vague and empty",
  "media_generation": "default 1-3 images tightly related to the body",
  "constraints": {
    "must_feel": "realistic, human, credible"
  }
}
```

## Pitfalls to Avoid

- Do not let UI elements be pure text stacking; must have avatar, button, icon three elements
- Do not mix social platform styles until the platform is unrecognizable
- Do not let body text exceed what the screenshot can display normally; otherwise severe truncation
- Do not generate too personal or emotional wording in "brand official account"
- Do not generate a primary color clearly clashing with the platform's official color (e.g., pure Xiaohongshu red on X)
