# Blurt Design System

**Blurt** is a browser game for the party-in-a-living-room moment: one phone, held sideways, passed around a group. You pick a category, choose timed or untimed play, and words appear. Nothing to install, no account, no box.

## Product context

One product, one surface: a **landscape-only mobile web app**. There is no marketing site, no admin, no desktop app. Everything in this system is sized for a phone held horizontally at arm's length — or on someone's forehead.

The two modes drive the whole design:

- **Timed** — pick a category and a duration (30/60/90/120s). Words change when you tap or tilt the phone. Guess as many as you can before the clock runs out. The round ends with a recap of got / skipped.
- **No timer** — one word appears and stays until you exit. Your team asks yes/no questions; you keep going while the answer is yes, and your turn ends on the first no. Then you pass the phone and wait your turn.

### Sources

No codebase, Figma file, deck, or brand assets were supplied. The brief was a product description in chat (charades-style word generator, landscape phone, categories, timed / untimed modes, tilt to change words, yes/no rules). **Everything here — name, palette, type, components — was authored from that brief.** Nothing was recreated from an existing brand, so treat every value as a proposal open to revision.

- **No logo was provided.** The brand appears as the wordmark "Blurt" set in Bricolage Grotesque 800 at -0.05em. Nothing was drawn or invented in its place. See `guidelines/wordmark.card.html`.
- **Fonts are Google Fonts, loaded from the Google CSS API** (`tokens/fonts.css`) — no font binaries exist in the project. If Blurt has licensed typefaces, drop the files in `assets/fonts/` and replace that import with real `@font-face` rules.
- **Icons are Lucide** (`lucide-static` on unpkg), masked to `currentColor`. A substitution, since no icon set was supplied.

## Content fundamentals

The voice is a friend explaining a game in the two seconds before it starts. Short, spoken, physical.

- **Second person, imperative.** "Pick a category." "Hold the phone up." "Guess as many as you can." Never "the user" and never "we" — the app is not a character.
- **Sentence case everywhere.** Buttons: "Play", "Got it", "Play again", "Exit to menu". Never Title Case, never ALL CAPS in prose. Small caps eyebrows are the one exception (`.bl-caps`: "round over", "no timer").
- **Verbs over nouns.** "Start round", not "Round configuration". "Skip", not "Skip word".
- **Say what the body does.** Copy references the physical game: phone sideways, on the forehead, tilt down, pass it on, wait your turn.
- **No emoji, ever.** Icons carry visual shorthand; the personality lives in the type size.
- **Numbers stay bare.** "7 got", "0:42", "220 words" — no "Score: 7 / 12" label scaffolding.
- **No punctuation on labels or badges.** Full stops appear only in real sentences.
- **Rules read as numbered beats**, four cards, one action each: "1 · Hold it up", "2 · Shout clues", "3 · Tap or tilt", "4 · Beat the clock".
- **Never scold.** A skipped word says "Skipped", not "Missed" or "Too bad".

Length limits: button labels 1–3 words; a rule card is a bold beat plus one sentence; the longest sentence in the app is 12 words.

## Visual foundations

**The idea:** a card game printed cheaply and loudly. Thick ink outlines, hard offset shadows, one hot colour, and type big enough to read across a room. Flat, physical, no gloss.

