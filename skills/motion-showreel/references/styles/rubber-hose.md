# Rubber-hose animation (rubber-hose)

> Limbs bend like soft hoses; the character winds up then springs out, and even the objects around it react to the rhythm.
> Reference (study grammar only): early rubber-hose animation, curved characters without elbows or knees, music-driven anthropomorphic performance. Do not copy classic cartoon characters, outline combinations, signature props, or melodies.

## What it is / What it is not

- What it is: **performance built from continuous curves and exaggerated anticipation, squash, and stretch**. The character may briefly defy anatomy, but weight, contact points, and action causation stay clear; the freer the limb bends, the more accurate the landing must be.
- What it is not: the static panel impact of `comic-pop`, nor the soft 3D material of `soft-3d-toy`. The elasticity here comes from 2D outline and pose design; old-film grain is only an optional surface.

## Telltale signals: pick 2–3 per film

| Signal | What it looks like | Suited themes |
|---|---|---|
| Elbow/knee-free curved limbs | Arms and legs bend like flexible tubes, turns continuous and smooth | Character, light comedy, action |
| Squash and stretch | Body compresses then elongates, weight retained | Anticipation, jump, reaction |
| Anticipation in reverse | Press left before walking right, so the audience senses the next move | Anticipation, surprise, causation |
| Arc movement | Hands and feet travel along large, clear arcs | Dance, work, performance |
| Anthropomorphic objects | A kettle, tool, or letter temporarily grows an expression and action | Brand, function, story |
| Rhythmic gait | Footfall, arm swing, and body bob coordinate with each other | Journey, loop, march |
| Delayed follow-through | Gloves, ears, or accessories settle after the body stops | Weight, afterglow, humor |
| Simple facial deformation | Eye and mouth size and position express a clear emotion | Reaction, feeling, short narrative |
| Force through a bendy tube | One action transmits along the body or connector to the other end | Cooperation, chain, function |
| Stage-like blank space | Plain background sets off a clear action silhouette | Character intro, logo, performance |

Rules:

- Pick 2–3 per film, at least one not in "The most clichéd version" below; choose signals from the theme.
- White gloves, pie-cut eyes, and black-and-white imagery are not mandatory. First make the character outline and action your own, then consider period decoration.

## The most clichéd version of this style

- Frame: black-and-white round-headed character in white gloves swaying left and right among film scratches, finally jumping into a circular curtain.
- Sound: old jazz start to finish, every step, blink, and wave locked to a single instrument note.
- In the brief's style field, state which clichés are broken, or why the classic version is kept. Modern color, object protagonists, or a restrained single reaction all work.

## Fit

- Uses: mascot and brand promotion, light-comedy functional explainers, logo interpretation, music beat-cuts, loops.
- Content: characters with a clear desire or task, small actions with visible cause and effect, cooperation among objects.
- Not suited to: serious incident retrospectives, real human-motion teaching, or content driven entirely by complex dialogue and subtle facial performance.

## Technical approach

- **Outline and limbs**: SVG or Canvas suit continuous curves, closed shapes, and uniform-weight strokes. Paper.js assists curve deformation and shape handling; limb bend direction is still designed by pose.
- **Character organization**: explore simple skeletons, control curves, or key-outline interpolation; PixiJS suits layered characters and textures. Don't let default bones produce hard angles that break the hose outline.
- **Performance and sync**: action keyframes are taken from this film's timeline, and the audio reads the same set of action landings; curve interpolation libraries are only an aid: no real-time spring state that can't be restored out of order.
- Squash, stretch, contact, and accessory lag must be independently recoverable at any time. If vintage film texture is used, fix its seed; start `--subframes` light and check first whether fast poses smear; `--dpr` preserves strokes, `--grain` may be off.

These are candidate directions; they do not prescribe character skeleton, spring formulas, or animation engine.

## Material and rendering

- Craft basis: a 2D ink line encloses flat color; the body can stretch, but the outline stays simple. First see whether a black silhouette tells the action, then add features and decoration.
- On squash the body widens, on stretch it narrows appropriately, preserving approximate volume; don't pull one axis only, leaving the character torn by a scaling tool.
- Hands and feet briefly lock on contact with ground or object while the body keeps winding up; free curves return after leaving the contact point.
- When limbs cross, occlusion is clear; gloves, shoes, or other end shapes help identify direction; these ends may be original, not copied from classic combinations.
- The background may be anthropomorphic too, but its linework, fills, and shadow levels stay compatible with the character. If film grain exists, its strength must not cover expressions; scratches mustn't relocate every frame and steal the show.

