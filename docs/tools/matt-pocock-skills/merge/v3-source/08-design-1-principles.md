# Design Rulebook Version 2

Dec 7, 2026 · @PRIYANSHU

Everything learned and liked in Design Testing Version 1, organised as one clean rulebook to turn into design skills. Each rule appears once, with its picture beside it.

**Goal.** This rulebook is the one source of truth for how my apps look and behave, so any AI can design screens I would approve without asking again. It is a clean, reorganised copy of Design Testing Version 1: every rule, every quote in my own words and every fitting picture, with nothing lost. Each picture sits right beside the rule it shows. Replaced or removed rules live in History. The end goal is to turn this rulebook into design skills.

## 1. Principles

Shared by everything.

### North star and feeling

**North star**

Deep capability that feels effortless, like Apple: a simple surface with complex features underneath.

- Smart defaults; nothing to set up before you start.
- Essentials first; more one tap deeper (progressive disclosure).
- The same patterns on every device.
- Pages are purpose driven, simple and uniform.
- Calm visuals.

**The main design rule: clean, tidy, elegant**

Every screen feels calm, sorted into clear boxes, nothing crowded.

&#91;image: Reference: a calm home page with a soft banner, thin dividers, three equal columns and one soft colour\]

What makes it work:

- A soft banner at the top, with a big icon and the page name.
- Thin divider bars separate the page into sections.
- Three equal columns: links on the left, a quote and a picture in the middle, lists on the right.
- Small spaced-out capital headings on a pale strip.
- Little pictures between sections make it feel warm, not empty.
- Bottom part: Reminders and Quick notes side by side, each with "+ Add new".
- One soft colour used everywhere, so it looks calm and elegant.

The picture gives ideas only; colours and style come from the theme.

**Brands we borrow from**

- **Apple:** see North star.
- **Toyota:** reliable, never stuck. Its five habits: see the Principles tab, "Toyota habits".
- **Dieter Rams / Braun:** as little design as possible. Useful, understandable, unobtrusive, honest, thorough to the last detail.
- **Muji:** quiet, no clutter. The content is the hero, not the frame around it.
- **Leica / premium craft:** every control feels precise; motion is smooth; nothing jitters, flickers or jumps.
- **Linear / Things 3:** speed is a feature. Instant response, keyboard and pen shortcuts, no spinners for local actions.
- **Stripe docs / Notion onboarding:** plain words. Every setting says what it does in one line, with a preview where it helps.
- **Samsung One UI and Apple:** the calm, even finish.

**Feeling words**

Premium, clear, inspiring; never AI-made.

### The core principles

**1. The content is the hero.**

- The page is the loudest thing on screen; bars, menus and cards are quiet and step aside.
- Dark mode never uses pure black. Night uses two charcoals, like the Mac: the main area about #1E1E1E, the side bar a little lighter; the warm Sketchbook ink stays on top.
- Both themes, Day and Night, designed with equal care.
- Text lines are about 72 characters wide by default; text size and other reading settings change this automatically.

**2. Simple by default, everything within reach.**

- Essentials visible; everything else one tap away.
- No feature is ever dropped to make a screen simpler.
- Prefer a layout that needs no sideways scroll (overflow goes into "more"); use a sideways scroll only when it is really needed.
- Only one card open at a time, and no card opens from a card.
- Pick on top, manage below.
- Quick pickers close themselves after a pick.
- Starter presets only set starting values and never hide a setting; "Show all settings" reveals every advanced option.
- Depth is folded, one tap away: a page keeps its clean look; the full story (what you get, why, how it works, plan, decisions, history) sits one tap away, folded, and must not spoil the look.
- A card keeps its size and gets no extra line: its title itself says its true purpose.

**3. One job, one part, one name.**

- A thing is built once, used everywhere, and called the same everywhere: in the app, in Settings and in the specs.
- One name per option. The same words for beginners and experts.
- No duplicates: one way to reach each thing. For example, view-switch boxes that repeated the tab bar were removed, and so was a drawn graph that the real graph already covered.
- Labels are names only, with no small type words after them (like "app", "sketch", "clean"): "I like the clean UI".
- A new look applies everywhere at once, not in one place only.

**4. Calm, precise motion.**