- **Colour.** Paper white `#FAFAF7` ground; near-black ink `#101014` for every border and all body type. Coral `#FF5A45` is the single accent — the action that moves play forward. Cobalt `#2244FF` is the second voice (alternate paths, focus rings). Lime `#C6F24E` appears **only on ink** as the "selected/live" signal. Amber and green are semantic only (timer states). Max two chromatic colours on screen at once; the play stage is either paper or ink, never both.
- **Type.** Bricolage Grotesque 800 for anything that is a display: the wordmark, the word on stage, screen titles, button labels at `lg`/`xl`. Archivo 400/600 for body, labels and hints. DM Mono for clocks and counts. Display type is tight: `line-height: 0.92`, `letter-spacing: -0.03em`. The word on stage uses `clamp(64px, 13vh, 140px)` so it scales with the landscape viewport rather than the width.
- **Spacing.** 4px base scale (4/8/12/16/24/32/48/64/96). Landscape gutter is a flat 24px; tap targets never below 48px. Layouts are grid-based with `gap` — the stage takes `1fr` and controls take `auto` rows.
- **Backgrounds.** Flat colour only. No photography, no illustration, no gradients. The one texture in the system is a 45° 2px repeating-linear-gradient hairline pattern at 5% opacity on ink panels (see `Home.jsx`). Full-bleed means edge-to-edge flat colour.
- **Borders.** 3px ink on everything (`--border-w`); 5px (`--border-w-thick`) on the two hero elements, WordCard and Dialog. Borders are structural, not decorative — nothing floats without an outline.
- **Shadows.** Hard offset blocks, no blur: 4px on standard controls, 7px on hero surfaces, 1px pressed. Blur is reserved for the one element that genuinely floats over the stage: Toast (`--shadow-lift`). No inner shadows.
- **Corners.** 6px on inputs and small chips, 12px on buttons, 20px on cards, 28px on the WordCard, pill on tags/badges/switches. Radius grows with the element's importance.
- **Hover.** Cursor-only surfaces get nothing but the cursor change — no opacity fades, no colour shifts. The interaction language is press, not hover, because the product is touch.
- **Press.** Everything with a block shadow translates `3px, 3px` and collapses to `--shadow-press`, so the element physically sinks into its own shadow. Selected states (Tag, CategoryTile) hold that pressed position.
- **Motion.** Fast and mechanical: 120ms `--ease-snap` for presses and colour, 220ms for panels. `--ease-bounce` is used on exactly one thing, the Switch knob. The countdown bar animates `width` linearly at 1s steps — it should look like a clock, not an animation. No page transitions, no parallax, no entrance animations.
- **Transparency and blur.** Only the Dialog scrim: `rgba(16,16,20,.6)` with a 3px backdrop blur. Nothing else in the system is translucent.
- **Cards.** White (or sunken `#F1F0E9`, ink, or coral-tint), 3px ink border, 20px radius, 4px block shadow, 24px padding. That is the only container treatment; there is no "borderless card" variant.
- **Layout rules.** Landscape is the only orientation. Screens are three-row grids: a slim header (≤64px), the stage (`1fr`, never scrolls), and a control row pinned to the bottom. Only setup and recap content scrolls, and only within its own column. Portrait shows a "keep the phone sideways" prompt.
- **Imagery.** There is none, by design. If photography is ever introduced, it should be warm, flash-lit and slightly overexposed — party snapshots, not stock.

## Iconography

Lucide, 2px stroke, outline only. Icons are rendered by the `Icon` component as a CSS mask filled with `currentColor`, so a glyph always matches its surrounding text colour and never carries its own hue.

- Sizes: 16 (sm button), 20 (inline), 22–26 (buttons, tiles), 30–44 (stage and empty states). Never below 16.
- Working set: `play`, `pause`, `timer`, `timer-off`, `shuffle`, `check`, `x`, `arrow-left`, `arrow-right`, `rotate-ccw`, `settings`, `users`, `smartphone`, `volume-2`, `trophy`, `chevron-right`, plus category glyphs `clapperboard`, `rabbit`, `person-standing`, `utensils`, `music`.
- **No emoji, no unicode symbols as icons** (no ✓, ×, →). Use `check`, `x`, `arrow-right`.
- Icons never appear alone as a decorative flourish; they sit inside a control or above a label. There is no icon-only illustration layer and no filled/duotone variant.
- **Substitution flag:** Lucide is a stand-in because no icon set was supplied. Swap `Icon.jsx`'s URL builder if Blurt adopts its own set.

## Components

Authored from scratch (no source library existed). Every one is used by the UI kit.

**`components/core/`** — `Button`, `IconButton`, `Card`, `Badge`, `Tag`, `Icon`
**`components/forms/`** — `Input`, `Select`, `Checkbox`, `Radio`, `Switch`, `SegmentedControl`, `Slider`
**`components/navigation/`** — `TopBar`, `Tabs`
**`components/feedback/`** — `Dialog`, `Toast`, `Tooltip`, `CountdownBar`
**`components/game/`** — `WordCard`, `CategoryTile`, `ScoreRow`

### Intentional additions

- `Icon` — wrapper so no one hand-writes SVG for the Lucide set.
- `Slider` — difficulty is an ordered scale (Famous → Tricky → Deep cuts), so it gets a track, not segments.
- `SegmentedControl` — the timed/untimed and duration choice is the product's core decision; radios read as a form, not a game.
- `CountdownBar`, `WordCard`, `CategoryTile`, `ScoreRow` — the four game-specific elements the brief describes directly. Without them every consumer would re-invent the stage.

## Index

| Path | What |
| --- | --- |
| `styles.css` | Global entry — imports only. Link this one file. |
| `tokens/` | `fonts`, `colors`, `typography`, `spacing`, `radius`, `shadow`, `motion`, `base` |
| `guidelines/` | 18 specimen cards: colour ramps, pairings, type scale, spacing, radii, shadows, motion, wordmark, iconography |
| `components/` | 22 primitives in 5 groups, each with `.d.ts` + `.prompt.md` + a group card |
| `ui_kits/game/` | The full click-through app: Home, Setup, Play (timed + free), Recap, Rules |
| `thumbnail.html` | Project tile |
| `SKILL.md` | Agent-skill entry point |

No `assets/` directory exists: no logo, fonts, icons or imagery were supplied, and none were invented.
