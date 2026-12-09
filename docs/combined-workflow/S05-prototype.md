# S05 · Throwaway prototypes: logic, and UI variations to look at

> **Matt's /prototype:** Build a throwaway prototype to answer a design question. Use when the user wants to sanity-check whether a state model or logic feels right, or explore what a UI should look like.  
> Skill file: [.claude/skills/prototype/SKILL.md](../../.claude/skills/prototype/SKILL.md) · his guide: [prototype.md](../tools/matt-pocock-skills/docs/engineering/prototype.md)


## How our workflow fits here

- **Fit:** V3 design rules (calm, sentence case, own dialogs, same product new look) shape every UI variation; pictures are approved before build.
- **Plain:** Sketch the screen first; the owner says yes to the sketch, then we build.
- **Clash:** [13-0074](S05-prototype.md#b13-0074) V3 says one shared kit, polished pages / Matt's /prototype says "Skip the polish." → the combined workflow follows V3 for owner-facing pictures; owner decides.
- **Also:** [12-0044](S04-domain-modeling.md#b12-0044) (S04), [13-0035](S12-mp-code-review.md#b13-0035) (S12).

<sub>Note from ticket T2.</sub>

- **Fit:** Use these blocks as input when a UI prototype explores looks. Give each variant the Sketchbook look, the "what to avoid" list and the liked references. Keep the variants structurally different.
- **Plain:** A mood board you hand to the designer before they sketch three options.
- **Clash:** [08-0149](S12-mp-code-review.md#b08-0149)..[08-0154](S12-mp-code-review.md#b08-0154) V3 says "Never delete a look": keep the old look as a theme or in History / Matt's /prototype says "throwaway code" and "throw the rest away" (UI.md) → the combined workflow follows V3; owner decides.
- **Also:** [08-0223](S12-mp-code-review.md#b08-0223)..[08-0231](S12-mp-code-review.md#b08-0231) quality bar (S12); [09-0030](S12-mp-code-review.md#b09-0030) palette (S99).

<sub>Note from ticket T3.</sub>

- **Fit:** Explore a screen look as pictures first; the owner picks, then V3 records the approved picture, the choice and its reason.
- **Plain:** Like trying paint swatches on the wall before you paint the room.
- **Clash:** [10-0355](S05-prototype.md#b10-0355) V3 says "No picture, no build: every new screen part is drawn and approved" / Matt's /prototype says "Build a throwaway prototype" (code, not pictures) → the combined workflow follows V3: draw and approve first, then code; owner decides.
- **Clash:** [10-0103](S05-prototype.md#b10-0103) V3 keeps approved pictures as a lasting record / Matt's /prototype says "Throwaway from day one" and the winner moves to a throwaway branch → V3 keeps its picture record in the doc; owner decides.
- **Also:** [10-0181](S05-prototype.md#b10-0181)..[10-0189](S05-prototype.md#b10-0189) learn from GoodNotes; never copy.

<sub>Note from ticket T4.</sub>

- **Fit:** When Claude explores how a screen or graph should look, it follows these approved looks and reference pictures. It does not copy them.
- **Plain:** Like a mood board on the wall: you look at it, you do not trace it.
- **Clash:** [11-0056](S05-prototype.md#b11-0056) V3 keeps approved looks as lasting rules / Matt's /prototype says "Throwaway from day one, and clearly marked as such" → the combined workflow follows V3; owner decides.
- **Also:** [11-0001](S26-writing-for-agents.md#b11-0001)..0055 (diagram picking) and [11-0125](S26-writing-for-agents.md#b11-0125)..0165 (visual taste) sit in S26.

<sub>Note from ticket T5.</sub>

- **Fit:** The V2 record keeps the look references, borrowed brands and compared side bar options. Use them as input when you explore a UI variation. Take ideas only, never copy art.
- **Plain:** These are the pictures and examples we looked at while finding the app's look.

<sub>Note from ticket T6.</sub>

- **Fit:** Use these V2 record rules when you explore a UI or visual. Show screens and reference pictures first; build after the owner approves a picture. The verdicts, loved screens, diagram types, mind map and galaxy looks are the V2 record of what was liked.
- **Plain:** Before building a screen, draw it and look. These pages remember which pictures the owner loved or rejected.

<sub>Note from ticket T7.</sub>

- **Fit:** The V2 record holds the look explorations: galaxy, banners, journey path, taste pictures, reference galleries, diagram version tests and drawing tools. Make each look as a sample the owner approves first. Keep today's look as a "Classic" view.
- **Plain:** The pictures and looks we tried before building a screen, and the tools for drawing them.
- **Clash:** [15-1375](S05-prototype.md#b15-1375) V3 says today's look stays as the view "Classic", and new looks are added as views / Matt's /prototype says "The main branch keeps only the validated decision." → the combined workflow follows V3; owner decides.

<sub>Note from ticket T8.</sub>

## Our workflow, word for word (V3) · 1173 blocks


<sub>From V3: Principles › Design</sub>

<a id="b07-0001"></a>

#### Design

<a id="b07-0002"></a>

UI lessons for every app. They also go into the DESIGN.md that /design-check checks screens against.

<a id="b07-0003"></a>

**Empty states tell the user what to do next.** An empty screen is the best moment to show the next step, so it is never a blank page. Example: when the review cards run out, show "No recall cards yet. Add one with + or press C", not "No cards".

<a id="b07-0004"></a>

**Labels are short and in sentence case.**

<a id="b07-0005"></a>

- Cut words that add nothing: "Add recall card", not "Add new recall card". "Save", not "Click here to save your changes".

<a id="b07-0006"></a>

- Capitalise only the first word: "Add recall card", not "Add Recall Card". "Export video file", not "Export Video File".

<a id="b07-0007"></a>

**Don't rely on browser pop-ups for confirmations.** Confirm inside the app's own UI, not with the browser's built-in pop-up. Browser pop-ups block the whole page, look different in every browser and don't follow the app's design. Use the app's own dialog, or let the action happen with an undo. Found by /code-review on the workflow-tracker test app. Used in: Final Audit Check (Polish), /design-check.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › North star and feeling</sub>

<a id="b08-0015"></a>

**The main design rule: clean, tidy, elegant**

<a id="b08-0016"></a>

Every screen feels calm, sorted into clear boxes, nothing crowded.

<a id="b08-0017"></a>

&#91;image: Reference: a calm home page with a soft banner, thin dividers, three equal columns and one soft colour\]

<a id="b08-0018"></a>

What makes it work:

<a id="b08-0019"></a>

- A soft banner at the top, with a big icon and the page name.

<a id="b08-0020"></a>

- Thin divider bars separate the page into sections.

<a id="b08-0021"></a>

- Three equal columns: links on the left, a quote and a picture in the middle, lists on the right.

<a id="b08-0022"></a>

- Small spaced-out capital headings on a pale strip.

<a id="b08-0023"></a>

- Little pictures between sections make it feel warm, not empty.

<a id="b08-0024"></a>

- Bottom part: Reminders and Quick notes side by side, each with "+ Add new".

<a id="b08-0025"></a>

- One soft colour used everywhere, so it looks calm and elegant.

<a id="b08-0026"></a>

The picture gives ideas only; colours and style come from the theme.

<a id="b08-0027"></a>

**Brands we borrow from**

<a id="b08-0028"></a>

- **Apple:** see North star.

<a id="b08-0029"></a>

- **Toyota:** reliable, never stuck. Its five habits: see the Principles tab, "Toyota habits".

<a id="b08-0030"></a>

- **Dieter Rams / Braun:** as little design as possible. Useful, understandable, unobtrusive, honest, thorough to the last detail.

<a id="b08-0031"></a>

- **Muji:** quiet, no clutter. The content is the hero, not the frame around it.

<a id="b08-0032"></a>

- **Leica / premium craft:** every control feels precise; motion is smooth; nothing jitters, flickers or jumps.

<a id="b08-0033"></a>

- **Linear / Things 3:** speed is a feature. Instant response, keyboard and pen shortcuts, no spinners for local actions.

<a id="b08-0034"></a>

- **Stripe docs / Notion onboarding:** plain words. Every setting says what it does in one line, with a preview where it helps.

<a id="b08-0035"></a>

- **Samsung One UI and Apple:** the calm, even finish.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › The Sketchbook way</sub>

<a id="b08-0173"></a>

**What my picks show**

<a id="b08-0174"></a>

- **Realistic but hand-drawn pictures.** Icons feel drawn yet real (without a pen or hand in them), coloured-pencil texture, watercolour dots.

<a id="b08-0175"></a>

&#91;image: Reference: diagrams that look interactive and human-made\]

<a id="b08-0176"></a>

- **Tiny handwriting for tiny facts.** Small labels and keys in small handwriting.

<a id="b08-0177"></a>

&#91;image: Reference: the font and the drawn arrows\]

<a id="b08-0178"></a>

- **Familiar finding.** Folders that look like Mac or Windows.

<a id="b08-0179"></a>

&#91;image: Reference: file finder like Mac or Windows folders\]

<a id="b08-0180"></a>

- **Too much information is harmful; make it more like human.**

<a id="b08-0181"></a>

**One family, different products**

<a id="b08-0182"></a>

All screens share the same theme (paper, ink, palette, fonts, icons, corners), but each screen is its own kind of product with its own way of drawing.

<a id="b08-0183"></a>

- **Mind map:** the most visual and artistic (illustrator, sketchnote).

<a id="b08-0184"></a>

&#91;image: Reference: mind map A, the sketchnote poster\]

<a id="b08-0185"></a>

- **Summary:** its own visual story (road, storyboard).

<a id="b08-0186"></a>

- **Notes:** a hand-made reading page (paint boxes, quotes).

<a id="b08-0187"></a>

&#91;image: Screen: Notes, notebook look\]

<a id="b08-0188"></a>

- **Database:** focused on accuracy; a clean table, only a light touch of the theme.

<a id="b08-0189"></a>

&#91;image: Screen: Database, ledger view\]

<a id="b08-0190"></a>

- **Dashboard:** visual data: graphs, a map, numbers at a glance.

<a id="b08-0191"></a>

&#91;image: Screen: Page dashboard, path layout\]

<a id="b08-0192"></a>

- **Side panels:** their own product, modelled on the Cupertino Obsidian theme's side bar and categories, in our own version.

<a id="b08-0193"></a>

&#91;image: Screen: Side bar, areas\]

<a id="b08-0194"></a>

"The same pattern repeats in most places" is a fault: each tab must have its own character.

<a id="b08-0195"></a>

**Art factor**

<a id="b08-0196"></a>

Keep the theme; raise the art. For illustrations (banners, summary road, mind map art, galaxy graph, home banner):

<a id="b08-0197"></a>

- **Refined edges:** clean ink outlines and a framed border, like a woodblock print.

<a id="b08-0198"></a>

&#91;image: Reference: woodblock print, Liberty and Fuji with cherry blossom\]

<a id="b08-0199"></a>

- **Organised story:** every element placed to lead the eye; the picture tells a story.

<a id="b08-0200"></a>

&#91;image: Reference: Hokusai indigo wave banner (loved)\]

<a id="b08-0201"></a>

- **Soft blends:** areas (sky and water, day and night) flow into each other gradually.

<a id="b08-0202"></a>

&#91;image: Reference: sunset sea blend\]

<a id="b08-0203"></a>

- **Ornamental curling clouds and rich detail,** but only in small doses; never a busy picture behind work ("too much distraction").

<a id="b08-0204"></a>

&#91;image: Reference: art nouveau clouds and temple\]

<a id="b08-0205"></a>

Pictures are decoration at the edges (banners, empty states, covers); reading and data areas stay calm.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › Inspiration and references</sub>

<a id="b08-0239"></a>

#### Inspiration and references

<a id="b08-0240"></a>

**Likes:** editorial calm, Swiss minimalism, dark SaaS (the way Linear, Apple, Notion and Raycast do it), modular cards, soft organic corners. Loved apps: Notion, GoodNotes, Notability. The calm, even finish of Samsung One UI and Apple.

<a id="b08-0241"></a>

**Rejections:** a bar that looks out of place; a control that does not show its purpose; previews that pop out too much or cover the result; empty previews; subtle changes you cannot see; a blurry reading bar; dull list rows; old icons in a new picture; the heavy, uneven, loud look of generic old Android; too many changes at once.

<a id="b08-0242"></a>

References are for learning, never for copying.

<a id="b08-0243"></a>

**Style references** (style only, colours from the theme):

<a id="b08-0244"></a>

&#91;image: Reference: coloured number boxes with an icon, a big number and the change\]

<a id="b08-0245"></a>

Modular cards: coloured boxes with an icon, a big number and the change.

<a id="b08-0246"></a>

&#91;image: Reference: a full analytics page built from calm modular blocks\]

<a id="b08-0247"></a>

A whole page of calm, modular blocks: lots of information, nothing messy.

<a id="b08-0248"></a>

**Artists, not AI.** The pages "looked AI-made"; the look should be an artist's, "like a professional artist with a lot of creativity, maybe a doodle artist or a great theme artist".

<a id="b08-0249"></a>

**Artists liked most** (strongest first):

<a id="b08-0250"></a>

- Makayla Lewis and Eva-Lotta Lamm (Visual starter kit): "the most best ones".

<a id="b08-0251"></a>

- Dear Data and Austin Kleon: "liked a lot".

<a id="b08-0252"></a>

- Verbal to Visual: liked.

<a id="b08-0253"></a>

- Brandy Agerbeck: the watercolour paint dots, "so realistic, but different and unique and pretty".

<a id="b08-0254"></a>

What this means for the look: white or warm paper, black ink hand lettering, airy space (Eva-Lotta), bold colour and small characters (Makayla), colour as hand-drawn data marks with a legend (Dear Data), marker lists (Kleon), real watercolour dots as colour accents (Brandy).

<a id="b08-0255"></a>

**Liked in other people's vaults and note pages:**

<a id="b08-0256"></a>

1. A right side bar as a cockpit: a calendar on top, then tasks (Overdue, Due today, Due in the next two weeks).

<a id="b08-0257"></a>

2. A small local graph at the top left, a round cluster of dots.

<a id="b08-0258"></a>

3. A big real photo at the top of a page, the page's colours matching the photo.

<a id="b08-0259"></a>

4. Graphs with big labelled dots and one accent colour for links.

<a id="b08-0260"></a>

5. Clean bordered boxes for Projects, Areas, Resources, Archives: tinted fills, coloured borders, a one-line definition, numbered links.

<a id="b08-0261"></a>

6. Coloured folder bars in the file tree (each top folder a soft colour band).

<a id="b08-0262"></a>

7. Area cards with a picture on top, life-progress and task-progress bars.

<a id="b08-0263"></a>

8. Handwritten-style study notes: title lettering, highlighter marks, small drawings, grid paper, pastel colours.

<a id="b08-0264"></a>

9. Card views with cover images and ratings; canvases with pictures and arrows; sticky-note cards with handwriting.

<a id="b08-0265"></a>

**Not liked:** a generated look, icon patterns that feel templated, mixed emoji.

<a id="b08-0266"></a>

**Student Notebook (Vanilla):** "So clean and tidy and so beautiful and elegant. It could be used in a design principle for how to categorise things and make it really beautiful."

<a id="b08-0267"></a>

**How references are used:** "These are references to learn from. Do not forget the old things we have decided on; I loved them too. These are what could be improved versions of them, so we can make the best design principle in one go, and then just repeat it again and again."

<a id="b08-0268"></a>

**Top ten app lessons.** We take functions and interactions, never an app's art, icons or exact layout.

<a id="b08-0269"></a>

1. **Kindle:** minimal chrome; the book comes first; settings live in one sheet inside the reader.

<a id="b08-0270"></a>

2. **GoodNotes:** tool, then its options, then a detail card; the same everywhere.

<a id="b08-0271"></a>

3. **Notion:** one data layer with many views; templates drive growth; avoid the blank page.

<a id="b08-0272"></a>

4. **OneNote:** the binder structure (notebook, coloured section tabs, pages) is intuitive; avoid sync confusion with clear status text.

<a id="b08-0273"></a>

5. **Word:** a heading tree beside the document is the best long-text navigation.

<a id="b08-0274"></a>

6. **Anki:** power comes from filters; beginners suffer from jargon (suspend, bury, ease); use plain words.

<a id="b08-0275"></a>

7. **Readwise:** highlights only matter if you see them again; the review loop makes them stick.

<a id="b08-0276"></a>

8. **Sunsama, Todoist, TickTick:** a calm daily ritual beats a big dashboard; capture must be one step.

<a id="b08-0277"></a>

9. **Toggl:** one big button, projects only; timers survive reloads.

<a id="b08-0278"></a>

10. **Audible:** the sleep timer and the mini player earn their place; make them reachable everywhere.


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


<sub>From V3: Design › 3. App screens › The frame › Screen pictures</sub>

<a id="b10-0459"></a>

#### Screen pictures

<a id="b10-0460"></a>

Screens drawn in the Sketchbook look, PC by day; my feedback on them is under Screen feedback. Each screen also has iPad and Night versions.

<a id="b10-0461"></a>

&#91;image: Screen: Calendar, month view\]

<a id="b10-0462"></a>

Calendar, month view.

<a id="b10-0463"></a>

&#91;image: Screen: Page dashboard, path layout\]

<a id="b10-0464"></a>

Page dashboard, path layout.

<a id="b10-0465"></a>

&#91;image: Screen: Database, ledger view\]

<a id="b10-0466"></a>

Database, ledger view (Ongoing).

<a id="b10-0467"></a>

&#91;image: Screen: Home, grouped cards\]

<a id="b10-0468"></a>

Home, grouped cards.

<a id="b10-0469"></a>

&#91;image: Screen: Library, shelf\]

<a id="b10-0470"></a>

Library, shelf. Liked: "I liked all of them. They look beautiful."

<a id="b10-0471"></a>

&#91;image: Screen: Notebook front page, book\]

<a id="b10-0472"></a>

Notebook front page, book look. Liked.

<a id="b10-0473"></a>

&#91;image: Screen: Notes, notebook look\]

<a id="b10-0474"></a>

Notes, notebook look.

<a id="b10-0475"></a>

&#91;image: Screen: Pomodoro, focus\]

<a id="b10-0476"></a>

Pomodoro, focus.

<a id="b10-0477"></a>

&#91;image: Screen: Projects, Ongoing\]

<a id="b10-0478"></a>

Projects, Ongoing. Liked.

<a id="b10-0479"></a>

&#91;image: Screen: Review session\]

<a id="b10-0480"></a>

Review session.

<a id="b10-0481"></a>

&#91;image: Screen: Settings, Appearance\]

<a id="b10-0482"></a>

Settings, Appearance. Liked.

<a id="b10-0483"></a>

&#91;image: Screen: Side bar, areas\]

<a id="b10-0484"></a>

Side bar, areas.

<a id="b10-0485"></a>

**Feature pictures from the Obsidian build** (approved)

<a id="b10-0486"></a>

&#91;image: Feature picture: iPhone look\]

<a id="b10-0487"></a>

iPhone look (approved with changes).

<a id="b10-0488"></a>

&#91;image: Feature picture: iPhone look: the choices\]

<a id="b10-0489"></a>

iPhone look: the choices.

<a id="b10-0490"></a>

&#91;image: Feature picture: iPhone look: the drawer\]

<a id="b10-0491"></a>

iPhone look: the drawer.

<a id="b10-0492"></a>

&#91;image: Feature picture: iPhone look: what was learned from the old app\]

<a id="b10-0493"></a>

iPhone look: what was learned from the old app.

<a id="b10-0494"></a>

&#91;image: Feature picture: Old app's phone edit bar (reference)\]

<a id="b10-0495"></a>

Old app's phone edit bar (reference).

<a id="b10-0496"></a>

&#91;image: Feature picture: iPhone look: what stays Obsidian's\]

<a id="b10-0497"></a>

iPhone look: what stays Obsidian's.

<a id="b10-0498"></a>

&#91;image: Feature picture: Bin keeps deleted items 30 days\]

<a id="b10-0499"></a>

Bin keeps deleted items 30 days.

<a id="b10-0500"></a>

&#91;image: Feature picture: See a backup before you restore\]

<a id="b10-0501"></a>

See a backup before you restore.

<a id="b10-0502"></a>

&#91;image: Feature picture: Search filters and tag list\]

<a id="b10-0503"></a>

Search filters and tag list.

<a id="b10-0504"></a>

&#91;image: Feature picture: Space check before a backup\]

<a id="b10-0505"></a>

Space check before a backup.

<a id="b10-0506"></a>

&#91;image: Feature picture: Tool bar you can edit\]

<a id="b10-0507"></a>

Tool bar you can edit.


<sub>From V3: Design › 3. App screens › The frame › More screen pictures I loved</sub>

<a id="b10-0508"></a>

#### More screen pictures I loved

<a id="b10-0509"></a>

Only Sketchbook screens I gave a heart to, with my note where I wrote one. Rejected looks and test screenshots are left out.

<a id="b10-0510"></a>

**Calendar**

<a id="b10-0511"></a>

&#91;image: Screen: Calendar, week planner\]

<a id="b10-0512"></a>

Week planner: loved.

<a id="b10-0513"></a>

&#91;image: Screen: Calendar, year heat grid\]

<a id="b10-0514"></a>

Year heat grid: loved.

<a id="b10-0515"></a>

&#91;image: Screen: Calendar, day view\]

<a id="b10-0516"></a>

Day view: hearted, but "too cluttered; redesign it to suit the purpose, not too cluttered, following our design principles".

<a id="b10-0517"></a>

&#91;image: Screen: Calendar, add session sheet\]

<a id="b10-0518"></a>

The "+ Add session" sheet: loved.

<a id="b10-0519"></a>

**Page dashboard**

<a id="b10-0520"></a>

&#91;image: Screen: Review dashboard, blocks\]

<a id="b10-0521"></a>

Review dashboard in the Blocks look: loved ("I loved each and every one in the whole tab").

<a id="b10-0522"></a>

&#91;image: Screen: Page dashboard, classic as a fact sheet\]

<a id="b10-0523"></a>

Classic as a fact sheet: loved; keep it, but make it universally usable through views.

<a id="b10-0524"></a>

**Database**

<a id="b10-0525"></a>

&#91;image: Screen: Database, index look\]

<a id="b10-0526"></a>

Index look: loved ("I loved every other theme here").

<a id="b10-0527"></a>

&#91;image: Screen: Database, kanban\]

<a id="b10-0528"></a>

Kanban view: loved.

<a id="b10-0529"></a>

&#91;image: Screen: Database, side peek at night\]

<a id="b10-0530"></a>

Side peek (new idea): loved.

<a id="b10-0531"></a>

&#91;image: Screen: Database, columns pop-over\]

<a id="b10-0532"></a>

Study columns and the Columns switches: loved.

<a id="b10-0533"></a>

&#91;image: Screen: Database switcher\]

<a id="b10-0534"></a>

View tabs and the database switcher: loved.

<a id="b10-0535"></a>

**Home**

<a id="b10-0536"></a>

&#91;image: Screen: Home, week\]

<a id="b10-0537"></a>

Home on Week: loved.

<a id="b10-0538"></a>

&#91;image: Screen: Home, where this comes from pop-up\]

<a id="b10-0539"></a>

"Where this comes from" pop-up: loved.

<a id="b10-0540"></a>

&#91;image: Screen: Home, + View sheet\]

<a id="b10-0541"></a>

The "+ View" sheet: loved.

<a id="b10-0542"></a>

&#91;image: Screen: Home, grouped, night\]

<a id="b10-0543"></a>

Grouped Home by night (wave banner, one time-range bar, Today group, learning donut, vault map with 3 doors, galaxy at the bottom): all loved.

<a id="b10-0544"></a>

**Notes**

<a id="b10-0545"></a>

&#91;image: Screen: Notes, card types\]

<a id="b10-0546"></a>

Card types, one icon and one soft colour each: "Loved everything!"

<a id="b10-0547"></a>

&#91;image: Screen: Notes, empty new page\]

<a id="b10-0548"></a>

Empty new page: loved.

<a id="b10-0549"></a>

&#91;image: Screen: Notes while editing\]

<a id="b10-0550"></a>

Notes while editing: hearted, but "not following the design principle": it misses the tool bar we spent so long perfecting; look at the old frames for the tools, purpose and functions.

<a id="b10-0551"></a>

**Focus (Pomodoro)**

<a id="b10-0552"></a>

&#91;image: Screen: Focus, running\]

<a id="b10-0553"></a>

Running state: loved.

<a id="b10-0554"></a>

&#91;image: Screen: Focus, mini floating timer\]

<a id="b10-0555"></a>

Mini floating timer on another screen: loved.

<a id="b10-0556"></a>

&#91;image: Screen: Focus card on Home\]

<a id="b10-0557"></a>

Home Focus card: loved.

<a id="b10-0558"></a>

&#91;image: Screen: Focus stats, month\]

<a id="b10-0559"></a>

Stat tiles, bars, progress grid and "where the time went": loved.

<a id="b10-0560"></a>

**Review**

<a id="b10-0561"></a>

&#91;image: Screen: Review tab, index card view\]

<a id="b10-0562"></a>

Index card view of the Review tab (new): loved.

<a id="b10-0563"></a>

&#91;image: Screen: Review session, question side\]

<a id="b10-0564"></a>

Session, question side: loved.

<a id="b10-0565"></a>

&#91;image: Screen: Review session, answer side and ratings\]

<a id="b10-0566"></a>

Session, answer side and ratings: loved.

<a id="b10-0567"></a>

&#91;image: Screen: Review decks\]

<a id="b10-0568"></a>

Decks: loved.

<a id="b10-0569"></a>

&#91;image: Screen: Review browse and card editor\]

<a id="b10-0570"></a>

Browse and card editor: loved.

<a id="b10-0571"></a>

&#91;image: Screen: Review study log\]

<a id="b10-0572"></a>

Study log (new stats): loved.

<a id="b10-0573"></a>

&#91;image: Screen: Review card faces and types\]

<a id="b10-0574"></a>

Card faces and card types: loved.

<a id="b10-0575"></a>

**Side bar (final)**

<a id="b10-0576"></a>

&#91;image: Screen: Side bar, final\]

<a id="b10-0577"></a>

Final side bar: loved.

<a id="b10-0578"></a>

&#91;image: Screen: Side bar, groups at the bottom and gear menu\]

<a id="b10-0579"></a>

Groups at the bottom and the gear menu: loved.

<a id="b10-0580"></a>

&#91;image: Screen: Side bar, Projects open\]

<a id="b10-0581"></a>

Projects open: loved.


<sub>From V3: Design › 4. Visuals › How the AI picks a diagram › Galaxy graph</sub>

<a id="b11-0056"></a>

#### Galaxy graph

<a id="b11-0057"></a>

- None of the three background pictures won: the wave looked great at night but did not match the day art; the knowledge-graph picture was too loud and distracting.

<a id="b11-0058"></a>

- The real wish: the graph itself looks like a galaxy: nodes as soft star lights instead of plain dots and lines, so the big view looks like a galaxy. It grows with the vault.

<a id="b11-0059"></a>

- Day and night must match.

<a id="b11-0060"></a>

&#91;image: Reference: graph with the wave picture behind it, night\]

<a id="b11-0061"></a>

Wave behind the graph, night: "looks great for night".

<a id="b11-0062"></a>

&#91;image: Reference: graph with the wave picture behind it, day\]

<a id="b11-0063"></a>

Wave by day: too different from the night art, no uniformity.

<a id="b11-0064"></a>

&#91;image: Reference: knowledge-graph picture behind the graph\]

<a id="b11-0065"></a>

Knowledge-graph picture: too loud, distracts focus; colour and art good but needs improvement.

<a id="b11-0066"></a>

**What the wish became: the galaxy of notes**

<a id="b11-0067"></a>

&#91;image: Reference: galaxy of notes at night\]

<a id="b11-0068"></a>

Galaxy of notes, night: nodes as soft star lights, areas as galaxies, it grows with the vault.

<a id="b11-0069"></a>

&#91;image: Reference: galaxy of notes by day\]

<a id="b11-0070"></a>

The same galaxy by day, matching the night.

<a id="b11-0071"></a>

&#91;image: Reference: galaxy panels on Home\]

<a id="b11-0072"></a>

Galaxy panels at the bottom of Home ("Your sky"), night and day.

<a id="b11-0073"></a>

**The full direction**

<a id="b11-0074"></a>

- Liked from references: Places & Spaces science maps ("pretty in totality, broader perspective lines, very artistic, depth-like but very organised from afar"); 3D bloom brightness; Cosmograph diagrams ("mesmerising").

<a id="b11-0075"></a>

- Wish: "more of a galaxy, bigger flow, bigger waves of light, more like a nebula"; lines and lights thicker.

<a id="b11-0076"></a>

- My own references: thousands of crisp tiny points with hair-thin links; the Orion nebula (vivid, sharp stars on rich cloud); small galaxies linked by thin crisp orbit lines; aurora curtains; bands of light waves. Stars look like real dots, as in Milky Way photos. (These pictures are under Reference pictures, all in one place.)

<a id="b11-0077"></a>

- Never blurry. Linked galaxies plus fine light lines, arranged in one circle (from far, one round disc); Home panels circular too.

<a id="b11-0078"></a>

- The edge is a free flow made by the spiral itself, never a drawn circle or hard border.

<a id="b11-0079"></a>

- No fake stars: the galaxy grows as my system grows, simpler at first.

<a id="b11-0080"></a>

**The galaxy as built**

<a id="b11-0081"></a>

- Stars are crisp pinpoints with only a tiny halo; the most-linked notes get thin diffraction spikes. Nebulae are fine filament lines over a faint cloud.

<a id="b11-0082"></a>

- At night the light is drawn as glowing light; by day the same field becomes a watercolour wash, like an old star atlas.

<a id="b11-0083"></a>

- Links are a soft band with a fine bright core, bundled into "waves of light".

<a id="b11-0084"></a>

- Motion is only a slow sway and twinkle, fully still under reduced motion.


<sub>From V3: Design › 4. Visuals › How the AI picks a diagram › Banners and illustrations</sub>

<a id="b11-0085"></a>

#### Banners and illustrations

<a id="b11-0086"></a>

- **Hokusai indigo wave banner: loved.** "Concept and theme is solid"; the clouds should be more artistic.

<a id="b11-0087"></a>

- **Sakura pixel banner: no.** "Too pixelated, I like art kind of style."

<a id="b11-0088"></a>

- Illustrations follow the art factor (Part 1, The Sketchbook way): woodblock-style edges, an organised story, soft blends, ornament in small doses, only at the edges.

<a id="b11-0089"></a>

&#91;image: Reference: Hokusai indigo wave banner (loved)\]

<a id="b11-0090"></a>

Hokusai indigo wave banner: loved; make the clouds more artistic.

<a id="b11-0091"></a>

&#91;image: Reference: sakura pixel sunset banner\]

<a id="b11-0092"></a>

Sakura pixel banner: rejected, too pixelated.

<a id="b11-0093"></a>

**Moving banners:** subtle, calm and looping; small sways of 3 to 5 seconds; nothing fast. (The sakura banner itself was rejected; this motion rule stands.)


<sub>From V3: Design › 4. Visuals › How the AI picks a diagram › Illustration style: coloured pencil storybook</sub>

<a id="b11-0094"></a>

#### Illustration style: coloured pencil storybook

<a id="b11-0095"></a>

- Hand-drawn in coloured pencil and crayon, with visible sketchy strokes.

<a id="b11-0096"></a>

- Soft pastel colours: grassy greens, sky blues, warm browns.

<a id="b11-0097"></a>

- Thin, slightly wobbly dark outlines; flat, simple shading.

<a id="b11-0098"></a>

- A plain off-white background.

<a id="b11-0099"></a>

- Cute storybook style: simple shapes, and a cartoon character with a big head and expressive eyes.

<a id="b11-0100"></a>

- Hand-lettered labels in bold capitals, with little arrows pointing to things.

<a id="b11-0101"></a>

Reference picture (by poteto; style only, learn from it, never copy):

<a id="b11-0102"></a>

&#91;image: Reference: coloured pencil storybook style, two castles across a river with hand-lettered labels and arrows, a big-headed character in the middle\]


<sub>From V3: Design › 4. Visuals › How the AI picks a diagram › Summary page</sub>

<a id="b11-0103"></a>

#### Summary page

<a id="b11-0104"></a>

No repeated "in one picture" title. Four equal boxes good; the bigger box with a pencil outline good; storyboard frames good; journey road: icons loved, the path needs work.

<a id="b11-0105"></a>

**The journey path:** the path itself tells the story of growth, one stop per stage, with an icon at each stop. It can be used for any journey (learning a subject, a project, the café).

<a id="b11-0106"></a>

- Past stages are drawn as done, the current stage is highlighted, and future stages are lighter or dotted because they are still ahead.

<a id="b11-0107"></a>

- Example, my app-building journey: I started by just using Claude to make an app; then I learned to write documents and use Claude with guidelines and principles; now I am moving to skills; in future maybe agents, or bots managing other bots.

<a id="b11-0108"></a>

**How the journey path looks**

<a id="b11-0109"></a>

- **Layout:** stops alternate left and right with even gaps; each label sits on the side away from the road, so no two stops look merged. Stops are numbered and read top to bottom.

<a id="b11-0110"></a>

- **The road:** one smooth road with clean ink edges (ink #141c2b) and a soft blue wash inside (#dae7f3). A dashed centre line in the palette's gold (#c8963e) runs along the part already walked. The part still ahead is the same road, faded, with a faint grey dashed centre line.

<a id="b11-0111"></a>

- **Stops:** done stops have a gold ring and a small gold tick; the current stop uses the screen's one bold fill (#1f3d6b) with a soft blue halo, and its key line "I am here now" gets the yellow highlight; stops ahead are faded.

<a id="b11-0112"></a>

- **Icons:** one clean thin-line icon set, the same stroke on every icon (for example chat bubble, document, stacked layers, robot); never rough home-drawn shapes.

<a id="b11-0113"></a>

- **Never:** broken or hatched road edges, a white strip down the middle, green for done stops, or a cloud with no reason to be there.

<a id="b11-0114"></a>

- **No overlaps:** the road stops just short of each stop with a small paper gap, so no stop sits on top of the road. The current stop's glow is a thin ring around it, never a filled disc over the road.

<a id="b11-0115"></a>

- **Lettering:** a big hand-lettered title, then big stop names, then detail lines; detail text is a dark ink (#2B3445 by day) at a readable size, never pale or blurry.

<a id="b11-0116"></a>

- **Colour and impact:** each stop takes an area colour from the palette with a matching soft tint behind its icon and a small rounded tag (for example "Beginning" purple #5f4a96, "Levelled up" blue #1d65a0, "Next goal" red #a8433a); the icon takes the stop's colour. Done stops keep their gold ring and tick on top. A gold progress bar under the title shows how far along the journey is ("2 of 4 done").

<a id="b11-0117"></a>

- **Icons:** large (about two thirds of the stop) and exactly centred in their circle.

<a id="b11-0118"></a>

- **Two colours per stop:** the stop name is written in the stop's colour, and its note in a second colour that suits it, never the same one (by day: purple name with gold-brown note, blue with terracotta, navy with teal, red with blue; at night the lighter versions of the same pairs).

<a id="b11-0119"></a>

- **Crisp marker notes:** each note sits on a sharp, slightly hand-cut marker strip in the note colour's soft tint, with bold text; never soft, blurry crayon swipes.

<a id="b11-0120"></a>

- **Centred heading:** the title, subtitle and progress bar are centred, so the drawing looks balanced on a phone.

<a id="b11-0121"></a>

- **Text never over the drawing:** every label, tag and note keeps clear space from the road and the stops (about 20 px). If a label would touch the road, move the label or reshape the road. Check every stop, including where the road leaves a stop and where it arrives (the notes and tag of a right-hand stop sit above the road that leaves it).

<a id="b11-0122"></a>

- **Both themes:** the same drawing works by day and at night on the charcoal Night paper, with the Night palette's colours.

<a id="b11-0123"></a>

&#91;image: Approved journey path: my app-building journey, Day (left) and Night on charcoal (right)\]

<a id="b11-0124"></a>

Approved journey path, Day and Night: smooth inked road with gold dashes, gold done stops, two colours per stop, crisp marker notes, centred heading, large centred icons, no text over the drawing.


<sub>From V3: Design › 4. Visuals › How the AI picks a diagram › Reference pictures, all in one place</sub>

<a id="b11-0197"></a>

#### Reference pictures, all in one place

<a id="b11-0198"></a>

Every picture here is taste to learn from, never something to copy into the app.

<a id="b11-0199"></a>

**Mood pictures I chose, taste only, never to copy into the app:** purple-gold knowledge graph art; moonlit blue cliffs; blue-flower samurai (night blue); sunset mountains with a motorbike (teal sky, peach and orange); a "Daily mindmap" with curved coloured lines and words; an illustrated Japan map poster (aged paper, muted red, small drawings, labels); a hand-drawn mind map on lined paper (outlined boxes, arrows, bulb, gears); a pastel concept map; a Hokusai-style wave (indigo, cream, ochre).

<a id="b11-0200"></a>

&#91;image: Reference 21: purple-gold knowledge graph art\]

<a id="b11-0201"></a>

Picture 21: Purple-gold knowledge graph art.

<a id="b11-0202"></a>

&#91;image: Reference 22: moonlit blue cliffs (night)\]

<a id="b11-0203"></a>

Picture 22: Moonlit blue cliffs (night).

<a id="b11-0204"></a>

&#91;image: Reference 23: blue-flower samurai (night blue)\]

<a id="b11-0205"></a>

Picture 23: Blue-flower samurai (night blue).

<a id="b11-0206"></a>

&#91;image: Reference 24: sunset mountains and a motorbike (teal sky, peach and orange)\]

<a id="b11-0207"></a>

Picture 24: Sunset mountains and a motorbike (teal sky, peach and orange).

<a id="b11-0208"></a>

&#91;image: Reference 25: "Daily mindmap": curved coloured lines with words, a teal box on cream\]

<a id="b11-0209"></a>

Picture 25: "Daily mindmap": curved coloured lines with words, a teal box on cream.

<a id="b11-0210"></a>

&#91;image: Reference 26: illustrated Japan map poster: aged paper, muted red, small drawings, labels\]

<a id="b11-0211"></a>

Picture 26: Illustrated Japan map poster: aged paper, muted red, small drawings, labels.

<a id="b11-0212"></a>

&#91;image: Reference 27: hand-drawn mind map on lined paper: outlined boxes, arrows, bulb, gears\]

<a id="b11-0213"></a>

Picture 27: Hand-drawn mind map on lined paper: outlined boxes, arrows, bulb, gears.

<a id="b11-0214"></a>

&#91;image: Reference 28: pastel concept map\]

<a id="b11-0215"></a>

Picture 28: Pastel concept map.

<a id="b11-0216"></a>

&#91;image: Reference 29: Hokusai-style wave: indigo, cream, ochre\]

<a id="b11-0217"></a>

Picture 29: Hokusai-style wave: indigo, cream, ochre.

<a id="b11-0218"></a>

&#91;image: Reference 30: Student Notebook (Vanilla) theme\]

<a id="b11-0219"></a>

Picture 30: Student Notebook (Vanilla): "So clean and tidy and so beautiful and elegant." Used for how to categorise things.

<a id="b11-0220"></a>

**Art factor pictures**

<a id="b11-0221"></a>

&#91;image: Reference 31: woodblock print, Liberty and Fuji with cherry blossom\]

<a id="b11-0222"></a>

Picture 31: Woodblock print, Liberty and Fuji with cherry blossom: "pretty refined, I like the edges here" (clean framed edges, ink outlines, flat layered colour).

<a id="b11-0223"></a>

&#91;image: Reference 32: sunrise rice terraces\]

<a id="b11-0224"></a>

Picture 32: Sunrise rice terraces.

<a id="b11-0225"></a>

&#91;image: Reference 33: sunset sea blend\]

<a id="b11-0226"></a>

Picture 33: Sunset sea blend: areas flowing softly into each other.

<a id="b11-0227"></a>

&#91;image: Reference 34: art nouveau clouds and temple\]

<a id="b11-0228"></a>

Picture 34: Art nouveau clouds and temple: ornamental curling clouds.

<a id="b11-0229"></a>

**Galaxy graph pictures (my own references)**

<a id="b11-0230"></a>

&#91;image: Reference 35: dense graph of thousands of crisp tiny points and hair-thin links\]

<a id="b11-0231"></a>

Picture 35: Dense graph of thousands of crisp tiny points and hair-thin links.

<a id="b11-0232"></a>

&#91;image: Reference 36: Orion nebula\]

<a id="b11-0233"></a>

Picture 36: Orion nebula: vivid, sharp stars on a rich cloud.

<a id="b11-0234"></a>

&#91;image: Reference 37: small galaxies linked by thin crisp orbit lines with nebula filaments\]

<a id="b11-0235"></a>

Picture 37: Small galaxies linked by thin crisp orbit lines with nebula filaments.

<a id="b11-0236"></a>

&#91;image: Reference 38: aurora\]

<a id="b11-0237"></a>

Picture 38: Aurora: sharp curtains of light with a reflection.

<a id="b11-0238"></a>

&#91;image: Reference 39: "Waterlicht" blue light waves\]

<a id="b11-0239"></a>

Picture 39: "Waterlicht" blue light waves: crisp bands of light across the sky.

<a id="b11-0240"></a>

&#91;image: Reference 41: Milky Way colours\]

<a id="b11-0241"></a>

Picture 41: Milky Way colours.

<a id="b11-0242"></a>

&#91;image: Reference 42: Andromeda galaxy\]

<a id="b11-0243"></a>

Picture 42: Andromeda galaxy.

<a id="b11-0244"></a>

&#91;image: Reference 43: Milky Way over a tree\]

<a id="b11-0245"></a>

Picture 43: Milky Way over a tree.

<a id="b11-0246"></a>

**My gallery pictures Y1 to Y21**

<a id="b11-0247"></a>

Pictures I gave for the artist gallery. Notes are mine where I wrote one; where I wrote none, the line says what the picture shows.

<a id="b11-0248"></a>

&#91;image: Reference Y1: my own vault in dark mode\]

<a id="b11-0249"></a>

Y1: no note from me; it shows my own vault in dark mode, Projects side bar, phases as columns on a board, AI helper panel on the right.

<a id="b11-0250"></a>

&#91;image: Reference Y2: my own vault, phases as boxed lanes\]

<a id="b11-0251"></a>

Y2: no note from me; it shows my own vault, phases as boxed lanes of feature cards joined by lines.

<a id="b11-0252"></a>

&#91;image: Reference Y3: small diagram plus small box\]

<a id="b11-0253"></a>

Y3: small diagram plus small box; neat, clean, lots of information yet cleanly presented.

<a id="b11-0254"></a>

&#91;image: Reference Y4: dashboard with percentages, cards and charts at the top\]

<a id="b11-0255"></a>

Y4: dashboard with percentages, cards and charts at the top; readable without thinking.

<a id="b11-0256"></a>

&#91;image: Reference Y5: file finder like Mac or Windows folders\]

<a id="b11-0257"></a>

Y5: file finder like Mac or Windows folders; familiar.

<a id="b11-0258"></a>

&#91;image: Reference Y6: clean, balanced spacing, good-quality diagrams\]

<a id="b11-0259"></a>

Y6: clean, balanced spacing, good-quality diagrams.

<a id="b11-0260"></a>

&#91;image: Reference Y7: diagrams that look interactive and human-made\]

<a id="b11-0261"></a>

Y7: diagrams that look interactive and human-made; many sections, organised.

<a id="b11-0262"></a>

&#91;image: Reference Y8: the font and the drawn arrows\]

<a id="b11-0263"></a>

Y8: the font and the drawn arrows; learning from annotated screenshots.

<a id="b11-0264"></a>

&#91;image: Reference Y9: dense colourful sketchnote of a talk\]

<a id="b11-0265"></a>

Y9: no note from me; it shows a dense, colourful sketchnote of an Alan Kay talk (Melinda Walker): bold marker lettering, doodles, bright colours.

<a id="b11-0266"></a>

&#91;image: Reference Y10: font and objects that read like a visual story, a book vibe. Loved\]

<a id="b11-0267"></a>

Y10: font and objects that read like a visual story, a book vibe. Loved.

<a id="b11-0268"></a>

&#91;image: Reference Y11: centred story path (good for build stages), text over diagrams\]

<a id="b11-0269"></a>

Y11: centred story path (good for build stages), text over diagrams; overall only average.

<a id="b11-0270"></a>

&#91;image: Reference Y12: hand-drawn sketchnote in a spiral sketchbook\]

<a id="b11-0271"></a>

Y12: no note from me; it shows a hand-drawn sketchnote "Design systems at scale" in a spiral sketchbook: black ink lettering, small doodles, a touch of colour.

<a id="b11-0272"></a>

&#91;image: Reference Y13: KPI dashboard advert\]

<a id="b11-0273"></a>

Y13: no note from me; it shows a KPI dashboard advert: dark navy, glossy blue 3D icons, charts on a laptop.

<a id="b11-0274"></a>

&#91;image: Reference Y14: CRM dashboard\]

<a id="b11-0275"></a>

Y14: no note from me; it shows a CRM dashboard: white page, blue number tiles, line charts and donuts.

<a id="b11-0276"></a>

&#91;image: Reference Y15: graph view that is visually appealing, synced with the image, translucent. Loved\]

<a id="b11-0277"></a>

Y15: graph view that is visually appealing, synced with the image, translucent. Loved.

<a id="b11-0278"></a>

&#91;image: Reference Y16: dark dashboard with gradient cards\]

<a id="b11-0279"></a>

Y16: no note from me; it shows a dark dashboard with purple and pink gradient cards and an area chart.

<a id="b11-0280"></a>

&#91;image: Reference Y17: Obsidian Excalidraw plugin page with a sketched mind map\]

<a id="b11-0281"></a>

Y17: no note from me; it shows the Obsidian Excalidraw plugin page, with a hand-sketched mind map example.

<a id="b11-0282"></a>

&#91;image: Reference Y18: my vault notebook page in dark mode with stat tiles\]

<a id="b11-0283"></a>

Y18: no note from me; it shows my own vault notebook page in dark mode: stat tiles (learned, due) and a "Pages by folder" table.

<a id="b11-0284"></a>

&#91;image: Reference Y19: the same notebook page with more stat tiles\]

<a id="b11-0285"></a>

Y19: no note from me; it shows the same notebook page with more stat tiles (pages, review cards, due, learned).

<a id="b11-0286"></a>

&#91;image: Reference Y20: few words, deep meaning through diagrams and flowcharts, sections forming a dashboard\]

<a id="b11-0287"></a>

Y20: few words, deep meaning through diagrams and flowcharts, sections forming a dashboard. "Awesome".

<a id="b11-0288"></a>

&#91;image: Reference Y21: Brandy Agerbeck's site, watercolour paint dots\]

<a id="b11-0289"></a>

Y21: Brandy Agerbeck's site: the watercolour paint dots. "Look so realistic, but different and unique and pretty".

<a id="b11-0290"></a>

**Where pictures live:** every picture sits right beside the rule it belongs to, even when that means showing it twice. The thousands of other original pictures (redrawn screens, mock-ups, proof screenshots, galaxy versions, palettes, banners, app test shots) are listed with their folders in Version 1's picture index, for when an original is needed.


<sub>From V3: Design › 5. Versions and approved mock-ups</sub>

<a id="b12-0001"></a>

#### 5. Versions

<a id="b12-0002"></a>

One fixed piece of content is redrawn in every version, so each new diagram skill can be judged side by side against the last.


<sub>From V3: Design › 5. Versions and approved mock-ups › How the version test works</sub>

<a id="b12-0003"></a>

#### How the version test works

<a id="b12-0004"></a>

- **Fixed test subject:** Anthropic's guide on how to make a skill ([Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)). It stays the same in every version.

<a id="b12-0005"></a>

- **Each version** redraws that same content, using whatever diagram skills we have added by then.

<a id="b12-0006"></a>

- **Each version records:** the diagram, how the content was turned into it, what we used, the style choices, and my verdict.

<a id="b12-0007"></a>

- **Compare** versions side by side to judge whether a skill made the picture better and more to our liking.


<sub>From V3: Design › 5. Versions and approved mock-ups › How the version test works › How we got here</sub>

<a id="b12-0008"></a>

#### How we got here

<a id="b12-0009"></a>

1. Asked what "graph engineering" is; three meanings came up (knowledge graphs, AI agent workflows, graph databases).

<a id="b12-0010"></a>

2. Looked at pictures of each; my YouTube slide matched AI agent workflows.

<a id="b12-0011"></a>

3. Lesson from the slide: draw the steps first, so weak steps become visible and can be fixed.

<a id="b12-0012"></a>

4. Tried examples from our app: mind map (too complex), note to flashcard (no loop), flashcard review (had a guessing step that rarely applies).

<a id="b12-0013"></a>

5. Settled on making a skill in Claude Code: it has a real loop and its source is fixed, so it works as a test subject.

<a id="b12-0014"></a>

6. Drew it, checked it, showed me, added it here.


<sub>From V3: Design › 5. Versions and approved mock-ups › How the version test works › Working rules</sub>

<a id="b12-0015"></a>

#### Working rules

<a id="b12-0016"></a>

These hold only for this version test, not for the rest of the design work.

<a id="b12-0017"></a>

- Only this doc is changed; nothing else in the project.

<a id="b12-0018"></a>

- No word limit here: note everything, to split into several skills later.

<a id="b12-0019"></a>

- Same test subject every version; only the diagram method changes.


<sub>From V3: Design › 5. Versions and approved mock-ups › How the version test works › Version 1: baseline, no diagram skill</sub>

<a id="b12-0020"></a>

#### Version 1: baseline, no diagram skill

<a id="b12-0021"></a>

**Diagram**

<a id="b12-0022"></a>

&#91;image: How to make a skill in Claude Code, drawn as a graph: try the task without a skill, note where Claude struggles, write 3 tests, write SKILL.md, run the tests, all pass? then use it; failures and new problems loop back to SKILL.md\]

<a id="b12-0023"></a>

The yellow "no" line is the test-and-fix loop; the bottom line is the real-use loop.

<a id="b12-0024"></a>

**How the context became the diagram**

<a id="b12-0025"></a>

1. **Gather the context.** Collect the source: our conversation plus Anthropic's guide.

<a id="b12-0026"></a>

2. **Find the shape.** Decide what kind of thing it is: a straight list, a loop, a branch or a hierarchy. Making a skill is a sequence with one decision and two loops.

<a id="b12-0027"></a>

3. **Cut it into steps.** One box per step: a bold action name ("Write 3 tests") plus at most one short line of detail.

<a id="b12-0028"></a>

4. **Draw the connections.** Arrows show order. The decision gets labelled exits ("yes", "no"). Each loop gets a line saying why it loops back.

<a id="b12-0029"></a>

5. **Lay it out for reading.** Left to right, then wrap to the next row. The main path stays straight; loops run around the outside so no lines cross.

<a id="b12-0030"></a>

6. **Use colour for meaning.** Blue = start, purple = the key step, yellow = the decision, green = the end. Everything else stays black.

<a id="b12-0031"></a>

7. **Cut words.** The diagram holds only names and short labels; the full explanation stays in the text beside it.

<a id="b12-0032"></a>

8. **Check it.** Render it, look at it, fix overlaps, then show it to me before adding it here.

<a id="b12-0033"></a>

**What we used**

<a id="b12-0034"></a>

- **Idea:** a YouTube slide, "Make it draw the graph, from input to output".

<a id="b12-0035"></a>

- **Content:** Anthropic's skill authoring guide.

<a id="b12-0036"></a>

- **Tools:** a hand-written SVG image, checked by rendering it in a browser. No diagram skill yet, which makes this the baseline.

<a id="b12-0037"></a>

**How to recreate it**

<a id="b12-0038"></a>

Paste this prompt, with the next diagram skill loaded:

<a id="b12-0039"></a>

> Read Anthropic's skill authoring best practices. Turn "how to make a skill" into one diagram. Find its shape first, one box per step, labelled arrows, loops routed around the outside, colour only for meaning, short labels only. Render and check it before showing me. Then tell me how you turned the content into the diagram.

<a id="b12-0040"></a>

**Verdict**

<a id="b12-0041"></a>

- [ ] My rating of Version 1 and what I would change: open.


<sub>From V3: Design › 5. Versions and approved mock-ups › How the version test works › Next versions</sub>

<a id="b12-0042"></a>

#### Next versions

<a id="b12-0043"></a>

- Version 2: redraw the same guide with a diagram skill I share (candidates from GitHub: skill-flowchart, diagram-design, graph-engineering). Record it the same way and compare with Version 1.


<sub>From V3: Design › 6. How we work on design</sub>

<a id="b13-0001"></a>

#### 6. How we work

<a id="b13-0002"></a>

How we make design decisions together: how we decide, which rule wins, the clash log, the checklist, recording, tools and cost, and research.


<sub>From V3: Design › 6. How we work on design › Same product, new look</sub>

<a id="b13-0003"></a>

#### Same product, new look

<a id="b13-0004"></a>

- A new look changes only the style; every feature stays.

<a id="b13-0005"></a>

- New screens show only what the app really has or plans to have.

<a id="b13-0006"></a>

- No invented tabs, areas, buttons or panels. A new idea is written down as a suggestion and waits for my yes.

<a id="b13-0007"></a>

- Before drawing a screen, take a picture of the real one and keep every part in the same spot.

<a id="b13-0008"></a>

- Inside that, the designer can still make it look nicer, and can show a better idea next to the faithful version, marked "new idea".


<sub>From V3: Design › 6. How we work on design › Same product, new look › How design briefs are shown to me</sub>

<a id="b13-0014"></a>

#### How design briefs are shown to me

<a id="b13-0015"></a>

- A design brief puts each picture right next to my note about it, grouped by screen, never "see Image 1"; a markdown-only brief was "too complicated".


<sub>From V3: Design › 6. How we work on design › Same product, new look › Adding new work to the doc</sub>

<a id="b13-0016"></a>

#### Adding new work to the doc

<a id="b13-0017"></a>

- Explain first, show the picture, then add it to the doc only after I confirm.


<sub>From V3: Design › 6. How we work on design › Same product, new look › How design work is done</sub>

<a id="b13-0064"></a>

- Show only what changed, each with a fresh comment box.

<a id="b13-0065"></a>

- Pages for me are Artifacts, so I can comment on them.


<sub>From V3: Design › 6. How we work on design › Same product, new look › Making and checking pictures</sub>

<a id="b13-0072"></a>

#### Making and checking pictures

<a id="b13-0073"></a>

- Live HTML or SVG pages, big and full width (I judge on the iPad), reusing the shared drawing helpers (watercolour, wash, ink, pencil).

<a id="b13-0074"></a>

- One shared kit for every picture (header, rail, range bar) and one source for sample numbers; never hand-type numbers.

<a id="b13-0075"></a>

- Screenshot every screen and look at it before showing me.

<a id="b13-0076"></a>

- Ask with pictures, not words; show only what changed.

<a id="b13-0077"></a>

- Each place gets its own character; the heavy hand-made outline only on key cards, to avoid "the same pattern everywhere".

<a id="b13-0078"></a>

- Today's look always stays as the view "Classic" (today's layout, drawn in the current palette inside the shared frame); new looks are added as views, plus "+ View".

<a id="b13-0079"></a>

- "New idea" proposals: a yellow label next to the faithful version, at most 3 per round.

<a id="b13-0080"></a>

- Self-review before showing (Nielsen's ten, short): visible status; real-world words; undo and escape; consistency with the system; error prevention; recognition over recall; shortcuts for experts; minimal design; clear errors; help where needed. Plus: does it match the approved picture and the rules?


<sub>From V3: Design › 6. How we work on design › Same product, new look › Tools and cost</sub>

<a id="b13-0086"></a>

#### Tools and cost

<a id="b13-0087"></a>

- Free and local: Style Dictionary, Obsidian snippets and Style Settings, Playwright screenshots, Anthropic skills (frontend-design, theme-factory, canvas-design), shadcn MCP, Penpot MCP (open source).

<a id="b13-0088"></a>

- Figma writing needs a paid seat: ask me before any account or money.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 1. Principles › North star and feeling</sub>

<a id="b15-0015"></a>

**The main design rule: clean, tidy, elegant**

<a id="b15-0016"></a>

Every screen feels calm, sorted into clear boxes, nothing crowded.

<a id="b15-0017"></a>

&#91;image: Reference: a calm home page with a soft banner, thin dividers, three equal columns and one soft colour\]

<a id="b15-0018"></a>

What makes it work:

<a id="b15-0019"></a>

- A soft banner at the top, with a big icon and the page name.

<a id="b15-0020"></a>

- Thin divider bars separate the page into sections.

<a id="b15-0021"></a>

- Three equal columns: links on the left, a quote and a picture in the middle, lists on the right.

<a id="b15-0022"></a>

- Small spaced-out capital headings on a pale strip.

<a id="b15-0023"></a>

- Little pictures between sections make it feel warm, not empty.

<a id="b15-0024"></a>

- Bottom part: Reminders and Quick notes side by side, each with "+ Add new".

<a id="b15-0025"></a>

- One soft colour used everywhere, so it looks calm and elegant.

<a id="b15-0026"></a>

The picture gives ideas only; colours and style come from the theme.

<a id="b15-0027"></a>

**Brands we borrow from**

<a id="b15-0028"></a>

- **Apple:** see North star.

<a id="b15-0029"></a>

- **Toyota:** reliable, never stuck.

<a id="b15-0030"></a>

- **Dieter Rams / Braun:** as little design as possible. Useful, understandable, unobtrusive, honest, thorough to the last detail.

<a id="b15-0031"></a>

- **Muji:** quiet, no clutter. The content is the hero, not the frame around it.

<a id="b15-0032"></a>

- **Leica / premium craft:** every control feels precise; motion is smooth; nothing jitters, flickers or jumps.

<a id="b15-0033"></a>

- **Linear / Things 3:** speed is a feature. Instant response, keyboard and pen shortcuts, no spinners for local actions.

<a id="b15-0034"></a>

- **Stripe docs / Notion onboarding:** plain words. Every setting says what it does in one line, with a preview where it helps.

<a id="b15-0035"></a>

- **Samsung One UI and Apple:** the calm, even finish.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 1. Principles › The Sketchbook way</sub>

<a id="b15-0173"></a>

**What my picks show**

<a id="b15-0174"></a>

- **Realistic but hand-drawn pictures.** Icons feel drawn yet real (without a pen or hand in them), coloured-pencil texture, watercolour dots.

<a id="b15-0175"></a>

&#91;image: Reference: diagrams that look interactive and human-made\]

<a id="b15-0176"></a>

- **Tiny handwriting for tiny facts.** Small labels and keys in small handwriting.

<a id="b15-0177"></a>

&#91;image: Reference: the font and the drawn arrows\]

<a id="b15-0178"></a>

- **Familiar finding.** Folders that look like Mac or Windows.

<a id="b15-0179"></a>

&#91;image: Reference: file finder like Mac or Windows folders\]

<a id="b15-0180"></a>

- **Too much information is harmful; make it more like human.**

<a id="b15-0181"></a>

**One family, different products**

<a id="b15-0182"></a>

All screens share the same theme (paper, ink, palette, fonts, icons, corners), but each screen is its own kind of product with its own way of drawing.

<a id="b15-0183"></a>

- **Mind map:** the most visual and artistic (illustrator, sketchnote).

<a id="b15-0184"></a>

&#91;image: Reference: mind map A, the sketchnote poster\]

<a id="b15-0185"></a>

- **Summary:** its own visual story (road, storyboard).

<a id="b15-0186"></a>

- **Notes:** a hand-made reading page (paint boxes, quotes).

<a id="b15-0187"></a>

&#91;image: Screen: Notes, notebook look\]

<a id="b15-0188"></a>

- **Database:** focused on accuracy; a clean table, only a light touch of the theme.

<a id="b15-0189"></a>

&#91;image: Screen: Database, ledger view\]

<a id="b15-0190"></a>

- **Dashboard:** visual data: graphs, a map, numbers at a glance.

<a id="b15-0191"></a>

&#91;image: Screen: Page dashboard, path layout\]

<a id="b15-0192"></a>

- **Side panels:** their own product, modelled on the Cupertino Obsidian theme's side bar and categories, in our own version.

<a id="b15-0193"></a>

&#91;image: Screen: Side bar, areas\]

<a id="b15-0194"></a>

"The same pattern repeats in most places" is a fault: each tab must have its own character.

<a id="b15-0195"></a>

**Art factor**

<a id="b15-0196"></a>

Keep the theme; raise the art. For illustrations (banners, summary road, mind map art, galaxy graph, home banner):

<a id="b15-0197"></a>

- **Refined edges:** clean ink outlines and a framed border, like a woodblock print.

<a id="b15-0198"></a>

&#91;image: Reference: woodblock print, Liberty and Fuji with cherry blossom\]

<a id="b15-0199"></a>

- **Organised story:** every element placed to lead the eye; the picture tells a story.

<a id="b15-0200"></a>

&#91;image: Reference: Hokusai indigo wave banner (loved)\]

<a id="b15-0201"></a>

- **Soft blends:** areas (sky and water, day and night) flow into each other gradually.

<a id="b15-0202"></a>

&#91;image: Reference: sunset sea blend\]

<a id="b15-0203"></a>

- **Ornamental curling clouds and rich detail,** but only in small doses; never a busy picture behind work ("too much distraction").

<a id="b15-0204"></a>

&#91;image: Reference: art nouveau clouds and temple\]

<a id="b15-0205"></a>

Pictures are decoration at the edges (banners, empty states, covers); reading and data areas stay calm.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 1. Principles › Inspiration and references</sub>

<a id="b15-0239"></a>

#### Inspiration and references

<a id="b15-0240"></a>

**Likes:** editorial calm, Swiss minimalism, dark SaaS (the way Linear, Apple, Notion and Raycast do it), modular cards, soft organic corners. Loved apps: Notion, GoodNotes, Notability. The calm, even finish of Samsung One UI and Apple.

<a id="b15-0241"></a>

**Rejections:** a bar that looks out of place; a control that does not show its purpose; previews that pop out too much or cover the result; empty previews; subtle changes you cannot see; a blurry reading bar; dull list rows; old icons in a new picture; the heavy, uneven, loud look of generic old Android; too many changes at once.

<a id="b15-0242"></a>

References are for learning, never for copying.

<a id="b15-0243"></a>

**Style references** (style only, colours from the theme):

<a id="b15-0244"></a>

&#91;image: Reference: coloured number boxes with an icon, a big number and the change\]

<a id="b15-0245"></a>

Modular cards: coloured boxes with an icon, a big number and the change.

<a id="b15-0246"></a>

&#91;image: Reference: a full analytics page built from calm modular blocks\]

<a id="b15-0247"></a>

A whole page of calm, modular blocks: lots of information, nothing messy.

<a id="b15-0248"></a>

**Artists, not AI.** The pages "looked AI-made"; the look should be an artist's, "like a professional artist with a lot of creativity, maybe a doodle artist or a great theme artist".

<a id="b15-0249"></a>

**Artists liked most** (strongest first):

<a id="b15-0250"></a>

- Makayla Lewis and Eva-Lotta Lamm (Visual starter kit): "the most best ones".

<a id="b15-0251"></a>

- Dear Data and Austin Kleon: "liked a lot".

<a id="b15-0252"></a>

- Verbal to Visual: liked.

<a id="b15-0253"></a>

- Brandy Agerbeck: the watercolour paint dots, "so realistic, but different and unique and pretty".

<a id="b15-0254"></a>

What this means for the look: white or warm paper, black ink hand lettering, airy space (Eva-Lotta), bold colour and small characters (Makayla), colour as hand-drawn data marks with a legend (Dear Data), marker lists (Kleon), real watercolour dots as colour accents (Brandy).

<a id="b15-0255"></a>

**Liked in other people's vaults and note pages:**

<a id="b15-0256"></a>

1. A right side bar as a cockpit: a calendar on top, then tasks (Overdue, Due today, Due in the next two weeks).

<a id="b15-0257"></a>

2. A small local graph at the top left, a round cluster of dots.

<a id="b15-0258"></a>

3. A big real photo at the top of a page, the page's colours matching the photo.

<a id="b15-0259"></a>

4. Graphs with big labelled dots and one accent colour for links.

<a id="b15-0260"></a>

5. Clean bordered boxes for Projects, Areas, Resources, Archives: tinted fills, coloured borders, a one-line definition, numbered links.

<a id="b15-0261"></a>

6. Coloured folder bars in the file tree (each top folder a soft colour band).

<a id="b15-0262"></a>

7. Area cards with a picture on top, life-progress and task-progress bars.

<a id="b15-0263"></a>

8. Handwritten-style study notes: title lettering, highlighter marks, small drawings, grid paper, pastel colours.

<a id="b15-0264"></a>

9. Card views with cover images and ratings; canvases with pictures and arrows; sticky-note cards with handwriting.

<a id="b15-0265"></a>

**Not liked:** a generated look, icon patterns that feel templated, mixed emoji.

<a id="b15-0266"></a>

**Student Notebook (Vanilla):** "So clean and tidy and so beautiful and elegant. It could be used in a design principle for how to categorise things and make it really beautiful."

<a id="b15-0267"></a>

**How references are used:** "These are references to learn from. Do not forget the old things we have decided on; I loved them too. These are what could be improved versions of them, so we can make the best design principle in one go, and then just repeat it again and again."

<a id="b15-0268"></a>

**Top ten app lessons.** We take functions and interactions, never an app's art, icons or exact layout.

<a id="b15-0269"></a>

1. **Kindle:** minimal chrome; the book comes first; settings live in one sheet inside the reader.

<a id="b15-0270"></a>

2. **GoodNotes:** tool, then its options, then a detail card; the same everywhere.

<a id="b15-0271"></a>

3. **Notion:** one data layer with many views; templates drive growth; avoid the blank page.

<a id="b15-0272"></a>

4. **OneNote:** the binder structure (notebook, coloured section tabs, pages) is intuitive; avoid sync confusion with clear status text.

<a id="b15-0273"></a>

5. **Word:** a heading tree beside the document is the best long-text navigation.

<a id="b15-0274"></a>

6. **Anki:** power comes from filters; beginners suffer from jargon (suspend, bury, ease); use plain words.

<a id="b15-0275"></a>

7. **Readwise:** highlights only matter if you see them again; the review loop makes them stick.

<a id="b15-0276"></a>

8. **Sunsama, Todoist, TickTick:** a calm daily ritual beats a big dashboard; capture must be one step.

<a id="b15-0277"></a>

9. **Toggl:** one big button, projects only; timers survive reloads.

<a id="b15-0278"></a>

10. **Audible:** the sleep timer and the mini player earn their place; make them reachable everywhere.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 2. Theme › The Sketchbook look</sub>

<a id="b15-0282"></a>

Final values live in the palette and token files; copy those, never retype colours.

<a id="b15-0283"></a>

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

<a id="b15-0284"></a>

**Lines, paint and paper**

<a id="b15-0285"></a>

- Lines: ink (slightly wobbly) and clean only. No pencil line.

<a id="b15-0286"></a>

- Paint: watercolour with few white specks; paint always covers the whole word or shape, never a thin line or a small dot behind it. Pencil colour may cover a whole note like a sticky note.

<a id="b15-0287"></a>

- Paper: sketchbook cream; pencil paper is textured with fine grain.

<a id="b15-0289"></a>

| Part | Chosen or liked |
| --- | --- |
| Title | icon on a big paint dot beside the title (loved); full paint behind the title; no thin one-line highlight |
| Boxes | ink box, pencil box (loved), colour outline (dashboards), container with a tab, pencil sticky note |
| Icons | Lucide, one meaning each; on a watercolour dot, pencil dot, or clean outline tile (dashboards); big drawn icon with paint; no pen or hand in pictures |
| Dividers, numbers | paint kit and pencil kit |
| Tags | handwritten; the database uses clear labels: icon + "Study page", coloured dot + "Active" |


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens</sub>

<a id="b15-0393"></a>

The whole UI: layouts, components, wireframes and mock-ups.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › The frame</sub>

<a id="b15-0415"></a>

&#91;image: Reference: side list width 288 or 264\]

<a id="b15-0417"></a>

**The side bar look, learned from Cupertino**

<a id="b15-0418"></a>

- Top-level folders are bold headers with a chevron; children are lighter and indented.

<a id="b15-0419"></a>

- No file icons on note rows. Type icons only on things that are not notes, such as a .base table or a .canvas board.

<a id="b15-0420"></a>

- Almost no colour (Cupertino tints the frame by only 2 %).

<a id="b15-0421"></a>

- Archive rows are quiet.

<a id="b15-0422"></a>

- Page tabs are a floating pill, centred.

<a id="b15-0423"></a>

**Side bar references: what each one gives**

<a id="b15-0424"></a>

&#91;image: Reference: side bar A, quiet list\]

<a id="b15-0425"></a>

A, Quiet list (closest to Cupertino): the base, "the best one".

<a id="b15-0426"></a>

&#91;image: Reference: side bar B, grouped cards\]

<a id="b15-0427"></a>

B, Grouped cards: take its groups and the Today and Due now tiles ("loved here").

<a id="b15-0428"></a>

&#91;image: Reference: side bar C, paper index\]

<a id="b15-0429"></a>

C, Paper index: take the hand-drawn ink outline on the open item, and the bigger area text and images. The night iPad version is liked.

<a id="b15-0430"></a>

**The final side bar (loved)**

<a id="b15-0431"></a>

&#91;image: Screen: Side bar, final\]

<a id="b15-0433"></a>

&#91;image: Screen: Side bar, groups at the bottom and gear menu\]

<a id="b15-0434"></a>

Groups at the bottom and the gear menu: loved.

<a id="b15-0435"></a>

&#91;image: Screen: Side bar, Projects open\]

<a id="b15-0437"></a>

&#91;image: Screen: Side bar, areas\]


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Bars</sub>

<a id="b15-0475"></a>

&#91;image: Feature picture: Tool bar you can edit\]

<a id="b15-0494"></a>

&#91;image: Picture: the fold in three steps, folded, bar open, folded again\]

<a id="b15-0495"></a>

The whole flow: folded, tap the circle, bar open; scroll, tap the page or », folded again.

<a id="b15-0496"></a>

&#91;image: Picture: step 1, folded, the circle in the bottom right corner, Day and Night\]

<a id="b15-0497"></a>

Step 1, folded: the start state, Day and Night.

<a id="b15-0498"></a>

&#91;image: Picture: step 2, tap the circle and the two-row bar opens\]

<a id="b15-0500"></a>

&#91;image: Picture: step 3, scroll or tap the page and the bar folds\]

<a id="b15-0501"></a>

Step 3, the bar folds by itself.

<a id="b15-0502"></a>

&#91;image: Picture: which bottom corner holds the circle, right or left\]

<a id="b15-0515"></a>

&#91;image: Close-up: the six-dot grip and the pin at the top of the Action bar\]

<a id="b15-0516"></a>

Close-up: the six-dot grip (drag) and the pin (keeps the bar in one place).

<a id="b15-0517"></a>

&#91;image: Close-up: Undo, ⋯ and the » fold arrow on the bar\]

<a id="b15-0518"></a>

Close-up: » (callout 6, drawn here as a double up-arrow) folds the bar into a circle.

<a id="b15-0519"></a>

&#91;image: Close-up: the bar folded into a small circle\]

<a id="b15-0520"></a>

Close-up: the folded circle; a tap opens the bar again, and holding it moves it.

<a id="b15-0535"></a>

&#91;image: Screenshot: the four dock zones while dragging the bar\]

<a id="b15-0536"></a>

The four dock zones inside the page column, shown while dragging.

<a id="b15-0537"></a>

&#91;image: Screenshot: bar docked on the right, upright, with the grip and the pin\]

<a id="b15-0538"></a>

Docked on the right: the bar stands upright in the gap beside the page, with the six-dot grip and the pin at the top.

<a id="b15-0539"></a>

&#91;image: Screenshot: bar docked at the bottom\]

<a id="b15-0541"></a>

&#91;image: Screenshot: pinned bar with nothing selected\]

<a id="b15-0542"></a>

Pinned, with nothing selected (older look with ⋯ and ✕; now the pinned bar stays open, and » folds it into a circle).

<a id="b15-0569"></a>

**GoodNotes references (a loved app: learn, never copy)**

<a id="b15-0570"></a>

&#91;image: Reference: GoodNotes bar, default state\]

<a id="b15-0571"></a>

The bar in its default state.

<a id="b15-0572"></a>

&#91;image: Reference: GoodNotes More menu open\]

<a id="b15-0573"></a>

The More menu opening from the bar.

<a id="b15-0574"></a>

&#91;image: Reference: GoodNotes lasso selection of text\]

<a id="b15-0575"></a>

Lasso selection of text and the bar that follows it.

<a id="b15-0576"></a>

&#91;image: Reference: GoodNotes bar with a mixed selection\]

<a id="b15-0577"></a>

The bar for a mixed selection. GoodNotes has a pin on its bar and no Edit button; ours has both.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › More, sheets, dialogs and menus</sub>

<a id="b15-0595"></a>

&#91;image: Reference: where the check and cross sit on sheets\]

<a id="b15-0596"></a>

Check and cross on sheets. Decided: A, ✕ top left, ✓ top right.

<a id="b15-0597"></a>

&#91;image: Reference: More sheet width 440 or 376\]

<a id="b15-0598"></a>

Sheet width. Decided: B, 376 ("the smaller the better here").

<a id="b15-0599"></a>

&#91;image: Screen: Home, + View sheet\]

<a id="b15-0600"></a>

The "+ View" sheet: loved.

<a id="b15-0601"></a>

&#91;image: Screen: Calendar, add session sheet\]

<a id="b15-0602"></a>

The "+ Add session" sheet: loved.

<a id="b15-0615"></a>

&#91;image: Screen: Home, where this comes from pop-up\]

<a id="b15-0616"></a>

The "Where this comes from" pop-up: loved.

<a id="b15-0617"></a>

&#91;image: Screen: Database, columns pop-over\]

<a id="b15-0618"></a>

Study columns and the Columns switches: loved.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Sizes</sub>

<a id="b15-0643"></a>

&#91;embedded content: Layers · a menu inside a dialog\]

<a id="b15-0644"></a>

Layers: a menu opened inside a dialog sits on top, so every choice can be seen.

<a id="b15-0645"></a>

&#91;image: Screen: Home, where this comes from pop-up\]

<a id="b15-0646"></a>

Layers: the "Where this comes from" pop-up sits above the page, and the page behind it stays still.

<a id="b15-0647"></a>

&#91;image: Screen: Database, columns pop-over\]

<a id="b15-0648"></a>

Layers: the Columns pop-over sits above the table it changes.

<a id="b15-0649"></a>

&#91;image: Reference: side list width 288 or 264\]

<a id="b15-0650"></a>

Side bar width: 288 ("a bit bigger, easier to tap").

<a id="b15-0653"></a>

&#91;image: Reference: More sheet width 440 or 376\]

<a id="b15-0654"></a>

Sheet width: 376 ("the smaller the better here").


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Customising: one pattern everywhere</sub>

<a id="b15-0659"></a>

&#91;image: Reference: GoodNotes style presets\]

<a id="b15-0660"></a>

GoodNotes style presets: the calm Beginner model.

<a id="b15-0661"></a>

&#91;image: Reference: GoodNotes advanced style options\]

<a id="b15-0662"></a>

GoodNotes advanced style: everything one tap deeper.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Devices and Obsidian</sub>

<a id="b15-0675"></a>

&#91;image: Picture: the fold in three steps, folded, bar open, folded again\]

<a id="b15-0676"></a>

iPhone in Obsidian: our bar folds and opens; dashed grey marks Obsidian's own parts, which stay as they are.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Tools and menus</sub>

<a id="b15-0695"></a>

**Patterns taken from inspiration apps** (the tool bar patterns are under Bars)

<a id="b15-0696"></a>

- **Ink:** separate scale and rotate handles (not combined); hold at the end of a stroke to snap to a perfect shape; layers with eye, lock and rename, shown as a small stack icon with a count; the eraser shows a circle at the chosen size.

<a id="b15-0697"></a>

- **Spaces and search:** fixed tabs with one search always at the top; names get two lines, not an ellipsis; always show a breadcrumb; search results grouped by space with a snippet; a "Linked from" list.

<a id="b15-0698"></a>

- **Library and reader:** a cover gallery with a progress bar and a "Continue" button; one "Aa" sheet (Font, Layout, Themes, More) inside the reader only; Page Flip (peek ahead with a slider and "back to where I was"); time left in chapter and book; a highlight pop-up with colours first, then Note, Copy, Look up, Pin; "Original page / Reflowed" switch for PDFs.

<a id="b15-0699"></a>

- **Review:** a deck is a saved filter; every deck card shows three small numbers (New, Learning, Due); one plain "Pause" instead of suspend and bury; four answer buttons with the next interval printed on each; a "N cards match" preview; a "Review 10 now" button; streaks without nagging notifications.

<a id="b15-0700"></a>

- **Home:** an optional morning "plan the day" and evening "shut down", one screen each; Top 3 as big tickable lines with "2 of 3"; quick add with plain-word dates; a manual drag-in Eisenhower matrix; a running-timer chip visible everywhere; habits as a 7-day strip, no heavy chart; overdue carried over calmly with "Plan again", never a red shame list; one scroll, big cards, empty sections hidden.

<a id="b15-0701"></a>

- **Read aloud:** a mini player pill (title, play/pause, stop) above the tab bar in every space; speed chips; a sleep timer (minutes or end of chapter); "Read from here"; the sentence being read is highlighted.

<a id="b15-0702"></a>

- **Views:** a small segmented view switcher, remembered per tab; "Duplicate view" and "Reset to default"; start with 3 starter templates, the rest behind "More".


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Screen feedback</sub>

<a id="b15-0703"></a>

#### Screen feedback

<a id="b15-0704"></a>

My verdict on the first screens: "more than what I could expect".

<a id="b15-0705"></a>

- **Different dashboards for different things:** the review, the notebook, the library and the study page each need their own dashboard and their own database. "Learn from our Learning Notes app, we discussed a lot there."

<a id="b15-0706"></a>

- **Study-page dashboard:** the blocks layout is loved. History covers all time with a Day / Week / Month / Year filter (default: all), not just the next 7 days. Confidence becomes a "how much did I like it" star rating, to pick favourites later.

<a id="b15-0707"></a>

- **Classic views:** keep the idea, but make it universal through the view feature: anyone who wants something different adds their own view.

<a id="b15-0708"></a>

- **Notes:** the notebook look loved "very, very much"; card types loved. Editing must follow the design principle and the tool bar we designed (old frames, tools, purpose). Reading mode must keep every discussed function (notes, pages, links).

<a id="b15-0709"></a>

- **Database:** everything loved (classic, ledger, index, grouped, columns, views, kanban, peek, group progress). PC proportions match the iPad.

<a id="b15-0710"></a>

- **Review:** the index card and the whole session loved. The classic tab is a simpler database-like view so questions and answers are easy to sort and see; blurred answers and the partition liked. Stats should be more informative, more information shown more simply.

<a id="b15-0711"></a>

- **Review side bar:** I hide it with a toggle if I want; never hidden automatically.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › My words by area</sub>

<a id="b15-0712"></a>

#### My words by area

<a id="b15-0719"></a>

- **Paper look:** "B Calm edge".

<a id="b15-0720"></a>

- **Disliked:** too computerised samples; cluttered; not made with the app's own tools; blurry bars; buttons that hide their purpose; previews covering the result; invisible small changes; dull rows; too many changes at once; grey paper shadows.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Screen looks and patterns</sub>

<a id="b15-0739"></a>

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

<a id="b15-0743"></a>

- No picture, no build: every new screen part is drawn and approved before it is built.

<a id="b15-0744"></a>

**Screen references** (ideas only; colours come from the theme)

<a id="b15-0745"></a>

&#91;image: Reference: tile dashboard with equal boxes and a search line\]

<a id="b15-0746"></a>

Tile dashboard: equal boxes in neat rows, each with a title; a search line "Ask a question about your notes"; my graph instead of maps. (Home itself is not this grid; only the galaxy graph idea is taken.)

<a id="b15-0747"></a>

&#91;image: Reference: table grouped by status\]

<a id="b15-0748"></a>

Database grouped by status: very well sorted; Priority and Category as coloured labels; photos small in the row; long notes cut short with "…".

<a id="b15-0749"></a>

&#91;image: Reference: view tabs and hours worked\]

<a id="b15-0750"></a>

One table, many views switched with tabs; Hours worked and Hours worked total; a "Lateness" column with a red dot.

<a id="b15-0751"></a>

&#91;image: Reference: Pomodoro timer with boxes around it\]

<a id="b15-0752"></a>

Pomodoro: everything except the tree. Timer in the middle, boxes on both sides; big numbers with short labels; the mode bar shows the round.

<a id="b15-0753"></a>

&#91;image: Reference: Pomodoro statistics boxes and chart\]

<a id="b15-0754"></a>

Pomodoro stats: 4 boxes in a row (total focus time, sessions, average session, streak) and the Pomodoros-per-day chart.

<a id="b15-0755"></a>

&#91;image: Reference: project summary with big numbers and small charts\]

<a id="b15-0756"></a>

Projects summary: 4 boxes with an icon, a big number and a label; 3 small charts under them.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Screen pictures</sub>

<a id="b15-0847"></a>

#### Screen pictures

<a id="b15-0848"></a>

Screens drawn in the Sketchbook look, PC by day; my feedback on them is under Screen feedback. Each screen also has iPad and Night versions.

<a id="b15-0849"></a>

&#91;image: Screen: Calendar, month view\]

<a id="b15-0850"></a>

Calendar, month view.

<a id="b15-0851"></a>

&#91;image: Screen: Page dashboard, path layout\]

<a id="b15-0852"></a>

Page dashboard, path layout.

<a id="b15-0853"></a>

&#91;image: Screen: Database, ledger view\]

<a id="b15-0854"></a>

Database, ledger view (Ongoing).

<a id="b15-0855"></a>

&#91;image: Screen: Home, grouped cards\]

<a id="b15-0856"></a>

Home, grouped cards.

<a id="b15-0857"></a>

&#91;image: Screen: Library, shelf\]

<a id="b15-0858"></a>

Library, shelf. Liked: "I liked all of them. They look beautiful."

<a id="b15-0859"></a>

&#91;image: Screen: Notebook front page, book\]

<a id="b15-0860"></a>

Notebook front page, book look. Liked.

<a id="b15-0861"></a>

&#91;image: Screen: Notes, notebook look\]

<a id="b15-0862"></a>

Notes, notebook look.

<a id="b15-0863"></a>

&#91;image: Screen: Pomodoro, focus\]

<a id="b15-0864"></a>

Pomodoro, focus.

<a id="b15-0865"></a>

&#91;image: Screen: Projects, Ongoing\]

<a id="b15-0866"></a>

Projects, Ongoing. Liked.

<a id="b15-0867"></a>

&#91;image: Screen: Review session\]

<a id="b15-0868"></a>

Review session.

<a id="b15-0869"></a>

&#91;image: Screen: Settings, Appearance\]

<a id="b15-0870"></a>

Settings, Appearance. Liked.

<a id="b15-0871"></a>

&#91;image: Screen: Side bar, areas\]

<a id="b15-0872"></a>

Side bar, areas.

<a id="b15-0873"></a>

**Feature pictures from the Obsidian build** (approved)

<a id="b15-0874"></a>

&#91;image: Feature picture: iPhone look\]

<a id="b15-0875"></a>

iPhone look (approved with changes).

<a id="b15-0876"></a>

&#91;image: Feature picture: iPhone look: the choices\]

<a id="b15-0877"></a>

iPhone look: the choices.

<a id="b15-0878"></a>

&#91;image: Feature picture: iPhone look: the drawer\]

<a id="b15-0879"></a>

iPhone look: the drawer.

<a id="b15-0880"></a>

&#91;image: Feature picture: iPhone look: what was learned from the old app\]

<a id="b15-0881"></a>

iPhone look: what was learned from the old app.

<a id="b15-0882"></a>

&#91;image: Feature picture: Old app's phone edit bar (reference)\]

<a id="b15-0883"></a>

Old app's phone edit bar (reference).

<a id="b15-0884"></a>

&#91;image: Feature picture: iPhone look: what stays Obsidian's\]

<a id="b15-0885"></a>

iPhone look: what stays Obsidian's.

<a id="b15-0886"></a>

&#91;image: Feature picture: Bin keeps deleted items 30 days\]

<a id="b15-0887"></a>

Bin keeps deleted items 30 days.

<a id="b15-0888"></a>

&#91;image: Feature picture: See a backup before you restore\]

<a id="b15-0889"></a>

See a backup before you restore.

<a id="b15-0890"></a>

&#91;image: Feature picture: Search filters and tag list\]

<a id="b15-0891"></a>

Search filters and tag list.

<a id="b15-0892"></a>

&#91;image: Feature picture: Space check before a backup\]

<a id="b15-0893"></a>

Space check before a backup.

<a id="b15-0894"></a>

&#91;image: Feature picture: Tool bar you can edit\]

<a id="b15-0895"></a>

Tool bar you can edit.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › More screen pictures I loved</sub>

<a id="b15-0896"></a>

#### More screen pictures I loved

<a id="b15-0897"></a>

Only Sketchbook screens I gave a heart to, with my note where I wrote one. Rejected looks and test screenshots are left out.

<a id="b15-0898"></a>

**Calendar**

<a id="b15-0899"></a>

&#91;image: Screen: Calendar, week planner\]

<a id="b15-0900"></a>

Week planner: loved.

<a id="b15-0901"></a>

&#91;image: Screen: Calendar, year heat grid\]

<a id="b15-0902"></a>

Year heat grid: loved.

<a id="b15-0903"></a>

&#91;image: Screen: Calendar, day view\]

<a id="b15-0904"></a>

Day view: hearted, but "too cluttered; redesign it to suit the purpose, not too cluttered, following our design principles".

<a id="b15-0905"></a>

&#91;image: Screen: Calendar, add session sheet\]

<a id="b15-0906"></a>

The "+ Add session" sheet: loved.

<a id="b15-0907"></a>

**Page dashboard**

<a id="b15-0908"></a>

&#91;image: Screen: Review dashboard, blocks\]

<a id="b15-0909"></a>

Review dashboard in the Blocks look: loved ("I loved each and every one in the whole tab").

<a id="b15-0910"></a>

&#91;image: Screen: Page dashboard, classic as a fact sheet\]

<a id="b15-0911"></a>

Classic as a fact sheet: loved; keep it, but make it universally usable through views.

<a id="b15-0912"></a>

**Database**

<a id="b15-0913"></a>

&#91;image: Screen: Database, index look\]

<a id="b15-0914"></a>

Index look: loved ("I loved every other theme here").

<a id="b15-0915"></a>

&#91;image: Screen: Database, kanban\]

<a id="b15-0916"></a>

Kanban view: loved.

<a id="b15-0917"></a>

&#91;image: Screen: Database, side peek at night\]

<a id="b15-0918"></a>

Side peek (new idea): loved.

<a id="b15-0919"></a>

&#91;image: Screen: Database, columns pop-over\]

<a id="b15-0920"></a>

Study columns and the Columns switches: loved.

<a id="b15-0921"></a>

&#91;image: Screen: Database switcher\]

<a id="b15-0922"></a>

View tabs and the database switcher: loved.

<a id="b15-0923"></a>

**Home**

<a id="b15-0924"></a>

&#91;image: Screen: Home, week\]

<a id="b15-0925"></a>

Home on Week: loved.

<a id="b15-0926"></a>

&#91;image: Screen: Home, where this comes from pop-up\]

<a id="b15-0927"></a>

"Where this comes from" pop-up: loved.

<a id="b15-0928"></a>

&#91;image: Screen: Home, + View sheet\]

<a id="b15-0929"></a>

The "+ View" sheet: loved.

<a id="b15-0930"></a>

&#91;image: Screen: Home, grouped, night\]

<a id="b15-0931"></a>

Grouped Home by night (wave banner, one time-range bar, Today group, learning donut, vault map with 3 doors, galaxy at the bottom): all loved.

<a id="b15-0932"></a>

**Notes**

<a id="b15-0933"></a>

&#91;image: Screen: Notes, card types\]

<a id="b15-0934"></a>

Card types, one icon and one soft colour each: "Loved everything!"

<a id="b15-0935"></a>

&#91;image: Screen: Notes, empty new page\]

<a id="b15-0936"></a>

Empty new page: loved.

<a id="b15-0937"></a>

&#91;image: Screen: Notes while editing\]

<a id="b15-0938"></a>

Notes while editing: hearted, but "not following the design principle": it misses the tool bar we spent so long perfecting; look at the old frames for the tools, purpose and functions.

<a id="b15-0939"></a>

**Focus (Pomodoro)**

<a id="b15-0940"></a>

&#91;image: Screen: Focus, running\]

<a id="b15-0941"></a>

Running state: loved.

<a id="b15-0942"></a>

&#91;image: Screen: Focus, mini floating timer\]

<a id="b15-0943"></a>

Mini floating timer on another screen: loved.

<a id="b15-0944"></a>

&#91;image: Screen: Focus card on Home\]

<a id="b15-0945"></a>

Home Focus card: loved.

<a id="b15-0946"></a>

&#91;image: Screen: Focus stats, month\]

<a id="b15-0947"></a>

Stat tiles, bars, progress grid and "where the time went": loved.

<a id="b15-0948"></a>

**Review**

<a id="b15-0949"></a>

&#91;image: Screen: Review tab, index card view\]

<a id="b15-0950"></a>

Index card view of the Review tab (new): loved.

<a id="b15-0951"></a>

&#91;image: Screen: Review session, question side\]

<a id="b15-0952"></a>

Session, question side: loved.

<a id="b15-0953"></a>

&#91;image: Screen: Review session, answer side and ratings\]

<a id="b15-0954"></a>

Session, answer side and ratings: loved.

<a id="b15-0955"></a>

&#91;image: Screen: Review decks\]

<a id="b15-0956"></a>

Decks: loved.

<a id="b15-0957"></a>

&#91;image: Screen: Review browse and card editor\]

<a id="b15-0958"></a>

Browse and card editor: loved.

<a id="b15-0959"></a>

&#91;image: Screen: Review study log\]

<a id="b15-0960"></a>

Study log (new stats): loved.

<a id="b15-0961"></a>

&#91;image: Screen: Review card faces and types\]

<a id="b15-0962"></a>

Card faces and card types: loved.

<a id="b15-0963"></a>

**Side bar (final)**

<a id="b15-0964"></a>

&#91;image: Screen: Side bar, final\]

<a id="b15-0965"></a>

Final side bar: loved.

<a id="b15-0966"></a>

&#91;image: Screen: Side bar, groups at the bottom and gear menu\]

<a id="b15-0967"></a>

Groups at the bottom and the gear menu: loved.

<a id="b15-0968"></a>

&#91;image: Screen: Side bar, Projects open\]

<a id="b15-0969"></a>

Projects open: loved.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals</sub>

<a id="b15-0970"></a>

#### 4. Visuals


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › How the AI picks a diagram</sub>

<a id="b15-0972"></a>

#### How the AI picks a diagram


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › The seven diagram types</sub>

<a id="b15-0978"></a>

#### The seven diagram types


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › The seven diagram types › Reference pictures by type</sub>

<a id="b15-0983"></a>

#### Reference pictures by type

<a id="b15-0985"></a>

**Timeline**

<a id="b15-0990"></a>

**Board**


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › Flowchart: style choices</sub>

<a id="b15-1001"></a>

#### Flowchart: style choices


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › Mind map</sub>

<a id="b15-1004"></a>

#### Mind map

<a id="b15-1010"></a>

&#91;image: Reference: mind map A, the sketchnote poster\]

<a id="b15-1016"></a>

**My words**


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › Galaxy graph</sub>

<a id="b15-1025"></a>

#### Galaxy graph

<a id="b15-1026"></a>

- None of the three background pictures won: the wave looked great at night but did not match the day art; the knowledge-graph picture was too loud and distracting.

<a id="b15-1027"></a>

- The real wish: the graph itself looks like a galaxy: nodes as soft star lights instead of plain dots and lines, so the big view looks like a galaxy. It grows with the vault.

<a id="b15-1028"></a>

- Day and night must match.

<a id="b15-1029"></a>

&#91;image: Reference: graph with the wave picture behind it, night\]

<a id="b15-1030"></a>

Wave behind the graph, night: "looks great for night".

<a id="b15-1031"></a>

&#91;image: Reference: graph with the wave picture behind it, day\]

<a id="b15-1032"></a>

Wave by day: too different from the night art, no uniformity.

<a id="b15-1033"></a>

&#91;image: Reference: knowledge-graph picture behind the graph\]

<a id="b15-1034"></a>

Knowledge-graph picture: too loud, distracts focus; colour and art good but needs improvement.

<a id="b15-1035"></a>

**What the wish became: the galaxy of notes**

<a id="b15-1036"></a>

&#91;image: Reference: galaxy of notes at night\]

<a id="b15-1037"></a>

Galaxy of notes, night: nodes as soft star lights, areas as galaxies, it grows with the vault.

<a id="b15-1038"></a>

&#91;image: Reference: galaxy of notes by day\]

<a id="b15-1039"></a>

The same galaxy by day, matching the night.

<a id="b15-1040"></a>

&#91;image: Reference: galaxy panels on Home\]

<a id="b15-1041"></a>

Galaxy panels at the bottom of Home ("Your sky"), night and day.

<a id="b15-1042"></a>

**The full direction**

<a id="b15-1043"></a>

- Liked from references: Places & Spaces science maps ("pretty in totality, broader perspective lines, very artistic, depth-like but very organised from afar"); 3D bloom brightness; Cosmograph diagrams ("mesmerising").

<a id="b15-1044"></a>

- Wish: "more of a galaxy, bigger flow, bigger waves of light, more like a nebula"; lines and lights thicker.

<a id="b15-1045"></a>

- My own references: thousands of crisp tiny points with hair-thin links; the Orion nebula (vivid, sharp stars on rich cloud); small galaxies linked by thin crisp orbit lines; aurora curtains; bands of light waves. Stars look like real dots, as in Milky Way photos. (These pictures are under Reference pictures, all in one place.)

<a id="b15-1046"></a>

- Never blurry. Linked galaxies plus fine light lines, arranged in one circle (from far, one round disc); Home panels circular too.

<a id="b15-1047"></a>

- The edge is a free flow made by the spiral itself, never a drawn circle or hard border.

<a id="b15-1048"></a>

- No fake stars: the galaxy grows as my system grows, simpler at first.

<a id="b15-1049"></a>

**The galaxy as built**

<a id="b15-1050"></a>

- Stars are crisp pinpoints with only a tiny halo; the most-linked notes get thin diffraction spikes. Nebulae are fine filament lines over a faint cloud.

<a id="b15-1051"></a>

- At night the light is drawn as glowing light; by day the same field becomes a watercolour wash, like an old star atlas.

<a id="b15-1052"></a>

- Links are a soft band with a fine bright core, bundled into "waves of light".

<a id="b15-1053"></a>

- Motion is only a slow sway and twinkle, fully still under reduced motion.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › Banners and illustrations</sub>

<a id="b15-1054"></a>

#### Banners and illustrations

<a id="b15-1055"></a>

- **Hokusai indigo wave banner: loved.** "Concept and theme is solid"; the clouds should be more artistic.

<a id="b15-1056"></a>

- **Sakura pixel banner: no.** "Too pixelated, I like art kind of style."

<a id="b15-1057"></a>

- Illustrations follow the art factor (Part 1, The Sketchbook way): woodblock-style edges, an organised story, soft blends, ornament in small doses, only at the edges.

<a id="b15-1058"></a>

&#91;image: Reference: Hokusai indigo wave banner (loved)\]

<a id="b15-1059"></a>

Hokusai indigo wave banner: loved; make the clouds more artistic.

<a id="b15-1060"></a>

&#91;image: Reference: sakura pixel sunset banner\]

<a id="b15-1061"></a>

Sakura pixel banner: rejected, too pixelated.

<a id="b15-1062"></a>

**Moving banners:** subtle, calm and looping; small sways of 3 to 5 seconds; nothing fast. (The sakura banner itself was rejected; this motion rule stands.)


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › Illustration style: coloured pencil storybook</sub>

<a id="b15-1063"></a>

#### Illustration style: coloured pencil storybook

<a id="b15-1064"></a>

- Hand-drawn in coloured pencil and crayon, with visible sketchy strokes.

<a id="b15-1065"></a>

- Soft pastel colours: grassy greens, sky blues, warm browns.

<a id="b15-1066"></a>

- Thin, slightly wobbly dark outlines; flat, simple shading.

<a id="b15-1067"></a>

- A plain off-white background.

<a id="b15-1068"></a>

- Cute storybook style: simple shapes, and a cartoon character with a big head and expressive eyes.

<a id="b15-1069"></a>

- Hand-lettered labels in bold capitals, with little arrows pointing to things.

<a id="b15-1070"></a>

Reference picture (by poteto; style only, learn from it, never copy):

<a id="b15-1071"></a>

&#91;image: Reference: coloured pencil storybook style, two castles across a river with hand-lettered labels and arrows, a big-headed character in the middle\]


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › Summary page</sub>

<a id="b15-1072"></a>

#### Summary page

<a id="b15-1073"></a>

No repeated "in one picture" title. Four equal boxes good; the bigger box with a pencil outline good; storyboard frames good; journey road: icons loved, the path needs work.

<a id="b15-1074"></a>

**The journey path:** the path itself tells the story of growth, one stop per stage, with an icon at each stop. It can be used for any journey (learning a subject, a project, the café).

<a id="b15-1075"></a>

- Past stages are drawn as done, the current stage is highlighted, and future stages are lighter or dotted because they are still ahead.

<a id="b15-1076"></a>

- Example, my app-building journey: I started by just using Claude to make an app; then I learned to write documents and use Claude with guidelines and principles; now I am moving to skills; in future maybe agents, or bots managing other bots.

<a id="b15-1077"></a>

**How the journey path looks**

<a id="b15-1078"></a>

- **Layout:** stops alternate left and right with even gaps; each label sits on the side away from the road, so no two stops look merged. Stops are numbered and read top to bottom.

<a id="b15-1079"></a>

- **The road:** one smooth road with clean ink edges (ink #141c2b) and a soft blue wash inside (#dae7f3). A dashed centre line in the palette's gold (#c8963e) runs along the part already walked. The part still ahead is the same road, faded, with a faint grey dashed centre line.

<a id="b15-1080"></a>

- **Stops:** done stops have a gold ring and a small gold tick; the current stop uses the screen's one bold fill (#1f3d6b) with a soft blue halo, and its key line "I am here now" gets the yellow highlight; stops ahead are faded.

<a id="b15-1081"></a>

- **Icons:** one clean thin-line icon set, the same stroke on every icon (for example chat bubble, document, stacked layers, robot); never rough home-drawn shapes.

<a id="b15-1082"></a>

- **Never:** broken or hatched road edges, a white strip down the middle, green for done stops, or a cloud with no reason to be there.

<a id="b15-1083"></a>

- **No overlaps:** the road stops just short of each stop with a small paper gap, so no stop sits on top of the road. The current stop's glow is a thin ring around it, never a filled disc over the road.

<a id="b15-1084"></a>

- **Lettering:** a big hand-lettered title, then big stop names, then detail lines; detail text is a dark ink (#2B3445 by day) at a readable size, never pale or blurry.

<a id="b15-1085"></a>

- **Colour and impact:** each stop takes an area colour from the palette with a matching soft tint behind its icon and a small rounded tag (for example "Beginning" purple #5f4a96, "Levelled up" blue #1d65a0, "Next goal" red #a8433a); the icon takes the stop's colour. Done stops keep their gold ring and tick on top. A gold progress bar under the title shows how far along the journey is ("2 of 4 done").

<a id="b15-1086"></a>

- **Icons:** large (about two thirds of the stop) and exactly centred in their circle.

<a id="b15-1087"></a>

- **Two colours per stop:** the stop name is written in the stop's colour, and its note in a second colour that suits it, never the same one (by day: purple name with gold-brown note, blue with terracotta, navy with teal, red with blue; at night the lighter versions of the same pairs).

<a id="b15-1088"></a>

- **Crisp marker notes:** each note sits on a sharp, slightly hand-cut marker strip in the note colour's soft tint, with bold text; never soft, blurry crayon swipes.

<a id="b15-1089"></a>

- **Centred heading:** the title, subtitle and progress bar are centred, so the drawing looks balanced on a phone.

<a id="b15-1090"></a>

- **Text never over the drawing:** every label, tag and note keeps clear space from the road and the stops (about 20 px). If a label would touch the road, move the label or reshape the road. Check every stop, including where the road leaves a stop and where it arrives (the notes and tag of a right-hand stop sit above the road that leaves it).

<a id="b15-1091"></a>

- **Both themes:** the same drawing works by day and at night on the charcoal Night paper, with the Night palette's colours.

<a id="b15-1092"></a>

&#91;image: Approved journey path: my app-building journey, Day (left) and Night on charcoal (right)\]

<a id="b15-1093"></a>

Approved journey path, Day and Night: smooth inked road with gold dashes, gold done stops, two colours per stop, crisp marker notes, centred heading, large centred icons, no text over the drawing.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › Diagram and page taste</sub>

<a id="b15-1094"></a>

#### Diagram and page taste

<a id="b15-1101"></a>

&#91;image: Reference: file finder like Mac or Windows folders\]

<a id="b15-1105"></a>

&#91;image: Reference: diagrams that look interactive and human-made\]

<a id="b15-1107"></a>

&#91;image: Reference: the font and the drawn arrows\]


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › My visual principle</sub>

<a id="b15-1116"></a>

#### My visual principle

<a id="b15-1127"></a>

**Drawings:**


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › Reference pictures, all in one place</sub>

<a id="b15-1149"></a>

#### Reference pictures, all in one place

<a id="b15-1150"></a>

Every picture here is taste to learn from, never something to copy into the app.

<a id="b15-1151"></a>

**Mood pictures I chose, taste only, never to copy into the app:** purple-gold knowledge graph art; moonlit blue cliffs; blue-flower samurai (night blue); sunset mountains with a motorbike (teal sky, peach and orange); a "Daily mindmap" with curved coloured lines and words; an illustrated Japan map poster (aged paper, muted red, small drawings, labels); a hand-drawn mind map on lined paper (outlined boxes, arrows, bulb, gears); a pastel concept map; a Hokusai-style wave (indigo, cream, ochre).

<a id="b15-1152"></a>

&#91;image: Reference 21: purple-gold knowledge graph art\]

<a id="b15-1153"></a>

Picture 21: Purple-gold knowledge graph art.

<a id="b15-1154"></a>

&#91;image: Reference 22: moonlit blue cliffs (night)\]

<a id="b15-1155"></a>

Picture 22: Moonlit blue cliffs (night).

<a id="b15-1156"></a>

&#91;image: Reference 23: blue-flower samurai (night blue)\]

<a id="b15-1157"></a>

Picture 23: Blue-flower samurai (night blue).

<a id="b15-1158"></a>

&#91;image: Reference 24: sunset mountains and a motorbike (teal sky, peach and orange)\]

<a id="b15-1159"></a>

Picture 24: Sunset mountains and a motorbike (teal sky, peach and orange).

<a id="b15-1160"></a>

&#91;image: Reference 25: "Daily mindmap": curved coloured lines with words, a teal box on cream\]

<a id="b15-1161"></a>

Picture 25: "Daily mindmap": curved coloured lines with words, a teal box on cream.

<a id="b15-1162"></a>

&#91;image: Reference 26: illustrated Japan map poster: aged paper, muted red, small drawings, labels\]

<a id="b15-1163"></a>

Picture 26: Illustrated Japan map poster: aged paper, muted red, small drawings, labels.

<a id="b15-1164"></a>

&#91;image: Reference 27: hand-drawn mind map on lined paper: outlined boxes, arrows, bulb, gears\]

<a id="b15-1165"></a>

Picture 27: Hand-drawn mind map on lined paper: outlined boxes, arrows, bulb, gears.

<a id="b15-1166"></a>

&#91;image: Reference 28: pastel concept map\]

<a id="b15-1167"></a>

Picture 28: Pastel concept map.

<a id="b15-1168"></a>

&#91;image: Reference 29: Hokusai-style wave: indigo, cream, ochre\]

<a id="b15-1169"></a>

Picture 29: Hokusai-style wave: indigo, cream, ochre.

<a id="b15-1170"></a>

&#91;image: Reference 30: Student Notebook (Vanilla) theme\]

<a id="b15-1171"></a>

Picture 30: Student Notebook (Vanilla): "So clean and tidy and so beautiful and elegant." Used for how to categorise things.

<a id="b15-1172"></a>

**Art factor pictures**

<a id="b15-1173"></a>

&#91;image: Reference 31: woodblock print, Liberty and Fuji with cherry blossom\]

<a id="b15-1174"></a>

Picture 31: Woodblock print, Liberty and Fuji with cherry blossom: "pretty refined, I like the edges here" (clean framed edges, ink outlines, flat layered colour).

<a id="b15-1175"></a>

&#91;image: Reference 32: sunrise rice terraces\]

<a id="b15-1176"></a>

Picture 32: Sunrise rice terraces.

<a id="b15-1177"></a>

&#91;image: Reference 33: sunset sea blend\]

<a id="b15-1178"></a>

Picture 33: Sunset sea blend: areas flowing softly into each other.

<a id="b15-1179"></a>

&#91;image: Reference 34: art nouveau clouds and temple\]

<a id="b15-1180"></a>

Picture 34: Art nouveau clouds and temple: ornamental curling clouds.

<a id="b15-1181"></a>

**Galaxy graph pictures (my own references)**

<a id="b15-1182"></a>

&#91;image: Reference 35: dense graph of thousands of crisp tiny points and hair-thin links\]

<a id="b15-1183"></a>

Picture 35: Dense graph of thousands of crisp tiny points and hair-thin links.

<a id="b15-1184"></a>

&#91;image: Reference 36: Orion nebula\]

<a id="b15-1185"></a>

Picture 36: Orion nebula: vivid, sharp stars on a rich cloud.

<a id="b15-1186"></a>

&#91;image: Reference 37: small galaxies linked by thin crisp orbit lines with nebula filaments\]

<a id="b15-1187"></a>

Picture 37: Small galaxies linked by thin crisp orbit lines with nebula filaments.

<a id="b15-1188"></a>

&#91;image: Reference 38: aurora\]

<a id="b15-1189"></a>

Picture 38: Aurora: sharp curtains of light with a reflection.

<a id="b15-1190"></a>

&#91;image: Reference 39: "Waterlicht" blue light waves\]

<a id="b15-1191"></a>

Picture 39: "Waterlicht" blue light waves: crisp bands of light across the sky.

<a id="b15-1192"></a>

&#91;image: Reference 41: Milky Way colours\]

<a id="b15-1193"></a>

Picture 41: Milky Way colours.

<a id="b15-1194"></a>

&#91;image: Reference 42: Andromeda galaxy\]

<a id="b15-1195"></a>

Picture 42: Andromeda galaxy.

<a id="b15-1196"></a>

&#91;image: Reference 43: Milky Way over a tree\]

<a id="b15-1197"></a>

Picture 43: Milky Way over a tree.

<a id="b15-1198"></a>

**My gallery pictures Y1 to Y21**

<a id="b15-1199"></a>

Pictures I gave for the artist gallery. Notes are mine where I wrote one; where I wrote none, the line says what the picture shows.

<a id="b15-1200"></a>

&#91;image: Reference Y1: my own vault in dark mode\]

<a id="b15-1201"></a>

Y1: no note from me; it shows my own vault in dark mode, Projects side bar, phases as columns on a board, AI helper panel on the right.

<a id="b15-1202"></a>

&#91;image: Reference Y2: my own vault, phases as boxed lanes\]

<a id="b15-1203"></a>

Y2: no note from me; it shows my own vault, phases as boxed lanes of feature cards joined by lines.

<a id="b15-1205"></a>

Y3: small diagram plus small box; neat, clean, lots of information yet cleanly presented.

<a id="b15-1207"></a>

Y4: dashboard with percentages, cards and charts at the top; readable without thinking.

<a id="b15-1208"></a>

&#91;image: Reference Y5: file finder like Mac or Windows folders\]

<a id="b15-1209"></a>

Y5: file finder like Mac or Windows folders; familiar.

<a id="b15-1211"></a>

Y6: clean, balanced spacing, good-quality diagrams.

<a id="b15-1212"></a>

&#91;image: Reference Y7: diagrams that look interactive and human-made\]

<a id="b15-1213"></a>

Y7: diagrams that look interactive and human-made; many sections, organised.

<a id="b15-1214"></a>

&#91;image: Reference Y8: the font and the drawn arrows\]

<a id="b15-1215"></a>

Y8: the font and the drawn arrows; learning from annotated screenshots.

<a id="b15-1216"></a>

&#91;image: Reference Y9: dense colourful sketchnote of a talk\]

<a id="b15-1217"></a>

Y9: no note from me; it shows a dense, colourful sketchnote of an Alan Kay talk (Melinda Walker): bold marker lettering, doodles, bright colours.

<a id="b15-1219"></a>

Y10: font and objects that read like a visual story, a book vibe. Loved.

<a id="b15-1221"></a>

Y11: centred story path (good for build stages), text over diagrams; overall only average.

<a id="b15-1222"></a>

&#91;image: Reference Y12: hand-drawn sketchnote in a spiral sketchbook\]

<a id="b15-1223"></a>

Y12: no note from me; it shows a hand-drawn sketchnote "Design systems at scale" in a spiral sketchbook: black ink lettering, small doodles, a touch of colour.

<a id="b15-1224"></a>

&#91;image: Reference Y13: KPI dashboard advert\]

<a id="b15-1225"></a>

Y13: no note from me; it shows a KPI dashboard advert: dark navy, glossy blue 3D icons, charts on a laptop.

<a id="b15-1226"></a>

&#91;image: Reference Y14: CRM dashboard\]

<a id="b15-1227"></a>

Y14: no note from me; it shows a CRM dashboard: white page, blue number tiles, line charts and donuts.

<a id="b15-1229"></a>

Y15: graph view that is visually appealing, synced with the image, translucent. Loved.

<a id="b15-1230"></a>

&#91;image: Reference Y16: dark dashboard with gradient cards\]

<a id="b15-1231"></a>

Y16: no note from me; it shows a dark dashboard with purple and pink gradient cards and an area chart.

<a id="b15-1232"></a>

&#91;image: Reference Y17: Obsidian Excalidraw plugin page with a sketched mind map\]

<a id="b15-1233"></a>

Y17: no note from me; it shows the Obsidian Excalidraw plugin page, with a hand-sketched mind map example.

<a id="b15-1234"></a>

&#91;image: Reference Y18: my vault notebook page in dark mode with stat tiles\]

<a id="b15-1235"></a>

Y18: no note from me; it shows my own vault notebook page in dark mode: stat tiles (learned, due) and a "Pages by folder" table.

<a id="b15-1236"></a>

&#91;image: Reference Y19: the same notebook page with more stat tiles\]

<a id="b15-1237"></a>

Y19: no note from me; it shows the same notebook page with more stat tiles (pages, review cards, due, learned).

<a id="b15-1239"></a>

Y20: few words, deep meaning through diagrams and flowcharts, sections forming a dashboard. "Awesome".

<a id="b15-1240"></a>

&#91;image: Reference Y21: Brandy Agerbeck's site, watercolour paint dots\]

<a id="b15-1241"></a>

Y21: Brandy Agerbeck's site: the watercolour paint dots. "Look so realistic, but different and unique and pretty".

<a id="b15-1242"></a>

**Where pictures live:** every picture sits right beside the rule it belongs to, even when that means showing it twice. The thousands of other original pictures (redrawn screens, mock-ups, proof screenshots, galaxy versions, palettes, banners, app test shots) are listed with their folders in Version 1's picture index, for when an original is needed.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › Design notes from my other projects</sub>

<a id="b15-1243"></a>

#### Design notes from my other projects


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 5. Versions</sub>

<a id="b15-1256"></a>

#### 5. Versions

<a id="b15-1257"></a>

One fixed piece of content is redrawn in every version, so each new diagram skill can be judged side by side against the last.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 5. Versions › How the version test works</sub>

<a id="b15-1258"></a>

#### How the version test works

<a id="b15-1259"></a>

- **Fixed test subject:** Anthropic's guide on how to make a skill ([Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)). It stays the same in every version.

<a id="b15-1260"></a>

- **Each version** redraws that same content, using whatever diagram skills we have added by then.

<a id="b15-1261"></a>

- **Each version records:** the diagram, how the content was turned into it, what we used, the style choices, and my verdict.

<a id="b15-1262"></a>

- **Compare** versions side by side to judge whether a skill made the picture better and more to our liking.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 5. Versions › How we got here</sub>

<a id="b15-1264"></a>

1. Asked what "graph engineering" is; three meanings came up (knowledge graphs, AI agent workflows, graph databases).

<a id="b15-1265"></a>

2. Looked at pictures of each; my YouTube slide matched AI agent workflows.

<a id="b15-1266"></a>

3. Lesson from the slide: draw the steps first, so weak steps become visible and can be fixed.

<a id="b15-1267"></a>

4. Tried examples from our app: mind map (too complex), note to flashcard (no loop), flashcard review (had a guessing step that rarely applies).

<a id="b15-1268"></a>

5. Settled on making a skill in Claude Code: it has a real loop and its source is fixed, so it works as a test subject.

<a id="b15-1269"></a>

6. Drew it, checked it, showed me, added it here.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 5. Versions › Working rules</sub>

<a id="b15-1270"></a>

#### Working rules

<a id="b15-1271"></a>

These hold only for this version test, not for the rest of the design work.

<a id="b15-1272"></a>

- Only this doc is changed; nothing else in the project.

<a id="b15-1273"></a>

- No word limit here: note everything, to split into several skills later.

<a id="b15-1274"></a>

- Same test subject every version; only the diagram method changes.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 5. Versions › Version 1: baseline, no diagram skill</sub>

<a id="b15-1275"></a>

#### Version 1: baseline, no diagram skill

<a id="b15-1276"></a>

**Diagram**

<a id="b15-1277"></a>

&#91;image: How to make a skill in Claude Code, drawn as a graph: try the task without a skill, note where Claude struggles, write 3 tests, write SKILL.md, run the tests, all pass? then use it; failures and new problems loop back to SKILL.md\]

<a id="b15-1278"></a>

The yellow "no" line is the test-and-fix loop; the bottom line is the real-use loop.

<a id="b15-1279"></a>

**How the context became the diagram**

<a id="b15-1280"></a>

1. **Gather the context.** Collect the source: our conversation plus Anthropic's guide.

<a id="b15-1281"></a>

2. **Find the shape.** Decide what kind of thing it is: a straight list, a loop, a branch or a hierarchy. Making a skill is a sequence with one decision and two loops.

<a id="b15-1282"></a>

3. **Cut it into steps.** One box per step: a bold action name ("Write 3 tests") plus at most one short line of detail.

<a id="b15-1283"></a>

4. **Draw the connections.** Arrows show order. The decision gets labelled exits ("yes", "no"). Each loop gets a line saying why it loops back.

<a id="b15-1284"></a>

5. **Lay it out for reading.** Left to right, then wrap to the next row. The main path stays straight; loops run around the outside so no lines cross.

<a id="b15-1285"></a>

6. **Use colour for meaning.** Blue = start, purple = the key step, yellow = the decision, green = the end. Everything else stays black.

<a id="b15-1286"></a>

7. **Cut words.** The diagram holds only names and short labels; the full explanation stays in the text beside it.

<a id="b15-1287"></a>

8. **Check it.** Render it, look at it, fix overlaps, then show it to me before adding it here.

<a id="b15-1288"></a>

**What we used**

<a id="b15-1289"></a>

- **Idea:** a YouTube slide, "Make it draw the graph, from input to output".

<a id="b15-1290"></a>

- **Content:** Anthropic's skill authoring guide.

<a id="b15-1291"></a>

- **Tools:** a hand-written SVG image, checked by rendering it in a browser. No diagram skill yet, which makes this the baseline.

<a id="b15-1292"></a>

**How to recreate it**

<a id="b15-1293"></a>

Paste this prompt, with the next diagram skill loaded:

<a id="b15-1294"></a>

> Read Anthropic's skill authoring best practices. Turn "how to make a skill" into one diagram. Find its shape first, one box per step, labelled arrows, loops routed around the outside, colour only for meaning, short labels only. Render and check it before showing me. Then tell me how you turned the content into the diagram.

<a id="b15-1295"></a>

**Verdict**

<a id="b15-1296"></a>

- [ ] My rating of Version 1 and what I would change: open.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 5. Versions › Next versions</sub>

<a id="b15-1297"></a>

#### Next versions

<a id="b15-1298"></a>

- Version 2: redraw the same guide with a diagram skill I share (candidates from GitHub: skill-flowchart, diagram-design, graph-engineering). Record it the same way and compare with Version 1.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 7. How we work</sub>

<a id="b15-1310"></a>

How we make design decisions together: how we decide, which rule wins, the clash log, the checklist, recording, tools and cost, and research.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 7. How we work › Same product, new look</sub>

<a id="b15-1312"></a>

- A new look changes only the style; every feature stays.

<a id="b15-1313"></a>

- New screens show only what the app really has or plans to have.

<a id="b15-1314"></a>

- No invented tabs, areas, buttons or panels. A new idea is written down as a suggestion and waits for my yes.

<a id="b15-1315"></a>

- Before drawing a screen, take a picture of the real one and keep every part in the same spot.

<a id="b15-1316"></a>

- Inside that, the designer can still make it look nicer, and can show a better idea next to the faithful version, marked "new idea".


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 7. How we work › How design briefs are shown to me</sub>

<a id="b15-1323"></a>

- A design brief puts each picture right next to my note about it, grouped by screen, never "see Image 1"; a markdown-only brief was "too complicated".


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 7. How we work › Adding new work to the doc</sub>

<a id="b15-1325"></a>

- Explain first, show the picture, then add it to the doc only after I confirm.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 7. How we work › How design work is done</sub>

<a id="b15-1361"></a>

- Show only what changed, each with a fresh comment box.

<a id="b15-1362"></a>

- Pages for me are Artifacts, so I can comment on them.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 7. How we work › Making and checking pictures</sub>

<a id="b15-1369"></a>

#### Making and checking pictures

<a id="b15-1370"></a>

- Live HTML or SVG pages, big and full width (I judge on the iPad), reusing the shared drawing helpers (watercolour, wash, ink, pencil).

<a id="b15-1371"></a>

- One shared kit for every picture (header, rail, range bar) and one source for sample numbers; never hand-type numbers.

<a id="b15-1372"></a>

- Screenshot every screen and look at it before showing me.

<a id="b15-1373"></a>

- Ask with pictures, not words; show only what changed.

<a id="b15-1374"></a>

- Each place gets its own character; the heavy hand-made outline only on key cards, to avoid "the same pattern everywhere".

<a id="b15-1375"></a>

- Today's look always stays as the view "Classic" (today's layout, drawn in the current palette inside the shared frame); new looks are added as views, plus "+ View".

<a id="b15-1376"></a>

- "New idea" proposals: a yellow label next to the faithful version, at most 3 per round.

<a id="b15-1377"></a>

- Self-review before showing (Nielsen's ten, short): visible status; real-world words; undo and escape; consistency with the system; error prevention; recognition over recall; shortcuts for experts; minimal design; clear errors; help where needed. Plus: does it match the approved picture and the rules?


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 7. How we work › Tools and cost</sub>

<a id="b15-1383"></a>

#### Tools and cost

<a id="b15-1384"></a>

- Free and local: Style Dictionary, Obsidian snippets and Style Settings, Playwright screenshots, Anthropic skills (frontend-design, theme-factory, canvas-design), shadcn MCP, Penpot MCP (open source).

<a id="b15-1385"></a>

- Figma writing needs a paid seat: ask me before any account or money.
