# S05 · Throwaway prototypes: logic, and UI variations to look at

> **Matt's /prototype:** Build a throwaway prototype to answer a design question. Use when the user wants to sanity-check whether a state model or logic feels right, or explore what a UI should look like.  
> Skill file: [.claude/skills/prototype/SKILL.md](../../.claude/skills/prototype/SKILL.md) · his guide: [prototype.md](../tools/matt-pocock-skills/docs/engineering/prototype.md)


## How our workflow fits here

Fit: V3 design rules (calm, sentence case, own dialogs, same product new look) shape every UI variation; pictures are approved before build.
Plain: Sketch the screen first; the owner says yes to the sketch, then we build.
Clash: `13-0074` V3 says one shared kit, polished pages / Matt's /prototype says "Skip the polish." → the combined workflow follows V3 for owner-facing pictures; owner decides.
Also: `12-0044` (S04), `13-0035` (S12).

<sub>Placed by ticket T2.</sub>

Fit: Use these blocks as input when a UI prototype explores looks. Give each variant the Sketchbook look, the "what to avoid" list and the liked references. Keep the variants structurally different.
Plain: A mood board you hand to the designer before they sketch three options.
Clash: `08-0149..08-0154` V3 says "Never delete a look": keep the old look as a theme or in History / Matt's /prototype says "throwaway code" and "throw the rest away" (UI.md) → the combined workflow follows V3; owner decides.
Also: `08-0223..08-0231` quality bar (S12); `09-0030` palette (S99).

<sub>Placed by ticket T3.</sub>

Fit: Explore a screen look as pictures first; the owner picks, then V3 records the approved picture, the choice and its reason.
Plain: Like trying paint swatches on the wall before you paint the room.
Clash: `10-0355` V3 says "No picture, no build: every new screen part is drawn and approved" / Matt's /prototype says "Build a throwaway prototype" (code, not pictures) → the combined workflow follows V3: draw and approve first, then code; owner decides.
Clash: `10-0103` V3 keeps approved pictures as a lasting record / Matt's /prototype says "Throwaway from day one" and the winner moves to a throwaway branch → V3 keeps its picture record in the doc; owner decides.
Also: `10-0181`..`10-0189` learn from GoodNotes; never copy.

<sub>Placed by ticket T4.</sub>

Fit: When Claude explores how a screen or graph should look, it follows these approved looks and reference pictures. It does not copy them.
Plain: Like a mood board on the wall: you look at it, you do not trace it.
Clash: `11-0056` V3 keeps approved looks as lasting rules / Matt's /prototype says "Throwaway from day one, and clearly marked as such" → the combined workflow follows V3; owner decides.
Also: 11-0001..0055 (diagram picking) and 11-0125..0165 (visual taste) sit in S26.

<sub>Placed by ticket T5.</sub>

Fit: The V2 record keeps the look references, borrowed brands and compared side bar options. Use them as input when you explore a UI variation. Take ideas only, never copy art.
Plain: These are the pictures and examples we looked at while finding the app's look.

<sub>Placed by ticket T6.</sub>

Fit: Use these V2 record rules when you explore a UI or visual. Show screens and reference pictures first; build after the owner approves a picture. The verdicts, loved screens, diagram types, mind map and galaxy looks are the V2 record of what was liked.
Plain: Before building a screen, draw it and look. These pages remember which pictures the owner loved or rejected.

<sub>Placed by ticket T7.</sub>

Fit: The V2 record holds the look explorations: galaxy, banners, journey path, taste pictures, reference galleries, diagram version tests and drawing tools. Make each look as a sample the owner approves first. Keep today's look as a "Classic" view.
Plain: The pictures and looks we tried before building a screen, and the tools for drawing them.
Clash: `15-1375` V3 says today's look stays as the view "Classic", and new looks are added as views / Matt's /prototype says "The main branch keeps only the validated decision." → the combined workflow follows V3; owner decides.

<sub>Placed by ticket T8.</sub>

## Our workflow, word for word (V3) · 1106 blocks


<sub>From V3: Principles › Management › Management › Planning rules</sub>

<!-- 04-0064 -->
6. The picture comes once the specs are approved. Specs come as a formatted, visual page, and each section starts with a drawing; words only label it. The picture fits the case: an image for a change to how something looks, a diagram for a long plan, and an HTML file to try for a drag or movement. When only part changes, Claude shows just the changed area, at the same scale.


<sub>From V3: Principles › Design › Design</sub>

<!-- 07-0001 -->
#### Design

<!-- 07-0002 -->
UI lessons for every app. They also go into the DESIGN.md that /design-check checks screens against.

<!-- 07-0003 -->
**Empty states tell the user what to do next.** An empty screen is the best moment to show the next step, so it is never a blank page. Example: when the review cards run out, show "No recall cards yet. Add one with + or press C", not "No cards".

<!-- 07-0004 -->
**Labels are short and in sentence case.**

<!-- 07-0005 -->
- Cut words that add nothing: "Add recall card", not "Add new recall card". "Save", not "Click here to save your changes".

<!-- 07-0006 -->
- Capitalise only the first word: "Add recall card", not "Add Recall Card". "Export video file", not "Export Video File".

<!-- 07-0007 -->
**Don't rely on browser pop-ups for confirmations.** Confirm inside the app's own UI, not with the browser's built-in pop-up. Browser pop-ups block the whole page, look different in every browser and don't follow the app's design. Use the app's own dialog, or let the action happen with an undo. Found by /code-review on the workflow-tracker test app. Used in: Final Audit Check (Polish), /design-check.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › The Sketchbook way</sub>

<!-- 08-0163 -->
#### The Sketchbook way

<!-- 08-0164 -->
**The eight Sketchbook rules**

<!-- 08-0165 -->
1. **Picture first, words label.** The drawing carries the idea; words only name things.

<!-- 08-0166 -->
2. **Clean bones, hand-made skin.** Strict spacing and alignment; loose pen, letters and paint. Pages look hand-made but are never cluttered: even spacing, clear blocks, balance.

<!-- 08-0167 -->
3. **One big idea per block.** Size shows importance: one big idea, smaller related things around it.

<!-- 08-0168 -->
4. **Every page is a path.** Numbers, arrows or a road guide the eye, so a page reads like a journey or a story: a road, a process, a storyboard.

<!-- 08-0169 -->
5. **Colour means something, the same everywhere.** Uniform in every theme: area colours, tab order, where things sit on each page kind, icon meanings, a heading with a bar under it.

<!-- 08-0170 -->
6. **Dashboards are clean maps, not drawings.** They read at a glance: percentages, cards, small charts, a heading with a bar under it. The hand-made style does not suit them; paint only as small accents.

   &#91;image: Reference: coloured number boxes with an icon, a big number and the change\]

   Picture: coloured number boxes with an icon, a big number and the change.

   &#91;image: Reference: a full analytics page built from calm modular blocks\]

   Picture: a full analytics page built from calm modular blocks: lots of information, nothing messy.

<!-- 08-0171 -->
7. **One drawing kit everywhere.** Boxes, dividers, numbers, bullets, task and idea icons, boxes joined by arrows, clouds and shapes that group ideas. Every theme draws the same set in its own way.

<!-- 08-0172 -->
8. **Clouds yes; glow, neon and gloss only where the theme fits.**
   - Clouds are allowed: cloud shapes that group ideas, and hand-drawn decorative clouds in small doses.
   - Sketchbook theme (warm paper and ink): no gloss, no neon. No glow either.
   - Galaxy graph and night visuals: glow fits ("bigger waves of light, more like a nebula"). Neon stays out, even there.
   - No generic "AI gloss" look anywhere.

<!-- 08-0173 -->
**What my picks show**

<!-- 08-0174 -->
- **Realistic but hand-drawn pictures.** Icons feel drawn yet real (without a pen or hand in them), coloured-pencil texture, watercolour dots.

<!-- 08-0175 -->
&#91;image: Reference: diagrams that look interactive and human-made\]

<!-- 08-0176 -->
- **Tiny handwriting for tiny facts.** Small labels and keys in small handwriting.

<!-- 08-0177 -->
&#91;image: Reference: the font and the drawn arrows\]

<!-- 08-0178 -->
- **Familiar finding.** Folders that look like Mac or Windows.

<!-- 08-0179 -->
&#91;image: Reference: file finder like Mac or Windows folders\]

<!-- 08-0180 -->
- **Too much information is harmful; make it more like human.**

<!-- 08-0181 -->
**One family, different products**

<!-- 08-0182 -->
All screens share the same theme (paper, ink, palette, fonts, icons, corners), but each screen is its own kind of product with its own way of drawing.

<!-- 08-0183 -->
- **Mind map:** the most visual and artistic (illustrator, sketchnote).

<!-- 08-0184 -->
&#91;image: Reference: mind map A, the sketchnote poster\]

<!-- 08-0185 -->
- **Summary:** its own visual story (road, storyboard).

<!-- 08-0186 -->
- **Notes:** a hand-made reading page (paint boxes, quotes).

<!-- 08-0187 -->
&#91;image: Screen: Notes, notebook look\]

<!-- 08-0188 -->
- **Database:** focused on accuracy; a clean table, only a light touch of the theme.

<!-- 08-0189 -->
&#91;image: Screen: Database, ledger view\]

<!-- 08-0190 -->
- **Dashboard:** visual data: graphs, a map, numbers at a glance.

<!-- 08-0191 -->
&#91;image: Screen: Page dashboard, path layout\]

<!-- 08-0192 -->
- **Side panels:** their own product, modelled on the Cupertino Obsidian theme's side bar and categories, in our own version.

<!-- 08-0193 -->
&#91;image: Screen: Side bar, areas\]

<!-- 08-0194 -->
"The same pattern repeats in most places" is a fault: each tab must have its own character.

<!-- 08-0195 -->
**Art factor**

<!-- 08-0196 -->
Keep the theme; raise the art. For illustrations (banners, summary road, mind map art, galaxy graph, home banner):

<!-- 08-0197 -->
- **Refined edges:** clean ink outlines and a framed border, like a woodblock print.

<!-- 08-0198 -->
&#91;image: Reference: woodblock print, Liberty and Fuji with cherry blossom\]

<!-- 08-0199 -->
- **Organised story:** every element placed to lead the eye; the picture tells a story.

<!-- 08-0200 -->
&#91;image: Reference: Hokusai indigo wave banner (loved)\]

<!-- 08-0201 -->
- **Soft blends:** areas (sky and water, day and night) flow into each other gradually.

<!-- 08-0202 -->
&#91;image: Reference: sunset sea blend\]

<!-- 08-0203 -->
- **Ornamental curling clouds and rich detail,** but only in small doses; never a busy picture behind work ("too much distraction").

<!-- 08-0204 -->
&#91;image: Reference: art nouveau clouds and temple\]

<!-- 08-0205 -->
Pictures are decoration at the edges (banners, empty states, covers); reading and data areas stay calm.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › Not AI-made</sub>

<!-- 08-0206 -->
#### Not AI-made

<!-- 08-0207 -->
**What to avoid**

<!-- 08-0208 -->
- Inter or Roboto everywhere.

<!-- 08-0209 -->
- Purple-on-white gradients.

<!-- 08-0210 -->
- Glow and neon, except where the theme fits (see Sketchbook rule 8).

<!-- 08-0211 -->
- Glassy gloss on content.

<!-- 08-0212 -->
- Three identical feature cards.

<!-- 08-0213 -->
- Cookie-cutter layouts.

<!-- 08-0214 -->
- Flat empty backgrounds.

<!-- 08-0215 -->
- Placeholder text.

<!-- 08-0216 -->
**Instead**

<!-- 08-0217 -->
- Commit to one look.

<!-- 08-0218 -->
- Strong size and weight contrast.

<!-- 08-0219 -->
- Real content.

<!-- 08-0220 -->
- Many kinds of element, few of each.

<!-- 08-0221 -->
- "Fewer things at once, more useful."

<!-- 08-0222 -->
- Depth one tap away.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › Inspiration and references</sub>

<!-- 08-0239 -->
#### Inspiration and references

<!-- 08-0240 -->
**Likes:** editorial calm, Swiss minimalism, dark SaaS (the way Linear, Apple, Notion and Raycast do it), modular cards, soft organic corners. Loved apps: Notion, GoodNotes, Notability. The calm, even finish of Samsung One UI and Apple.

<!-- 08-0241 -->
**Rejections:** a bar that looks out of place; a control that does not show its purpose; previews that pop out too much or cover the result; empty previews; subtle changes you cannot see; a blurry reading bar; dull list rows; old icons in a new picture; the heavy, uneven, loud look of generic old Android; too many changes at once.

<!-- 08-0242 -->
References are for learning, never for copying.

<!-- 08-0243 -->
**Style references** (style only, colours from the theme):

<!-- 08-0244 -->
&#91;image: Reference: coloured number boxes with an icon, a big number and the change\]

<!-- 08-0245 -->
Modular cards: coloured boxes with an icon, a big number and the change.

<!-- 08-0246 -->
&#91;image: Reference: a full analytics page built from calm modular blocks\]

<!-- 08-0247 -->
A whole page of calm, modular blocks: lots of information, nothing messy.

<!-- 08-0248 -->
**Artists, not AI.** The pages "looked AI-made"; the look should be an artist's, "like a professional artist with a lot of creativity, maybe a doodle artist or a great theme artist".

<!-- 08-0249 -->
**Artists liked most** (strongest first):

<!-- 08-0250 -->
- Makayla Lewis and Eva-Lotta Lamm (Visual starter kit): "the most best ones".

<!-- 08-0251 -->
- Dear Data and Austin Kleon: "liked a lot".

<!-- 08-0252 -->
- Verbal to Visual: liked.

<!-- 08-0253 -->
- Brandy Agerbeck: the watercolour paint dots, "so realistic, but different and unique and pretty".

<!-- 08-0254 -->
What this means for the look: white or warm paper, black ink hand lettering, airy space (Eva-Lotta), bold colour and small characters (Makayla), colour as hand-drawn data marks with a legend (Dear Data), marker lists (Kleon), real watercolour dots as colour accents (Brandy).

<!-- 08-0255 -->
**Liked in other people's vaults and note pages:**

<!-- 08-0256 -->
1. A right side bar as a cockpit: a calendar on top, then tasks (Overdue, Due today, Due in the next two weeks).

<!-- 08-0257 -->
2. A small local graph at the top left, a round cluster of dots.

<!-- 08-0258 -->
3. A big real photo at the top of a page, the page's colours matching the photo.

<!-- 08-0259 -->
4. Graphs with big labelled dots and one accent colour for links.

<!-- 08-0260 -->
5. Clean bordered boxes for Projects, Areas, Resources, Archives: tinted fills, coloured borders, a one-line definition, numbered links.

<!-- 08-0261 -->
6. Coloured folder bars in the file tree (each top folder a soft colour band).

<!-- 08-0262 -->
7. Area cards with a picture on top, life-progress and task-progress bars.

<!-- 08-0263 -->
8. Handwritten-style study notes: title lettering, highlighter marks, small drawings, grid paper, pastel colours.

<!-- 08-0264 -->
9. Card views with cover images and ratings; canvases with pictures and arrows; sticky-note cards with handwriting.

<!-- 08-0265 -->
**Not liked:** a generated look, icon patterns that feel templated, mixed emoji.

<!-- 08-0266 -->
**Student Notebook (Vanilla):** "So clean and tidy and so beautiful and elegant. It could be used in a design principle for how to categorise things and make it really beautiful."

<!-- 08-0267 -->
**How references are used:** "These are references to learn from. Do not forget the old things we have decided on; I loved them too. These are what could be improved versions of them, so we can make the best design principle in one go, and then just repeat it again and again."

<!-- 08-0268 -->
**Top ten app lessons.** We take functions and interactions, never an app's art, icons or exact layout.

<!-- 08-0269 -->
1. **Kindle:** minimal chrome; the book comes first; settings live in one sheet inside the reader.

<!-- 08-0270 -->
2. **GoodNotes:** tool, then its options, then a detail card; the same everywhere.

<!-- 08-0271 -->
3. **Notion:** one data layer with many views; templates drive growth; avoid the blank page.

<!-- 08-0272 -->
4. **OneNote:** the binder structure (notebook, coloured section tabs, pages) is intuitive; avoid sync confusion with clear status text.

<!-- 08-0273 -->
5. **Word:** a heading tree beside the document is the best long-text navigation.

<!-- 08-0274 -->
6. **Anki:** power comes from filters; beginners suffer from jargon (suspend, bury, ease); use plain words.

