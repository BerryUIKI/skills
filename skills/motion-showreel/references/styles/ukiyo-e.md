# Ukiyo-e woodblock (ukiyo-e)

> Key-block ink lines enclose flat color fields; water, clouds, and folds each have a summarized way; whitespace and diagonal composition connect the reading order.
> Reference (study grammar only): key blocks and color blocks of ukiyo-e nishiki-e, spatial organization of meisho-e, woodblock gradation and paper-and-ink craft. Do not copy specific masterpiece compositions, figures, inscriptions, or seals.

## What it is / What it is not

- What it is: **key-block lines and separated color blocks together form the image**. Contours are selective, color fields relatively flat, depth expressed mainly through occlusion, size, and composition; paper, ink, and local gradation give the flat plane a printed touch.
- What it is not: the free bleeding of `ink-wash`, nor the halftone overprint of `risograph-print`. Ukiyo-e has clear key-block outlines and color blocks organized by form; a little registration error can't stand in for the drawing structure.

## Telltale signals: pick 2–3 per film

| Signal | What it looks like | Suited themes |
|---|---|---|
| Key-block ink line | Dark line summarizes the form, internal lines chosen | Figure, object, landscape |
| Large color blocks | A few flat color fields organized by outline | Brand, culture, narrative |
| Woodblock gradation | Sky, water, or a color band going locally deep to light | Time, weather, mood |
| Diagonal crop | Bridge, slope, eave, or shore cutting in from the frame edge | March, city, space |
| Perspective size | Foreground form boldly truncated, small scenery in the distance | Scale, observation, journey |
| Stylized water pattern | Waves, eddies, or streams expressed in repeated directional lines | Water, flow, force |
| Pattern following form | Garment or object patterns following color fields and folds | Craft, identity, material |
| Paper-ink grip | Color field with slight fiber and print variation, boundary still clear | Handmade, publishing, culture |
| Vertical inscription | A little text in an independent narrow area, balancing the image | Naming, chapter, place |
| Block reveal | Ink lines, color groups, gradation layered into the same image separately | Making, assembly, explanation |

Rules:

- Pick 2–3 per film, at least one not in "The most clichéd version" below; choose signals from the theme.
- Waves, Mount Fuji, red sun, and seals are not mandatory. Modern objects can be handled by woodblock logic too; subject and craft are chosen separately.

## The most clichéd version of this style

- Frame: great wave, distant mountains, red sun crammed together, yellowed paper, a red seal of unclear meaning in the corner.
- Sound: shakuhachi and drum beats taking turns, every movement matched with wind or water sound.
- In the brief's style field, state which clichés are broken, or why the classic version is kept. Start from a city crop, an indoor object, or quiet weather.

## Fit

- Uses: culture and craft promotion, travel title cards, brand stories, logo interpretation, diagrammatic chapters.
- Content: everyday life, places, natural forces, materials and labor; also suited to flat retellings of modern themes.
- Not suited to: dense UI tutorials, continuously free-rotating 3D camera, or display needing photoreal material and depth.

## Technical approach

- **Outline and color blocks**: Canvas, SVG both handle key-block lines, independent color fields, and occlusion. Paper.js assists path cleanup and trimming; the graphic still needs redesign by theme.
- **Paper-ink and gradation**: explore PixiJS or WebGL local textures and masks; gradation stays within the corresponding color-block area, key-block lines stay separately clear.
- **Layered motion**: foreground, subject, and background organized separately; motion expressed by slight parallax or local deformation. Simple scenes may stay 2D throughout; no need to build a full 3D world for photographic effect.
- Color blocks, local action, and camera restore independently at any moment; paper grain, block edges, and slight registration offset use fixed seeds. `--dpr` checks fine patterns; start `--subframes` light; `--grain` avoids duplicating existing paper grain.

These are optional directions; they don't prescribe layout generation algorithm, shaders, or asset library.

## Material and rendering

- Craft basis: the key block carries the outline, each color block gets its ink, paper registers and presses with tools; local gradation comes from how the block is inked. Outline and blocks come first, then print traces.
- Key-block lines carry weight and turning force; details follow the form. Don't trace every edge equally thick in black, becoming a modern cartoon sticker.
- Color fields may be slightly uneven but stay overall flat; paper fiber stays on the paper, not becoming ink wash or full-screen animated grain.
- Gradation has direction within sky, water, or a specific band; don't wrap every object in a 3D lighting scheme. Chiaroscuro is handled more through color groups and composition.
- Registration offset is very light, consistent across a whole block or local craft, not jittering every frame. The subject uses the same ink lines and color blocks; an official mark may stay alone in a clear inscription area.

