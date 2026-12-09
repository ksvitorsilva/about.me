# @about-me/seasons

The seasonal decorations every implementation shows: snow at Christmas, falling leaves in autumn, palms and a pool float in summer. It holds data and drawings, no code.

`seasons.json` has a `seasons` list. Each season has:

- `id`: also the value of the `?season=` preview parameter.
- `from` and `to`: `MM-DD`, both inclusive, in the visitor's local date. When `from` is later than `to`, the range wraps past New Year (`12-01` to `01-06`).
- `effects` (optional): decorations for the home page greeting, combined in any mix. They always play with the text itself or with something around it, never an icon or sticker added next to it:
  - `snow`: the whole greeting text (not the 👋) in icy blue letters (light at the top, deeper blue at the bottom, with a dark blue 3D edge underneath), snow piled on every upward-facing edge of every letter, and white frosting dripping down from the letter tops.
  - `fireside`: a cosy corner just after the end of the greeting, standing on the first line's baseline and about as tall as the letters: a small brick fireplace with a crackling fire and a soft, flickering warm glow (round, fading out completely), and someone standing in front of it with their back to the fire, in a blue beanie, yellow scarf and red jumper, holding a mug of hot chocolate in both hands and lifting it for a sip now and then, steam curling up. The fireplace is lower than the person. Still, no flicker or steam, when motion is reduced.
  - `spooky`: the whole greeting text (not the 👋) in molten Halloween letters: hot yellow at the top through orange to blood red at the bottom, with a dark outline and an orange glow. Every letter wobbles a little up and down, and here and there one runs down into a drip with a rounded end. Drips hang only below the letters, never through them, and land somewhere else on every visit.
  - `bats`: five small dark bats with orange eyes and a faint orange glow, flitting around the greeting (above, beside and below it, never over the letters), each flapping and drifting in a slow loop of its own. Still when motion is reduced.
  - `witch`: a witch on a broom (green face, orange hair, crooked pointed hat, purple cloak, striped stocking), a black cat riding behind her on the handle. She flies back and forth across the greeting without end, turning around at each side (her middle at the edge of the greeting), every pass on a random path of its own: a random end height, mostly above the letters, bowed up or down, with a little wiggle, tilting nose up as she climbs and down as she dives. She bobs on the wind with her cloak fluttering. Hovering still above the end of the first line when motion is reduced.
  - `spring`: the whole greeting text (not the 👋) in fresh leafy letters, light spring green at the top to deep green at the bottom, with a soft blossom-pink glow.
  - `vine`: a flowering vine across the whole greeting, 👋 included: a green stem in the same smooth wave as `lights`, with small leaves alternating sides along it and, every fourth spot, a five-petal blossom (pink, white or lilac, golden heart). When the page opens the stem grows from left to right in 2.4s and each leaf and blossom pops open as the stem reaches it; then the leaves sway gently. Already grown, and still, when motion is reduced.
  - `swallows`: barn swallows (dark blue back, long forked tail, white belly, rusty red face) landed on the tops of the tall letters of the first line. A different flock every time: one or two birds, on random letters at least 0.9em apart, each one doing something different, picked at random: singing (head lifting, beak opening and shutting, little ♪ ♫ notes drifting up), perched on the rim of its nest dipping down to feed three begging chicks, or perched facing its half-built nest (a shallow cup with loose twigs) with a twig in its beak, now and then taking off for another: wings flapping, it flies a loop up and out over the nest, round to the other side and back down onto its perch. They land again whenever the text reflows. Still, beaks shut and no notes, when motion is reduced.
  - `beach`: the whole greeting text (not the 👋) as sunny sticker letters: cream white, with a thick orange outline and a turquoise shadow down and to the right.
  - `palms`: coconut palms spread along the greeting, about one every 3.5em, rooted on the first line's baseline and rising behind the letters: a curved, ringed trunk, a crown of drooping fronds and a cluster of coconuts, each tree a little different and some facing the other way. They sway gently from their foot, and a coconut or two lies fallen at each one's feet, in front of the letters. Still when motion is reduced.
  - `umbrella`: a red and white striped beach umbrella planted behind the end of the greeting, leaning away from it.
  - `floatie`: a man in a Hawaiian shirt, board shorts and sunglasses, lying back on a pink flamingo pool float with his hands behind his head and his feet up, drifting slowly along the text as if it were a pool (from one end to the other and back over 40s), the float at the first line's baseline, bobbing on little ripples. He floats in front of the letters. Still when motion is reduced.
  - `autumn`: the whole greeting text (not the 👋) as autumn sticker letters: red, bright at the top and deeper at the bottom, with a thick cream outline, a thin dark red rim and a dark red 3D edge down and to the right.
  - `trees`: trees in autumn spread along the greeting, about one every 3.5em, rooted on the first line's baseline and rising behind the letters: a trunk forking into two branches under a round crown of leaves in orange, gold, red and rust (about 1 in 10 still green), each tree a little different and some facing the other way, swaying gently from their foot. Every 0.65s a maple leaf lets go of one of the crowns, tumbles down swaying in front of the letters, lies on the ground (the baseline) a moment and fades away. No falling leaves, and still trees, when motion is reduced.
  - `lights`: a string of Christmas lights tossed across the whole greeting, 👋 included: one open strand of dark green wire that flows across the text in a smooth, gentle wave (about one swell every 4 to 5.5em, crossing the letters), its loose ends drooping a little past each side, and bulbs evenly spaced along it (one every 0.4em) in a steady red, green, gold, blue round. The bulbs hang at slight angles, swing a little, and twinkle in a ripple that runs along the string. The wave's shape changes on every visit.
