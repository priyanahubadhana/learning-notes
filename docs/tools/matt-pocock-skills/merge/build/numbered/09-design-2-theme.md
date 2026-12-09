[[09-0001]]
## 2. Theme

[[09-0002]]
The theme is Sketchbook: one base theme shared by everything, plus small tweaks per task, with two looks only, Day and Night. No violet, no glass. Where an older shared rule differs from Sketchbook, Sketchbook wins.

[[09-0003]]
### The Sketchbook look

[[09-0004]]
Final values live in the palette and token files; copy those, never retype colours.

[[09-0005]]
| Decision | Value |
| --- | --- |
| Devices and time | iPad and PC; mostly at night |
| Spacing | airy |
| Corners | rounded |
| Colour strength | by importance: soft for ordinary things, bold for the most important |
| Headings | clean; handwriting only for small accents ("some") |
| Boxes | hand-made paint boxes; keep the hand-drawn outline shape; not yellowish or bluish fills |
| Paper | light paper by day, dark warm matte paper at night; no glass |
| Bars | solid paper |
| Overall style | sketchbook calm, drawn like a real artist or doodle artist |
| Mix, colour amount | medium |

[[09-0006]]
**Lines, paint and paper**

[[09-0007]]
- Lines: ink (slightly wobbly) and clean only. No pencil line.

[[09-0008]]
- Paint: watercolour with few white specks; paint always covers the whole word or shape, never a thin line or a small dot behind it. Pencil colour may cover a whole note like a sticky note.

[[09-0009]]
- Paper: sketchbook cream; pencil paper is textured with fine grain.

[[09-0010]]
**Parts (drawing kit)**

[[09-0011]]
| Part | Chosen or liked |
| --- | --- |
| Title | icon on a big paint dot beside the title (loved); full paint behind the title; no thin one-line highlight |
| Boxes | ink box, pencil box (loved), colour outline (dashboards), container with a tab, pencil sticky note |
| Icons | Lucide, one meaning each; on a watercolour dot, pencil dot, or clean outline tile (dashboards); big drawn icon with paint; no pen or hand in pictures |
| Dividers, numbers | paint kit and pencil kit |
| Tags | handwritten; the database uses clear labels: icon + "Study page", coloured dot + "Active" |

[[09-0012]]
### Colours

[[09-0013]]
**Day and Night**

[[09-0014]]
- Two themes only: Day and Night. Sepia is removed (my own removal); a saved "sepia" opens as Day. Day is the default.

[[09-0015]]
- Day and Night follow Obsidian. The theme follows Obsidian's own light or dark setting. Picking dark in Obsidian shows Night; tapping the Day card in the plugin's Settings switches Obsidian to light.

[[09-0016]]
- Drawings follow the theme. Every drawing (mind maps, summary boards, sketches, diagrams) uses a light paper (the AI's choice from the paper references) and dark ink by day, and the Night theme's own colours at night. Never a light day sheet on the Night screen.

[[09-0017]]
- Plain paper behind boards. No dotted background on canvas boards: a simple clean background in the theme's paper colour while the new look is on. With the new look off, Obsidian's default stays.

[[09-0018]]
**Picks behind the palette** (merged into one final palette)

[[09-0019]]
- Night paper: Hokusai indigo's warm dark paper ("I liked only Night paper").

[[09-0020]]
- Day paper: Moonlit's light day paper ("I liked only Day paper, not the side bar").

[[09-0021]]
- Side bar: Sunset's side bar; by day the side bar is Mist #e3e7eb.

[[09-0022]]
- Database tab: Moonlit night and Sunset day both liked; database colours unchanged.

[[09-0023]]
- Open-page highlight: hand-drawn ink outline by day; the old night highlight #2d3441 at night.

[[09-0024]]
- Accent: not yellow, violet or area-only; derived from my picture references (indigo wave, moonlit blues, sunset teal-peach). The accent (blue) is for main buttons and focus only.

[[09-0025]]
- Danger: one wine red with an icon and a word, for Delete, "Again" and problems. The Personal red is never a danger colour.

[[09-0026]]
- Selection: quiet ink grey.

[[09-0027]]
- Area colours (Personal, Knowledge, Projects) keep their meaning in both themes.

[[09-0028]]
- Control edges (line-strong, 3:1 or more): day #7c818a, night #77736c.

[[09-0029]]
- First draft of area colours (partly superseded by the final palette): Personal red #e2574c, Knowledge blue #3fa9e0, Projects purple #8a5cc9, Archive yellow #f2b632, Done green #7fb342, Due orange #f08a3c. Ink #1d1b18, paper #fbf8f1, muted #6d665b.

[[09-0030]]
**Final palette** (every text pair checked at 4.5:1 or more)

[[09-0031]]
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

[[09-0032]]
- Card-type pills (concept, example, question, problem, fix, source, my take) each have a soft tint and an ink; a type pill always shows icon + word, never colour alone.

[[09-0033]]
- Graph phase colours 0 to 8 are never a status, accent or danger colour.

[[09-0034]]
- Never type a colour by hand; change the palette and rebuild the tokens.

[[09-0035]]
- Faded text uses the muted colour, never opacity, so it still passes 4.5:1 by day and night (for example past days in a calendar).

[[09-0036]]
- Bar colours match the theme. Progress bars that are too dark or too bright for the theme are wrong.

[[09-0037]]
- One named contrast exception: the Day muted text at 4.49:1 is accepted as a named exception to the 4.5:1 rule; buttons under 44 pt are fixed in the polish round.

[[09-0038]]
- Open check: the "Again" wine red next to the Personal brick red must be checked on the real iPad screen at night.

[[09-0039]]
- Detail text (Day): #2B3445, a darker ink than muted for small detail lines in drawings, so they are never pale or blurry. Night: #DDD6C8, a slightly dimmer cream than the main ink.

[[09-0040]]
- **Paper is the AI's choice.** The exact paper colour is not fixed: the AI picks the paper that suits each page or drawing, from these references, all kept: cool light grey (#eceff1, the palette's Day paper), sketchbook cream, and the Database tab's warm papers (#fffaf3 by day; #1f1c19 / #2a2622 at night). The Night theme itself stays charcoal.