- Things glide, never jump; nothing jitters or flickers.
- Nothing animates while typing or drawing.
- Reduced motion turns movement into fades or instant changes.
- A changed control shows nothing extra: the control's own change (a switch flipping, a new value) is the proof.

**5. Every tap has a target.**

- Every control is at least 44 points, big enough to tap with a finger.
- Controls that look small get a bigger, invisible tap area around them.
- Content keeps clear space so nothing hides under a bar.
- Everything works by click, keyboard, finger or pen.
- Hover names are an extra, never the only way to find something.
- Every icon-only button has a hidden name that screen readers say aloud (for example "Delete" on a trash icon).

**6. Shape it as you like.**

- Items go anywhere: columns, sticky notes, pictures beside their text, layouts you can save.
- Bars can be arranged, pinned, docked on any side, or shrunk to a small chip.
- Bars can be dragged, and they snap to the edges.
- A bar never covers the selection.
- While you drag, the page rearranges live so you see the result.

**7. Honest feedback, one Undo.**

- Every change shows at once: the changed part shows its new state, new items slide or fade in, a message offers Undo, rows show tiny live previews.
- One Undo reverses any change.
- Delete sits last in menus, in red, the only red button on a bar.
- Before a big delete, a dialog asks: "Are you sure you want to delete this?", with the item's name (for example "Are you sure you want to delete the notebook Physics?").
- Messages appear only for errors, for Undo, or for results not visible on screen.
- AI changes are shown for approval first, with one-tap undo.
- One problem message at a time: when several things go wrong, only the most important one shows; a bright banner for things that need me now, a calm banner for the rest.
- Honest labels, no surprise costs: a free AI says "Free; Google may use data to improve products"; AI spends money only with my consent and within limits.
- Anything the AI makes can be changed with the normal tools: a pen mark or highlight erased, a picture moved and resized, each shape, its text and each arrow changed, any text, card or mind map edited.

**8. Fast is a feature.**

- Local actions respond at once, with no spinners for things on the device.
- New screens load only when opened, so the app starts fast.
- While things move, up to 120 frames per second where the screen supports it, otherwise 60.
- When nothing moves, the screen drops to a lower rate to save battery.
- Movement uses spring animations: things keep their speed, then slow down and settle naturally.
- When you drop a dragged item, a spring carries it into its place with the speed of your finger, and as it arrives it gives a light squeeze (bigger after a fast flick, barely visible after a slow drop): one smooth motion, never a snap or jump.
- Anything can be grabbed mid-motion and follows the finger at once.
- Each feature states its speed limit: the most time it may take.

**9. Reliable, never stuck.**

- A fault is made to happen again on purpose, fixed at its root, and tested again.
- Tricky cases are always tested: fast taps, pen versus finger, offline, reload.
- Nothing waits without a message and a way out (like Cancel or Back).
- Mistake-proof design: the wrong action is made impossible (poka-yoke), for example a Save button that cannot be pressed twice.

**10. Plain words, the same everywhere.**

- One-line explanations in everyday language.
- Sentence case: "Time range", not "Time Range".
- A rule is about twelve words.
- Specific names: "Fountain pen", not "Pen"; "Time range", not "Period".
- Plain words for hard words: a "Words" pop-up explains Database, View, Chart, Formula, Rollup and Block in everyday words.

**11. Customisation you can see.**

- Everything is customisable, and customising has its own proper screen, not a hidden list of switches.
- That screen shows pictures of each choice, live previews that change as you adjust, and starter presets that set many options in one tap.
- A setting is never just a word and a switch when a picture can show what it does.

**12. The frame stays intact.**

- The main bars and the side panel are solid and fixed.
- Nothing floats over them or hides them, because the tools on them are what the work needs.
- Pop-ups, selection bars and messages live inside the content area, never across the frame.
- A floating bar joins the frame only once pinned.

**13. Everything that opens can be closed, the same way everywhere.**