<!-- 08-0275 -->
7. **Readwise:** highlights only matter if you see them again; the review loop makes them stick.

<!-- 08-0276 -->
8. **Sunsama, Todoist, TickTick:** a calm daily ritual beats a big dashboard; capture must be one step.

<!-- 08-0277 -->
9. **Toggl:** one big button, projects only; timers survive reloads.

<!-- 08-0278 -->
10. **Audible:** the sleep timer and the mini player earn their place; make them reachable everywhere.


<sub>From V3: Design › 2. Theme › 2. Theme › The Sketchbook look</sub>

<!-- 09-0003 -->
#### The Sketchbook look

<!-- 09-0004 -->
Final values live in the palette and token files; copy those, never retype colours.

<!-- 09-0005 -->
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

<!-- 09-0006 -->
**Lines, paint and paper**

<!-- 09-0007 -->
- Lines: ink (slightly wobbly) and clean only. No pencil line.

<!-- 09-0008 -->
- Paint: watercolour with few white specks; paint always covers the whole word or shape, never a thin line or a small dot behind it. Pencil colour may cover a whole note like a sticky note.

<!-- 09-0009 -->
- Paper: sketchbook cream; pencil paper is textured with fine grain.

<!-- 09-0010 -->
**Parts (drawing kit)**

<!-- 09-0011 -->
| Part | Chosen or liked |
| --- | --- |
| Title | icon on a big paint dot beside the title (loved); full paint behind the title; no thin one-line highlight |
| Boxes | ink box, pencil box (loved), colour outline (dashboards), container with a tab, pencil sticky note |
| Icons | Lucide, one meaning each; on a watercolour dot, pencil dot, or clean outline tile (dashboards); big drawn icon with paint; no pen or hand in pictures |
| Dividers, numbers | paint kit and pencil kit |
| Tags | handwritten; the database uses clear labels: icon + "Study page", coloured dot + "Active" |


<sub>From V3: Design › 3. App screens › 3. App screens</sub>

<!-- 10-0001 -->
#### 3. App screens

<!-- 10-0002 -->
The whole UI: layouts, components, wireframes and mock-ups.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame</sub>

<!-- 10-0003 -->
#### The frame

<!-- 10-0017 -->
&#91;image: Reference: top bar controls, Back and Forward or Undo and Redo\]

<!-- 10-0018 -->
Top bar controls. Decided: A, Undo and Redo at the top left, no Back and Forward. Later replaced by Undo and Redo per device (above).

<!-- 10-0024 -->
&#91;image: Reference: side list width 288 or 264\]

<!-- 10-0025 -->
Side list width. Decided: A, 288 ("a bit bigger, easier to tap").

<!-- 10-0026 -->
**The side bar look, learned from Cupertino**

<!-- 10-0027 -->
- Top-level folders are bold headers with a chevron; children are lighter and indented.

<!-- 10-0028 -->
- No file icons on note rows. Type icons only on things that are not notes, such as a .base table or a .canvas board.

<!-- 10-0029 -->
- Almost no colour (Cupertino tints the frame by only 2 %).

<!-- 10-0030 -->
- Archive rows are quiet.

<!-- 10-0031 -->
- Page tabs are a floating pill, centred.

<!-- 10-0032 -->
**Side bar references: what each one gives**

<!-- 10-0033 -->
&#91;image: Reference: side bar A, quiet list\]

<!-- 10-0034 -->
A, Quiet list (closest to Cupertino): the base, "the best one".

<!-- 10-0035 -->
&#91;image: Reference: side bar B, grouped cards\]

<!-- 10-0036 -->
B, Grouped cards: take its groups and the Today and Due now tiles ("loved here").

<!-- 10-0037 -->
&#91;image: Reference: side bar C, paper index\]

<!-- 10-0038 -->
C, Paper index: take the hand-drawn ink outline on the open item, and the bigger area text and images. The night iPad version is liked.

<!-- 10-0039 -->
**The final side bar (loved)**

<!-- 10-0040 -->
&#91;image: Screen: Side bar, final\]

<!-- 10-0041 -->
Final side bar: loved.

<!-- 10-0042 -->
&#91;image: Screen: Side bar, groups at the bottom and gear menu\]

<!-- 10-0043 -->
Groups at the bottom and the gear menu: loved.

<!-- 10-0044 -->
&#91;image: Screen: Side bar, Projects open\]

<!-- 10-0045 -->
Projects open: loved.

<!-- 10-0046 -->
&#91;image: Screen: Side bar, areas\]

<!-- 10-0047 -->
Side bar, areas.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Bars</sub>

<!-- 10-0077 -->
&#91;image: Reference: tool bar height 64 or 52\]

<!-- 10-0078 -->
Tool bar height. Decided: A, 64.

<!-- 10-0084 -->
&#91;image: Feature picture: Tool bar you can edit\]

<!-- 10-0085 -->
Tool bar you can edit.

<!-- 10-0103 -->
&#91;image: Picture: the fold in three steps, folded, bar open, folded again\]

<!-- 10-0104 -->
The whole flow: folded, tap the circle, bar open; scroll, tap the page or », folded again.

<!-- 10-0105 -->
&#91;image: Picture: step 1, folded, the circle in the bottom right corner, Day and Night\]

<!-- 10-0106 -->
Step 1, folded: the start state, Day and Night.

<!-- 10-0107 -->
&#91;image: Picture: step 2, tap the circle and the two-row bar opens\]

<!-- 10-0108 -->
Step 2, the bar open.