[[09-0041]]
&#91;image: Reference: final colours by day on the PC\]

[[09-0042]]
Final colours by day: Moonlit day paper, Mist side bar, ink outline on the open page.

[[09-0043]]
&#91;image: Reference: final colours by night on the PC\]

[[09-0044]]
Final colours by night: Hokusai warm dark paper, the old night highlight on the open page.

[[09-0045]]
&#91;image: Reference: the Database tab in the final colours\]

[[09-0046]]
Database tab, day and night.

[[09-0047]]
**Progress style**

[[09-0048]]
Bars for progress; a ring only for the Pomodoro clock; a donut only for parts of a whole; plain numbers for counts; the streak as plain text.

[[09-0049]]
### Letters and fonts

[[09-0050]]
- **Reading font:** Atkinson Hyperlegible ("easy to read"; picked over Nunito).

[[09-0051]]
- **UI font:** the system font first (SF on Apple devices), then Inter. Numbers in stats line up (tabular numbers); steady digits for timers.

[[09-0052]]
- **Headings** clean; handwriting only as small accents. Handwriting faces: Patrick Hand (titles), Kalam Bold (marker titles), Caveat (tiny notes and tags).

[[09-0053]]
- **Type scale:** display 40, h1 30, h2 24, h3 18, body 16, small 13, micro 11. Page text 15 px or more; text lines about 72 characters wide by default, changing automatically with text size and other reading settings.

[[09-0054]]
- **Frame sizes:** the frame uses only four sizes (h3, body, small, micro). Card and group labels are 12.5 px semibold, sentence case, no capitals or letter-spacing.

[[09-0055]]
- **No slashed zero.** Atkinson Hyperlegible's slashed zero ("Ø4") is turned off through font settings, or numbers use Nunito.

[[09-0056]]
&#91;image: Reference: Nunito against Atkinson Hyperlegible, side by side\]

[[09-0057]]
Reading letters: Nunito (left) against Atkinson Hyperlegible (right). Picked: Atkinson, "easy to read".

[[09-0058]]
**Quick fonts:** Easy to read (Atkinson Hyperlegible, the default), Classic (Literata), Handwritten (Patrick Hand).

[[09-0059]]
&#91;image: Reference: which three quick fonts are offered first\]

[[09-0060]]
Quick fonts. Decided: A, Easy to read, Classic, Handwritten.

[[09-0061]]
**More fonts:** Inter, Lexend, JetBrains Mono, Caveat, OpenDyslexic. A Bookerly-style reading face (Literata) is opt-in.

[[09-0062]]
**Fonts in more detail** (free, open licence, self-hosted): for long reading, Literata, Source Serif 4, Atkinson Hyperlegible and Lexend; for handwriting, Caveat, Kalam (also Devanagari, good for Hindi), Patrick Hand and Shantell Sans. Label the easy font "Easier reading", not "for dyslexia", and keep spacing sliders. Show each font in a live preview tile with my own sentence; cap the list. Fonts are self-hosted and load only when chosen or previewed.

[[09-0063]]
### Icons

