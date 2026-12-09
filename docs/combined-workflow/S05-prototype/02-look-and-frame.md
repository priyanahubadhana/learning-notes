# S05 · part 2 of 11 · The look and the frame

Part of [S05 · Throwaway prototypes: logic, and UI variations to look at](../S05-prototype.md) (contents, and how our workflow fits Matt's /prototype). The Sketchbook look, then the app frame: bars, sheets and menus, sizes, customising, devices, tools, screen feedback and screen patterns.

## Our workflow, word for word (V3) · 141 blocks

<sub>From V3: Design › 2. Theme › The Sketchbook look</sub>

<a id="b09-0003"></a>

#### The Sketchbook look

<a id="b09-0004"></a>

Final values live in the palette and token files; copy those, never retype colours.

<a id="b09-0005"></a>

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

<a id="b09-0006"></a>

**Lines, paint and paper**

<a id="b09-0007"></a>

- Lines: ink (slightly wobbly) and clean only. No pencil line.

<a id="b09-0008"></a>

- Paint: watercolour with few white specks; paint always covers the whole word or shape, never a thin line or a small dot behind it. Pencil colour may cover a whole note like a sticky note.

<a id="b09-0009"></a>

- Paper: sketchbook cream; pencil paper is textured with fine grain.

<a id="b09-0010"></a>

**Parts (drawing kit)**

<a id="b09-0011"></a>

| Part | Chosen or liked |
| --- | --- |
| Title | icon on a big paint dot beside the title (loved); full paint behind the title; no thin one-line highlight |
| Boxes | ink box, pencil box (loved), colour outline (dashboards), container with a tab, pencil sticky note |
| Icons | Lucide, one meaning each; on a watercolour dot, pencil dot, or clean outline tile (dashboards); big drawn icon with paint; no pen or hand in pictures |
| Dividers, numbers | paint kit and pencil kit |
| Tags | handwritten; the database uses clear labels: icon + "Study page", coloured dot + "Active" |


<sub>From V3: Design › 3. App screens</sub>

<a id="b10-0001"></a>

#### 3. App screens

<a id="b10-0002"></a>

The whole UI: layouts, components, wireframes and mock-ups.


<sub>From V3: Design › 3. App screens › The frame</sub>

<a id="b10-0003"></a>

#### The frame

<a id="b10-0024"></a>

&#91;image: Reference: side list width 288 or 264\]

<a id="b10-0026"></a>

**The side bar look, learned from Cupertino**

<a id="b10-0027"></a>

- Top-level folders are bold headers with a chevron; children are lighter and indented.

<a id="b10-0028"></a>

- No file icons on note rows. Type icons only on things that are not notes, such as a .base table or a .canvas board.

<a id="b10-0029"></a>

- Almost no colour (Cupertino tints the frame by only 2 %).

<a id="b10-0030"></a>

- Archive rows are quiet.

<a id="b10-0031"></a>

- Page tabs are a floating pill, centred.

<a id="b10-0032"></a>

**Side bar references: what each one gives**

<a id="b10-0033"></a>

&#91;image: Reference: side bar A, quiet list\]

<a id="b10-0034"></a>

A, Quiet list (closest to Cupertino): the base, "the best one".

<a id="b10-0035"></a>

&#91;image: Reference: side bar B, grouped cards\]

<a id="b10-0036"></a>

B, Grouped cards: take its groups and the Today and Due now tiles ("loved here").

<a id="b10-0037"></a>

&#91;image: Reference: side bar C, paper index\]

<a id="b10-0038"></a>

C, Paper index: take the hand-drawn ink outline on the open item, and the bigger area text and images. The night iPad version is liked.

<a id="b10-0039"></a>

**The final side bar (loved)**

<a id="b10-0040"></a>

&#91;image: Screen: Side bar, final\]

<a id="b10-0041"></a>

Final side bar: loved.

<a id="b10-0042"></a>

&#91;image: Screen: Side bar, groups at the bottom and gear menu\]

<a id="b10-0043"></a>

Groups at the bottom and the gear menu: loved.

<a id="b10-0044"></a>

&#91;image: Screen: Side bar, Projects open\]

<a id="b10-0045"></a>

Projects open: loved.

<a id="b10-0046"></a>

&#91;image: Screen: Side bar, areas\]

<a id="b10-0047"></a>

Side bar, areas.


<sub>From V3: Design › 3. App screens › The frame › Bars</sub>

<a id="b10-0084"></a>

&#91;image: Feature picture: Tool bar you can edit\]

<a id="b10-0085"></a>

Tool bar you can edit.

<a id="b10-0103"></a>

&#91;image: Picture: the fold in three steps, folded, bar open, folded again\]

<a id="b10-0104"></a>

The whole flow: folded, tap the circle, bar open; scroll, tap the page or », folded again.

<a id="b10-0105"></a>

&#91;image: Picture: step 1, folded, the circle in the bottom right corner, Day and Night\]

<a id="b10-0106"></a>

Step 1, folded: the start state, Day and Night.

<a id="b10-0107"></a>

&#91;image: Picture: step 2, tap the circle and the two-row bar opens\]

<a id="b10-0108"></a>

Step 2, the bar open.

<a id="b10-0109"></a>

Note: this picture shows the old up-arrow for ». The approved look is the [new fold arrow, under Action bar](#mwxbhhqr6gr.46619).

<a id="b10-0110"></a>

&#91;image: Picture: step 3, scroll or tap the page and the bar folds\]

<a id="b10-0111"></a>

Step 3, the bar folds by itself.

<a id="b10-0112"></a>

&#91;image: Picture: which bottom corner holds the circle, right or left\]

<a id="b10-0125"></a>

&#91;image: Close-up: the six-dot grip and the pin at the top of the Action bar\]

<a id="b10-0126"></a>

Close-up: the six-dot grip (drag) and the pin (keeps the bar in one place).

<a id="b10-0127"></a>

&#91;image: Close-up: Undo, ⋯ and the » fold arrow on the bar\]

<a id="b10-0128"></a>

Close-up: » (callout 6, drawn here as a double up-arrow) folds the bar into a circle.

<a id="b10-0129"></a>

&#91;image: The fold arrow: sideways and bigger, Day and Night\]

<a id="b10-0130"></a>

Update: the » fold arrow points sideways and is drawn bigger, so people understand it better. Older pictures still show it as a small up-arrow.

<a id="b10-0131"></a>

&#91;image: Close-up: the bar folded into a small circle\]

<a id="b10-0132"></a>

Close-up: the folded circle; a tap opens the bar again, and holding it moves it.

<a id="b10-0147"></a>

&#91;image: Screenshot: the four dock zones while dragging the bar\]

<a id="b10-0148"></a>

The four dock zones inside the page column, shown while dragging.

<a id="b10-0149"></a>

&#91;image: Screenshot: bar docked on the right, upright, with the grip and the pin\]

<a id="b10-0150"></a>

Docked on the right: the bar stands upright in the gap beside the page, with the six-dot grip and the pin at the top.

<a id="b10-0151"></a>

&#91;image: Screenshot: bar docked at the bottom\]

<a id="b10-0152"></a>

Docked at the bottom.

<a id="b10-0153"></a>

&#91;image: Screenshot: pinned bar with nothing selected\]

<a id="b10-0154"></a>

Pinned, with nothing selected (older look with ⋯ and ✕; now the pinned bar stays open, and » folds it into a circle).

<a id="b10-0181"></a>

**GoodNotes references (a loved app: learn, never copy)**

<a id="b10-0182"></a>

&#91;image: Reference: GoodNotes bar, default state\]

<a id="b10-0183"></a>

The bar in its default state.

<a id="b10-0184"></a>

&#91;image: Reference: GoodNotes More menu open\]

<a id="b10-0185"></a>

The More menu opening from the bar.

<a id="b10-0186"></a>

&#91;image: Reference: GoodNotes lasso selection of text\]

<a id="b10-0187"></a>

Lasso selection of text and the bar that follows it.

<a id="b10-0188"></a>

&#91;image: Reference: GoodNotes bar with a mixed selection\]

<a id="b10-0189"></a>

The bar for a mixed selection. GoodNotes has a pin on its bar and no Edit button; ours has both.


<sub>From V3: Design › 3. App screens › The frame › More, sheets, dialogs and menus</sub>

<a id="b10-0207"></a>

&#91;image: Reference: where the check and cross sit on sheets\]

<a id="b10-0208"></a>

Check and cross on sheets. Decided: A, ✕ top left, ✓ top right.

<a id="b10-0209"></a>

&#91;image: Reference: More sheet width 440 or 376\]

<a id="b10-0210"></a>

Sheet width. Decided: B, 376 ("the smaller the better here").

<a id="b10-0211"></a>

&#91;image: Screen: Home, + View sheet\]

<a id="b10-0212"></a>

The "+ View" sheet: loved.

<a id="b10-0213"></a>

&#91;image: Screen: Calendar, add session sheet\]

<a id="b10-0214"></a>

The "+ Add session" sheet: loved.

<a id="b10-0227"></a>

&#91;image: Screen: Home, where this comes from pop-up\]

<a id="b10-0228"></a>

The "Where this comes from" pop-up: loved.

<a id="b10-0229"></a>

&#91;image: Screen: Database, columns pop-over\]

<a id="b10-0230"></a>

Study columns and the Columns switches: loved.


<sub>From V3: Design › 3. App screens › The frame › Sizes</sub>

<a id="b10-0255"></a>

&#91;embedded content: Layers · a menu inside a dialog\]

<a id="b10-0256"></a>

Layers: a menu opened inside a dialog sits on top, so every choice can be seen.

<a id="b10-0257"></a>

&#91;image: Screen: Home, where this comes from pop-up\]

<a id="b10-0258"></a>

Layers: the "Where this comes from" pop-up sits above the page, and the page behind it stays still.

<a id="b10-0259"></a>

&#91;image: Screen: Database, columns pop-over\]

<a id="b10-0260"></a>

Layers: the Columns pop-over sits above the table it changes.

<a id="b10-0261"></a>

&#91;image: Reference: side list width 288 or 264\]

<a id="b10-0262"></a>

Side bar width: 288 ("a bit bigger, easier to tap").

<a id="b10-0263"></a>

&#91;image: Reference: tool bar height 64 or 52\]

<a id="b10-0264"></a>

Tool bar height: 64.

<a id="b10-0265"></a>

&#91;image: Reference: More sheet width 440 or 376\]

<a id="b10-0266"></a>

Sheet width: 376 ("the smaller the better here").


<sub>From V3: Design › 3. App screens › The frame › Customising: one pattern everywhere</sub>

<a id="b10-0269"></a>

&#91;image: Reference: our approved selection bar with presets\]

<a id="b10-0270"></a>

Our own approved picture: a selection bar with presets.

<a id="b10-0271"></a>

&#91;image: Reference: GoodNotes style presets\]

<a id="b10-0272"></a>

GoodNotes style presets: the calm Beginner model.

<a id="b10-0273"></a>

&#91;image: Reference: GoodNotes advanced style options\]

<a id="b10-0274"></a>

GoodNotes advanced style: everything one tap deeper.


<sub>From V3: Design › 3. App screens › The frame › Devices and Obsidian</sub>

<a id="b10-0287"></a>

&#91;image: Picture: the fold in three steps, folded, bar open, folded again\]

<a id="b10-0288"></a>

iPhone in Obsidian: our bar folds and opens; dashed grey marks Obsidian's own parts, which stay as they are.


<sub>From V3: Design › 3. App screens › The frame › Tools and menus</sub>

<a id="b10-0307"></a>

**Patterns taken from inspiration apps** (the tool bar patterns are under Bars)

<a id="b10-0308"></a>

- **Ink:** separate scale and rotate handles (not combined); hold at the end of a stroke to snap to a perfect shape; layers with eye, lock and rename, shown as a small stack icon with a count; the eraser shows a circle at the chosen size.

<a id="b10-0309"></a>

- **Spaces and search:** fixed tabs with one search always at the top; names get two lines, not an ellipsis; always show a breadcrumb; search results grouped by space with a snippet; a "Linked from" list.

<a id="b10-0310"></a>

- **Library and reader:** a cover gallery with a progress bar and a "Continue" button; one "Aa" sheet (Font, Layout, Themes, More) inside the reader only; Page Flip (peek ahead with a slider and "back to where I was"); time left in chapter and book; a highlight pop-up with colours first, then Note, Copy, Look up, Pin; "Original page / Reflowed" switch for PDFs.

<a id="b10-0311"></a>

- **Review:** a deck is a saved filter; every deck card shows three small numbers (New, Learning, Due); one plain "Pause" instead of suspend and bury; four answer buttons with the next interval printed on each; a "N cards match" preview; a "Review 10 now" button; streaks without nagging notifications.

<a id="b10-0312"></a>

- **Home:** an optional morning "plan the day" and evening "shut down", one screen each; Top 3 as big tickable lines with "2 of 3"; quick add with plain-word dates; a manual drag-in Eisenhower matrix; a running-timer chip visible everywhere; habits as a 7-day strip, no heavy chart; overdue carried over calmly with "Plan again", never a red shame list; one scroll, big cards, empty sections hidden.

<a id="b10-0313"></a>

- **Read aloud:** a mini player pill (title, play/pause, stop) above the tab bar in every space; speed chips; a sleep timer (minutes or end of chapter); "Read from here"; the sentence being read is highlighted.

<a id="b10-0314"></a>

- **Views:** a small segmented view switcher, remembered per tab; "Duplicate view" and "Reset to default"; start with 3 starter templates, the rest behind "More".


<sub>From V3: Design › 3. App screens › The frame › Screen feedback</sub>

<a id="b10-0315"></a>

#### Screen feedback

<a id="b10-0316"></a>

My verdict on the first screens: "more than what I could expect".

<a id="b10-0317"></a>

- **Different dashboards for different things:** the review, the notebook, the library and the study page each need their own dashboard and their own database. "Learn from our Learning Notes app, we discussed a lot there."

<a id="b10-0318"></a>

- **Study-page dashboard:** the blocks layout is loved. History covers all time with a Day / Week / Month / Year filter (default: all), not just the next 7 days. Confidence becomes a "how much did I like it" star rating, to pick favourites later.

<a id="b10-0319"></a>

- **Classic views:** keep the idea, but make it universal through the view feature: anyone who wants something different adds their own view.

<a id="b10-0320"></a>

- **Notes:** the notebook look loved "very, very much"; card types loved. Editing must follow the design principle and the tool bar we designed (old frames, tools, purpose). Reading mode must keep every discussed function (notes, pages, links).

<a id="b10-0321"></a>

- **Database:** everything loved (classic, ledger, index, grouped, columns, views, kanban, peek, group progress). PC proportions match the iPad.

<a id="b10-0322"></a>

- **Review:** the index card and the whole session loved. The classic tab is a simpler database-like view so questions and answers are easy to sort and see; blurred answers and the partition liked. Stats should be more informative, more information shown more simply.

<a id="b10-0323"></a>

- **Review side bar:** I hide it with a toggle if I want; never hidden automatically.


<sub>From V3: Design › 3. App screens › The frame › My words by area</sub>

<a id="b10-0331"></a>

- **Paper look:** "B Calm edge".

<a id="b10-0332"></a>

- **Disliked:** too computerised samples; cluttered; not made with the app's own tools; blurry bars; buttons that hide their purpose; previews covering the result; invisible small changes; dull rows; too many changes at once; grey paper shadows.


<sub>From V3: Design › 3. App screens › The frame › Screen looks and patterns</sub>

<a id="b10-0350"></a>

#### Screen looks and patterns

<a id="b10-0351"></a>

| Screen | Look |
| --- | --- |
| Notes | hand-made: numbered ink or pencil boxes, paint behind headings, Do / Avoid, quote, big idea in the middle |
| Summary | hand-made: watercolour road with painted steps, 4 equal boxes under it, storyboard frames, journey road |
| Database | clean table with progress; rows grouped by status with counts; coloured labels; photo thumbnails; view tabs; hours worked and lateness |
| Page dashboard | clean: number cards, how-well-I-know-it bars, next step, linked pages |
| Home | clean map plus number cards, a painted banner, a galaxy graph at the bottom; not a Power BI tile grid; cards can be arranged |
| Side bar | Quiet list as the base ("the best one"), a hand-drawn ink outline on the open item, bigger area text and images, groups, Today and Due now tiles; night iPad version liked |
| Pomodoro | own page: timer ring, progress grid in theme colours, stats; Home card behind a switch; no tree, no score |
| Projects | summary at the top, cards with cover photos, one-line description, progress; board later |
| Calendar | Day / Week / Month / Year views; Week planner is the Week view; Day view not cluttered |
| Canvas | one per project, Miro-style, 4 ready frames |

<a id="b10-0355"></a>

- No picture, no build: every new screen part is drawn and approved before it is built.

<a id="b10-0356"></a>

**Screen references** (ideas only; colours come from the theme)

<a id="b10-0357"></a>

&#91;image: Reference: tile dashboard with equal boxes and a search line\]

<a id="b10-0358"></a>

Tile dashboard: equal boxes in neat rows, each with a title; a search line "Ask a question about your notes"; my graph instead of maps. (Home itself is not this grid; only the galaxy graph idea is taken.)

<a id="b10-0359"></a>

&#91;image: Reference: table grouped by status\]

<a id="b10-0360"></a>

Database grouped by status: very well sorted; Priority and Category as coloured labels; photos small in the row; long notes cut short with "…".

<a id="b10-0361"></a>

&#91;image: Reference: view tabs and hours worked\]

<a id="b10-0362"></a>

One table, many views switched with tabs; Hours worked and Hours worked total; a "Lateness" column with a red dot.

<a id="b10-0363"></a>

&#91;image: Reference: Pomodoro timer with boxes around it\]

<a id="b10-0364"></a>

Pomodoro: everything except the tree. Timer in the middle, boxes on both sides; big numbers with short labels; the mode bar shows the round.

<a id="b10-0365"></a>

&#91;image: Reference: Pomodoro statistics boxes and chart\]

<a id="b10-0366"></a>

Pomodoro stats: 4 boxes in a row (total focus time, sessions, average session, streak) and the Pomodoros-per-day chart.

<a id="b10-0367"></a>

&#91;image: Reference: project summary with big numbers and small charts\]

<a id="b10-0368"></a>

Projects summary: 4 boxes with an icon, a big number and a label; 3 small charts under them.

<a id="b10-0369"></a>

&#91;image: Reference: project cards with cover photos\]

<a id="b10-0370"></a>

Project cards: cover photos make the page feel alive; clear order on each card (name, dates and category, progress, tasks left, days to deadline).


---

[← 1. Design principles and inspiration](01-principles-and-inspiration.md) · [Contents](../S05-prototype.md) · [3. Screen pictures](03-screen-pictures.md) →