- Every menu, pop-up, sheet and dialog has a ✕ to close it.
- The ✕ has a 44 px tap area, so it is easy to hit even when the icon looks small.
- Where it sits: on sheets, ✕ top left and ✓ top right; on small dialogs, ✕ top right.
- Other ways to close: choosing an item, a tap outside, Esc, or scrolling the page. Quick pickers close themselves after a pick.
- The first tap outside only closes; it never also presses what is underneath. Taps inside never reach the page.
- One pop-up open at a time.
- Closing never loses work by surprise: on a sheet nothing changes until ✓, and ✕ cancels. An edit or layout mode has ✓ to keep, ✕ to cancel and a Reset.
- Dialogs: Enter confirms, Esc cancels; the footer has Cancel plus one action on the right.
- Typing fields in the app (search and the like) get a ✕ to clear them, because Pencil typos are common.
- Toasts carry ✕ and Undo. A reminder box's ✕ offers "Remind me later" and "Don't remind me", both undoable.
- A card closes faster than it opens: 130 ms out, 200 ms in.
- Two exceptions: the Action bar has no ✕ (its pin folds it instead), and the recording pill can never be dismissed, because it is the proof the microphone is on.
- Full details: Part 3, More, sheets, dialogs and menus.

### Simple, but nothing lost

**Beginner and Professional**

- Beginners see calm essentials.
- Professionals get everything, grouped by task, most-used first, with rare options one tap deeper.
- Both levels customise the same way: anyone can add a feature with one click, or remove one they do not need. A beginner can build up towards Professional; a professional can trim down to only what they use. For example, the Beginner tool bar shows 3 of 10 tools, with "+" and edit to add the rest.
- Customising works in two places: right where the feature sits (one click) and in Settings. Users shape anything to their own needs: whatever they want, however they want.
- No feature is lost at either level; a removed feature can always be added back.
- The words are the same at both levels.

**One owner, one design**

- First ask who the build is for.
- A personal build (like the vault): the defaults are my picks: it starts in Professional, with every tool there. No first-run guides, no general-user tuning, no extra languages.
- An app for other people: Beginner and Professional levels apply, and a guided tour runs on first launch, matched to experience (New, Used a little, Experienced). It can be replayed from Help.

**New look, old features: all of them**

"The theme and the colours I loved the new ones, but the functionality and the features I loved the old one. We did not utilize all the features. They were there for a purpose."

- Every redesigned screen keeps every function of the old one.
- A picture that drops a button, count, view, filter, menu or panel is wrong, however nice it looks.
- Before a new screen is shown, it gets a checklist of the old features, each ticked off in the new picture.
- We make a plan first, then build, so losing a feature is unlikely; the checklist is the safety check.

**Never delete a look**

"Don't delete the old stuff. If there is something new, just add a theme out of it, maybe a theme view, so that we don't lose features."

- When a screen gets a new design, its old look is never thrown away.
- The old look becomes a theme you can pick only when I say so.
- Otherwise it is saved in History, with its picture, as a record.
- Either way, no feature is lost.

**Keep, but don't crowd**

"Many features have been lost in the name of simplicity." "Nothing should be left untouched. At the same time, nothing important should be ruined just for the sake of keeping everything."

*When simplifying:*

- Every feature must still have a place afterwards.
- Each leftover item is kept, changed or dropped, with a reason.

*When it gets crowded:*

- A crowded screen is flagged.
- What is important is never ruined just to keep everything.

### The Sketchbook way

**The eight Sketchbook rules**

1. **Picture first, words label.** The drawing carries the idea; words only name things.
2. **Clean bones, hand-made skin.** Strict spacing and alignment; loose pen, letters and paint. Pages look hand-made but are never cluttered: even spacing, clear blocks, balance.
3. **One big idea per block.** Size shows importance: one big idea, smaller related things around it.
4. **Every page is a path.** Numbers, arrows or a road guide the eye, so a page reads like a journey or a story: a road, a process, a storyboard.
5. **Colour means something, the same everywhere.** Uniform in every theme: area colours, tab order, where things sit on each page kind, icon meanings, a heading with a bar under it.
6. **Dashboards are clean maps, not drawings.** They read at a glance: percentages, cards, small charts, a heading with a bar under it. The hand-made style does not suit them; paint only as small accents.

   &#91;image: Reference: coloured number boxes with an icon, a big number and the change\]

   Picture: coloured number boxes with an icon, a big number and the change.

   &#91;image: Reference: a full analytics page built from calm modular blocks\]

   Picture: a full analytics page built from calm modular blocks: lots of information, nothing messy.