[[09-0064]]
- **Style:** Lucide only, 1.75 stroke on a 24 grid, rounded ends, no fills, current text colour.

[[09-0065]]
- **Sizes:** 20 in the app, 16 in dense rows, 24 in the side rail.

[[09-0066]]
- **Icon tiles:** a 32 px square, radius 8, soft accent or grey fill.

[[09-0067]]
- **Levels:** Beginners see icons only; Professionals see icon and name.

[[09-0068]]
- **Labels:** every icon-only button has a screen-reader label and a tooltip.

[[09-0069]]
- **Picks:** Library = books on a shelf; Notebooks = ruled notebook; Review = repeat arrows around a card. Pen, pencil, marker and highlighter each get their own icon.

[[09-0070]]
- **Never:** arrow characters used as icons; a sparkle icon; old icons in a new picture.

[[09-0071]]
&#91;image: Reference: icon stroke 1.6 or 1.75\]

[[09-0072]]
Icon stroke. Decided: B, 1.75 (the picture won over the newer document).

[[09-0073]]
&#91;image: Reference: rail icons for Notebooks and Review\]

[[09-0074]]
Rail icons. Decided: A, ruled notebook and repeat arrows around a card.

[[09-0075]]
### Spacing, corners and layers

[[09-0076]]
- **Spacing:** 4-point grid only: 2, 4, 8, 12, 16, 20, 24, 32, 40, 48 (48 is the normal top; 64 and 80 only when needed, for rare big page-level gaps such as around a large banner). Inside a control 8 to 12; related items 8; groups 16 to 24; sections 32 to 48. Page margins: 16 phone, 24 tablet, 32 desktop.

[[09-0077]]
- **Radius:** input 8, menu and well 14, card and dialog 20, sheet 24, chips pill, toast 14 (pill on one line). Buttons, chips and segmented controls are pills; chips inside rows and shortcut keys 6; sidebar and command palette 16.

[[09-0078]]
- **Nested corners:** inner radius = outer radius minus padding.

[[09-0079]]
- **Layers, low to high:** base 0, sticky 10, rail and tab bar 20, floating bar 25, drawers 30, sheet 35, dialog 40, pop menu 45, status bar 50, pills 55, toast 60. A menu opened inside a dialog shows on top of it, so every choice can be seen.

[[09-0080]]
- **Elevation:** resting card, menu, dialog; day shadows light and blue-ink tinted, night shadows black and deeper.

[[09-0081]]
&#91;image: Reference: how round are menus, cards, panels and toasts\]

[[09-0082]]
Radii. Decided: mixed; menus take B ("this one looks better"), everything else A (cards 20, inputs 8, sheets 24).

[[09-0083]]
### Motion

[[09-0084]]
| Name | Value | Used for |
| --- | --- | --- |
| fast | 120 ms | hover, press, colour |
| medium | 180 ms | menus, tooltips, chips |
| slow | 240 ms | dialogs, sidebar, card flip |
| card open / close | 200 ms / 130 ms | fade, scale .96 to 1, rise 6 px |
| new pick | .93 to 1 in 280 ms | a chosen option pops |
| changed control | nothing extra | the control's own change shows it |
| press | scale .97 | buttons |

[[09-0085]]
- Curve: cubic-bezier(0.22, 1, 0.36, 1), ease-out, no bounce (except the satisfying motion below). Exit takes about two thirds of the enter time (80 / 120 / 160). A gentle spring with no visible bounce for toggles and drops. A switch's knob (thumb) slides across in about 380 ms (see the satisfying motion below).

