# S05 · part 1 of 11 · Design principles and inspiration

Part of [S05 · Throwaway prototypes: logic, and UI variations to look at](../S05-prototype.md) (contents, and how our workflow fits Matt's /prototype). The design lessons, the north star and feeling, the Sketchbook way, and the apps and references we take ideas from.

## Our workflow, word for word (V3) · 101 blocks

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


---

[Contents](../S05-prototype.md) · [2. The look and the frame](02-look-and-frame.md) →