## Color palette

The values below are examples; follow the idea, don't copy them verbatim.

- Blue and warm paper: paper `#EEE3C6` / ink `#253D4B` / blue `#4C7B96` / a little vermilion `#B45B44`.
- City dusk: paper `#E5D4B3` / ink `#383C39` / main `#8C7762` / warm `#C98662`.
- Fresh early summer: paper `#EAE2C8` / ink `#2E4545` / green `#6F9183` / accent `#C6A35D`.
- Derivation: pick a few ink and color-block colors from the theme, keeping paper color in the highlights; the brand color may become one block. Colors needn't all be aged; what matters is color-group relationship and flat layering.

## Typography

For Chinese and Japanese, use the Source Han Serif edition of the corresponding language; English, EB Garamond or Libre Baskerville, self-hosted OFL fonts. Vertical setting only when text and layout suit it; long explanation reads better horizontal. Don't decorate with fake Japanese strokes or meaningless seals; type in the title area is clearly larger than in-image notes.

## Motion

- Keep the main outline stable; water patterns, folds, cloud bands change by their own forms. Action may use a few key shapes; avoid the whole picture softening continuously.
- Layered panning suits woodblock more than large 3D rotation; the camera may pass through a horizontal long image, space handing off naturally through occlusion and scale.
- Entry may print block by block, or one action arising from the complete image; exit cuts to the next composition along a shore, eave, or cloud band.

## How the frame stays alive

- Water patterns renew slowly along the existing current; the main wave shape or shoreline stays stable.
- Hem, banner, or branch tips sway slightly; print and ink lines follow the surface, not sliding inside it.
- Quiet scenes stay mostly still; one thin cloud or distant boat may pass slowly; paper grain doesn't flicker.

## Camera grammar

| Camera move | What it expresses | Suited content |
|---|---|---|
| Pan along the horizontal image | Passing places and everyday events | Journey, city, narrative |
| Crop from foreground to full frame | Local and distant relationship | Scale, composition, reveal |
| Locked-off, local shapes change | What happens in calm | Weather, mood, loop |
| Light push along the diagonal main line | Momentum and direction | March, water flow, force |

## Sound palette

Tier 1 may use clean plucks, light hand drum, low-density ambient noise, and short taps. When real shamisen, flute, or woodblock-making foley is needed, use Tier 2 Tone.js with licensed samples; don't pass off ordinary synth tones as traditional instruments. Printing sounds organized by color-block group, avoiding a scrape per line; under voiceover, cut the continuous high wind noise.

Groove and harmony (examples only, not exhaustive): short phrases with free rests, a brisk march rhythm, or modern minimalist repeated figuration. Music comes from the theme's mood; traditional instrumentation and a fixed pentatonic scale aren't mandatory.

## Native moves

- The key block sets the outline first, each color group then layering in: suited to making process and assembly (classic).
- A large foreground form passes the frame edge, revealing new distant scenery: suited to journeys and place handoff.
- The same water pattern or cloud band continues across scenes: suited to natural relationship and time span.
- Keep ink lines, change only one color group and local gradation: suited to weather, season, and version comparison.
- One pattern in the image enlarges to become the next picture's composition skeleton: suited to craft detail and theme transition.

## Room to vary

- Structure: observe everyday life along one place; one composition through several weathers; unfolding making and use from object details.
- Opening: something moves in the complete image first; pull back from a truncated foreground; only a color group shown first, then ink lines complete the form.
- Ending: stop on a complete readable layout; remove the inscription keeping the landscape; local momentum continuing into the next print.

## Pitfalls

- Red sun and great wave replacing style rules: remove the landmarks and check whether ink lines, color blocks, and composition hold.
- All color edges badly misregistered: control registration error; don't make it riso print or digital glitch.
- Watercolor bleed swallowing outlines: preserve key-block lines and clear color fields.
- Adding 3D highlights and soft shadows to color blocks: return to flat color groups and occlusion.
- Paper grain jittering continuously: fix the paper texture; only in-image objects move.
- Directly copying a familiar masterpiece's composition: rearrange foreground crop and distant layers from the theme.
- Using meaningless inscriptions or fake seals: text has content; language and names filled in truthfully.
