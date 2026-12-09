# S12 · part 3 of 7 · The theme

Part of [S12 · Two-axis review: standards and spec](../S12-mp-code-review.md) (contents, and how our workflow fits Matt's /mp-code-review). Colours, letters and fonts, icons, spacing, motion, component looks, density and how the theme works.

## Our workflow, word for word (V3) · 89 blocks

<sub>From V3: Design › 2. Theme</sub>

<a id="b09-0001"></a>

#### 2. Theme

<a id="b09-0002"></a>

The theme is Sketchbook: one base theme shared by everything, plus small tweaks per task, with two looks only, Day and Night. No violet, no glass. Where an older shared rule differs from Sketchbook, Sketchbook wins.


<sub>From V3: Design › 2. Theme › The Sketchbook look › Colours</sub>

<a id="b09-0012"></a>

#### Colours

<a id="b09-0013"></a>

**Day and Night**

<a id="b09-0014"></a>

- Two themes only: Day and Night. Sepia is removed (my own removal); a saved "sepia" opens as Day. Day is the default.

<a id="b09-0015"></a>

- Day and Night follow Obsidian. The theme follows Obsidian's own light or dark setting. Picking dark in Obsidian shows Night; tapping the Day card in the plugin's Settings switches Obsidian to light.

<a id="b09-0016"></a>

- Drawings follow the theme. Every drawing (mind maps, summary boards, sketches, diagrams) uses a light paper (the AI's choice from the paper references) and dark ink by day, and the Night theme's own colours at night. Never a light day sheet on the Night screen.

<a id="b09-0017"></a>

- Plain paper behind boards. No dotted background on canvas boards: a simple clean background in the theme's paper colour while the new look is on. With the new look off, Obsidian's default stays.

<a id="b09-0030"></a>

**Final palette** (every text pair checked at 4.5:1 or more)

<a id="b09-0031"></a>

| Token | Use | Day | Night |
| --- | --- | --- | --- |
| paper | page background | #eceff1 | #1E1E1E |
| card | card, panel | #f8f9fa | #252525 |
| side | side bar | #e3e7eb | #2A2A2A |
| line | thin lines | #d0d6dc | #3A3A3A |
| ink | main text | #141c2b | #ece6da |
| muted | secondary text | #525e70 | #b0a798 |
| accent | links, active tab, main bar | #1d65a0 | #9cbbe3 |
| soft | soft fill | #dae7f3 | #2d3441 |
| bold | one bold fill per screen | #1f3d6b | #3e5884 |
| paint | title dots, learning bars | #c8963e | #d9ab55 |
| personal / knowledge / projects | area colours | #a8433a / #1d65a0 / #5f4a96 | #e3907e / #8db7e2 / #bba4d8 |
| again | Again and wrong answers only | #8b2a4c | #f2a3bb |
| due | due soon | #f08a3c | (same) |
| level new / learning / review / mastered | one colour per study level, every tab | #6b7686 / #a8741c / #1d65a0 / #2e7d4f | #9a9387 / #d9ab55 / #8db7e2 / #8fca9e |
| db paper / head / row / bar | Database tab | #fffaf3 / #f2e2cd / #fbdfca / #1d65a0 | #1f1c19 / #2a2622 / #26324a / #8ec0ea |

<a id="b09-0032"></a>

- Card-type pills (concept, example, question, problem, fix, source, my take) each have a soft tint and an ink; a type pill always shows icon + word, never colour alone.

<a id="b09-0033"></a>

- Graph phase colours 0 to 8 are never a status, accent or danger colour.

<a id="b09-0034"></a>

- Never type a colour by hand; change the palette and rebuild the tokens.

<a id="b09-0035"></a>

- Faded text uses the muted colour, never opacity, so it still passes 4.5:1 by day and night (for example past days in a calendar).

<a id="b09-0036"></a>

- Bar colours match the theme. Progress bars that are too dark or too bright for the theme are wrong.

<a id="b09-0037"></a>

- One named contrast exception: the Day muted text at 4.49:1 is accepted as a named exception to the 4.5:1 rule; buttons under 44 pt are fixed in the polish round.

<a id="b09-0038"></a>

- Open check: the "Again" wine red next to the Personal brick red must be checked on the real iPad screen at night.

<a id="b09-0039"></a>

- Detail text (Day): #2B3445, a darker ink than muted for small detail lines in drawings, so they are never pale or blurry. Night: #DDD6C8, a slightly dimmer cream than the main ink.

<a id="b09-0040"></a>

- **Paper is the AI's choice.** The exact paper colour is not fixed: the AI picks the paper that suits each page or drawing, from these references, all kept: cool light grey (#eceff1, the palette's Day paper), sketchbook cream, and the Database tab's warm papers (#fffaf3 by day; #1f1c19 / #2a2622 at night). The Night theme itself stays charcoal.

<a id="b09-0041"></a>

&#91;image: Reference: final colours by day on the PC\]

<a id="b09-0042"></a>

Final colours by day: Moonlit day paper, Mist side bar, ink outline on the open page.

<a id="b09-0043"></a>

&#91;image: Reference: final colours by night on the PC\]

<a id="b09-0044"></a>

Final colours by night: Hokusai warm dark paper, the old night highlight on the open page.

<a id="b09-0045"></a>

&#91;image: Reference: the Database tab in the final colours\]

<a id="b09-0046"></a>

Database tab, day and night.

<a id="b09-0047"></a>

**Progress style**

<a id="b09-0048"></a>

Bars for progress; a ring only for the Pomodoro clock; a donut only for parts of a whole; plain numbers for counts; the streak as plain text.


<sub>From V3: Design › 2. Theme › The Sketchbook look › Letters and fonts</sub>

<a id="b09-0049"></a>

#### Letters and fonts

<a id="b09-0050"></a>

- **Reading font:** Atkinson Hyperlegible ("easy to read"; picked over Nunito).

<a id="b09-0051"></a>

- **UI font:** the system font first (SF on Apple devices), then Inter. Numbers in stats line up (tabular numbers); steady digits for timers.

<a id="b09-0052"></a>

- **Headings** clean; handwriting only as small accents. Handwriting faces: Patrick Hand (titles), Kalam Bold (marker titles), Caveat (tiny notes and tags).

<a id="b09-0053"></a>

- **Type scale:** display 40, h1 30, h2 24, h3 18, body 16, small 13, micro 11. Page text 15 px or more; text lines about 72 characters wide by default, changing automatically with text size and other reading settings.

<a id="b09-0054"></a>

- **Frame sizes:** the frame uses only four sizes (h3, body, small, micro). Card and group labels are 12.5 px semibold, sentence case, no capitals or letter-spacing.

<a id="b09-0055"></a>

- **No slashed zero.** Atkinson Hyperlegible's slashed zero ("Ø4") is turned off through font settings, or numbers use Nunito.

<a id="b09-0056"></a>

&#91;image: Reference: Nunito against Atkinson Hyperlegible, side by side\]

<a id="b09-0057"></a>

Reading letters: Nunito (left) against Atkinson Hyperlegible (right). Picked: Atkinson, "easy to read".

<a id="b09-0058"></a>

**Quick fonts:** Easy to read (Atkinson Hyperlegible, the default), Classic (Literata), Handwritten (Patrick Hand).

<a id="b09-0059"></a>

&#91;image: Reference: which three quick fonts are offered first\]

<a id="b09-0060"></a>

Quick fonts. Decided: A, Easy to read, Classic, Handwritten.

<a id="b09-0061"></a>

**More fonts:** Inter, Lexend, JetBrains Mono, Caveat, OpenDyslexic. A Bookerly-style reading face (Literata) is opt-in.

<a id="b09-0062"></a>

**Fonts in more detail** (free, open licence, self-hosted): for long reading, Literata, Source Serif 4, Atkinson Hyperlegible and Lexend; for handwriting, Caveat, Kalam (also Devanagari, good for Hindi), Patrick Hand and Shantell Sans. Label the easy font "Easier reading", not "for dyslexia", and keep spacing sliders. Show each font in a live preview tile with my own sentence; cap the list. Fonts are self-hosted and load only when chosen or previewed.


<sub>From V3: Design › 2. Theme › The Sketchbook look › Icons</sub>

<a id="b09-0063"></a>

#### Icons

<a id="b09-0064"></a>

- **Style:** Lucide only, 1.75 stroke on a 24 grid, rounded ends, no fills, current text colour.

<a id="b09-0065"></a>

- **Sizes:** 20 in the app, 16 in dense rows, 24 in the side rail.

<a id="b09-0066"></a>

- **Icon tiles:** a 32 px square, radius 8, soft accent or grey fill.

<a id="b09-0067"></a>

- **Levels:** Beginners see icons only; Professionals see icon and name.

<a id="b09-0068"></a>

- **Labels:** every icon-only button has a screen-reader label and a tooltip.

<a id="b09-0069"></a>

- **Picks:** Library = books on a shelf; Notebooks = ruled notebook; Review = repeat arrows around a card. Pen, pencil, marker and highlighter each get their own icon.

<a id="b09-0070"></a>

- **Never:** arrow characters used as icons; a sparkle icon; old icons in a new picture.

<a id="b09-0071"></a>

&#91;image: Reference: icon stroke 1.6 or 1.75\]

<a id="b09-0072"></a>

Icon stroke. Decided: B, 1.75 (the picture won over the newer document).

<a id="b09-0073"></a>

&#91;image: Reference: rail icons for Notebooks and Review\]

<a id="b09-0074"></a>

Rail icons. Decided: A, ruled notebook and repeat arrows around a card.


<sub>From V3: Design › 2. Theme › The Sketchbook look › Spacing, corners and layers</sub>

<a id="b09-0075"></a>

#### Spacing, corners and layers

<a id="b09-0076"></a>

- **Spacing:** 4-point grid only: 2, 4, 8, 12, 16, 20, 24, 32, 40, 48 (48 is the normal top; 64 and 80 only when needed, for rare big page-level gaps such as around a large banner). Inside a control 8 to 12; related items 8; groups 16 to 24; sections 32 to 48. Page margins: 16 phone, 24 tablet, 32 desktop.

<a id="b09-0077"></a>

- **Radius:** input 8, menu and well 14, card and dialog 20, sheet 24, chips pill, toast 14 (pill on one line). Buttons, chips and segmented controls are pills; chips inside rows and shortcut keys 6; sidebar and command palette 16.

<a id="b09-0078"></a>

- **Nested corners:** inner radius = outer radius minus padding.

<a id="b09-0079"></a>

- **Layers, low to high:** base 0, sticky 10, rail and tab bar 20, floating bar 25, drawers 30, sheet 35, dialog 40, pop menu 45, status bar 50, pills 55, toast 60. A menu opened inside a dialog shows on top of it, so every choice can be seen.

<a id="b09-0080"></a>

- **Elevation:** resting card, menu, dialog; day shadows light and blue-ink tinted, night shadows black and deeper.

<a id="b09-0081"></a>

&#91;image: Reference: how round are menus, cards, panels and toasts\]


<sub>From V3: Design › 2. Theme › The Sketchbook look › Motion</sub>

<a id="b09-0083"></a>

#### Motion

<a id="b09-0084"></a>

| Name | Value | Used for |
| --- | --- | --- |
| fast | 120 ms | hover, press, colour |
| medium | 180 ms | menus, tooltips, chips |
| slow | 240 ms | dialogs, sidebar, card flip |
| card open / close | 200 ms / 130 ms | fade, scale .96 to 1, rise 6 px |
| new pick | .93 to 1 in 280 ms | a chosen option pops |
| changed control | nothing extra | the control's own change shows it |
| press | scale .97 | buttons |

<a id="b09-0085"></a>

- Curve: cubic-bezier(0.22, 1, 0.36, 1), ease-out, no bounce (except the satisfying motion below). Exit takes about two thirds of the enter time (80 / 120 / 160). A gentle spring with no visible bounce for toggles and drops. A switch's knob (thumb) slides across in about 380 ms (see the satisfying motion below).

<a id="b09-0086"></a>

- Satisfying motion: real springs, like Apple, with a little game feel, like dropping a troop in Clash Royale. Used for drag and drop, the main button presses and card decks; everything else stays calm. Everything that moves here uses a spring, not a fixed time: it keeps the finger's speed when let go, moves in one continuous motion (no stop and start), and can be grabbed again mid-motion. Spring: stiffness about 170, damping about 26 (no visible bounce). One feel, adjusted for size and distance so it feels the same: things that travel far, like a tool bar docking to a side, use a softer spring (about 110 and 21), carry only about half of the flick speed, and change shape smoothly (about 420 ms) when they turn upright; bigger things lift less (cards 1.1×, bars and decks about 1.06×, text boxes 1.05×, list rows 1.04×). The same feel everywhere something is dragged: cards, list rows, text boxes, bars (docking too) and card decks; text boxes lift a little less (1.05). Pick up: a quick wiggle (about 300 ms), a lift to 1.1× with a deeper shadow, a soft paper tap and a tiny vibration. Drag: the item sticks to the finger with no lag; a see-through copy shows where it will land (lists also show a drop line). The landing spot pops in the theme's own accent colour, so it is clear where the item will dock without breaking the calm: a soft accent fill with a dashed accent border, and the drop line and dock zones in the same accent. In any theme, take its accent; in Sketchbook that is blue (Day: fill #dae7f3, border and line #1d65a0; Night: fill #2d3441, border and line #9cbbe3), and the other items spring aside to make room. Drop: the spring carries the item into place; as it arrives it gives a light squeeze, bigger after a fast flick and barely visible after a slow drop, with a quiet wood tap and a tiny vibration. Let go without moving: it springs back into the same spot with the same gentle settle and squeeze. Tapping the pin gives the same light squeeze and a soft click. New items spring in. Sounds: short (30 to 150 ms), soft, low and warm, never sharp; paper and wood only; they can be turned off in Settings. Switches: the knob slides in about 380 ms, stretches a little while pressed, and makes a soft click. Main buttons: press in to about 0.93× in 60 ms with a paper tap, then spring back in about 300 ms; ordinary buttons keep the calm press (0.97×, about 120 ms). Card decks: flick the top card sideways to send it to the back; a small drag springs it back; the cards behind sit slightly smaller and lower. The wiggle plays the moment an item is picked up, after any hold that item needs. Sounds start only after the first tap, because phones block sound until then. Reduced motion: no wiggle, squeeze or spring; the item simply moves into place. The approved demo of all of this is the "Satisfying motion demo" page (https://claude.ai/artifact/Qhcp7ERoLJ4fbfo9CXzeZd): build it the same way in every app.

<a id="b09-0087"></a>

- Nothing extra on a changed control: the control's own change is the proof, with no glow and no ink tick; each change is still one Undo.

<a id="b09-0088"></a>

- Reduced motion: every movement becomes a 120 ms fade; lifting, gliding, sliding and card motion become instant, but the states still change.

<a id="b09-0089"></a>

- Nothing animates while typing or drawing.

<a id="b09-0090"></a>

&#91;image: Reference: one set of motion times or a loose 150 ms\]


<sub>From V3: Design › 2. Theme › The Sketchbook look › Component looks</sub>

<a id="b09-0092"></a>

#### Component looks

<a id="b09-0093"></a>

- **Buttons:** main (accent fill, pill), secondary (light fill, border), soft (soft accent fill), ghost (no fill), danger (wine red). Each has normal, hover, pressed (scale .97), focus ring, disabled (40 %), and loading (spinner replaces the icon, width stays).

<a id="b09-0094"></a>

- **Inputs:** 44 high, radius 8, label above, hint below. Errors show a red border plus an icon and a message, never colour alone.

<a id="b09-0095"></a>

- **Cards:** light surface, radius 20, padding 16; hover lifts; selected shows a 1.5 px accent ring; pressed scale .99; while dragged, a card lifts and tilts 2°, with the tilt off under reduced motion.

<a id="b09-0096"></a>

- **Menus:** solid paper, rows radius 8, group labels small, shortcuts on the right, danger items last after a divider.

<a id="b09-0097"></a>

- **Tabs and segmented controls:** a pill track; the selected pill slides. Tabs inside pages may use an underline.

<a id="b09-0098"></a>

- **Active tool:** shows by more than colour: a short ink underline sits under the chosen tool, not only a colour tint.

<a id="b09-0099"></a>

- **Chips:** pill, 28 high, optional × with a full-size tap area.

<a id="b09-0100"></a>

- **Toasts:** solid; pause on hover.

<a id="b09-0101"></a>

- **Dialogs:** at most 420 wide, main action last, Esc closes.

<a id="b09-0102"></a>

- **Loading:** skeleton blocks at the content's real size, shown after 300 ms; no shimmer under reduced motion.

<a id="b09-0103"></a>

- **Focus:** a 2 px accent ring with a 2 px gap on every control.

<a id="b09-0104"></a>

- **Scroll bars:** one shared scroll bar for every list, never two side by side, with at least 3:1 contrast: a thin pill on a track, with no arrows.


<sub>From V3: Design › 2. Theme › The Sketchbook look › Density</sub>

<a id="b09-0105"></a>

#### Density

<a id="b09-0106"></a>

- **Comfortable** (default): 44 pt controls and rows.

<a id="b09-0107"></a>

- **Compact:** tightens spacing only, one step down in lists. Targets stay 44 and text never shrinks.

<a id="b09-0108"></a>

&#91;image: Reference: can Compact mode shrink targets\]


<sub>From V3: Design › 2. Theme › The Sketchbook look › How the theme works</sub>

<a id="b09-0110"></a>

#### How the theme works

<a id="b09-0111"></a>

- Everything uses named values (tokens): colours, spacing, radius, type, shadow and motion. No typed-in hex codes or arbitrary pixel values.

<a id="b09-0112"></a>

- Feelings become numbers: an answer like "too heavy" or "too round" is turned into a number by the AI and written back into the theme, so nothing is guessed.

<a id="b09-0113"></a>

- To use the look in another app: copy the tokens file and the fonts folder (free OFL fonts), use the variables for colours, paper, fonts, radii and spacing, build screens from the parts and follow the rules.


---

[← 2. Design principles](02-design-principles.md) · [Contents](../S12-mp-code-review.md) · [4. Screens and the review checklist](04-screens-and-review-checklist.md) →
