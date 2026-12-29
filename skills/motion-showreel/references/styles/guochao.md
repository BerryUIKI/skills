# Guochao Pattern (guochao)

> Traditional patterns, artifacts, and colors rearranged with modern layout and rhythm: auspicious clouds, meander fretwork, gold outlines, vermilion red, carrying both festive flavor and antique feel while looking like a streetwear poster.
> References (learn the grammar only): traditional Chinese patterns (cloud scroll, meander, sea-water-cliff, interlocking vine), traditional color systems, the forms of New Year pictures and door gods, recent domestic brand and festival marketing visuals. Do not copy specific brand designs, high-resolution originals of cultural relics, or copyrighted illustrations.

## Essence / What It Is Not
- Essence: **traditional "material", modern "method"**. Patterns, artifacts, and colors come from tradition, but composition, typography, rhythm, and motion design are contemporary: large color blocks, strong contrast, grid layout, crisp transitions.
- Not: ink-wash freehand (that is `ink-wash`, about blank space and ink behavior); nor a Spring Gala backdrop crammed with dragons, phoenixes, lanterns, and Chinese knots.

## Recognition Signals: Pick 2–3 per Piece
| Signal | What It Looks Like | Suited Themes |
|---|---|---|
| Auspicious clouds | Curling cloud scrolls, rounded lines, appearing in groups | Auspicious, sky, opening |
| Meander / swastika fret | Square-turn continuous border pattern | Border, transition, order |
| Sea-water-cliff | Layered arcs of wave patterns | Bottom ornament, grandeur |
| Gold outline | Thin gold lines tracing outlines and borders | Premium, gift box, festival |
| Traditional-color blocks | Flat large blocks of vermilion, dark indigo, pine green, goose yellow | Brand, poster |
| New Year picture figures | Plump babies, door gods, round full-bodied people | Spring Festival, celebration |
| Artifact silhouettes | Geometricized outlines of vases, ding, fan, lantern | Culture, product |
| Seals and seal carving | Square seals, red-char-on-white / white-char-on-red | Signature, certification |
| Lattice window and moon gate | Grid windows, circular moon gate as frame | Transition, framed view |
| Interlocking vine pattern | Continuous vine-and-flower scrollwork | Decoration, growth |
| Vertical calligraphy title | Vertical brush characters or large Song-style type | Title, copy |
| Modern color clash | Traditional patterns paired with neon or high-saturation clashes | Trendy, young |

Rules:
- Pick 2–3 per piece, at least one of which does not appear in the "most cliché version" below.
- Select signals from the theme; do not use them all in order.
- Patterns must be drawn correctly: the meander is square-turn and continuous, auspicious clouds have a fixed curling structure. When unsure of a pattern, leave it out rather than drawing a vague, generic lace.

## The Most Cliché Version of This Style
- Visuals: bright red base, gold auspicious clouds drifting in from both sides, lanterns and Chinese knots hanging in the corners, a calligraphic "Fu" character in the center, fireworks at the end.
- Sound: festive gongs, drums, and suona melody plus firecracker sounds.
- In the brief's style field, state which clichés this piece breaks down, or why it deliberately keeps them (e.g., the user explicitly wants the classic version). When keeping them, spend the effort on composition, camera, pacing, or one unexpected memorable detail.

## Fit
- Uses: festival marketing (Spring Festival, Mid-Autumn, Dragon Boat), promos for domestic and new consumer brands, Logo interpretation, cultural-creative products, event openings.
- Content: tea drinks, food, beauty, cultural tourism, games, modern expressions of traditional craft.
- Not suited: restrained, rational tech and data themes; brands needing an international, de-regionalized expression.

## Technical Approach
Canvas 2D or SVG. Make patterns into reusable path functions (one cloud-scroll unit, one meander unit), tiled on a grid or along a path; gold outline uses a thin line plus a highlight moving along the line; when paper texture is needed, layer a very faint rice-paper or silk texture over the base color. The tiling modulo period must equal the unit's real period, otherwise scrolling jumps.

## Material and Rendering
- Pattern unit: draw one standard unit first, then rotate, mirror, and tile; line weight uniform, corner treatment consistent.
- Gold: gold is not yellow; it is a gradient (dark gold → bright gold → white highlight), highlight follows the line only, does not spread over the whole surface.
- Color blocks: flat fills, clean edges; when layering is needed use shades of the same hue, no gradients.
- New Year picture figures: round and full, outline weight consistent, two blushes on the cheeks.
- Texture: one optional choice among rice-paper fiber, fine silk grain, lacquer sheen, kept consistent throughout the piece.