7. **One drawing kit everywhere.** Boxes, dividers, numbers, bullets, task and idea icons, boxes joined by arrows, clouds and shapes that group ideas. Every theme draws the same set in its own way.
8. **Clouds yes; glow, neon and gloss only where the theme fits.**
   - Clouds are allowed: cloud shapes that group ideas, and hand-drawn decorative clouds in small doses.
   - Sketchbook theme (warm paper and ink): no gloss, no neon. No glow either.
   - Galaxy graph and night visuals: glow fits ("bigger waves of light, more like a nebula"). Neon stays out, even there.
   - No generic "AI gloss" look anywhere.

**What my picks show**

- **Realistic but hand-drawn pictures.** Icons feel drawn yet real (without a pen or hand in them), coloured-pencil texture, watercolour dots.

&#91;image: Reference: diagrams that look interactive and human-made\]

- **Tiny handwriting for tiny facts.** Small labels and keys in small handwriting.

&#91;image: Reference: the font and the drawn arrows\]

- **Familiar finding.** Folders that look like Mac or Windows.

&#91;image: Reference: file finder like Mac or Windows folders\]

- **Too much information is harmful; make it more like human.**

**One family, different products**

All screens share the same theme (paper, ink, palette, fonts, icons, corners), but each screen is its own kind of product with its own way of drawing.

- **Mind map:** the most visual and artistic (illustrator, sketchnote).

&#91;image: Reference: mind map A, the sketchnote poster\]

- **Summary:** its own visual story (road, storyboard).
- **Notes:** a hand-made reading page (paint boxes, quotes).

&#91;image: Screen: Notes, notebook look\]

- **Database:** focused on accuracy; a clean table, only a light touch of the theme.

&#91;image: Screen: Database, ledger view\]

- **Dashboard:** visual data: graphs, a map, numbers at a glance.

&#91;image: Screen: Page dashboard, path layout\]

- **Side panels:** their own product, modelled on the Cupertino Obsidian theme's side bar and categories, in our own version.

&#91;image: Screen: Side bar, areas\]

"The same pattern repeats in most places" is a fault: each tab must have its own character.

**Art factor**

Keep the theme; raise the art. For illustrations (banners, summary road, mind map art, galaxy graph, home banner):

- **Refined edges:** clean ink outlines and a framed border, like a woodblock print.

&#91;image: Reference: woodblock print, Liberty and Fuji with cherry blossom\]

- **Organised story:** every element placed to lead the eye; the picture tells a story.

&#91;image: Reference: Hokusai indigo wave banner (loved)\]

- **Soft blends:** areas (sky and water, day and night) flow into each other gradually.

&#91;image: Reference: sunset sea blend\]

- **Ornamental curling clouds and rich detail,** but only in small doses; never a busy picture behind work ("too much distraction").

&#91;image: Reference: art nouveau clouds and temple\]

Pictures are decoration at the edges (banners, empty states, covers); reading and data areas stay calm.

### Not AI-made

**What to avoid**

- Inter or Roboto everywhere.
- Purple-on-white gradients.
- Glow and neon, except where the theme fits (see Sketchbook rule 8).
- Glassy gloss on content.
- Three identical feature cards.
- Cookie-cutter layouts.
- Flat empty backgrounds.
- Placeholder text.

**Instead**

- Commit to one look.
- Strong size and weight contrast.
- Real content.
- Many kinds of element, few of each.
- "Fewer things at once, more useful."
- Depth one tap away.

**Quality bar**

- Text contrast 4.5:1 or more; large text 3:1 or more; icons and controls 3:1 or more.
- Touch targets 44 pt or more.
- No overlap, no cut-off text.
- Paint covers whole words.
- Light and dark (night paper) both done.
- iPad first; the PC uses the same design.

**The finish line**

No bugs, looks like the approved pictures, works properly, reliable, and refined in the small things (hover, selected and drag states in natural tones): "a finished product".

### Real, meaningful content

- **Tell the story, not just the count.** A view shows what went in, what came out, how long it took, how many rounds, the flow and what was learned. "Not I made a lot of pizzas, but this much flour was needed, this much is done, cooked this long, this many cycles."
- **Real data, never generic.** Every chart, ring, board and flow shows our own real flow, read from our records. Visual quality now, no compromise.
- **Stories must give an idea.** A summary story that tells nothing is a fault: "What do I get an idea from this story? It is meaningless."
- **New parts look new and feel alive.** Cards that look like "the oldest kind of way" are rejected; every new part follows the new design rules and is visually interactive (tappable counts, live bars). A page format that is less interactive than earlier pages is sent back, even if its content passes.