[[09-0086]]
- Satisfying motion: real springs, like Apple, with a little game feel, like dropping a troop in Clash Royale. Used for drag and drop, the main button presses and card decks; everything else stays calm. Everything that moves here uses a spring, not a fixed time: it keeps the finger's speed when let go, moves in one continuous motion (no stop and start), and can be grabbed again mid-motion. Spring: stiffness about 170, damping about 26 (no visible bounce). One feel, adjusted for size and distance so it feels the same: things that travel far, like a tool bar docking to a side, use a softer spring (about 110 and 21), carry only about half of the flick speed, and change shape smoothly (about 420 ms) when they turn upright; bigger things lift less (cards 1.1×, bars and decks about 1.06×, text boxes 1.05×, list rows 1.04×). The same feel everywhere something is dragged: cards, list rows, text boxes, bars (docking too) and card decks; text boxes lift a little less (1.05). Pick up: a quick wiggle (about 300 ms), a lift to 1.1× with a deeper shadow, a soft paper tap and a tiny vibration. Drag: the item sticks to the finger with no lag; a see-through copy shows where it will land (lists also show a drop line). The landing spot pops in the theme's own accent colour, so it is clear where the item will dock without breaking the calm: a soft accent fill with a dashed accent border, and the drop line and dock zones in the same accent. In any theme, take its accent; in Sketchbook that is blue (Day: fill #dae7f3, border and line #1d65a0; Night: fill #2d3441, border and line #9cbbe3), and the other items spring aside to make room. Drop: the spring carries the item into place; as it arrives it gives a light squeeze, bigger after a fast flick and barely visible after a slow drop, with a quiet wood tap and a tiny vibration. Let go without moving: it springs back into the same spot with the same gentle settle and squeeze. Tapping the pin gives the same light squeeze and a soft click. New items spring in. Sounds: short (30 to 150 ms), soft, low and warm, never sharp; paper and wood only; they can be turned off in Settings. Switches: the knob slides in about 380 ms, stretches a little while pressed, and makes a soft click. Main buttons: press in to about 0.93× in 60 ms with a paper tap, then spring back in about 300 ms; ordinary buttons keep the calm press (0.97×, about 120 ms). Card decks: flick the top card sideways to send it to the back; a small drag springs it back; the cards behind sit slightly smaller and lower. The wiggle plays the moment an item is picked up, after any hold that item needs. Sounds start only after the first tap, because phones block sound until then. Reduced motion: no wiggle, squeeze or spring; the item simply moves into place. The approved demo of all of this is the "Satisfying motion demo" page (https://claude.ai/artifact/Qhcp7ERoLJ4fbfo9CXzeZd): build it the same way in every app.

[[09-0087]]
- Nothing extra on a changed control: the control's own change is the proof, with no glow and no ink tick; each change is still one Undo.

[[09-0088]]
- Reduced motion: every movement becomes a 120 ms fade; lifting, gliding, sliding and card motion become instant, but the states still change.

[[09-0089]]
- Nothing animates while typing or drawing.

[[09-0090]]
&#91;image: Reference: one set of motion times or a loose 150 ms\]

[[09-0091]]
Motion scale. Decided: A, one motion scale.

[[09-0092]]
### Component looks

[[09-0093]]
- **Buttons:** main (accent fill, pill), secondary (light fill, border), soft (soft accent fill), ghost (no fill), danger (wine red). Each has normal, hover, pressed (scale .97), focus ring, disabled (40 %), and loading (spinner replaces the icon, width stays).

[[09-0094]]
- **Inputs:** 44 high, radius 8, label above, hint below. Errors show a red border plus an icon and a message, never colour alone.

[[09-0095]]
- **Cards:** light surface, radius 20, padding 16; hover lifts; selected shows a 1.5 px accent ring; pressed scale .99; while dragged, a card lifts and tilts 2°, with the tilt off under reduced motion.

[[09-0096]]
- **Menus:** solid paper, rows radius 8, group labels small, shortcuts on the right, danger items last after a divider.

[[09-0097]]
- **Tabs and segmented controls:** a pill track; the selected pill slides. Tabs inside pages may use an underline.

[[09-0098]]
- **Active tool:** shows by more than colour: a short ink underline sits under the chosen tool, not only a colour tint.

[[09-0099]]
- **Chips:** pill, 28 high, optional × with a full-size tap area.

[[09-0100]]
- **Toasts:** solid; pause on hover.

[[09-0101]]
- **Dialogs:** at most 420 wide, main action last, Esc closes.

[[09-0102]]
- **Loading:** skeleton blocks at the content's real size, shown after 300 ms; no shimmer under reduced motion.

[[09-0103]]
- **Focus:** a 2 px accent ring with a 2 px gap on every control.

[[09-0104]]
- **Scroll bars:** one shared scroll bar for every list, never two side by side, with at least 3:1 contrast: a thin pill on a track, with no arrows.

[[09-0105]]
### Density

[[09-0106]]
- **Comfortable** (default): 44 pt controls and rows.

[[09-0107]]
- **Compact:** tightens spacing only, one step down in lists. Targets stay 44 and text never shrinks.

[[09-0108]]
&#91;image: Reference: can Compact mode shrink targets\]

[[09-0109]]
Compact density. Decided: A, targets stay 44; only spacing tightens.

[[09-0110]]
### How the theme works

[[09-0111]]
- Everything uses named values (tokens): colours, spacing, radius, type, shadow and motion. No typed-in hex codes or arbitrary pixel values.

[[09-0112]]
- Feelings become numbers: an answer like "too heavy" or "too round" is turned into a number by the AI and written back into the theme, so nothing is guessed.

[[09-0113]]
- To use the look in another app: copy the tokens file and the fonts folder (free OFL fonts), use the variables for colours, paper, fonts, radii and spacing, build screens from the parts and follow the rules.
