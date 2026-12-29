# Recording and post-production

After the web page is done + the audio is synthesized, **Auto mode + screen
recording can be done in one take** — no manual step clicking to advance, and
no post audio alignment needed.

If you don't record audio, you can still take the traditional path of "manual
clicking + post voiceover" (at the end of this document).

---

## Recommended flow: one-take recording in Auto mode

### Prerequisites

- Chapter code done; every chapter has a `narrations.ts`
- Already ran `npm run extract-narrations` + `npm run synthesize-audio`;
  `public/audio/<id>/<step>.mp3` all in place
- `npm run dev` running; the browser can open the page

### Recording steps

1. **Browser fullscreen** (F11 / Ctrl+Cmd+F), change the URL to
   `http://localhost:5173/?auto=1`
2. Seeing the "Press SPACE to start" overlay = Auto mode ready
3. **Open the screen recorder** (QuickTime / OBS / Cmd+Shift+5), start recording
4. **Press Space once** -> overlay disappears -> step 0 appears, 1.mp3 plays
   automatically -> when it ends, advances to step 1 -> 2.mp3 -> ... -> after
   the last step ends, stays on the final state
5. **Stop recording** -> trim the head and tail in post (the Space press, the
   tail sitting on the final state) and you have the finished piece

The whole process **needs no mouse clicks at all**. Audio and video are naturally
in sync; no post alignment is needed.

> **Auto mode advances strictly on audio end** (+ 200ms buffer), with no "wait
> for the animation to finish" fallback. If you see a step's animation cut in
> half -> that step's animation is longer than the voiceover; go back to the
> chapter code and fix: write longer voiceover / split the step / speed up the
> animation.

### Recording tools

| Platform | Tool | Settings |
|---|---|---|
| macOS | Cmd+Shift+5 -> record selected window | Pick the browser window; after browser fullscreen the output is 1920x1080 |
| macOS | QuickTime -> File -> New Screen Recording | Same as above |
| Cross-platform | OBS Studio | Window capture, Canvas 1920x1080, 60fps |

### Mode quick reference

| URL / shortcut | Behavior |
|---|---|
| Open directly (default) | Manual: click / arrow keys advance, no audio |
| `?audio=1` or press `M` | Audio: audio plays automatically on entering a step, but **you advance manually by clicking** |
| `?audio=1` + press `M` again | Auto: on entering a step, auto play + auto advance (for recording) |
| Press `Space` first time in Auto mode | Start Auto playback (bypasses browser autoplay restriction) |

You can also move the mouse to the top-right corner to reveal a hidden mode
toggle button.

---

## Backup flow: manual recording without synthesized audio

If you skipped audio synthesis (chose "no synthesis" at `Checkpoint Audio`),
use the old method:

1. Browser fullscreen -> open `localhost:5173` (default Manual mode)
2. **Refresh once** to clear the history steps
3. Start recording -> click the blank area to advance steps to the voiceover rhythm
4. Voiceover + timeline adjustment in any editing tool in post

### Post-production tools

| Tool | Suited for |
|---|---|
| **DaVinci Resolve** | Cross-platform free; handles stitching multiple audio segments |
| **iMovie** | Simple macOS scenes |
| **CapCut (Jianying)** | Adding subtitles in Bilibili / Douyin style |

---

> After Checkpoint Audio, the agent **proactively tells the user** the above
> Auto-mode recording path, so the user knows the next step to turn the web page
> into an mp4.