&#91;image: Reference: project cards with cover photos\]

Project cards: cover photos make the page feel alive; clear order on each card (name, dates and category, progress, tasks left, days to deadline).

### Inspiration and references

**Likes:** editorial calm, Swiss minimalism, dark SaaS (the way Linear, Apple, Notion and Raycast do it), modular cards, soft organic corners. Loved apps: Notion, GoodNotes, Notability. The calm, even finish of Samsung One UI and Apple.

**Rejections:** a bar that looks out of place; a control that does not show its purpose; previews that pop out too much or cover the result; empty previews; subtle changes you cannot see; a blurry reading bar; dull list rows; old icons in a new picture; the heavy, uneven, loud look of generic old Android; too many changes at once.

References are for learning, never for copying.

**Style references** (style only, colours from the theme):

&#91;image: Reference: coloured number boxes with an icon, a big number and the change\]

Modular cards: coloured boxes with an icon, a big number and the change.

&#91;image: Reference: a full analytics page built from calm modular blocks\]

A whole page of calm, modular blocks: lots of information, nothing messy.

**Artists, not AI.** The pages "looked AI-made"; the look should be an artist's, "like a professional artist with a lot of creativity, maybe a doodle artist or a great theme artist".

**Artists liked most** (strongest first):

- Makayla Lewis and Eva-Lotta Lamm (Visual starter kit): "the most best ones".
- Dear Data and Austin Kleon: "liked a lot".
- Verbal to Visual: liked.
- Brandy Agerbeck: the watercolour paint dots, "so realistic, but different and unique and pretty".

What this means for the look: white or warm paper, black ink hand lettering, airy space (Eva-Lotta), bold colour and small characters (Makayla), colour as hand-drawn data marks with a legend (Dear Data), marker lists (Kleon), real watercolour dots as colour accents (Brandy).

**Liked in other people's vaults and note pages:**

1. A right side bar as a cockpit: a calendar on top, then tasks (Overdue, Due today, Due in the next two weeks).
2. A small local graph at the top left, a round cluster of dots.
3. A big real photo at the top of a page, the page's colours matching the photo.
4. Graphs with big labelled dots and one accent colour for links.
5. Clean bordered boxes for Projects, Areas, Resources, Archives: tinted fills, coloured borders, a one-line definition, numbered links.
6. Coloured folder bars in the file tree (each top folder a soft colour band).
7. Area cards with a picture on top, life-progress and task-progress bars.
8. Handwritten-style study notes: title lettering, highlighter marks, small drawings, grid paper, pastel colours.
9. Card views with cover images and ratings; canvases with pictures and arrows; sticky-note cards with handwriting.

**Not liked:** a generated look, icon patterns that feel templated, mixed emoji.

**Student Notebook (Vanilla):** "So clean and tidy and so beautiful and elegant. It could be used in a design principle for how to categorise things and make it really beautiful."

**How references are used:** "These are references to learn from. Do not forget the old things we have decided on; I loved them too. These are what could be improved versions of them, so we can make the best design principle in one go, and then just repeat it again and again."

**Top ten app lessons.** We take functions and interactions, never an app's art, icons or exact layout.

1. **Kindle:** minimal chrome; the book comes first; settings live in one sheet inside the reader.
2. **GoodNotes:** tool, then its options, then a detail card; the same everywhere.
3. **Notion:** one data layer with many views; templates drive growth; avoid the blank page.
4. **OneNote:** the binder structure (notebook, coloured section tabs, pages) is intuitive; avoid sync confusion with clear status text.
5. **Word:** a heading tree beside the document is the best long-text navigation.
6. **Anki:** power comes from filters; beginners suffer from jargon (suspend, bury, ease); use plain words.
7. **Readwise:** highlights only matter if you see them again; the review loop makes them stick.
8. **Sunsama, Todoist, TickTick:** a calm daily ritual beats a big dashboard; capture must be one step.
9. **Toggl:** one big button, projects only; timers survive reloads.
10. **Audible:** the sleep timer and the mini player earn their place; make them reachable everywhere.