<!-- 10-0109 -->
Note: this picture shows the old up-arrow for ». The approved look is the [new fold arrow, under Action bar](#mwxbhhqr6gr.46619).

<!-- 10-0110 -->
&#91;image: Picture: step 3, scroll or tap the page and the bar folds\]

<!-- 10-0111 -->
Step 3, the bar folds by itself.

<!-- 10-0112 -->
&#91;image: Picture: which bottom corner holds the circle, right or left\]

<!-- 10-0113 -->
Circle corner. Decided: A, the right corner (the right thumb reaches it; most iPhone apps put a round button there).

<!-- 10-0125 -->
&#91;image: Close-up: the six-dot grip and the pin at the top of the Action bar\]

<!-- 10-0126 -->
Close-up: the six-dot grip (drag) and the pin (keeps the bar in one place).

<!-- 10-0127 -->
&#91;image: Close-up: Undo, ⋯ and the » fold arrow on the bar\]

<!-- 10-0128 -->
Close-up: » (callout 6, drawn here as a double up-arrow) folds the bar into a circle.

<!-- 10-0129 -->
&#91;image: The fold arrow: sideways and bigger, Day and Night\]

<!-- 10-0130 -->
Update: the » fold arrow points sideways and is drawn bigger, so people understand it better. Older pictures still show it as a small up-arrow.

<!-- 10-0131 -->
&#91;image: Close-up: the bar folded into a small circle\]

<!-- 10-0132 -->
Close-up: the folded circle; a tap opens the bar again, and holding it moves it.

<!-- 10-0147 -->
&#91;image: Screenshot: the four dock zones while dragging the bar\]

<!-- 10-0148 -->
The four dock zones inside the page column, shown while dragging.

<!-- 10-0149 -->
&#91;image: Screenshot: bar docked on the right, upright, with the grip and the pin\]

<!-- 10-0150 -->
Docked on the right: the bar stands upright in the gap beside the page, with the six-dot grip and the pin at the top.

<!-- 10-0151 -->
&#91;image: Screenshot: bar docked at the bottom\]

<!-- 10-0152 -->
Docked at the bottom.

<!-- 10-0153 -->
&#91;image: Screenshot: pinned bar with nothing selected\]

<!-- 10-0154 -->
Pinned, with nothing selected (older look with ⋯ and ✕; now the pinned bar stays open, and » folds it into a circle).

<!-- 10-0181 -->
**GoodNotes references (a loved app: learn, never copy)**

<!-- 10-0182 -->
&#91;image: Reference: GoodNotes bar, default state\]

<!-- 10-0183 -->
The bar in its default state.

<!-- 10-0184 -->
&#91;image: Reference: GoodNotes More menu open\]

<!-- 10-0185 -->
The More menu opening from the bar.

<!-- 10-0186 -->
&#91;image: Reference: GoodNotes lasso selection of text\]

<!-- 10-0187 -->
Lasso selection of text and the bar that follows it.

<!-- 10-0188 -->
&#91;image: Reference: GoodNotes bar with a mixed selection\]

<!-- 10-0189 -->
The bar for a mixed selection. GoodNotes has a pin on its bar and no Edit button; ours has both.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › More, sheets, dialogs and menus</sub>

<!-- 10-0200 -->
&#91;image: Reference: More first and dots last, or one control\]

<!-- 10-0201 -->
More and the three dots. Decided: B plus an arrow, one control, last ("cleaner like this").

<!-- 10-0207 -->
&#91;image: Reference: where the check and cross sit on sheets\]

<!-- 10-0208 -->
Check and cross on sheets. Decided: A, ✕ top left, ✓ top right.

<!-- 10-0209 -->
&#91;image: Reference: More sheet width 440 or 376\]

<!-- 10-0210 -->
Sheet width. Decided: B, 376 ("the smaller the better here").

<!-- 10-0211 -->
&#91;image: Screen: Home, + View sheet\]

<!-- 10-0212 -->
The "+ View" sheet: loved.

<!-- 10-0213 -->
&#91;image: Screen: Calendar, add session sheet\]

<!-- 10-0214 -->
The "+ Add session" sheet: loved.

<!-- 10-0227 -->
&#91;image: Screen: Home, where this comes from pop-up\]

<!-- 10-0228 -->
The "Where this comes from" pop-up: loved.

<!-- 10-0229 -->
&#91;image: Screen: Database, columns pop-over\]

<!-- 10-0230 -->
Study columns and the Columns switches: loved.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Toasts and messages</sub>

<!-- 10-0243 -->
&#91;image: Reference: toast as a pill at the bottom centre or a box at the bottom right\]

<!-- 10-0244 -->
Toasts. Decided: a pill, but at the bottom right on every device, with ✕ and Undo.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Sizes</sub>

<!-- 10-0255 -->
&#91;embedded content: Layers · a menu inside a dialog\]

<!-- 10-0256 -->
Layers: a menu opened inside a dialog sits on top, so every choice can be seen.

<!-- 10-0257 -->
&#91;image: Screen: Home, where this comes from pop-up\]

<!-- 10-0258 -->
Layers: the "Where this comes from" pop-up sits above the page, and the page behind it stays still.

<!-- 10-0259 -->
&#91;image: Screen: Database, columns pop-over\]

<!-- 10-0260 -->
Layers: the Columns pop-over sits above the table it changes.

<!-- 10-0261 -->
&#91;image: Reference: side list width 288 or 264\]

<!-- 10-0262 -->
Side bar width: 288 ("a bit bigger, easier to tap").

<!-- 10-0263 -->
&#91;image: Reference: tool bar height 64 or 52\]

<!-- 10-0264 -->
Tool bar height: 64.

<!-- 10-0265 -->
&#91;image: Reference: More sheet width 440 or 376\]

<!-- 10-0266 -->
Sheet width: 376 ("the smaller the better here").


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Customising: one pattern everywhere</sub>

<!-- 10-0269 -->
&#91;image: Reference: our approved selection bar with presets\]

<!-- 10-0270 -->
Our own approved picture: a selection bar with presets.

<!-- 10-0271 -->
&#91;image: Reference: GoodNotes style presets\]

<!-- 10-0272 -->
GoodNotes style presets: the calm Beginner model.

<!-- 10-0273 -->
&#91;image: Reference: GoodNotes advanced style options\]

<!-- 10-0274 -->
GoodNotes advanced style: everything one tap deeper.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Devices and Obsidian</sub>

<!-- 10-0287 -->
&#91;image: Picture: the fold in three steps, folded, bar open, folded again\]

<!-- 10-0288 -->
iPhone in Obsidian: our bar folds and opens; dashed grey marks Obsidian's own parts, which stay as they are.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Tools and menus</sub>

<!-- 10-0307 -->
**Patterns taken from inspiration apps** (the tool bar patterns are under Bars)

<!-- 10-0308 -->
- **Ink:** separate scale and rotate handles (not combined); hold at the end of a stroke to snap to a perfect shape; layers with eye, lock and rename, shown as a small stack icon with a count; the eraser shows a circle at the chosen size.

<!-- 10-0309 -->
- **Spaces and search:** fixed tabs with one search always at the top; names get two lines, not an ellipsis; always show a breadcrumb; search results grouped by space with a snippet; a "Linked from" list.

<!-- 10-0310 -->
- **Library and reader:** a cover gallery with a progress bar and a "Continue" button; one "Aa" sheet (Font, Layout, Themes, More) inside the reader only; Page Flip (peek ahead with a slider and "back to where I was"); time left in chapter and book; a highlight pop-up with colours first, then Note, Copy, Look up, Pin; "Original page / Reflowed" switch for PDFs.

<!-- 10-0311 -->
- **Review:** a deck is a saved filter; every deck card shows three small numbers (New, Learning, Due); one plain "Pause" instead of suspend and bury; four answer buttons with the next interval printed on each; a "N cards match" preview; a "Review 10 now" button; streaks without nagging notifications.

<!-- 10-0312 -->
- **Home:** an optional morning "plan the day" and evening "shut down", one screen each; Top 3 as big tickable lines with "2 of 3"; quick add with plain-word dates; a manual drag-in Eisenhower matrix; a running-timer chip visible everywhere; habits as a 7-day strip, no heavy chart; overdue carried over calmly with "Plan again", never a red shame list; one scroll, big cards, empty sections hidden.

<!-- 10-0313 -->
- **Read aloud:** a mini player pill (title, play/pause, stop) above the tab bar in every space; speed chips; a sleep timer (minutes or end of chapter); "Read from here"; the sentence being read is highlighted.

<!-- 10-0314 -->
- **Views:** a small segmented view switcher, remembered per tab; "Duplicate view" and "Reset to default"; start with 3 starter templates, the rest behind "More".


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Screen feedback</sub>

<!-- 10-0315 -->
#### Screen feedback

<!-- 10-0316 -->
My verdict on the first screens: "more than what I could expect".

<!-- 10-0317 -->
- **Different dashboards for different things:** the review, the notebook, the library and the study page each need their own dashboard and their own database. "Learn from our Learning Notes app, we discussed a lot there."

<!-- 10-0318 -->
- **Study-page dashboard:** the blocks layout is loved. History covers all time with a Day / Week / Month / Year filter (default: all), not just the next 7 days. Confidence becomes a "how much did I like it" star rating, to pick favourites later.

<!-- 10-0319 -->
- **Classic views:** keep the idea, but make it universal through the view feature: anyone who wants something different adds their own view.

<!-- 10-0320 -->
- **Notes:** the notebook look loved "very, very much"; card types loved. Editing must follow the design principle and the tool bar we designed (old frames, tools, purpose). Reading mode must keep every discussed function (notes, pages, links).

<!-- 10-0321 -->
- **Database:** everything loved (classic, ledger, index, grouped, columns, views, kanban, peek, group progress). PC proportions match the iPad.

<!-- 10-0322 -->
- **Review:** the index card and the whole session loved. The classic tab is a simpler database-like view so questions and answers are easy to sort and see; blurred answers and the partition liked. Stats should be more informative, more information shown more simply.

<!-- 10-0323 -->
- **Review side bar:** I hide it with a toggle if I want; never hidden automatically.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › My words by area</sub>

<!-- 10-0331 -->
- **Paper look:** "B Calm edge".

<!-- 10-0332 -->
- **Disliked:** too computerised samples; cluttered; not made with the app's own tools; blurry bars; buttons that hide their purpose; previews covering the result; invisible small changes; dull rows; too many changes at once; grey paper shadows.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Screen looks and patterns</sub>

<!-- 10-0350 -->
#### Screen looks and patterns

<!-- 10-0351 -->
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

<!-- 10-0355 -->
- No picture, no build: every new screen part is drawn and approved before it is built.

<!-- 10-0356 -->
**Screen references** (ideas only; colours come from the theme)

<!-- 10-0357 -->
&#91;image: Reference: tile dashboard with equal boxes and a search line\]

<!-- 10-0358 -->
Tile dashboard: equal boxes in neat rows, each with a title; a search line "Ask a question about your notes"; my graph instead of maps. (Home itself is not this grid; only the galaxy graph idea is taken.)

<!-- 10-0359 -->
&#91;image: Reference: table grouped by status\]

<!-- 10-0360 -->
Database grouped by status: very well sorted; Priority and Category as coloured labels; photos small in the row; long notes cut short with "…".

<!-- 10-0361 -->
&#91;image: Reference: view tabs and hours worked\]

<!-- 10-0362 -->
One table, many views switched with tabs; Hours worked and Hours worked total; a "Lateness" column with a red dot.

<!-- 10-0363 -->
&#91;image: Reference: Pomodoro timer with boxes around it\]

<!-- 10-0364 -->
Pomodoro: everything except the tree. Timer in the middle, boxes on both sides; big numbers with short labels; the mode bar shows the round.

<!-- 10-0365 -->
&#91;image: Reference: Pomodoro statistics boxes and chart\]

<!-- 10-0366 -->
Pomodoro stats: 4 boxes in a row (total focus time, sessions, average session, streak) and the Pomodoros-per-day chart.

<!-- 10-0367 -->
&#91;image: Reference: project summary with big numbers and small charts\]

<!-- 10-0368 -->
Projects summary: 4 boxes with an icon, a big number and a label; 3 small charts under them.

<!-- 10-0369 -->
&#91;image: Reference: project cards with cover photos\]

<!-- 10-0370 -->
Project cards: cover photos make the page feel alive; clear order on each card (name, dates and category, progress, tasks left, days to deadline).


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Screen pictures</sub>

<!-- 10-0459 -->
#### Screen pictures

<!-- 10-0460 -->
Screens drawn in the Sketchbook look, PC by day; my feedback on them is under Screen feedback. Each screen also has iPad and Night versions.

<!-- 10-0461 -->
&#91;image: Screen: Calendar, month view\]

<!-- 10-0462 -->
Calendar, month view.

<!-- 10-0463 -->
&#91;image: Screen: Page dashboard, path layout\]

<!-- 10-0464 -->
Page dashboard, path layout.

<!-- 10-0465 -->
&#91;image: Screen: Database, ledger view\]

<!-- 10-0466 -->
Database, ledger view (Ongoing).

<!-- 10-0467 -->
&#91;image: Screen: Home, grouped cards\]

<!-- 10-0468 -->
Home, grouped cards.

<!-- 10-0469 -->
&#91;image: Screen: Library, shelf\]

<!-- 10-0470 -->
Library, shelf. Liked: "I liked all of them. They look beautiful."

<!-- 10-0471 -->
&#91;image: Screen: Notebook front page, book\]

<!-- 10-0472 -->
Notebook front page, book look. Liked.

<!-- 10-0473 -->
&#91;image: Screen: Notes, notebook look\]

<!-- 10-0474 -->
Notes, notebook look.

<!-- 10-0475 -->
&#91;image: Screen: Pomodoro, focus\]

<!-- 10-0476 -->
Pomodoro, focus.

<!-- 10-0477 -->
&#91;image: Screen: Projects, Ongoing\]

<!-- 10-0478 -->
Projects, Ongoing. Liked.

<!-- 10-0479 -->
&#91;image: Screen: Review session\]

<!-- 10-0480 -->
Review session.

<!-- 10-0481 -->
&#91;image: Screen: Settings, Appearance\]

<!-- 10-0482 -->
Settings, Appearance. Liked.

<!-- 10-0483 -->
&#91;image: Screen: Side bar, areas\]

<!-- 10-0484 -->
Side bar, areas.

<!-- 10-0485 -->
**Feature pictures from the Obsidian build** (approved)

<!-- 10-0486 -->
&#91;image: Feature picture: iPhone look\]

<!-- 10-0487 -->
iPhone look (approved with changes).

<!-- 10-0488 -->
&#91;image: Feature picture: iPhone look: the choices\]

<!-- 10-0489 -->
iPhone look: the choices.

<!-- 10-0490 -->
&#91;image: Feature picture: iPhone look: the drawer\]

<!-- 10-0491 -->
iPhone look: the drawer.

<!-- 10-0492 -->
&#91;image: Feature picture: iPhone look: what was learned from the old app\]

<!-- 10-0493 -->
iPhone look: what was learned from the old app.

<!-- 10-0494 -->
&#91;image: Feature picture: Old app's phone edit bar (reference)\]

<!-- 10-0495 -->
Old app's phone edit bar (reference).

<!-- 10-0496 -->
&#91;image: Feature picture: iPhone look: what stays Obsidian's\]

<!-- 10-0497 -->
iPhone look: what stays Obsidian's.

<!-- 10-0498 -->
&#91;image: Feature picture: Bin keeps deleted items 30 days\]

<!-- 10-0499 -->
Bin keeps deleted items 30 days.

<!-- 10-0500 -->
&#91;image: Feature picture: See a backup before you restore\]

<!-- 10-0501 -->
See a backup before you restore.

<!-- 10-0502 -->
&#91;image: Feature picture: Search filters and tag list\]

<!-- 10-0503 -->
Search filters and tag list.

<!-- 10-0504 -->
&#91;image: Feature picture: Space check before a backup\]

<!-- 10-0505 -->
Space check before a backup.

<!-- 10-0506 -->
&#91;image: Feature picture: Tool bar you can edit\]

<!-- 10-0507 -->
Tool bar you can edit.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › More screen pictures I loved</sub>

<!-- 10-0508 -->
#### More screen pictures I loved

<!-- 10-0509 -->
Only Sketchbook screens I gave a heart to, with my note where I wrote one. Rejected looks and test screenshots are left out.

<!-- 10-0510 -->
**Calendar**

<!-- 10-0511 -->
&#91;image: Screen: Calendar, week planner\]

<!-- 10-0512 -->
Week planner: loved.

<!-- 10-0513 -->
&#91;image: Screen: Calendar, year heat grid\]

<!-- 10-0514 -->
Year heat grid: loved.

<!-- 10-0515 -->
&#91;image: Screen: Calendar, day view\]

<!-- 10-0516 -->
Day view: hearted, but "too cluttered; redesign it to suit the purpose, not too cluttered, following our design principles".

<!-- 10-0517 -->
&#91;image: Screen: Calendar, add session sheet\]

<!-- 10-0518 -->
The "+ Add session" sheet: loved.

<!-- 10-0519 -->
**Page dashboard**

<!-- 10-0520 -->
&#91;image: Screen: Review dashboard, blocks\]

<!-- 10-0521 -->
Review dashboard in the Blocks look: loved ("I loved each and every one in the whole tab").

<!-- 10-0522 -->
&#91;image: Screen: Page dashboard, classic as a fact sheet\]

<!-- 10-0523 -->
Classic as a fact sheet: loved; keep it, but make it universally usable through views.

<!-- 10-0524 -->
**Database**

<!-- 10-0525 -->
&#91;image: Screen: Database, index look\]

<!-- 10-0526 -->
Index look: loved ("I loved every other theme here").

<!-- 10-0527 -->
&#91;image: Screen: Database, kanban\]

<!-- 10-0528 -->
Kanban view: loved.

<!-- 10-0529 -->
&#91;image: Screen: Database, side peek at night\]

<!-- 10-0530 -->
Side peek (new idea): loved.

<!-- 10-0531 -->
&#91;image: Screen: Database, columns pop-over\]

<!-- 10-0532 -->
Study columns and the Columns switches: loved.

<!-- 10-0533 -->
&#91;image: Screen: Database switcher\]

<!-- 10-0534 -->
View tabs and the database switcher: loved.

<!-- 10-0535 -->
**Home**

<!-- 10-0536 -->
&#91;image: Screen: Home, week\]

<!-- 10-0537 -->
Home on Week: loved.

<!-- 10-0538 -->
&#91;image: Screen: Home, where this comes from pop-up\]

<!-- 10-0539 -->
"Where this comes from" pop-up: loved.

<!-- 10-0540 -->
&#91;image: Screen: Home, + View sheet\]

<!-- 10-0541 -->
The "+ View" sheet: loved.

<!-- 10-0542 -->
&#91;image: Screen: Home, grouped, night\]

<!-- 10-0543 -->
Grouped Home by night (wave banner, one time-range bar, Today group, learning donut, vault map with 3 doors, galaxy at the bottom): all loved.

<!-- 10-0544 -->
**Notes**

<!-- 10-0545 -->
&#91;image: Screen: Notes, card types\]

<!-- 10-0546 -->
Card types, one icon and one soft colour each: "Loved everything!"

<!-- 10-0547 -->
&#91;image: Screen: Notes, empty new page\]

<!-- 10-0548 -->
Empty new page: loved.

<!-- 10-0549 -->
&#91;image: Screen: Notes while editing\]

<!-- 10-0550 -->
Notes while editing: hearted, but "not following the design principle": it misses the tool bar we spent so long perfecting; look at the old frames for the tools, purpose and functions.

<!-- 10-0551 -->
**Focus (Pomodoro)**

<!-- 10-0552 -->
&#91;image: Screen: Focus, running\]

<!-- 10-0553 -->
Running state: loved.

<!-- 10-0554 -->
&#91;image: Screen: Focus, mini floating timer\]

<!-- 10-0555 -->
Mini floating timer on another screen: loved.

<!-- 10-0556 -->
&#91;image: Screen: Focus card on Home\]

<!-- 10-0557 -->
Home Focus card: loved.

<!-- 10-0558 -->
&#91;image: Screen: Focus stats, month\]

<!-- 10-0559 -->
Stat tiles, bars, progress grid and "where the time went": loved.

<!-- 10-0560 -->
**Review**

<!-- 10-0561 -->
&#91;image: Screen: Review tab, index card view\]

<!-- 10-0562 -->
Index card view of the Review tab (new): loved.

<!-- 10-0563 -->
&#91;image: Screen: Review session, question side\]

<!-- 10-0564 -->
Session, question side: loved.

<!-- 10-0565 -->
&#91;image: Screen: Review session, answer side and ratings\]

<!-- 10-0566 -->
Session, answer side and ratings: loved.

<!-- 10-0567 -->
&#91;image: Screen: Review decks\]

<!-- 10-0568 -->
Decks: loved.

<!-- 10-0569 -->
&#91;image: Screen: Review browse and card editor\]

<!-- 10-0570 -->
Browse and card editor: loved.

<!-- 10-0571 -->
&#91;image: Screen: Review study log\]

<!-- 10-0572 -->
Study log (new stats): loved.

<!-- 10-0573 -->
&#91;image: Screen: Review card faces and types\]

<!-- 10-0574 -->
Card faces and card types: loved.

<!-- 10-0575 -->
**Side bar (final)**

<!-- 10-0576 -->
&#91;image: Screen: Side bar, final\]

<!-- 10-0577 -->
Final side bar: loved.

<!-- 10-0578 -->
&#91;image: Screen: Side bar, groups at the bottom and gear menu\]

<!-- 10-0579 -->
Groups at the bottom and the gear menu: loved.

<!-- 10-0580 -->
&#91;image: Screen: Side bar, Projects open\]

<!-- 10-0581 -->
Projects open: loved.


<sub>From V3: Design › 4. Visuals › 4. Visuals › How the AI picks a diagram › Galaxy graph</sub>

<!-- 11-0056 -->
#### Galaxy graph

<!-- 11-0057 -->
- None of the three background pictures won: the wave looked great at night but did not match the day art; the knowledge-graph picture was too loud and distracting.

<!-- 11-0058 -->
- The real wish: the graph itself looks like a galaxy: nodes as soft star lights instead of plain dots and lines, so the big view looks like a galaxy. It grows with the vault.

<!-- 11-0059 -->
- Day and night must match.

<!-- 11-0060 -->
&#91;image: Reference: graph with the wave picture behind it, night\]

<!-- 11-0061 -->
Wave behind the graph, night: "looks great for night".

<!-- 11-0062 -->
&#91;image: Reference: graph with the wave picture behind it, day\]

<!-- 11-0063 -->
Wave by day: too different from the night art, no uniformity.

<!-- 11-0064 -->
&#91;image: Reference: knowledge-graph picture behind the graph\]

<!-- 11-0065 -->
Knowledge-graph picture: too loud, distracts focus; colour and art good but needs improvement.

<!-- 11-0066 -->
**What the wish became: the galaxy of notes**

<!-- 11-0067 -->
&#91;image: Reference: galaxy of notes at night\]

<!-- 11-0068 -->
Galaxy of notes, night: nodes as soft star lights, areas as galaxies, it grows with the vault.

<!-- 11-0069 -->
&#91;image: Reference: galaxy of notes by day\]

<!-- 11-0070 -->
The same galaxy by day, matching the night.

<!-- 11-0071 -->
&#91;image: Reference: galaxy panels on Home\]

<!-- 11-0072 -->
Galaxy panels at the bottom of Home ("Your sky"), night and day.

<!-- 11-0073 -->
**The full direction**

<!-- 11-0074 -->
- Liked from references: Places & Spaces science maps ("pretty in totality, broader perspective lines, very artistic, depth-like but very organised from afar"); 3D bloom brightness; Cosmograph diagrams ("mesmerising").

<!-- 11-0075 -->
- Wish: "more of a galaxy, bigger flow, bigger waves of light, more like a nebula"; lines and lights thicker.

<!-- 11-0076 -->
- My own references: thousands of crisp tiny points with hair-thin links; the Orion nebula (vivid, sharp stars on rich cloud); small galaxies linked by thin crisp orbit lines; aurora curtains; bands of light waves. Stars look like real dots, as in Milky Way photos. (These pictures are under Reference pictures, all in one place.)

<!-- 11-0077 -->
- Never blurry. Linked galaxies plus fine light lines, arranged in one circle (from far, one round disc); Home panels circular too.

<!-- 11-0078 -->
- The edge is a free flow made by the spiral itself, never a drawn circle or hard border.

<!-- 11-0079 -->
- No fake stars: the galaxy grows as my system grows, simpler at first.

<!-- 11-0080 -->
**The galaxy as built**

<!-- 11-0081 -->
- Stars are crisp pinpoints with only a tiny halo; the most-linked notes get thin diffraction spikes. Nebulae are fine filament lines over a faint cloud.

<!-- 11-0082 -->
- At night the light is drawn as glowing light; by day the same field becomes a watercolour wash, like an old star atlas.

<!-- 11-0083 -->
- Links are a soft band with a fine bright core, bundled into "waves of light".

<!-- 11-0084 -->
- Motion is only a slow sway and twinkle, fully still under reduced motion.


<sub>From V3: Design › 4. Visuals › 4. Visuals › How the AI picks a diagram › Banners and illustrations</sub>

<!-- 11-0085 -->
#### Banners and illustrations

<!-- 11-0086 -->
- **Hokusai indigo wave banner: loved.** "Concept and theme is solid"; the clouds should be more artistic.

<!-- 11-0087 -->
- **Sakura pixel banner: no.** "Too pixelated, I like art kind of style."

<!-- 11-0088 -->
- Illustrations follow the art factor (Part 1, The Sketchbook way): woodblock-style edges, an organised story, soft blends, ornament in small doses, only at the edges.

<!-- 11-0089 -->
&#91;image: Reference: Hokusai indigo wave banner (loved)\]

<!-- 11-0090 -->
Hokusai indigo wave banner: loved; make the clouds more artistic.

<!-- 11-0091 -->
&#91;image: Reference: sakura pixel sunset banner\]

<!-- 11-0092 -->
Sakura pixel banner: rejected, too pixelated.

<!-- 11-0093 -->
**Moving banners:** subtle, calm and looping; small sways of 3 to 5 seconds; nothing fast. (The sakura banner itself was rejected; this motion rule stands.)


<sub>From V3: Design › 4. Visuals › 4. Visuals › How the AI picks a diagram › Illustration style: coloured pencil storybook</sub>

<!-- 11-0094 -->
#### Illustration style: coloured pencil storybook

<!-- 11-0095 -->
- Hand-drawn in coloured pencil and crayon, with visible sketchy strokes.

<!-- 11-0096 -->
- Soft pastel colours: grassy greens, sky blues, warm browns.

<!-- 11-0097 -->
- Thin, slightly wobbly dark outlines; flat, simple shading.

<!-- 11-0098 -->
- A plain off-white background.

<!-- 11-0099 -->
- Cute storybook style: simple shapes, and a cartoon character with a big head and expressive eyes.

<!-- 11-0100 -->
- Hand-lettered labels in bold capitals, with little arrows pointing to things.

<!-- 11-0101 -->
Reference picture (by poteto; style only, learn from it, never copy):

<!-- 11-0102 -->
&#91;image: Reference: coloured pencil storybook style, two castles across a river with hand-lettered labels and arrows, a big-headed character in the middle\]


<sub>From V3: Design › 4. Visuals › 4. Visuals › How the AI picks a diagram › Summary page</sub>

<!-- 11-0103 -->
#### Summary page

<!-- 11-0104 -->
No repeated "in one picture" title. Four equal boxes good; the bigger box with a pencil outline good; storyboard frames good; journey road: icons loved, the path needs work.

<!-- 11-0105 -->
**The journey path:** the path itself tells the story of growth, one stop per stage, with an icon at each stop. It can be used for any journey (learning a subject, a project, the café).

<!-- 11-0106 -->
- Past stages are drawn as done, the current stage is highlighted, and future stages are lighter or dotted because they are still ahead.

<!-- 11-0107 -->
- Example, my app-building journey: I started by just using Claude to make an app; then I learned to write documents and use Claude with guidelines and principles; now I am moving to skills; in future maybe agents, or bots managing other bots.

<!-- 11-0108 -->
**How the journey path looks**

<!-- 11-0109 -->
- **Layout:** stops alternate left and right with even gaps; each label sits on the side away from the road, so no two stops look merged. Stops are numbered and read top to bottom.

<!-- 11-0110 -->
- **The road:** one smooth road with clean ink edges (ink #141c2b) and a soft blue wash inside (#dae7f3). A dashed centre line in the palette's gold (#c8963e) runs along the part already walked. The part still ahead is the same road, faded, with a faint grey dashed centre line.

<!-- 11-0111 -->
- **Stops:** done stops have a gold ring and a small gold tick; the current stop uses the screen's one bold fill (#1f3d6b) with a soft blue halo, and its key line "I am here now" gets the yellow highlight; stops ahead are faded.

<!-- 11-0112 -->
- **Icons:** one clean thin-line icon set, the same stroke on every icon (for example chat bubble, document, stacked layers, robot); never rough home-drawn shapes.

<!-- 11-0113 -->
- **Never:** broken or hatched road edges, a white strip down the middle, green for done stops, or a cloud with no reason to be there.

<!-- 11-0114 -->
- **No overlaps:** the road stops just short of each stop with a small paper gap, so no stop sits on top of the road. The current stop's glow is a thin ring around it, never a filled disc over the road.

<!-- 11-0115 -->
- **Lettering:** a big hand-lettered title, then big stop names, then detail lines; detail text is a dark ink (#2B3445 by day) at a readable size, never pale or blurry.

<!-- 11-0116 -->
- **Colour and impact:** each stop takes an area colour from the palette with a matching soft tint behind its icon and a small rounded tag (for example "Beginning" purple #5f4a96, "Levelled up" blue #1d65a0, "Next goal" red #a8433a); the icon takes the stop's colour. Done stops keep their gold ring and tick on top. A gold progress bar under the title shows how far along the journey is ("2 of 4 done").

<!-- 11-0117 -->
- **Icons:** large (about two thirds of the stop) and exactly centred in their circle.

<!-- 11-0118 -->
- **Two colours per stop:** the stop name is written in the stop's colour, and its note in a second colour that suits it, never the same one (by day: purple name with gold-brown note, blue with terracotta, navy with teal, red with blue; at night the lighter versions of the same pairs).

<!-- 11-0119 -->
- **Crisp marker notes:** each note sits on a sharp, slightly hand-cut marker strip in the note colour's soft tint, with bold text; never soft, blurry crayon swipes.

<!-- 11-0120 -->
- **Centred heading:** the title, subtitle and progress bar are centred, so the drawing looks balanced on a phone.

<!-- 11-0121 -->
- **Text never over the drawing:** every label, tag and note keeps clear space from the road and the stops (about 20 px). If a label would touch the road, move the label or reshape the road. Check every stop, including where the road leaves a stop and where it arrives (the notes and tag of a right-hand stop sit above the road that leaves it).

<!-- 11-0122 -->
- **Both themes:** the same drawing works by day and at night on the charcoal Night paper, with the Night palette's colours.

<!-- 11-0123 -->
&#91;image: Approved journey path: my app-building journey, Day (left) and Night on charcoal (right)\]

<!-- 11-0124 -->
Approved journey path, Day and Night: smooth inked road with gold dashes, gold done stops, two colours per stop, crisp marker notes, centred heading, large centred icons, no text over the drawing.


<sub>From V3: Design › 5. Versions and approved mock-ups › 5. Versions</sub>

<!-- 12-0001 -->
#### 5. Versions

<!-- 12-0002 -->
One fixed piece of content is redrawn in every version, so each new diagram skill can be judged side by side against the last.


<sub>From V3: Design › 5. Versions and approved mock-ups › 5. Versions › How the version test works</sub>

<!-- 12-0003 -->
#### How the version test works

<!-- 12-0004 -->
- **Fixed test subject:** Anthropic's guide on how to make a skill ([Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)). It stays the same in every version.

<!-- 12-0005 -->
- **Each version** redraws that same content, using whatever diagram skills we have added by then.

<!-- 12-0006 -->
- **Each version records:** the diagram, how the content was turned into it, what we used, the style choices, and my verdict.

<!-- 12-0007 -->
- **Compare** versions side by side to judge whether a skill made the picture better and more to our liking.


<sub>From V3: Design › 5. Versions and approved mock-ups › 5. Versions › How the version test works › How we got here</sub>

<!-- 12-0008 -->
#### How we got here

<!-- 12-0009 -->
1. Asked what "graph engineering" is; three meanings came up (knowledge graphs, AI agent workflows, graph databases).

<!-- 12-0010 -->
2. Looked at pictures of each; my YouTube slide matched AI agent workflows.

<!-- 12-0011 -->
3. Lesson from the slide: draw the steps first, so weak steps become visible and can be fixed.

<!-- 12-0012 -->
4. Tried examples from our app: mind map (too complex), note to flashcard (no loop), flashcard review (had a guessing step that rarely applies).

<!-- 12-0013 -->
5. Settled on making a skill in Claude Code: it has a real loop and its source is fixed, so it works as a test subject.

<!-- 12-0014 -->
6. Drew it, checked it, showed me, added it here.


<sub>From V3: Design › 5. Versions and approved mock-ups › 5. Versions › How the version test works › Working rules</sub>

<!-- 12-0015 -->
#### Working rules

<!-- 12-0016 -->
These hold only for this version test, not for the rest of the design work.

<!-- 12-0017 -->
- Only this doc is changed; nothing else in the project.

<!-- 12-0018 -->
- No word limit here: note everything, to split into several skills later.

<!-- 12-0019 -->
- Same test subject every version; only the diagram method changes.


<sub>From V3: Design › 5. Versions and approved mock-ups › 5. Versions › How the version test works › Version 1: baseline, no diagram skill</sub>

<!-- 12-0020 -->
#### Version 1: baseline, no diagram skill

<!-- 12-0021 -->
**Diagram**

<!-- 12-0022 -->
&#91;image: How to make a skill in Claude Code, drawn as a graph: try the task without a skill, note where Claude struggles, write 3 tests, write SKILL.md, run the tests, all pass? then use it; failures and new problems loop back to SKILL.md\]

<!-- 12-0023 -->
The yellow "no" line is the test-and-fix loop; the bottom line is the real-use loop.

<!-- 12-0024 -->
**How the context became the diagram**

<!-- 12-0025 -->
1. **Gather the context.** Collect the source: our conversation plus Anthropic's guide.

<!-- 12-0026 -->
2. **Find the shape.** Decide what kind of thing it is: a straight list, a loop, a branch or a hierarchy. Making a skill is a sequence with one decision and two loops.

<!-- 12-0027 -->
3. **Cut it into steps.** One box per step: a bold action name ("Write 3 tests") plus at most one short line of detail.

<!-- 12-0028 -->
4. **Draw the connections.** Arrows show order. The decision gets labelled exits ("yes", "no"). Each loop gets a line saying why it loops back.

<!-- 12-0029 -->
5. **Lay it out for reading.** Left to right, then wrap to the next row. The main path stays straight; loops run around the outside so no lines cross.

<!-- 12-0030 -->
6. **Use colour for meaning.** Blue = start, purple = the key step, yellow = the decision, green = the end. Everything else stays black.

<!-- 12-0031 -->
7. **Cut words.** The diagram holds only names and short labels; the full explanation stays in the text beside it.

<!-- 12-0032 -->
8. **Check it.** Render it, look at it, fix overlaps, then show it to me before adding it here.

<!-- 12-0033 -->
**What we used**

<!-- 12-0034 -->
- **Idea:** a YouTube slide, "Make it draw the graph, from input to output".

<!-- 12-0035 -->
- **Content:** Anthropic's skill authoring guide.

<!-- 12-0036 -->
- **Tools:** a hand-written SVG image, checked by rendering it in a browser. No diagram skill yet, which makes this the baseline.

<!-- 12-0037 -->
**How to recreate it**

<!-- 12-0038 -->
Paste this prompt, with the next diagram skill loaded:

<!-- 12-0039 -->
> Read Anthropic's skill authoring best practices. Turn "how to make a skill" into one diagram. Find its shape first, one box per step, labelled arrows, loops routed around the outside, colour only for meaning, short labels only. Render and check it before showing me. Then tell me how you turned the content into the diagram.

<!-- 12-0040 -->
**Verdict**

<!-- 12-0041 -->
- [ ] My rating of Version 1 and what I would change: open.


<sub>From V3: Design › 5. Versions and approved mock-ups › 5. Versions › How the version test works › Next versions</sub>

<!-- 12-0042 -->
#### Next versions

<!-- 12-0043 -->
- Version 2: redraw the same guide with a diagram skill I share (candidates from GitHub: skill-flowchart, diagram-design, graph-engineering). Record it the same way and compare with Version 1.


<sub>From V3: Design › 6. How we work on design › 6. How we work</sub>

<!-- 13-0001 -->
#### 6. How we work

<!-- 13-0002 -->
How we make design decisions together: how we decide, which rule wins, the clash log, the checklist, recording, tools and cost, and research.


<sub>From V3: Design › 6. How we work on design › 6. How we work › Same product, new look</sub>

<!-- 13-0003 -->
#### Same product, new look

<!-- 13-0004 -->
- A new look changes only the style; every feature stays.

<!-- 13-0005 -->
- New screens show only what the app really has or plans to have.

<!-- 13-0006 -->
- No invented tabs, areas, buttons or panels. A new idea is written down as a suggestion and waits for my yes.

<!-- 13-0007 -->
- Before drawing a screen, take a picture of the real one and keep every part in the same spot.

<!-- 13-0008 -->
- Inside that, the designer can still make it look nicer, and can show a better idea next to the faithful version, marked "new idea".


<sub>From V3: Design › 6. How we work on design › 6. How we work › Same product, new look › How design briefs are shown to me</sub>

<!-- 13-0014 -->
#### How design briefs are shown to me

<!-- 13-0015 -->
- A design brief puts each picture right next to my note about it, grouped by screen, never "see Image 1"; a markdown-only brief was "too complicated".


<sub>From V3: Design › 6. How we work on design › 6. How we work › Same product, new look › Adding new work to the doc</sub>

<!-- 13-0016 -->
#### Adding new work to the doc

<!-- 13-0017 -->
- Explain first, show the picture, then add it to the doc only after I confirm.


<sub>From V3: Design › 6. How we work on design › 6. How we work › Same product, new look › How design work is done</sub>

<!-- 13-0064 -->
- Show only what changed, each with a fresh comment box.

<!-- 13-0065 -->
- Pages for me are Artifacts, so I can comment on them.


<sub>From V3: Design › 6. How we work on design › 6. How we work › Same product, new look › Making and checking pictures</sub>

<!-- 13-0072 -->
#### Making and checking pictures

<!-- 13-0073 -->
- Live HTML or SVG pages, big and full width (I judge on the iPad), reusing the shared drawing helpers (watercolour, wash, ink, pencil).

<!-- 13-0074 -->
- One shared kit for every picture (header, rail, range bar) and one source for sample numbers; never hand-type numbers.

<!-- 13-0075 -->
- Screenshot every screen and look at it before showing me.

<!-- 13-0076 -->
- Ask with pictures, not words; show only what changed.

<!-- 13-0077 -->
- Each place gets its own character; the heavy hand-made outline only on key cards, to avoid "the same pattern everywhere".

<!-- 13-0078 -->
- Today's look always stays as the view "Classic" (today's layout, drawn in the current palette inside the shared frame); new looks are added as views, plus "+ View".

<!-- 13-0079 -->
- "New idea" proposals: a yellow label next to the faithful version, at most 3 per round.

<!-- 13-0080 -->
- Self-review before showing (Nielsen's ten, short): visible status; real-world words; undo and escape; consistency with the system; error prevention; recognition over recall; shortcuts for experts; minimal design; clear errors; help where needed. Plus: does it match the approved picture and the rules?


<sub>From V3: Design › 6. How we work on design › 6. How we work › Same product, new look › Tools and cost</sub>

<!-- 13-0086 -->
#### Tools and cost

<!-- 13-0087 -->
- Free and local: Style Dictionary, Obsidian snippets and Style Settings, Playwright screenshots, Anthropic skills (frontend-design, theme-factory, canvas-design), shadcn MCP, Penpot MCP (open source).

<!-- 13-0088 -->
- Figma writing needs a paid seat: ask me before any account or money.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 1. Principles › North star and feeling</sub>

<!-- 15-0015 -->
**The main design rule: clean, tidy, elegant**

<!-- 15-0016 -->
Every screen feels calm, sorted into clear boxes, nothing crowded.

<!-- 15-0017 -->
&#91;image: Reference: a calm home page with a soft banner, thin dividers, three equal columns and one soft colour\]

<!-- 15-0018 -->
What makes it work:

<!-- 15-0019 -->
- A soft banner at the top, with a big icon and the page name.

<!-- 15-0020 -->
- Thin divider bars separate the page into sections.

<!-- 15-0021 -->
- Three equal columns: links on the left, a quote and a picture in the middle, lists on the right.

<!-- 15-0022 -->
- Small spaced-out capital headings on a pale strip.

<!-- 15-0023 -->
- Little pictures between sections make it feel warm, not empty.

<!-- 15-0024 -->
- Bottom part: Reminders and Quick notes side by side, each with "+ Add new".

<!-- 15-0025 -->
- One soft colour used everywhere, so it looks calm and elegant.

<!-- 15-0026 -->
The picture gives ideas only; colours and style come from the theme.

<!-- 15-0027 -->
**Brands we borrow from**

<!-- 15-0028 -->
- **Apple:** see North star.

<!-- 15-0029 -->
- **Toyota:** reliable, never stuck.

<!-- 15-0030 -->
- **Dieter Rams / Braun:** as little design as possible. Useful, understandable, unobtrusive, honest, thorough to the last detail.

<!-- 15-0031 -->
- **Muji:** quiet, no clutter. The content is the hero, not the frame around it.

<!-- 15-0032 -->
- **Leica / premium craft:** every control feels precise; motion is smooth; nothing jitters, flickers or jumps.

<!-- 15-0033 -->
- **Linear / Things 3:** speed is a feature. Instant response, keyboard and pen shortcuts, no spinners for local actions.

<!-- 15-0034 -->
- **Stripe docs / Notion onboarding:** plain words. Every setting says what it does in one line, with a preview where it helps.

<!-- 15-0035 -->
- **Samsung One UI and Apple:** the calm, even finish.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 1. Principles › The Sketchbook way</sub>

<!-- 15-0173 -->
**What my picks show**

<!-- 15-0174 -->
- **Realistic but hand-drawn pictures.** Icons feel drawn yet real (without a pen or hand in them), coloured-pencil texture, watercolour dots.

<!-- 15-0175 -->
&#91;image: Reference: diagrams that look interactive and human-made\]

<!-- 15-0176 -->
- **Tiny handwriting for tiny facts.** Small labels and keys in small handwriting.

<!-- 15-0177 -->
&#91;image: Reference: the font and the drawn arrows\]

<!-- 15-0178 -->
- **Familiar finding.** Folders that look like Mac or Windows.

<!-- 15-0179 -->
&#91;image: Reference: file finder like Mac or Windows folders\]

<!-- 15-0180 -->
- **Too much information is harmful; make it more like human.**

<!-- 15-0181 -->
**One family, different products**

<!-- 15-0182 -->
All screens share the same theme (paper, ink, palette, fonts, icons, corners), but each screen is its own kind of product with its own way of drawing.

<!-- 15-0183 -->
- **Mind map:** the most visual and artistic (illustrator, sketchnote).

<!-- 15-0184 -->
&#91;image: Reference: mind map A, the sketchnote poster\]

<!-- 15-0185 -->
- **Summary:** its own visual story (road, storyboard).

<!-- 15-0186 -->
- **Notes:** a hand-made reading page (paint boxes, quotes).

<!-- 15-0187 -->
&#91;image: Screen: Notes, notebook look\]

<!-- 15-0188 -->
- **Database:** focused on accuracy; a clean table, only a light touch of the theme.

<!-- 15-0189 -->
&#91;image: Screen: Database, ledger view\]

<!-- 15-0190 -->
- **Dashboard:** visual data: graphs, a map, numbers at a glance.

<!-- 15-0191 -->
&#91;image: Screen: Page dashboard, path layout\]

<!-- 15-0192 -->
- **Side panels:** their own product, modelled on the Cupertino Obsidian theme's side bar and categories, in our own version.

<!-- 15-0193 -->
&#91;image: Screen: Side bar, areas\]

<!-- 15-0194 -->
"The same pattern repeats in most places" is a fault: each tab must have its own character.

<!-- 15-0195 -->
**Art factor**

<!-- 15-0196 -->
Keep the theme; raise the art. For illustrations (banners, summary road, mind map art, galaxy graph, home banner):

<!-- 15-0197 -->
- **Refined edges:** clean ink outlines and a framed border, like a woodblock print.

<!-- 15-0198 -->
&#91;image: Reference: woodblock print, Liberty and Fuji with cherry blossom\]

<!-- 15-0199 -->
- **Organised story:** every element placed to lead the eye; the picture tells a story.

<!-- 15-0200 -->
&#91;image: Reference: Hokusai indigo wave banner (loved)\]

<!-- 15-0201 -->
- **Soft blends:** areas (sky and water, day and night) flow into each other gradually.

<!-- 15-0202 -->
&#91;image: Reference: sunset sea blend\]

<!-- 15-0203 -->
- **Ornamental curling clouds and rich detail,** but only in small doses; never a busy picture behind work ("too much distraction").

<!-- 15-0204 -->
&#91;image: Reference: art nouveau clouds and temple\]

<!-- 15-0205 -->
Pictures are decoration at the edges (banners, empty states, covers); reading and data areas stay calm.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 1. Principles › Inspiration and references</sub>

<!-- 15-0239 -->
#### Inspiration and references

<!-- 15-0240 -->
**Likes:** editorial calm, Swiss minimalism, dark SaaS (the way Linear, Apple, Notion and Raycast do it), modular cards, soft organic corners. Loved apps: Notion, GoodNotes, Notability. The calm, even finish of Samsung One UI and Apple.

<!-- 15-0241 -->
**Rejections:** a bar that looks out of place; a control that does not show its purpose; previews that pop out too much or cover the result; empty previews; subtle changes you cannot see; a blurry reading bar; dull list rows; old icons in a new picture; the heavy, uneven, loud look of generic old Android; too many changes at once.

<!-- 15-0242 -->
References are for learning, never for copying.

<!-- 15-0243 -->
**Style references** (style only, colours from the theme):

<!-- 15-0244 -->
&#91;image: Reference: coloured number boxes with an icon, a big number and the change\]

<!-- 15-0245 -->
Modular cards: coloured boxes with an icon, a big number and the change.

<!-- 15-0246 -->
&#91;image: Reference: a full analytics page built from calm modular blocks\]

<!-- 15-0247 -->
A whole page of calm, modular blocks: lots of information, nothing messy.

<!-- 15-0248 -->
**Artists, not AI.** The pages "looked AI-made"; the look should be an artist's, "like a professional artist with a lot of creativity, maybe a doodle artist or a great theme artist".

<!-- 15-0249 -->
**Artists liked most** (strongest first):

<!-- 15-0250 -->
- Makayla Lewis and Eva-Lotta Lamm (Visual starter kit): "the most best ones".

<!-- 15-0251 -->
- Dear Data and Austin Kleon: "liked a lot".

<!-- 15-0252 -->
- Verbal to Visual: liked.

<!-- 15-0253 -->
- Brandy Agerbeck: the watercolour paint dots, "so realistic, but different and unique and pretty".

<!-- 15-0254 -->
What this means for the look: white or warm paper, black ink hand lettering, airy space (Eva-Lotta), bold colour and small characters (Makayla), colour as hand-drawn data marks with a legend (Dear Data), marker lists (Kleon), real watercolour dots as colour accents (Brandy).

<!-- 15-0255 -->
**Liked in other people's vaults and note pages:**

<!-- 15-0256 -->
1. A right side bar as a cockpit: a calendar on top, then tasks (Overdue, Due today, Due in the next two weeks).

<!-- 15-0257 -->
2. A small local graph at the top left, a round cluster of dots.

<!-- 15-0258 -->
3. A big real photo at the top of a page, the page's colours matching the photo.

<!-- 15-0259 -->
4. Graphs with big labelled dots and one accent colour for links.

<!-- 15-0260 -->
5. Clean bordered boxes for Projects, Areas, Resources, Archives: tinted fills, coloured borders, a one-line definition, numbered links.

<!-- 15-0261 -->
6. Coloured folder bars in the file tree (each top folder a soft colour band).

<!-- 15-0262 -->
7. Area cards with a picture on top, life-progress and task-progress bars.

<!-- 15-0263 -->
8. Handwritten-style study notes: title lettering, highlighter marks, small drawings, grid paper, pastel colours.

<!-- 15-0264 -->
9. Card views with cover images and ratings; canvases with pictures and arrows; sticky-note cards with handwriting.

<!-- 15-0265 -->
**Not liked:** a generated look, icon patterns that feel templated, mixed emoji.

<!-- 15-0266 -->
**Student Notebook (Vanilla):** "So clean and tidy and so beautiful and elegant. It could be used in a design principle for how to categorise things and make it really beautiful."

<!-- 15-0267 -->
**How references are used:** "These are references to learn from. Do not forget the old things we have decided on; I loved them too. These are what could be improved versions of them, so we can make the best design principle in one go, and then just repeat it again and again."

<!-- 15-0268 -->
**Top ten app lessons.** We take functions and interactions, never an app's art, icons or exact layout.

<!-- 15-0269 -->
1. **Kindle:** minimal chrome; the book comes first; settings live in one sheet inside the reader.

<!-- 15-0270 -->
2. **GoodNotes:** tool, then its options, then a detail card; the same everywhere.

<!-- 15-0271 -->
3. **Notion:** one data layer with many views; templates drive growth; avoid the blank page.

<!-- 15-0272 -->
4. **OneNote:** the binder structure (notebook, coloured section tabs, pages) is intuitive; avoid sync confusion with clear status text.

<!-- 15-0273 -->
5. **Word:** a heading tree beside the document is the best long-text navigation.

<!-- 15-0274 -->
6. **Anki:** power comes from filters; beginners suffer from jargon (suspend, bury, ease); use plain words.

<!-- 15-0275 -->
7. **Readwise:** highlights only matter if you see them again; the review loop makes them stick.

<!-- 15-0276 -->
8. **Sunsama, Todoist, TickTick:** a calm daily ritual beats a big dashboard; capture must be one step.

<!-- 15-0277 -->
9. **Toggl:** one big button, projects only; timers survive reloads.

<!-- 15-0278 -->
10. **Audible:** the sleep timer and the mini player earn their place; make them reachable everywhere.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › The frame</sub>

<!-- 15-0423 -->
**Side bar references: what each one gives**

<!-- 15-0424 -->
&#91;image: Reference: side bar A, quiet list\]

<!-- 15-0425 -->
A, Quiet list (closest to Cupertino): the base, "the best one".

<!-- 15-0426 -->
&#91;image: Reference: side bar B, grouped cards\]

<!-- 15-0427 -->
B, Grouped cards: take its groups and the Today and Due now tiles ("loved here").

<!-- 15-0428 -->
&#91;image: Reference: side bar C, paper index\]

<!-- 15-0429 -->
C, Paper index: take the hand-drawn ink outline on the open item, and the bigger area text and images. The night iPad version is liked.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Bars</sub>

<!-- 15-0569 -->
**GoodNotes references (a loved app: learn, never copy)**

<!-- 15-0570 -->
&#91;image: Reference: GoodNotes bar, default state\]

<!-- 15-0571 -->
The bar in its default state.

<!-- 15-0572 -->
&#91;image: Reference: GoodNotes More menu open\]

<!-- 15-0573 -->
The More menu opening from the bar.

<!-- 15-0574 -->
&#91;image: Reference: GoodNotes lasso selection of text\]

<!-- 15-0575 -->
Lasso selection of text and the bar that follows it.

<!-- 15-0576 -->
&#91;image: Reference: GoodNotes bar with a mixed selection\]

<!-- 15-0577 -->
The bar for a mixed selection. GoodNotes has a pin on its bar and no Edit button; ours has both.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Screen feedback</sub>

<!-- 15-0703 -->
#### Screen feedback

<!-- 15-0704 -->
My verdict on the first screens: "more than what I could expect".

<!-- 15-0705 -->
- **Different dashboards for different things:** the review, the notebook, the library and the study page each need their own dashboard and their own database. "Learn from our Learning Notes app, we discussed a lot there."

<!-- 15-0706 -->
- **Study-page dashboard:** the blocks layout is loved. History covers all time with a Day / Week / Month / Year filter (default: all), not just the next 7 days. Confidence becomes a "how much did I like it" star rating, to pick favourites later.

<!-- 15-0707 -->
- **Classic views:** keep the idea, but make it universal through the view feature: anyone who wants something different adds their own view.

<!-- 15-0708 -->
- **Notes:** the notebook look loved "very, very much"; card types loved. Editing must follow the design principle and the tool bar we designed (old frames, tools, purpose). Reading mode must keep every discussed function (notes, pages, links).

<!-- 15-0709 -->
- **Database:** everything loved (classic, ledger, index, grouped, columns, views, kanban, peek, group progress). PC proportions match the iPad.

<!-- 15-0710 -->
- **Review:** the index card and the whole session loved. The classic tab is a simpler database-like view so questions and answers are easy to sort and see; blurred answers and the partition liked. Stats should be more informative, more information shown more simply.

<!-- 15-0711 -->
- **Review side bar:** I hide it with a toggle if I want; never hidden automatically.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › My words by area</sub>

<!-- 15-0712 -->
#### My words by area

<!-- 15-0713 -->
- **Summary:** "a visual diagram, a flow chart with text blocks, different colours, different sizes of text by importance"; "too many words are noise". Reference: the GoodNotes "Bacterial cell" page.

<!-- 15-0714 -->
- **Mind map:** "see in a glimpse and get a complete idea"; zoom, drag, the whole diagram available; "too many restrictions" disliked.

<!-- 15-0715 -->
- **Notes:** "more of a text document" with coloured boxes and diagrams between parts; sources at the end.

<!-- 15-0716 -->
- **Database:** the front page works like a Notion database; pages and sub-pages like heading 1, 2, 3; not a dense table.

<!-- 15-0717 -->
- **Dashboard:** "the main view of everything, opens first"; Home "purpose-first: fewer things at once, more useful"; the Home templates mock-up was loved.

<!-- 15-0718 -->
- **Review:** readable on the phone on the way to the office.

<!-- 15-0719 -->
- **Paper look:** "B Calm edge".

<!-- 15-0720 -->
- **Disliked:** too computerised samples; cluttered; not made with the app's own tools; blurry bars; buttons that hide their purpose; previews covering the result; invisible small changes; dull rows; too many changes at once; grey paper shadows.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Screen looks and patterns</sub>

<!-- 15-0744 -->
**Screen references** (ideas only; colours come from the theme)

<!-- 15-0745 -->
&#91;image: Reference: tile dashboard with equal boxes and a search line\]

<!-- 15-0746 -->
Tile dashboard: equal boxes in neat rows, each with a title; a search line "Ask a question about your notes"; my graph instead of maps. (Home itself is not this grid; only the galaxy graph idea is taken.)

<!-- 15-0747 -->
&#91;image: Reference: table grouped by status\]

<!-- 15-0748 -->
Database grouped by status: very well sorted; Priority and Category as coloured labels; photos small in the row; long notes cut short with "…".

<!-- 15-0749 -->
&#91;image: Reference: view tabs and hours worked\]

<!-- 15-0750 -->
One table, many views switched with tabs; Hours worked and Hours worked total; a "Lateness" column with a red dot.

<!-- 15-0751 -->
&#91;image: Reference: Pomodoro timer with boxes around it\]

<!-- 15-0752 -->
Pomodoro: everything except the tree. Timer in the middle, boxes on both sides; big numbers with short labels; the mode bar shows the round.

<!-- 15-0753 -->
&#91;image: Reference: Pomodoro statistics boxes and chart\]

<!-- 15-0754 -->
Pomodoro stats: 4 boxes in a row (total focus time, sessions, average session, streak) and the Pomodoros-per-day chart.

<!-- 15-0755 -->
&#91;image: Reference: project summary with big numbers and small charts\]

<!-- 15-0756 -->
Projects summary: 4 boxes with an icon, a big number and a label; 3 small charts under them.

<!-- 15-0757 -->
&#91;image: Reference: project cards with cover photos\]

<!-- 15-0758 -->
Project cards: cover photos make the page feel alive; clear order on each card (name, dates and category, progress, tasks left, days to deadline).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Screen pictures</sub>

<!-- 15-0847 -->
#### Screen pictures

<!-- 15-0848 -->
Screens drawn in the Sketchbook look, PC by day; my feedback on them is under Screen feedback. Each screen also has iPad and Night versions.

<!-- 15-0849 -->
&#91;image: Screen: Calendar, month view\]

<!-- 15-0850 -->
Calendar, month view.

<!-- 15-0851 -->
&#91;image: Screen: Page dashboard, path layout\]

<!-- 15-0852 -->
Page dashboard, path layout.

<!-- 15-0853 -->
&#91;image: Screen: Database, ledger view\]

<!-- 15-0854 -->
Database, ledger view (Ongoing).

<!-- 15-0855 -->
&#91;image: Screen: Home, grouped cards\]

<!-- 15-0856 -->
Home, grouped cards.

<!-- 15-0857 -->
&#91;image: Screen: Library, shelf\]

<!-- 15-0858 -->
Library, shelf. Liked: "I liked all of them. They look beautiful."

<!-- 15-0859 -->
&#91;image: Screen: Notebook front page, book\]

<!-- 15-0860 -->
Notebook front page, book look. Liked.

<!-- 15-0861 -->
&#91;image: Screen: Notes, notebook look\]

<!-- 15-0862 -->
Notes, notebook look.

<!-- 15-0863 -->
&#91;image: Screen: Pomodoro, focus\]

<!-- 15-0864 -->
Pomodoro, focus.

<!-- 15-0865 -->
&#91;image: Screen: Projects, Ongoing\]

<!-- 15-0866 -->
Projects, Ongoing. Liked.

<!-- 15-0867 -->
&#91;image: Screen: Review session\]

<!-- 15-0868 -->
Review session.

<!-- 15-0869 -->
&#91;image: Screen: Settings, Appearance\]

<!-- 15-0870 -->
Settings, Appearance. Liked.

<!-- 15-0871 -->
&#91;image: Screen: Side bar, areas\]

<!-- 15-0872 -->
Side bar, areas.

<!-- 15-0873 -->
**Feature pictures from the Obsidian build** (approved)

<!-- 15-0874 -->
&#91;image: Feature picture: iPhone look\]

<!-- 15-0875 -->
iPhone look (approved with changes).

<!-- 15-0876 -->
&#91;image: Feature picture: iPhone look: the choices\]

<!-- 15-0877 -->
iPhone look: the choices.

<!-- 15-0878 -->
&#91;image: Feature picture: iPhone look: the drawer\]

<!-- 15-0879 -->
iPhone look: the drawer.

<!-- 15-0880 -->
&#91;image: Feature picture: iPhone look: what was learned from the old app\]

<!-- 15-0881 -->
iPhone look: what was learned from the old app.

<!-- 15-0882 -->
&#91;image: Feature picture: Old app's phone edit bar (reference)\]

<!-- 15-0883 -->
Old app's phone edit bar (reference).

<!-- 15-0884 -->
&#91;image: Feature picture: iPhone look: what stays Obsidian's\]

<!-- 15-0885 -->
iPhone look: what stays Obsidian's.

<!-- 15-0886 -->
&#91;image: Feature picture: Bin keeps deleted items 30 days\]

<!-- 15-0887 -->
Bin keeps deleted items 30 days.

<!-- 15-0888 -->
&#91;image: Feature picture: See a backup before you restore\]

<!-- 15-0889 -->
See a backup before you restore.

<!-- 15-0890 -->
&#91;image: Feature picture: Search filters and tag list\]

<!-- 15-0891 -->
Search filters and tag list.

<!-- 15-0892 -->
&#91;image: Feature picture: Space check before a backup\]

<!-- 15-0893 -->
Space check before a backup.

<!-- 15-0894 -->
&#91;image: Feature picture: Tool bar you can edit\]

<!-- 15-0895 -->
Tool bar you can edit.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › More screen pictures I loved</sub>

<!-- 15-0896 -->
#### More screen pictures I loved

<!-- 15-0897 -->
Only Sketchbook screens I gave a heart to, with my note where I wrote one. Rejected looks and test screenshots are left out.

<!-- 15-0898 -->
**Calendar**

<!-- 15-0899 -->
&#91;image: Screen: Calendar, week planner\]

<!-- 15-0900 -->
Week planner: loved.

<!-- 15-0901 -->
&#91;image: Screen: Calendar, year heat grid\]

<!-- 15-0902 -->
Year heat grid: loved.

<!-- 15-0903 -->
&#91;image: Screen: Calendar, day view\]

<!-- 15-0904 -->
Day view: hearted, but "too cluttered; redesign it to suit the purpose, not too cluttered, following our design principles".

<!-- 15-0905 -->
&#91;image: Screen: Calendar, add session sheet\]

<!-- 15-0906 -->
The "+ Add session" sheet: loved.

<!-- 15-0907 -->
**Page dashboard**

<!-- 15-0908 -->
&#91;image: Screen: Review dashboard, blocks\]

<!-- 15-0909 -->
Review dashboard in the Blocks look: loved ("I loved each and every one in the whole tab").

<!-- 15-0910 -->
&#91;image: Screen: Page dashboard, classic as a fact sheet\]

<!-- 15-0911 -->
Classic as a fact sheet: loved; keep it, but make it universally usable through views.

<!-- 15-0912 -->
**Database**

<!-- 15-0913 -->
&#91;image: Screen: Database, index look\]

<!-- 15-0914 -->
Index look: loved ("I loved every other theme here").

<!-- 15-0915 -->
&#91;image: Screen: Database, kanban\]

<!-- 15-0916 -->
Kanban view: loved.

<!-- 15-0917 -->
&#91;image: Screen: Database, side peek at night\]

<!-- 15-0918 -->
Side peek (new idea): loved.

<!-- 15-0919 -->
&#91;image: Screen: Database, columns pop-over\]

<!-- 15-0920 -->
Study columns and the Columns switches: loved.

<!-- 15-0921 -->
&#91;image: Screen: Database switcher\]

<!-- 15-0922 -->
View tabs and the database switcher: loved.

<!-- 15-0923 -->
**Home**

<!-- 15-0924 -->
&#91;image: Screen: Home, week\]

<!-- 15-0925 -->
Home on Week: loved.

<!-- 15-0926 -->
&#91;image: Screen: Home, where this comes from pop-up\]

<!-- 15-0927 -->
"Where this comes from" pop-up: loved.

<!-- 15-0928 -->
&#91;image: Screen: Home, + View sheet\]

<!-- 15-0929 -->
The "+ View" sheet: loved.

<!-- 15-0930 -->
&#91;image: Screen: Home, grouped, night\]

<!-- 15-0931 -->
Grouped Home by night (wave banner, one time-range bar, Today group, learning donut, vault map with 3 doors, galaxy at the bottom): all loved.

<!-- 15-0932 -->
**Notes**

<!-- 15-0933 -->
&#91;image: Screen: Notes, card types\]

<!-- 15-0934 -->
Card types, one icon and one soft colour each: "Loved everything!"

<!-- 15-0935 -->
&#91;image: Screen: Notes, empty new page\]

<!-- 15-0936 -->
Empty new page: loved.

<!-- 15-0937 -->
&#91;image: Screen: Notes while editing\]

<!-- 15-0938 -->
Notes while editing: hearted, but "not following the design principle": it misses the tool bar we spent so long perfecting; look at the old frames for the tools, purpose and functions.

<!-- 15-0939 -->
**Focus (Pomodoro)**

<!-- 15-0940 -->
&#91;image: Screen: Focus, running\]

<!-- 15-0941 -->
Running state: loved.

<!-- 15-0942 -->
&#91;image: Screen: Focus, mini floating timer\]

<!-- 15-0943 -->
Mini floating timer on another screen: loved.

<!-- 15-0944 -->
&#91;image: Screen: Focus card on Home\]

<!-- 15-0945 -->
Home Focus card: loved.

<!-- 15-0946 -->
&#91;image: Screen: Focus stats, month\]

<!-- 15-0947 -->
Stat tiles, bars, progress grid and "where the time went": loved.

<!-- 15-0948 -->
**Review**

<!-- 15-0949 -->
&#91;image: Screen: Review tab, index card view\]

<!-- 15-0950 -->
Index card view of the Review tab (new): loved.

<!-- 15-0951 -->
&#91;image: Screen: Review session, question side\]

<!-- 15-0952 -->
Session, question side: loved.

<!-- 15-0953 -->
&#91;image: Screen: Review session, answer side and ratings\]

<!-- 15-0954 -->
Session, answer side and ratings: loved.

<!-- 15-0955 -->
&#91;image: Screen: Review decks\]

<!-- 15-0956 -->
Decks: loved.

<!-- 15-0957 -->
&#91;image: Screen: Review browse and card editor\]

<!-- 15-0958 -->
Browse and card editor: loved.

<!-- 15-0959 -->
&#91;image: Screen: Review study log\]

<!-- 15-0960 -->
Study log (new stats): loved.

<!-- 15-0961 -->
&#91;image: Screen: Review card faces and types\]

<!-- 15-0962 -->
Card faces and card types: loved.

<!-- 15-0963 -->
**Side bar (final)**

<!-- 15-0964 -->
&#91;image: Screen: Side bar, final\]

<!-- 15-0965 -->
Final side bar: loved.

<!-- 15-0966 -->
&#91;image: Screen: Side bar, groups at the bottom and gear menu\]

<!-- 15-0967 -->
Groups at the bottom and the gear menu: loved.

<!-- 15-0968 -->
&#91;image: Screen: Side bar, Projects open\]

<!-- 15-0969 -->
Projects open: loved.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 4. Visuals</sub>

<!-- 15-0970 -->
#### 4. Visuals

<!-- 15-0971 -->
How the AI picks a diagram, the seven diagram types, and how each kind of visual looks.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 4. Visuals › How the AI picks a diagram</sub>

<!-- 15-0972 -->
#### How the AI picks a diagram

<!-- 15-0973 -->
The AI follows these steps in order, top to bottom, every time it makes a diagram:

<!-- 15-0974 -->
1. **Pick the main purpose.** Ask what the reader needs to understand most. Purposes: process (steps in order), structure (how parts fit), ideas (mind maps, brainstorming), connections (what links to what), data (charts), comparison (side-by-side choices).

<!-- 15-0975 -->
2. **Tie? Make two diagrams.** If two purposes are equally strong, draw two small diagrams instead of one crowded one.

<!-- 15-0976 -->
3. **Choose the skills.** There will be several diagram skills. Use whichever fit the purpose, mixing them if needed.

<!-- 15-0977 -->
4. **Too big? Zoom in.** If one step holds too much, draw a small diagram of it beside the main one, of any type and with whichever skill fits, linked to that step by an arrow. Example: a process loop where one step opens into its own flowchart.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 4. Visuals › The seven diagram types</sub>

<!-- 15-0978 -->
#### The seven diagram types

<!-- 15-0979 -->
Three groups, each answering one question. The AI asks which question the reader has, then picks from that group.

<!-- 15-0980 -->
1. **How does it work?**
   - **Flowchart:** steps, loops and decisions.
   - **Timeline:** what happens when (plans, Gantt, week planner, focus grid).

<!-- 15-0981 -->
2. **How does it fit?**
   - **Mind map:** ideas that branch and link (topics, notes, Obsidian-style connections).
   - **Board:** items you move around (brainstorming, Kanban, Miro-style planning).

<!-- 15-0982 -->
3. **What does it look like?**
   - **Image:** design references with notes right beside each picture.
   - **UI mockup:** an app screen before it is built, from rough wireframe to polished mockup.
   - **HTML view:** a page to click, compare and pick (charts, comparisons, pickers that show options side by side).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 4. Visuals › The seven diagram types › Reference pictures by type</sub>

<!-- 15-0983 -->
#### Reference pictures by type

<!-- 15-0984 -->
Ideas only; colours and style come from the theme.

<!-- 15-0985 -->
**Timeline**

<!-- 15-0986 -->
&#91;image: Reference: week planner with days across, hours down and soft-coloured study blocks\]

<!-- 15-0987 -->
Week planner: days across, hours down; rounded pastel blocks, each with a small tag, a title and a time; a side panel with the overall % in a donut.

<!-- 15-0988 -->
&#91;image: Reference: progress grid with days across and weeks down\]

<!-- 15-0989 -->
Focus grid: only the "Progress Report" grid (bottom right). Days across, weeks down; a darker square means more focus. Theme colours, not red.

<!-- 15-0990 -->
**Board**

<!-- 15-0991 -->
&#91;image: Reference: four framed areas on one board: flow chart, brainstorm, to-do columns, timeline\]

<!-- 15-0992 -->
Miro-style board: four tools on one page, each in its own rounded box; sticky notes in colour groups; cards with a coloured edge and a status label.

<!-- 15-0993 -->
&#91;image: Reference: plan grid with months across and areas down, big sticky notes and arrows\]

<!-- 15-0994 -->
Plan grid: months across, areas down, each area with a title and a short question; big bright sticky notes for goals; the arrows and visual markers are awesome too; clean white board, soft colours, lots of space.

<!-- 15-0995 -->
**HTML view (data and charts)**

<!-- 15-0996 -->
&#91;image: Reference: donut chart with small numbers beside it\]

<!-- 15-0997 -->
Donut with numbers beside it: one look shows everything; each number small and quiet, a label on top and a small change under it.

<!-- 15-0998 -->
&#91;image: Reference: dashboard split into neat blocks: table, bar chart and big numbers\]

<!-- 15-0999 -->
Dashboard in blocks: one block per kind of information, each with a small grey title; table rows show a % with a thin bar; a row turns light red when something is off.

<!-- 15-1000 -->
**Flowchart, mind map, image and UI mockup:** the flowchart's look is in the "Style choices" table and Part 5 (Versions); mind map pictures are under the mind map headings below; image and UI mockup pictures are in Part 3 (App screens).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 4. Visuals › Flowchart: style choices</sub>

<!-- 15-1001 -->
#### Flowchart: style choices

<!-- 15-1002 -->
The flowchart's starting look, from the first test diagram (Part 5, Versions). Later versions change it only where Part 5 says so.

<!-- 15-1003 -->
| Element | Choice |
| --- | --- |
| Canvas | 960 × 470, off-white background, one title line at the top |
| Font | Helvetica / Arial; bold for step names, smaller regular text for detail |
| Boxes | Rounded rectangles, white fill, coloured border only |
| Numbering | Each step numbered (1–7) inside its box |
| Arrows | Solid dark lines with arrowheads; straight on the main path |
| Loops | Routed around the outer edge, each with a short label |
| Colour | Blue start, purple key step, yellow decision, green end |
| Words | About 5 words per box at most |


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 4. Visuals › Mind map</sub>

<!-- 15-1004 -->
#### Mind map

<!-- 15-1005 -->
- **Main: A, the sketchnote poster.** Topic in a centre circle, outlined drawn icons, a word next to every drawing, clean ink lines (never paint-brush lines). "I liked icons and text here, it's clean and easy to understand; also I can see small doodles or emoji, it's lovely."

<!-- 15-1006 -->
- **Second theme: B, the notebook page.** "Very clear, will be used in some concepts."

<!-- 15-1007 -->
- The night version is liked too.

<!-- 15-1008 -->
- Liked earlier: organic branches, labelled containers, a tidy tree. Clouds are not the default, but there is no rule against them: add them whenever they make a map more interactive and appealing. Mind maps can have different themes and ready-made shapes.

<!-- 15-1009 -->
- The app's mind maps come in three themes: Calm, Bold and Paper.

<!-- 15-1010 -->
&#91;image: Reference: mind map A, the sketchnote poster\]

<!-- 15-1011 -->
A, sketchnote poster (main): topic in a centre circle, numbered branches, drawn icons, a word next to every drawing.

<!-- 15-1012 -->
&#91;image: Reference: mind map B, the notebook page\]

<!-- 15-1013 -->
B, notebook page (second theme): lined paper, labelled boxes, open arrows, little lists.

<!-- 15-1014 -->
&#91;image: Reference: mind map night version\]

<!-- 15-1015 -->
Night version on warm dark paper (liked). The look is the reference; the colours follow the Night theme's charcoal (Part 2), not this warm brown.

<!-- 15-1016 -->
**My words**

<!-- 15-1017 -->
"I liked the icons, and the topic in a circle in the centre: loved it. The way the diagrams are outlined, I loved them. But they need to be more descriptive: a word should be near each. I hated the paintbrush lines on the branches. I want it more like an artist's creation." Branch colours did not work well; watercolour zones only partly. The current mind map in "Prompting well" was also really pretty: keep it as a theme.

<!-- 15-1018 -->
**How a sketch mind map is drawn**

<!-- 15-1019 -->
- Centre: an ellipse about 320 × 140, title size 36, a pale accent fill.

<!-- 15-1020 -->
- Branches: 5 to 8, spread evenly round the centre; branch label size 24; a thick arrow (stroke 4) from the centre; one colour per branch.

<!-- 15-1021 -->
- Sub-items: 2 to 4 per branch, further out, size 18, thin lines (stroke 2), the branch's colour, with air between them.

<!-- 15-1022 -->
- One doodle (about 80 px) beside each branch label; key words highlighted with a translucent highlight behind the text.

<!-- 15-1023 -->
- Paper follows the theme (Part 2, Colours): cream by day; the Night theme's colours at night, with light ink, as in the liked night picture above.

<!-- 15-1024 -->
- What reads well: one image in the centre, short key words, branches thick at the root and thin at the tips, air between branches, at least three colours with one per branch, hierarchy by line weight and lettering size.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 4. Visuals › Galaxy graph</sub>

<!-- 15-1025 -->
#### Galaxy graph

<!-- 15-1026 -->
- None of the three background pictures won: the wave looked great at night but did not match the day art; the knowledge-graph picture was too loud and distracting.

<!-- 15-1027 -->
- The real wish: the graph itself looks like a galaxy: nodes as soft star lights instead of plain dots and lines, so the big view looks like a galaxy. It grows with the vault.

<!-- 15-1028 -->
- Day and night must match.

<!-- 15-1029 -->
&#91;image: Reference: graph with the wave picture behind it, night\]

<!-- 15-1030 -->
Wave behind the graph, night: "looks great for night".

<!-- 15-1031 -->
&#91;image: Reference: graph with the wave picture behind it, day\]

<!-- 15-1032 -->
Wave by day: too different from the night art, no uniformity.

<!-- 15-1033 -->
&#91;image: Reference: knowledge-graph picture behind the graph\]

<!-- 15-1034 -->
Knowledge-graph picture: too loud, distracts focus; colour and art good but needs improvement.

<!-- 15-1035 -->
**What the wish became: the galaxy of notes**

<!-- 15-1036 -->
&#91;image: Reference: galaxy of notes at night\]

<!-- 15-1037 -->
Galaxy of notes, night: nodes as soft star lights, areas as galaxies, it grows with the vault.

<!-- 15-1038 -->
&#91;image: Reference: galaxy of notes by day\]

<!-- 15-1039 -->
The same galaxy by day, matching the night.

<!-- 15-1040 -->
&#91;image: Reference: galaxy panels on Home\]

<!-- 15-1041 -->
Galaxy panels at the bottom of Home ("Your sky"), night and day.

<!-- 15-1042 -->
**The full direction**

<!-- 15-1043 -->
- Liked from references: Places & Spaces science maps ("pretty in totality, broader perspective lines, very artistic, depth-like but very organised from afar"); 3D bloom brightness; Cosmograph diagrams ("mesmerising").

<!-- 15-1044 -->
- Wish: "more of a galaxy, bigger flow, bigger waves of light, more like a nebula"; lines and lights thicker.

<!-- 15-1045 -->
- My own references: thousands of crisp tiny points with hair-thin links; the Orion nebula (vivid, sharp stars on rich cloud); small galaxies linked by thin crisp orbit lines; aurora curtains; bands of light waves. Stars look like real dots, as in Milky Way photos. (These pictures are under Reference pictures, all in one place.)

<!-- 15-1046 -->
- Never blurry. Linked galaxies plus fine light lines, arranged in one circle (from far, one round disc); Home panels circular too.

<!-- 15-1047 -->
- The edge is a free flow made by the spiral itself, never a drawn circle or hard border.

<!-- 15-1048 -->
- No fake stars: the galaxy grows as my system grows, simpler at first.

<!-- 15-1049 -->
**The galaxy as built**

<!-- 15-1050 -->
- Stars are crisp pinpoints with only a tiny halo; the most-linked notes get thin diffraction spikes. Nebulae are fine filament lines over a faint cloud.

<!-- 15-1051 -->
- At night the light is drawn as glowing light; by day the same field becomes a watercolour wash, like an old star atlas.

<!-- 15-1052 -->
- Links are a soft band with a fine bright core, bundled into "waves of light".

<!-- 15-1053 -->
- Motion is only a slow sway and twinkle, fully still under reduced motion.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 4. Visuals › Banners and illustrations</sub>

<!-- 15-1054 -->
#### Banners and illustrations

<!-- 15-1055 -->
- **Hokusai indigo wave banner: loved.** "Concept and theme is solid"; the clouds should be more artistic.

<!-- 15-1056 -->
- **Sakura pixel banner: no.** "Too pixelated, I like art kind of style."

<!-- 15-1057 -->
- Illustrations follow the art factor (Part 1, The Sketchbook way): woodblock-style edges, an organised story, soft blends, ornament in small doses, only at the edges.

<!-- 15-1058 -->
&#91;image: Reference: Hokusai indigo wave banner (loved)\]

<!-- 15-1059 -->
Hokusai indigo wave banner: loved; make the clouds more artistic.

<!-- 15-1060 -->
&#91;image: Reference: sakura pixel sunset banner\]

<!-- 15-1061 -->
Sakura pixel banner: rejected, too pixelated.

<!-- 15-1062 -->
**Moving banners:** subtle, calm and looping; small sways of 3 to 5 seconds; nothing fast. (The sakura banner itself was rejected; this motion rule stands.)


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 4. Visuals › Illustration style: coloured pencil storybook</sub>

<!-- 15-1063 -->
#### Illustration style: coloured pencil storybook

<!-- 15-1064 -->
- Hand-drawn in coloured pencil and crayon, with visible sketchy strokes.

<!-- 15-1065 -->
- Soft pastel colours: grassy greens, sky blues, warm browns.

<!-- 15-1066 -->
- Thin, slightly wobbly dark outlines; flat, simple shading.

<!-- 15-1067 -->
- A plain off-white background.

<!-- 15-1068 -->
- Cute storybook style: simple shapes, and a cartoon character with a big head and expressive eyes.

<!-- 15-1069 -->
- Hand-lettered labels in bold capitals, with little arrows pointing to things.

<!-- 15-1070 -->
Reference picture (by poteto; style only, learn from it, never copy):

<!-- 15-1071 -->
&#91;image: Reference: coloured pencil storybook style, two castles across a river with hand-lettered labels and arrows, a big-headed character in the middle\]


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 4. Visuals › Summary page</sub>

<!-- 15-1072 -->
#### Summary page

<!-- 15-1073 -->
No repeated "in one picture" title. Four equal boxes good; the bigger box with a pencil outline good; storyboard frames good; journey road: icons loved, the path needs work.

<!-- 15-1074 -->
**The journey path:** the path itself tells the story of growth, one stop per stage, with an icon at each stop. It can be used for any journey (learning a subject, a project, the café).

<!-- 15-1075 -->
- Past stages are drawn as done, the current stage is highlighted, and future stages are lighter or dotted because they are still ahead.

<!-- 15-1076 -->
- Example, my app-building journey: I started by just using Claude to make an app; then I learned to write documents and use Claude with guidelines and principles; now I am moving to skills; in future maybe agents, or bots managing other bots.

<!-- 15-1077 -->
**How the journey path looks**

<!-- 15-1078 -->
- **Layout:** stops alternate left and right with even gaps; each label sits on the side away from the road, so no two stops look merged. Stops are numbered and read top to bottom.

<!-- 15-1079 -->
- **The road:** one smooth road with clean ink edges (ink #141c2b) and a soft blue wash inside (#dae7f3). A dashed centre line in the palette's gold (#c8963e) runs along the part already walked. The part still ahead is the same road, faded, with a faint grey dashed centre line.

<!-- 15-1080 -->
- **Stops:** done stops have a gold ring and a small gold tick; the current stop uses the screen's one bold fill (#1f3d6b) with a soft blue halo, and its key line "I am here now" gets the yellow highlight; stops ahead are faded.

<!-- 15-1081 -->
- **Icons:** one clean thin-line icon set, the same stroke on every icon (for example chat bubble, document, stacked layers, robot); never rough home-drawn shapes.

<!-- 15-1082 -->
- **Never:** broken or hatched road edges, a white strip down the middle, green for done stops, or a cloud with no reason to be there.

<!-- 15-1083 -->
- **No overlaps:** the road stops just short of each stop with a small paper gap, so no stop sits on top of the road. The current stop's glow is a thin ring around it, never a filled disc over the road.

<!-- 15-1084 -->
- **Lettering:** a big hand-lettered title, then big stop names, then detail lines; detail text is a dark ink (#2B3445 by day) at a readable size, never pale or blurry.

<!-- 15-1085 -->
- **Colour and impact:** each stop takes an area colour from the palette with a matching soft tint behind its icon and a small rounded tag (for example "Beginning" purple #5f4a96, "Levelled up" blue #1d65a0, "Next goal" red #a8433a); the icon takes the stop's colour. Done stops keep their gold ring and tick on top. A gold progress bar under the title shows how far along the journey is ("2 of 4 done").

<!-- 15-1086 -->
- **Icons:** large (about two thirds of the stop) and exactly centred in their circle.

<!-- 15-1087 -->
- **Two colours per stop:** the stop name is written in the stop's colour, and its note in a second colour that suits it, never the same one (by day: purple name with gold-brown note, blue with terracotta, navy with teal, red with blue; at night the lighter versions of the same pairs).

<!-- 15-1088 -->
- **Crisp marker notes:** each note sits on a sharp, slightly hand-cut marker strip in the note colour's soft tint, with bold text; never soft, blurry crayon swipes.

<!-- 15-1089 -->
- **Centred heading:** the title, subtitle and progress bar are centred, so the drawing looks balanced on a phone.

<!-- 15-1090 -->
- **Text never over the drawing:** every label, tag and note keeps clear space from the road and the stops (about 20 px). If a label would touch the road, move the label or reshape the road. Check every stop, including where the road leaves a stop and where it arrives (the notes and tag of a right-hand stop sit above the road that leaves it).

<!-- 15-1091 -->
- **Both themes:** the same drawing works by day and at night on the charcoal Night paper, with the Night palette's colours.

<!-- 15-1092 -->
&#91;image: Approved journey path: my app-building journey, Day (left) and Night on charcoal (right)\]

<!-- 15-1093 -->
Approved journey path, Day and Night: smooth inked road with gold dashes, gold done stops, two colours per stop, crisp marker notes, centred heading, large centred icons, no text over the drawing.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 4. Visuals › Diagram and page taste</sub>

<!-- 15-1094 -->
#### Diagram and page taste

<!-- 15-1095 -->
My gallery picks, each with its picture.

<!-- 15-1096 -->
- A small diagram plus a small box: neat, clean, lots of information yet cleanly presented.

<!-- 15-1097 -->
&#91;image: Reference Y3: small diagram plus small box\]

<!-- 15-1098 -->
- A dashboard with percentages, cards and charts at the top: readable without thinking.

<!-- 15-1099 -->
&#91;image: Reference Y4: dashboard with percentages, cards and charts at the top\]

<!-- 15-1100 -->
- A file finder like Mac or Windows folders: familiar.

<!-- 15-1101 -->
&#91;image: Reference: file finder like Mac or Windows folders\]

<!-- 15-1102 -->
- Clean, balanced spacing and good-quality diagrams.

<!-- 15-1103 -->
&#91;image: Reference Y6: clean, balanced spacing, good-quality diagrams\]

<!-- 15-1104 -->
- Diagrams that look interactive and human-made; many sections, organised.

<!-- 15-1105 -->
&#91;image: Reference: diagrams that look interactive and human-made\]

<!-- 15-1106 -->
- The font and the drawn arrows; learning from annotated screenshots.

<!-- 15-1107 -->
&#91;image: Reference: the font and the drawn arrows\]

<!-- 15-1108 -->
- Font and objects that read like a visual story, a book vibe: loved.

<!-- 15-1109 -->
&#91;image: Reference Y10: font and objects that read like a visual story, a book vibe. Loved\]

<!-- 15-1110 -->
- A centred story path (good for build stages), text over diagrams; overall only average.

<!-- 15-1111 -->
&#91;image: Reference Y11: centred story path (good for build stages), text over diagrams\]

<!-- 15-1112 -->
- A graph synced with the image, translucent: loved.

<!-- 15-1113 -->
&#91;image: Reference Y15: graph view that is visually appealing, synced with the image, translucent. Loved\]

<!-- 15-1114 -->
- Few words, deep meaning through diagrams and flowcharts, sections forming a dashboard: "awesome".

<!-- 15-1115 -->
&#91;image: Reference Y20: few words, deep meaning through diagrams and flowcharts, sections forming a dashboard\]


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 4. Visuals › My visual principle</sub>

<!-- 15-1116 -->
#### My visual principle

<!-- 15-1117 -->
**In one line:** complex things become a page where the picture does the explaining and the words only label it.

<!-- 15-1118 -->
What my reference pictures share:

<!-- 15-1119 -->
- Hand-made, not boxed: handwriting, hand-drawn arrows, small doodles; never a grid of grey rectangles.

<!-- 15-1120 -->
- One idea in the middle, five to eight branches outward, each branch a short phrase plus a tiny picture.

<!-- 15-1121 -->
- Picture before words: a bicycle, a bomb, a ballot box carry the idea; the words only label it.

<!-- 15-1122 -->
- Warm paper, few colours: cream or white paper, black ink, three or four accent colours used for meaning (one per branch), highlights under key words.

<!-- 15-1123 -->
- Playful but orderly: lettering size makes the hierarchy (big title, medium branch names, small details).

<!-- 15-1124 -->
- Dashboards calm and data-rich: big numbers, soft tiles, lots of air.

<!-- 15-1125 -->
**Look per page kind (switchable per page):**

<!-- 15-1126 -->
| Page kind | Look | Notes |
| --- | --- | --- |
| Summary boards, mind maps | Sketch: hand-drawn lines and font, doodles, warm paper | I may draw over it on the iPad; the generated part is the skeleton |
| Feature maps, big data sets, trackers | Clean: one colour per group, titled group frames, readable at every zoom | order over charm |
| Study pages | the app's design system as built | unchanged |
| Home, tracker dashboards | dashboard: big numbers, tiles, charts | numbers at a glance |

<!-- 15-1127 -->
**Drawings:**

<!-- 15-1128 -->
- Every generated drawing is an editable Excalidraw or Canvas file, never a flat picture.

<!-- 15-1129 -->
- Free doodle and icon libraries may be used, plus a library of our own drawn in the Excalidraw style, reused everywhere for consistency.

<!-- 15-1130 -->
- No AI-generated pictures that cost money.

<!-- 15-1131 -->
- Each look starts with ONE sample I approve; then the rest follow.

<!-- 15-1132 -->
- Hand-made feel: roughness 1 (artist) or 2 (cartoonist); font Excalifont (the free successor of Virgil), or a custom font; stroke widths 1, 2 or 4.

<!-- 15-1133 -->
- Colours come from the final palette (Part 2), not older sketch colours.

<!-- 15-1134 -->
- Clean look (Canvas): a column per layer, nodes stacked evenly with even gaps, one colour per group, the group label names the area; arrows only between neighbouring layers.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 4. Visuals › Reference pictures, all in one place</sub>

<!-- 15-1149 -->
#### Reference pictures, all in one place

<!-- 15-1150 -->
Every picture here is taste to learn from, never something to copy into the app.

<!-- 15-1151 -->
**Mood pictures I chose, taste only, never to copy into the app:** purple-gold knowledge graph art; moonlit blue cliffs; blue-flower samurai (night blue); sunset mountains with a motorbike (teal sky, peach and orange); a "Daily mindmap" with curved coloured lines and words; an illustrated Japan map poster (aged paper, muted red, small drawings, labels); a hand-drawn mind map on lined paper (outlined boxes, arrows, bulb, gears); a pastel concept map; a Hokusai-style wave (indigo, cream, ochre).

<!-- 15-1152 -->
&#91;image: Reference 21: purple-gold knowledge graph art\]

<!-- 15-1153 -->
Picture 21: Purple-gold knowledge graph art.

<!-- 15-1154 -->
&#91;image: Reference 22: moonlit blue cliffs (night)\]

<!-- 15-1155 -->
Picture 22: Moonlit blue cliffs (night).

<!-- 15-1156 -->
&#91;image: Reference 23: blue-flower samurai (night blue)\]

<!-- 15-1157 -->
Picture 23: Blue-flower samurai (night blue).

<!-- 15-1158 -->
&#91;image: Reference 24: sunset mountains and a motorbike (teal sky, peach and orange)\]

<!-- 15-1159 -->
Picture 24: Sunset mountains and a motorbike (teal sky, peach and orange).

<!-- 15-1160 -->
&#91;image: Reference 25: "Daily mindmap": curved coloured lines with words, a teal box on cream\]

<!-- 15-1161 -->
Picture 25: "Daily mindmap": curved coloured lines with words, a teal box on cream.

<!-- 15-1162 -->
&#91;image: Reference 26: illustrated Japan map poster: aged paper, muted red, small drawings, labels\]

<!-- 15-1163 -->
Picture 26: Illustrated Japan map poster: aged paper, muted red, small drawings, labels.

<!-- 15-1164 -->
&#91;image: Reference 27: hand-drawn mind map on lined paper: outlined boxes, arrows, bulb, gears\]

<!-- 15-1165 -->
Picture 27: Hand-drawn mind map on lined paper: outlined boxes, arrows, bulb, gears.

<!-- 15-1166 -->
&#91;image: Reference 28: pastel concept map\]

<!-- 15-1167 -->
Picture 28: Pastel concept map.

<!-- 15-1168 -->
&#91;image: Reference 29: Hokusai-style wave: indigo, cream, ochre\]

<!-- 15-1169 -->
Picture 29: Hokusai-style wave: indigo, cream, ochre.

<!-- 15-1170 -->
&#91;image: Reference 30: Student Notebook (Vanilla) theme\]

<!-- 15-1171 -->
Picture 30: Student Notebook (Vanilla): "So clean and tidy and so beautiful and elegant." Used for how to categorise things.

<!-- 15-1172 -->
**Art factor pictures**

<!-- 15-1173 -->
&#91;image: Reference 31: woodblock print, Liberty and Fuji with cherry blossom\]

<!-- 15-1174 -->
Picture 31: Woodblock print, Liberty and Fuji with cherry blossom: "pretty refined, I like the edges here" (clean framed edges, ink outlines, flat layered colour).

<!-- 15-1175 -->
&#91;image: Reference 32: sunrise rice terraces\]

<!-- 15-1176 -->
Picture 32: Sunrise rice terraces.

<!-- 15-1177 -->
&#91;image: Reference 33: sunset sea blend\]

<!-- 15-1178 -->
Picture 33: Sunset sea blend: areas flowing softly into each other.

<!-- 15-1179 -->
&#91;image: Reference 34: art nouveau clouds and temple\]

<!-- 15-1180 -->
Picture 34: Art nouveau clouds and temple: ornamental curling clouds.

<!-- 15-1181 -->
**Galaxy graph pictures (my own references)**

<!-- 15-1182 -->
&#91;image: Reference 35: dense graph of thousands of crisp tiny points and hair-thin links\]

<!-- 15-1183 -->
Picture 35: Dense graph of thousands of crisp tiny points and hair-thin links.

<!-- 15-1184 -->
&#91;image: Reference 36: Orion nebula\]

<!-- 15-1185 -->
Picture 36: Orion nebula: vivid, sharp stars on a rich cloud.

<!-- 15-1186 -->
&#91;image: Reference 37: small galaxies linked by thin crisp orbit lines with nebula filaments\]

<!-- 15-1187 -->
Picture 37: Small galaxies linked by thin crisp orbit lines with nebula filaments.

<!-- 15-1188 -->
&#91;image: Reference 38: aurora\]

<!-- 15-1189 -->
Picture 38: Aurora: sharp curtains of light with a reflection.

<!-- 15-1190 -->
&#91;image: Reference 39: "Waterlicht" blue light waves\]

<!-- 15-1191 -->
Picture 39: "Waterlicht" blue light waves: crisp bands of light across the sky.

<!-- 15-1192 -->
&#91;image: Reference 41: Milky Way colours\]

<!-- 15-1193 -->
Picture 41: Milky Way colours.

<!-- 15-1194 -->
&#91;image: Reference 42: Andromeda galaxy\]

<!-- 15-1195 -->
Picture 42: Andromeda galaxy.

<!-- 15-1196 -->
&#91;image: Reference 43: Milky Way over a tree\]

<!-- 15-1197 -->
Picture 43: Milky Way over a tree.

<!-- 15-1198 -->
**My gallery pictures Y1 to Y21**

<!-- 15-1199 -->
Pictures I gave for the artist gallery. Notes are mine where I wrote one; where I wrote none, the line says what the picture shows.

<!-- 15-1200 -->
&#91;image: Reference Y1: my own vault in dark mode\]

<!-- 15-1201 -->
Y1: no note from me; it shows my own vault in dark mode, Projects side bar, phases as columns on a board, AI helper panel on the right.

<!-- 15-1202 -->
&#91;image: Reference Y2: my own vault, phases as boxed lanes\]

<!-- 15-1203 -->
Y2: no note from me; it shows my own vault, phases as boxed lanes of feature cards joined by lines.

<!-- 15-1204 -->
&#91;image: Reference Y3: small diagram plus small box\]

<!-- 15-1205 -->
Y3: small diagram plus small box; neat, clean, lots of information yet cleanly presented.

<!-- 15-1206 -->
&#91;image: Reference Y4: dashboard with percentages, cards and charts at the top\]

<!-- 15-1207 -->
Y4: dashboard with percentages, cards and charts at the top; readable without thinking.

<!-- 15-1208 -->
&#91;image: Reference Y5: file finder like Mac or Windows folders\]

<!-- 15-1209 -->
Y5: file finder like Mac or Windows folders; familiar.

<!-- 15-1210 -->
&#91;image: Reference Y6: clean, balanced spacing, good-quality diagrams\]

<!-- 15-1211 -->
Y6: clean, balanced spacing, good-quality diagrams.

<!-- 15-1212 -->
&#91;image: Reference Y7: diagrams that look interactive and human-made\]

<!-- 15-1213 -->
Y7: diagrams that look interactive and human-made; many sections, organised.

<!-- 15-1214 -->
&#91;image: Reference Y8: the font and the drawn arrows\]

<!-- 15-1215 -->
Y8: the font and the drawn arrows; learning from annotated screenshots.

<!-- 15-1216 -->
&#91;image: Reference Y9: dense colourful sketchnote of a talk\]

<!-- 15-1217 -->
Y9: no note from me; it shows a dense, colourful sketchnote of an Alan Kay talk (Melinda Walker): bold marker lettering, doodles, bright colours.

<!-- 15-1218 -->
&#91;image: Reference Y10: font and objects that read like a visual story, a book vibe. Loved\]

<!-- 15-1219 -->
Y10: font and objects that read like a visual story, a book vibe. Loved.

<!-- 15-1220 -->
&#91;image: Reference Y11: centred story path (good for build stages), text over diagrams\]

<!-- 15-1221 -->
Y11: centred story path (good for build stages), text over diagrams; overall only average.

<!-- 15-1222 -->
&#91;image: Reference Y12: hand-drawn sketchnote in a spiral sketchbook\]

<!-- 15-1223 -->
Y12: no note from me; it shows a hand-drawn sketchnote "Design systems at scale" in a spiral sketchbook: black ink lettering, small doodles, a touch of colour.

<!-- 15-1224 -->
&#91;image: Reference Y13: KPI dashboard advert\]

<!-- 15-1225 -->
Y13: no note from me; it shows a KPI dashboard advert: dark navy, glossy blue 3D icons, charts on a laptop.

<!-- 15-1226 -->
&#91;image: Reference Y14: CRM dashboard\]

<!-- 15-1227 -->
Y14: no note from me; it shows a CRM dashboard: white page, blue number tiles, line charts and donuts.

<!-- 15-1228 -->
&#91;image: Reference Y15: graph view that is visually appealing, synced with the image, translucent. Loved\]

<!-- 15-1229 -->
Y15: graph view that is visually appealing, synced with the image, translucent. Loved.

<!-- 15-1230 -->
&#91;image: Reference Y16: dark dashboard with gradient cards\]

<!-- 15-1231 -->
Y16: no note from me; it shows a dark dashboard with purple and pink gradient cards and an area chart.

<!-- 15-1232 -->
&#91;image: Reference Y17: Obsidian Excalidraw plugin page with a sketched mind map\]

<!-- 15-1233 -->
Y17: no note from me; it shows the Obsidian Excalidraw plugin page, with a hand-sketched mind map example.

<!-- 15-1234 -->
&#91;image: Reference Y18: my vault notebook page in dark mode with stat tiles\]

<!-- 15-1235 -->
Y18: no note from me; it shows my own vault notebook page in dark mode: stat tiles (learned, due) and a "Pages by folder" table.

<!-- 15-1236 -->
&#91;image: Reference Y19: the same notebook page with more stat tiles\]

<!-- 15-1237 -->
Y19: no note from me; it shows the same notebook page with more stat tiles (pages, review cards, due, learned).

<!-- 15-1238 -->
&#91;image: Reference Y20: few words, deep meaning through diagrams and flowcharts, sections forming a dashboard\]

<!-- 15-1239 -->
Y20: few words, deep meaning through diagrams and flowcharts, sections forming a dashboard. "Awesome".

<!-- 15-1240 -->
&#91;image: Reference Y21: Brandy Agerbeck's site, watercolour paint dots\]

<!-- 15-1241 -->
Y21: Brandy Agerbeck's site: the watercolour paint dots. "Look so realistic, but different and unique and pretty".

<!-- 15-1242 -->
**Where pictures live:** every picture sits right beside the rule it belongs to, even when that means showing it twice. The thousands of other original pictures (redrawn screens, mock-ups, proof screenshots, galaxy versions, palettes, banners, app test shots) are listed with their folders in Version 1's picture index, for when an original is needed.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 4. Visuals › Design notes from my other projects</sub>

<!-- 15-1243 -->
#### Design notes from my other projects

<!-- 15-1244 -->
ARIA (dating coach) and the Indo-Western clothing outreach have no design decisions yet.

<!-- 15-1245 -->
**Urban Nursery plant shop website (my friend's business)**

<!-- 15-1246 -->
- **My picks:** Bloomscape is the reference I like most; The Sill screenshot for its quote slider. A rotating quote and review slider with dots; a Google reviews pop-up card that slides in after 2 to 3 screens of scrolling, with a close button; it should feel like a real app running on the phone.

<!-- 15-1247 -->
- **Proposed, not yet confirmed by my friend:** photos lead (big, bright plant photos, little text); calm colours (forest green and cream, terracotta only for buttons); lots of space (a few products per row); soft rounded cards with light shadows and a gentle zoom on hover; mobile first (big buttons, a bottom navigation bar).

<!-- 15-1248 -->
- **The first mock-up's look:** small green labels above each section, big headings with one italic green word, soft mint cards, calm cream space, Fraunces for headings and DM Sans for text.

<!-- 15-1249 -->
**Notion-like app (first idea of the Learning Notes App)**

<!-- 15-1250 -->
- Minimal, simple to use and professional, focused on learning. Three themes: Day, Night and a soothing yellowish tint (this later became Sepia, which I removed).

<!-- 15-1251 -->
**Instagram photo editing**

<!-- 15-1252 -->
- **The feel:** wholesome, colourful, genuine and classy, with quiet confidence; an "Intellectual Traveler" editorial look.

<!-- 15-1253 -->
- **The grade:** warm brown base tones, cinematic colour grading, 35mm film grain, 4:5 vertical framing.

<!-- 15-1254 -->
- **Framing:** show the full group or context, never an isolated crop.

<!-- 15-1255 -->
- **Visual study notes from video transcripts:** emoji section markers, icon anchors, and picture placeholders that show the full screen for context.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 5. Versions</sub>

<!-- 15-1256 -->
#### 5. Versions

<!-- 15-1257 -->
One fixed piece of content is redrawn in every version, so each new diagram skill can be judged side by side against the last.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 5. Versions › How the version test works</sub>

<!-- 15-1258 -->
#### How the version test works

<!-- 15-1259 -->
- **Fixed test subject:** Anthropic's guide on how to make a skill ([Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)). It stays the same in every version.

<!-- 15-1260 -->
- **Each version** redraws that same content, using whatever diagram skills we have added by then.

<!-- 15-1261 -->
- **Each version records:** the diagram, how the content was turned into it, what we used, the style choices, and my verdict.

<!-- 15-1262 -->
- **Compare** versions side by side to judge whether a skill made the picture better and more to our liking.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 5. Versions › Working rules</sub>

<!-- 15-1270 -->
#### Working rules

<!-- 15-1271 -->
These hold only for this version test, not for the rest of the design work.

<!-- 15-1272 -->
- Only this doc is changed; nothing else in the project.

<!-- 15-1273 -->
- No word limit here: note everything, to split into several skills later.

<!-- 15-1274 -->
- Same test subject every version; only the diagram method changes.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 5. Versions › Version 1: baseline, no diagram skill</sub>

<!-- 15-1275 -->
#### Version 1: baseline, no diagram skill

<!-- 15-1276 -->
**Diagram**

<!-- 15-1277 -->
&#91;image: How to make a skill in Claude Code, drawn as a graph: try the task without a skill, note where Claude struggles, write 3 tests, write SKILL.md, run the tests, all pass? then use it; failures and new problems loop back to SKILL.md\]

<!-- 15-1278 -->
The yellow "no" line is the test-and-fix loop; the bottom line is the real-use loop.

<!-- 15-1279 -->
**How the context became the diagram**

<!-- 15-1280 -->
1. **Gather the context.** Collect the source: our conversation plus Anthropic's guide.

<!-- 15-1281 -->
2. **Find the shape.** Decide what kind of thing it is: a straight list, a loop, a branch or a hierarchy. Making a skill is a sequence with one decision and two loops.

<!-- 15-1282 -->
3. **Cut it into steps.** One box per step: a bold action name ("Write 3 tests") plus at most one short line of detail.

<!-- 15-1283 -->
4. **Draw the connections.** Arrows show order. The decision gets labelled exits ("yes", "no"). Each loop gets a line saying why it loops back.

<!-- 15-1284 -->
5. **Lay it out for reading.** Left to right, then wrap to the next row. The main path stays straight; loops run around the outside so no lines cross.

<!-- 15-1285 -->
6. **Use colour for meaning.** Blue = start, purple = the key step, yellow = the decision, green = the end. Everything else stays black.

<!-- 15-1286 -->
7. **Cut words.** The diagram holds only names and short labels; the full explanation stays in the text beside it.

<!-- 15-1287 -->
8. **Check it.** Render it, look at it, fix overlaps, then show it to me before adding it here.

<!-- 15-1288 -->
**What we used**

<!-- 15-1289 -->
- **Idea:** a YouTube slide, "Make it draw the graph, from input to output".

<!-- 15-1290 -->
- **Content:** Anthropic's skill authoring guide.

<!-- 15-1291 -->
- **Tools:** a hand-written SVG image, checked by rendering it in a browser. No diagram skill yet, which makes this the baseline.

<!-- 15-1292 -->
**How to recreate it**

<!-- 15-1293 -->
Paste this prompt, with the next diagram skill loaded:

<!-- 15-1294 -->
> Read Anthropic's skill authoring best practices. Turn "how to make a skill" into one diagram. Find its shape first, one box per step, labelled arrows, loops routed around the outside, colour only for meaning, short labels only. Render and check it before showing me. Then tell me how you turned the content into the diagram.

<!-- 15-1295 -->
**Verdict**

<!-- 15-1296 -->
- [ ] My rating of Version 1 and what I would change: open.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 5. Versions › Next versions</sub>

<!-- 15-1297 -->
#### Next versions

<!-- 15-1298 -->
- Version 2: redraw the same guide with a diagram skill I share (candidates from GitHub: skill-flowchart, diagram-design, graph-engineering). Record it the same way and compare with Version 1.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 7. How we work › Making and checking pictures</sub>

<!-- 15-1369 -->
#### Making and checking pictures

<!-- 15-1370 -->
- Live HTML or SVG pages, big and full width (I judge on the iPad), reusing the shared drawing helpers (watercolour, wash, ink, pencil).

<!-- 15-1371 -->
- One shared kit for every picture (header, rail, range bar) and one source for sample numbers; never hand-type numbers.

<!-- 15-1372 -->
- Screenshot every screen and look at it before showing me.

<!-- 15-1373 -->
- Ask with pictures, not words; show only what changed.

<!-- 15-1374 -->
- Each place gets its own character; the heavy hand-made outline only on key cards, to avoid "the same pattern everywhere".

<!-- 15-1375 -->
- Today's look always stays as the view "Classic" (today's layout, drawn in the current palette inside the shared frame); new looks are added as views, plus "+ View".

<!-- 15-1376 -->
- "New idea" proposals: a yellow label next to the faithful version, at most 3 per round.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 7. How we work › Tools and cost</sub>

<!-- 15-1383 -->
#### Tools and cost

<!-- 15-1384 -->
- Free and local: Style Dictionary, Obsidian snippets and Style Settings, Playwright screenshots, Anthropic skills (frontend-design, theme-factory, canvas-design), shadcn MCP, Penpot MCP (open source).

<!-- 15-1385 -->
- Figma writing needs a paid seat: ask me before any account or money.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › App behaviour notes</sub>

<!-- 15-1570 -->
- **How the drawings are built (all free; nothing calls a paid service):**
  - Sketch look: a drawing is a Markdown file (Name.excalidraw.md) holding the scene as JSON; the Obsidian Excalidraw plugin opens and re-saves it. Two ways to make one: a Node script that writes the file (default; best for batches, Obsidian need not be open), or ExcalidrawAutomate scripts run inside Obsidian (for drawings edited in place). A custom font is set in the plugin. Verify the saved file format once with a hand-saved sample before generating in bulk; write minimal elements and let the plugin tidy them.
  - Mind map structure references: Excalidraw's mind-map guide (spider and tree maps), the Excalidraw Mindmap plugin (colour per branch, collapsible), sketchnote guides (borders, doodles, dividers).
  - Doodle sources: Excalidraw libraries (MIT): storytelling figures, stick figures, speech bubbles, post-its, software architecture, technology logos, lo-fi wireframing kit; a script can copy a library item into any drawing, keeping its group so it moves as one. SVG sets: Doodle Icons by Khushmeen (400+, CC0), Open Doodles by Pablo Stanley (people, CC0), Smashing's 100 doodle icons (credit requested). Keep our own doodle library and reuse it everywhere.
  - Clean look: Obsidian Canvas (JSON Canvas): text, file, link and group nodes; preset or hex colours; labelled groups; edges with sides, arrows and labels. Build the JSON properly, never by gluing strings, and check every edge points to a real node. Limits: no per-node fonts or shapes; slows above a few hundred nodes. For big sets, use a Bases table or cards view instead.
  - Dashboards in Obsidian: Dataview JS tiles in a grid, small inline SVG sparklines, bars and donuts, or a Charts plugin; give your own output a class so the styles reach it.
  - Study bases: each study page carries cover, subject, status, due and progress; a Bases cards view shows covers grouped by subject; a table view tracks with summaries. Covers are made locally, never from a paid image service.
  - Risks to remember: file formats can drift between plugin versions; text widths are estimates, so boxes may need padding; the first approved sample becomes the reference, since no ready warm-paper sketch gallery exists.