## Color Palette
The values below are examples; follow the idea, do not copy them verbatim.
- Vermilion and gold: Vermilion `#C8102E` / Dark gold `#B8860B` / Bright gold `#E9C46A` / Ink `#1C1A17` / Rice paper `#F3EBDD`
- Blue-green landscape: Dark indigo `#1E3A5F` / Pine green `#2E8B57` / Azurite `#5B9BD5` / Ochre `#A0522D` / Cream white `#F5F0E6`
- Trendy clash: Goose yellow `#F6C445` / Rouge `#E03C6E` / Peacock blue `#0F7C8C` / Black
- Derivation: choose 2–3 traditional Chinese colors as main colors (vermilion, dark indigo, pine green, goose yellow, lotus pink, moon white...); gold is used only for lines and accents, never large surfaces. When a brand color maps to a traditional color, pair it under the traditional color's name. Vermilion plus gold is the most common combination.

## Typography
- Titles: calligraphy font (ZCOOL XiaoWei, LXGW WenKai, Source Han Serif Heavy; always confirm commercial licensing for calligraphy fonts), or a designed bold Song style; may be set vertically.
- English and numbers: serif (Cormorant, EB Garamond) or condensed sans paired with modern layout.
- At most two fonts per screen; vertical title paired with horizontal small type.

## Motion
- Rhythm faster than ink wash, steadier than synthwave: pattern expansion and color-block switches use `snap` or spring `{2.4, 0.85}`, almost no overshoot.
- Pattern "growth": the meander draws segment by segment along a path, auspicious clouds unfurl circle by circle from one curl.
- Gold highlight sweeps along the line, 0.8–1.5 seconds once.
- New Year picture figures may move in 12 fps steps, like shadow puppetry or marionettes.

## How the Picture Comes Alive
- Auspicious clouds drift slowly sideways; the highlight on gold lines sweeps once every few seconds; lantern tassels sway gently.
- Sea-water-cliff waves rise and fall in a cycle (modulo period = pattern period).
- Large color blocks and titles stay still once settled; what is alive is all on the patterns and ornaments.

## Camera Grammar
| Camera Movement | Expresses | Suited Content |
|---|---|---|
| Push open a door / pass through a moon gate | Entering a world | Opening, transition |
| Long handscroll pan | Time, journey | Narrative, product line |
| Top-down tiled pattern, rotating | Order, pattern beauty | Opening, Logo |
| Push in to one gold-outline detail | Craft, texture | Premium product |
| Vertical scroll unfolding | Reveal | Title, end card |

## Sound Palette
Folk timbres: `pluck` mimicking guzheng and pipa (bright, short decay), slurred `lead` mimicking bamboo flute, `mallet({ material: 'wood' })` for wood block and bangzi; for festivals add large drum (`tom` low, heavy reverb) and cymbals. Tier 1 suffices; use Tier 2 when a more real string section is needed.

Groove and harmony (examples, not exhaustive): pentatonic modes (`scale(r, 'gong')`, `'zhi'`, `'yu'`), or place a pentatonic melody over a modern electronic or trap beat (one of the most common guochao approaches); a slow antique-style pad; or percussion-only drumbeat for the opening. It need not always be festive gongs and drums.

## Native Techniques
- Meander growing segment by segment along the picture border, forming a square frame around the title: suits opening titles and end cards.
- Push open two doors or pass through a moon gate into the next scene: suits transitions.
- One pattern unit tiled, rotated, and scaled into the whole background texture, then drawn back into a logo: suits Logo interpretation.
- Scroll unfolding vertically to reveal a vertical title: suits title and end card.
- Auspicious clouds drifting in from both sides with a "Fu" character in the center: the classic, the first idea for a Spring Festival piece.

## Variation Space
- Structure: one artifact from clay blank to finished product; the twenty-four solar terms of a year; one traditional pattern disassembled and recombined into a modern logo; a bowl of tea from leaf picking to the mouth.
- Opening: a door slowly pushed open; one pattern unit drawn on white paper; a seal stamp pressed down.
- Ending: scroll closes with the logo as its seal; seal stamped; patterns gather into the brand mark.

## Pitfalls
- Piling elements into a Spring Gala backdrop: only one or two pattern types per screen, leave large color surfaces.
- Gold turned into yellow: gold needs dark, light, and highlight tones, and appears only on lines and accents.
- Patterns drawn wrong: meander drawn as arbitrary zigzag, auspicious clouds as plain clouds. Prefer fewer, but draw them correctly.
- Mixing traditional and simplified glyphs, or unlicensed calligraphy fonts: unify fonts and confirm commercial use.
- Using high-res relic images or others' illustrations as assets: use only your own drawn patterns or user-provided assets.