## Color palette

The values below are examples; follow the idea, don't copy them verbatim.

- Ink and warm paper: background `#EDE3CF` / subject `#292725` / accent `#BE684E`.
- Cream and deep green: background `#F0DFC0` / subject `#42685B` / accessory `#CE8B45` / line `#2B3530`.
- Pale blue and brick red: background `#CEDFE1` / subject `#AA554B` / secondary `#E9C87D` / line `#303039`.
- Derivation: the character uses a few large color blocks; dark outline separates it from the background; the brand color may land on body or prop. Black and white works, as does limited color; don't rely on a brown-yellow filter for period feel.

## Typography

English display may use Archivo Black, Bowlby One SC; supporting text in DM Sans; for Chinese, Source Han Sans, self-hosted OFL fonts. Display lettering may bend slightly with emotion, but long sentences keep normal forms. When text is anthropomorphized, legibility comes first, then limbs and expression.

## Motion

- An action usually starts with preparation, then fast force, ending with a little overshoot and follow-through; the pause is part of comedy timing.
- The body travels arcs; limbs stay continuously curved; extreme stretch is allowed as a momentary emphasis, but must return to a recognizable pose.
- A group of actions revolves around one clear purpose. Entry may be a peek, a pull-in, or a big step in; exit also needs a reason; not every object springs away for no cause.

## How the frame stays alive

- While waiting, the character shifts weight slightly, taps a toe, or looks at the target; quiet intervals between actions.
- Accessories give one small after-swing after the body stops, settling gradually, not oscillating forever.
- An anthropomorphic object may occasionally answer the protagonist, e.g., a lid lifting; the background doesn't groove across the whole screen along with the protagonist.

## Camera grammar

| Camera move | What it expresses | Suited content |
|---|---|---|
| Locked stage-style full-body shot | Read anticipation, action, and result | Comedy, function, loop |
| Pan with the character | Ongoing task or march | Journey, brand story |
| Small push-in after the action stops | Emphasize reaction | Expression, surprise, conclusion |
| Pull back to reveal the other end tugging the character | Fill in the action's cause | Chain, collaboration, reversal |

## Sound palette

Tier 1 may use plucks, wooden percussion, round bass, short slides, and noise action sounds. When real reeds, brass, banjo, or brushed drums are needed, use Tier 2 Tone.js with licensed samples. Music may answer key actions, but pick only a few points: anticipation, landing, surprise; leaving silent reactions; with voiceover, avoid dense slides clashing with opening words.

Groove and harmony (examples only, not exhaustive): light swing, syncopation with rests, or a modern simple elastic rhythm; slow-motion comedy may use sparse bass; don't write anthropomorphic animation uniformly as busy jazz.

## Native moves

- First lower the body, then elongate into an arc and leap toward the target: suited to anticipation and action (classic).
- An arm extends to tug a distant object, only visible when the camera pulls back: suited to connection, service, and comic reveal.
- One collision travels along the body to an accessory, triggering the next object's reaction: suited to chain and collaboration.
- A letter temporarily bends into the action, then settles into a readable title: suited to logos and short titles.
- The character's body briefly becomes a door, bridge, or tool, restoring itself after the task: suited to functional metaphors, provided the use is easy to grasp first.

## Room to vary

- Structure: repeated attempts around one small task; action passes among several objects; one character gets different reactions from the same object.
- Opening: the character is already tugged by something; first see an exaggerated preparatory pose; an ordinary object gives a very small, sudden response.
- Ending: after the task, a pause before the reaction; prop restores, character leaves; action returns naturally to the initial preparatory pose.

## Pitfalls

- Only spring scaling, no performance: add purpose, anticipation, contact, and result.
- Hard corners on tube limbs: adjust curve continuity so limbs emerge naturally from shoulder and hip.
- Feet sliding throughout: lock contact during the footfall phase, body weight passing over the top.
- Everything bounces up and down nonstop: one action stands out at a time, the rest stay as reference.
- Volume swelling after extreme stretch: adjust width and outline together, check the silhouette.
- Music marked frame by frame tires the ear: keep only sound-image sync with causal purpose.
- Approximating a classic character from familiar eyes, gloves, head shape: redo the outline and accessory combination to build an original subject.
- Sudden deformation when cutting from anticipation to airborne: at the joint check body width and height, rotation, and hand/foot position together; weight trajectory alone isn't enough.
- Hand clearly gripping an object that, at small size, reads as part of the body: separate the outline of gripping hand, accessory, and subject; the contact relationship must read in close-up and on mobile.
