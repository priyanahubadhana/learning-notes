# S12 · part 6 of 7 · The theme (V2 record)

Part of [S12 · Two-axis review: standards and spec](../S12-mp-code-review.md) (contents, and how our workflow fits Matt's /mp-code-review). The theme as kept in the original Design Rulebook Version 2.

## Our workflow, word for word (V3) · 91 blocks

<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 2. Theme</sub>

<a id="b15-0279"></a>

#### 2. Theme

<a id="b15-0280"></a>

The theme is Sketchbook: one base theme shared by everything, plus small tweaks per task, with two looks only, Day and Night. No violet, no glass. Where an older shared rule differs from Sketchbook, Sketchbook wins.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 2. Theme › The Sketchbook look</sub>

<a id="b15-0281"></a>

#### The Sketchbook look

<a id="b15-0288"></a>

**Parts (drawing kit)**


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 2. Theme › Colours</sub>

<a id="b15-0290"></a>

#### Colours

<a id="b15-0291"></a>

**Day and Night**

<a id="b15-0292"></a>

- Two themes only: Day and Night. Sepia is removed (my own removal); a saved "sepia" opens as Day. Day is the default.

<a id="b15-0293"></a>

- Day and Night follow Obsidian. The theme follows Obsidian's own light or dark setting. Picking dark in Obsidian shows Night; tapping the Day card in the plugin's Settings switches Obsidian to light.

<a id="b15-0294"></a>

- Drawings follow the theme. Every drawing (mind maps, summary boards, sketches, diagrams) uses a light paper (the AI's choice from the paper references) and dark ink by day, and the Night theme's own colours at night. Never a light day sheet on the Night screen.

<a id="b15-0295"></a>

- Plain paper behind boards. No dotted background on canvas boards: a simple clean background in the theme's paper colour while the new look is on. With the new look off, Obsidian's default stays.

<a id="b15-0308"></a>

**Final palette** (every text pair checked at 4.5:1 or more)

<a id="b15-0309"></a>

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

<a id="b15-0310"></a>

- Card-type pills (concept, example, question, problem, fix, source, my take) each have a soft tint and an ink; a type pill always shows icon + word, never colour alone.

<a id="b15-0311"></a>

- Graph phase colours 0 to 8 are never a status, accent or danger colour.

<a id="b15-0312"></a>

- Never type a colour by hand; change the palette and rebuild the tokens.

<a id="b15-0313"></a>

- Faded text uses the muted colour, never opacity, so it still passes 4.5:1 by day and night (for example past days in a calendar).

<a id="b15-0314"></a>

- Bar colours match the theme. Progress bars that are too dark or too bright for the theme are wrong.

<a id="b15-0315"></a>

- One named contrast exception: the Day muted text at 4.49:1 is accepted as a named exception to the 4.5:1 rule; buttons under 44 pt are fixed in the polish round.

<a id="b15-0316"></a>

- Open check: the "Again" wine red next to the Personal brick red must be checked on the real iPad screen at night.

<a id="b15-0317"></a>

- Detail text (Day): #2B3445, a darker ink than muted for small detail lines in drawings, so they are never pale or blurry. Night: #DDD6C8, a slightly dimmer cream than the main ink.

<a id="b15-0318"></a>

- **Paper is the AI's choice.** The exact paper colour is not fixed: the AI picks the paper that suits each page or drawing, from these references, all kept: cool light grey (#eceff1, the palette's Day paper), sketchbook cream, and the Database tab's warm papers (#fffaf3 by day; #1f1c19 / #2a2622 at night). The Night theme itself stays charcoal.

<a id="b15-0319"></a>

&#91;image: Reference: final colours by day on the PC\]

<a id="b15-0320"></a>

Final colours by day: Moonlit day paper, Mist side bar, ink outline on the open page.

<a id="b15-0321"></a>

&#91;image: Reference: final colours by night on the PC\]

<a id="b15-0322"></a>

Final colours by night: Hokusai warm dark paper, the old night highlight on the open page.

<a id="b15-0323"></a>

&#91;image: Reference: the Database tab in the final colours\]

<a id="b15-0324"></a>

Database tab, day and night.

<a id="b15-0325"></a>

**Progress style**

<a id="b15-0326"></a>

Bars for progress; a ring only for the Pomodoro clock; a donut only for parts of a whole; plain numbers for counts; the streak as plain text.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 2. Theme › Letters and fonts</sub>

<a id="b15-0327"></a>

#### Letters and fonts

<a id="b15-0328"></a>

- **Reading font:** Atkinson Hyperlegible ("easy to read"; picked over Nunito).

<a id="b15-0329"></a>

- **UI font:** the system font first (SF on Apple devices), then Inter. Numbers in stats line up (tabular numbers); steady digits for timers.

<a id="b15-0330"></a>

- **Headings** clean; handwriting only as small accents. Handwriting faces: Patrick Hand (titles), Kalam Bold (marker titles), Caveat (tiny notes and tags).

<a id="b15-0331"></a>

- **Type scale:** display 40, h1 30, h2 24, h3 18, body 16, small 13, micro 11. Page text 15 px or more; text lines about 72 characters wide by default, changing automatically with text size and other reading settings.

<a id="b15-0332"></a>

- **Frame sizes:** the frame uses only four sizes (h3, body, small, micro). Card and group labels are 12.5 px semibold, sentence case, no capitals or letter-spacing.

<a id="b15-0333"></a>

- **No slashed zero.** Atkinson Hyperlegible's slashed zero ("Ø4") is turned off through font settings, or numbers use Nunito.

<a id="b15-0334"></a>

&#91;image: Reference: Nunito against Atkinson Hyperlegible, side by side\]

<a id="b15-0335"></a>

Reading letters: Nunito (left) against Atkinson Hyperlegible (right). Picked: Atkinson, "easy to read".

<a id="b15-0336"></a>

**Quick fonts:** Easy to read (Atkinson Hyperlegible, the default), Classic (Literata), Handwritten (Patrick Hand).

<a id="b15-0337"></a>

&#91;image: Reference: which three quick fonts are offered first\]

<a id="b15-0338"></a>

Quick fonts. Decided: A, Easy to read, Classic, Handwritten.

<a id="b15-0339"></a>

**More fonts:** Inter, Lexend, JetBrains Mono, Caveat, OpenDyslexic. A Bookerly-style reading face (Literata) is opt-in.

<a id="b15-0340"></a>

**Fonts in more detail** (free, open licence, self-hosted): for long reading, Literata, Source Serif 4, Atkinson Hyperlegible and Lexend; for handwriting, Caveat, Kalam (also Devanagari, good for Hindi), Patrick Hand and Shantell Sans. Label the easy font "Easier reading", not "for dyslexia", and keep spacing sliders. Show each font in a live preview tile with my own sentence; cap the list. Fonts are self-hosted and load only when chosen or previewed.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 2. Theme › Icons</sub>

<a id="b15-0341"></a>

#### Icons

<a id="b15-0342"></a>

- **Style:** Lucide only, 1.75 stroke on a 24 grid, rounded ends, no fills, current text colour.

<a id="b15-0343"></a>

- **Sizes:** 20 in the app, 16 in dense rows, 24 in the side rail.

<a id="b15-0344"></a>

- **Icon tiles:** a 32 px square, radius 8, soft accent or grey fill.

<a id="b15-0345"></a>

- **Levels:** Beginners see icons only; Professionals see icon and name.

<a id="b15-0346"></a>

- **Labels:** every icon-only button has a screen-reader label and a tooltip.

<a id="b15-0347"></a>

- **Picks:** Library = books on a shelf; Notebooks = ruled notebook; Review = repeat arrows around a card. Pen, pencil, marker and highlighter each get their own icon.

<a id="b15-0348"></a>

- **Never:** arrow characters used as icons; a sparkle icon; old icons in a new picture.

<a id="b15-0349"></a>

&#91;image: Reference: icon stroke 1.6 or 1.75\]

<a id="b15-0350"></a>

Icon stroke. Decided: B, 1.75 (the picture won over the newer document).

<a id="b15-0351"></a>

&#91;image: Reference: rail icons for Notebooks and Review\]

<a id="b15-0352"></a>

Rail icons. Decided: A, ruled notebook and repeat arrows around a card.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 2. Theme › Spacing, corners and layers</sub>

<a id="b15-0353"></a>

#### Spacing, corners and layers

<a id="b15-0354"></a>

- **Spacing:** 4-point grid only: 2, 4, 8, 12, 16, 20, 24, 32, 40, 48 (48 is the normal top; 64 and 80 only when needed, for rare big page-level gaps such as around a large banner). Inside a control 8 to 12; related items 8; groups 16 to 24; sections 32 to 48. Page margins: 16 phone, 24 tablet, 32 desktop.

<a id="b15-0355"></a>

- **Radius:** input 8, menu and well 14, card and dialog 20, sheet 24, chips pill, toast 14 (pill on one line). Buttons, chips and segmented controls are pills; chips inside rows and shortcut keys 6; sidebar and command palette 16.

<a id="b15-0356"></a>

- **Nested corners:** inner radius = outer radius minus padding.

<a id="b15-0357"></a>

- **Layers, low to high:** base 0, sticky 10, rail and tab bar 20, floating bar 25, drawers 30, sheet 35, dialog 40, pop menu 45, status bar 50, pills 55, toast 60. A menu opened inside a dialog shows on top of it, so every choice can be seen.

<a id="b15-0358"></a>

- **Elevation:** resting card, menu, dialog; day shadows light and blue-ink tinted, night shadows black and deeper.

<a id="b15-0359"></a>

&#91;image: Reference: how round are menus, cards, panels and toasts\]


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 2. Theme › Motion</sub>

<a id="b15-0361"></a>

#### Motion

<a id="b15-0362"></a>

| Name | Value | Used for |
| --- | --- | --- |
| fast | 120 ms | hover, press, colour |
| medium | 180 ms | menus, tooltips, chips |
| slow | 240 ms | dialogs, sidebar, card flip |
| card open / close | 200 ms / 130 ms | fade, scale .96 to 1, rise 6 px |
| new pick | .93 to 1 in 280 ms | a chosen option pops |
| changed control | nothing extra | the control's own change shows it |
| press | scale .97 | buttons |

<a id="b15-0363"></a>

- Curve: cubic-bezier(0.22, 1, 0.36, 1), ease-out, no bounce (except the satisfying motion below). Exit takes about two thirds of the enter time (80 / 120 / 160). A gentle spring with no visible bounce for toggles and drops. A switch's knob (thumb) slides across in about 380 ms (see the satisfying motion below).

<a id="b15-0364"></a>

- Satisfying motion: real springs, like Apple, with a little game feel, like dropping a troop in Clash Royale. Used for drag and drop, the main button presses and card decks; everything else stays calm. Everything that moves here uses a spring, not a fixed time: it keeps the finger's speed when let go, moves in one continuous motion (no stop and start), and can be grabbed again mid-motion. Spring: stiffness about 170, damping about 26 (no visible bounce). One feel, adjusted for size and distance so it feels the same: things that travel far, like a tool bar docking to a side, use a softer spring (about 110 and 21), carry only about half of the flick speed, and change shape smoothly (about 420 ms) when they turn upright; bigger things lift less (cards 1.1×, bars and decks about 1.06×, text boxes 1.05×, list rows 1.04×). The same feel everywhere something is dragged: cards, list rows, text boxes, bars (docking too) and card decks; text boxes lift a little less (1.05). Pick up: a quick wiggle (about 300 ms), a lift to 1.1× with a deeper shadow, a soft paper tap and a tiny vibration. Drag: the item sticks to the finger with no lag; a see-through copy shows where it will land (lists also show a drop line). The landing spot pops in the theme's own accent colour, so it is clear where the item will dock without breaking the calm: a soft accent fill with a dashed accent border, and the drop line and dock zones in the same accent. In any theme, take its accent; in Sketchbook that is blue (Day: fill #dae7f3, border and line #1d65a0; Night: fill #2d3441, border and line #9cbbe3), and the other items spring aside to make room. Drop: the spring carries the item into place; as it arrives it gives a light squeeze, bigger after a fast flick and barely visible after a slow drop, with a quiet wood tap and a tiny vibration. Let go without moving: it springs back into the same spot with the same gentle settle and squeeze. Tapping the pin gives the same light squeeze and a soft click. New items spring in. Sounds: short (30 to 150 ms), soft, low and warm, never sharp; paper and wood only; they can be turned off in Settings. Switches: the knob slides in about 380 ms, stretches a little while pressed, and makes a soft click. Main buttons: press in to about 0.93× in 60 ms with a paper tap, then spring back in about 300 ms; ordinary buttons keep the calm press (0.97×, about 120 ms). Card decks: flick the top card sideways to send it to the back; a small drag springs it back; the cards behind sit slightly smaller and lower. The wiggle plays the moment an item is picked up, after any hold that item needs. Sounds start only after the first tap, because phones block sound until then. Reduced motion: no wiggle, squeeze or spring; the item simply moves into place. The approved demo of all of this is the "Satisfying motion demo" page (https://claude.ai/artifact/Qhcp7ERoLJ4fbfo9CXzeZd): build it the same way in every app.

<a id="b15-0365"></a>

- Nothing extra on a changed control: the control's own change is the proof, with no glow and no ink tick; each change is still one Undo.

<a id="b15-0366"></a>

- Reduced motion: every movement becomes a 120 ms fade; lifting, gliding, sliding and card motion become instant, but the states still change.

<a id="b15-0367"></a>

- Nothing animates while typing or drawing.

<a id="b15-0368"></a>

&#91;image: Reference: one set of motion times or a loose 150 ms\]


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 2. Theme › Component looks</sub>

<a id="b15-0370"></a>

#### Component looks

<a id="b15-0371"></a>

- **Buttons:** main (accent fill, pill), secondary (light fill, border), soft (soft accent fill), ghost (no fill), danger (wine red). Each has normal, hover, pressed (scale .97), focus ring, disabled (40 %), and loading (spinner replaces the icon, width stays).

<a id="b15-0372"></a>

- **Inputs:** 44 high, radius 8, label above, hint below. Errors show a red border plus an icon and a message, never colour alone.

<a id="b15-0373"></a>

- **Cards:** light surface, radius 20, padding 16; hover lifts; selected shows a 1.5 px accent ring; pressed scale .99; while dragged, a card lifts and tilts 2°, with the tilt off under reduced motion.

<a id="b15-0374"></a>

- **Menus:** solid paper, rows radius 8, group labels small, shortcuts on the right, danger items last after a divider.

<a id="b15-0375"></a>

- **Tabs and segmented controls:** a pill track; the selected pill slides. Tabs inside pages may use an underline.

<a id="b15-0376"></a>

- **Active tool:** shows by more than colour: a short ink underline sits under the chosen tool, not only a colour tint.

<a id="b15-0377"></a>

- **Chips:** pill, 28 high, optional × with a full-size tap area.

<a id="b15-0378"></a>

- **Toasts:** solid; pause on hover.

<a id="b15-0379"></a>

- **Dialogs:** at most 420 wide, main action last, Esc closes.

<a id="b15-0380"></a>

- **Loading:** skeleton blocks at the content's real size, shown after 300 ms; no shimmer under reduced motion.

<a id="b15-0381"></a>

- **Focus:** a 2 px accent ring with a 2 px gap on every control.

<a id="b15-0382"></a>

- **Scroll bars:** one shared scroll bar for every list, never two side by side, with at least 3:1 contrast: a thin pill on a track, with no arrows.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 2. Theme › Density</sub>

<a id="b15-0383"></a>

#### Density

<a id="b15-0384"></a>

- **Comfortable** (default): 44 pt controls and rows.

<a id="b15-0385"></a>

- **Compact:** tightens spacing only, one step down in lists. Targets stay 44 and text never shrinks.

<a id="b15-0386"></a>

&#91;image: Reference: can Compact mode shrink targets\]


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 2. Theme › How the theme works</sub>

<a id="b15-0388"></a>

#### How the theme works

<a id="b15-0389"></a>

- Everything uses named values (tokens): colours, spacing, radius, type, shadow and motion. No typed-in hex codes or arbitrary pixel values.

<a id="b15-0390"></a>

- Feelings become numbers: an answer like "too heavy" or "too round" is turned into a number by the AI and written back into the theme, so nothing is guessed.

<a id="b15-0391"></a>

- To use the look in another app: copy the tokens file and the fonts folder (free OFL fonts), use the variables for colours, paper, fonts, radii and spacing, build screens from the parts and follow the rules.


---

[← 5. Design principles (V2 record)](05-record-principles.md) · [Contents](../S12-mp-code-review.md) · [7. Screens and the review checklist (V2 record)](07-record-screens-and-review-checklist.md) →