- `particles`: glyphs that drift across the whole page.

| Particle field    | Meaning                                                                    |
| ----------------- | -------------------------------------------------------------------------- |
| `glyphs`          | Each `glyph` with a `weight`: a glyph with weight 4 shows up 4 times as often as one with weight 1 |
| `count`           | How many particles are on screen at once                                   |
| `motion`          | `fall` (top to bottom) or `rise` (bottom to top)                           |
| `color`           | Theme color token (see [`themes/`](../themes/)) for text glyphs. Emoji keep their own colors. |
| `durationSeconds` | `[min, max]` seconds for one particle to cross the screen                  |
| `sizeRem`         | `[min, max]` glyph size in `rem`                                           |
| `swayPx`          | How far a particle sways left and right, in pixels                         |
| `spin`            | Whether particles tumble as they sway (leaves) or stay upright (snow)      |

## Drawings

`assets/` holds every fixed drawing the effects use, as plain SVG, so every implementation shows the same ones. Inline them in the page (not as `<img>`), because the effects animate their parts through these class names:

| File                 | Used by    | Animated parts                                                                 |
| -------------------- | ---------- | ------------------------------------------------------------------------------ |
| `swallow.svg`        | `swallows` | `.beak-open` / `.beak-shut` (singing; `.beak-open` starts hidden), `.twig` (hidden; shown for the nest builder) |
| `swallow-flying.svg` | `swallows` | `.wings` (flapping)                                                            |
| `nest.svg`           | `swallows` | `.chick` (begging)                                                             |
| `nest-building.svg`  | `swallows` | —                                                                              |
| `bat.svg`            | `bats`     | `.wing` (flapping)                                                             |
| `witch.svg`          | `witch`    | `.cloak` (fluttering)                                                          |
| `maple-leaf.svg`     | `trees`    | — (filled with `currentColor`: set `color` per leaf)                           |
| `blossom.svg`        | `vine`     | — (petals in `currentColor`)                                                   |
| `umbrella.svg`       | `umbrella` | —                                                                              |
| `sunbather.svg`      | `floatie`  | `.ripples ellipse` (spreading)                                                 |
| `fireside.svg`       | `fireside` | `.flame` (with `.b`, `.c`), `.steam`, `.sip` (lifts the mug)                   |

Shapes generated at random on every visit (the lights' wave, the vine, the coconut palms, the autumn trees, the melting drips) stay in each implementation's code, following the descriptions above.

## Picking the season

The list is in priority order: the first season whose range contains today wins. Holidays (Christmas, Halloween) come before the astronomical seasons they overlap. Dates follow the northern hemisphere.

`❄︎` carries the text variation selector (U+FE0E) so it renders as a text glyph in the theme color, not as an emoji.

## Adding a season

Add an entry above any season it overlaps. Every implementation should pick it up without code changes.
