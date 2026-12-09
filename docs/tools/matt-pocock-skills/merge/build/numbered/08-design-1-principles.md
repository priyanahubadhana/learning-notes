[[08-0001]]
# Design Rulebook Version 2

[[08-0002]]
Dec 7, 2026 · @PRIYANSHU

[[08-0003]]
Everything learned and liked in Design Testing Version 1, organised as one clean rulebook to turn into design skills. Each rule appears once, with its picture beside it.

[[08-0004]]
**Goal.** This rulebook is the one source of truth for how my apps look and behave, so any AI can design screens I would approve without asking again. It is a clean, reorganised copy of Design Testing Version 1: every rule, every quote in my own words and every fitting picture, with nothing lost. Each picture sits right beside the rule it shows. Replaced or removed rules live in History. The end goal is to turn this rulebook into design skills.

[[08-0005]]
## 1. Principles

[[08-0006]]
Shared by everything.

[[08-0007]]
### North star and feeling

[[08-0008]]
**North star**

[[08-0009]]
Deep capability that feels effortless, like Apple: a simple surface with complex features underneath.

[[08-0010]]
- Smart defaults; nothing to set up before you start.

[[08-0011]]
- Essentials first; more one tap deeper (progressive disclosure).

[[08-0012]]
- The same patterns on every device.

[[08-0013]]
- Pages are purpose driven, simple and uniform.

[[08-0014]]
- Calm visuals.

[[08-0015]]
**The main design rule: clean, tidy, elegant**

[[08-0016]]
Every screen feels calm, sorted into clear boxes, nothing crowded.

[[08-0017]]
&#91;image: Reference: a calm home page with a soft banner, thin dividers, three equal columns and one soft colour\]

[[08-0018]]
What makes it work:

[[08-0019]]
- A soft banner at the top, with a big icon and the page name.

[[08-0020]]
- Thin divider bars separate the page into sections.

[[08-0021]]
- Three equal columns: links on the left, a quote and a picture in the middle, lists on the right.

[[08-0022]]
- Small spaced-out capital headings on a pale strip.

[[08-0023]]
- Little pictures between sections make it feel warm, not empty.

[[08-0024]]
- Bottom part: Reminders and Quick notes side by side, each with "+ Add new".

[[08-0025]]
- One soft colour used everywhere, so it looks calm and elegant.

[[08-0026]]
The picture gives ideas only; colours and style come from the theme.

[[08-0027]]
**Brands we borrow from**

[[08-0028]]
- **Apple:** see North star.

[[08-0029]]
- **Toyota:** reliable, never stuck. Its five habits: see the Principles tab, "Toyota habits".

[[08-0030]]
- **Dieter Rams / Braun:** as little design as possible. Useful, understandable, unobtrusive, honest, thorough to the last detail.

[[08-0031]]
- **Muji:** quiet, no clutter. The content is the hero, not the frame around it.

[[08-0032]]
- **Leica / premium craft:** every control feels precise; motion is smooth; nothing jitters, flickers or jumps.

[[08-0033]]
- **Linear / Things 3:** speed is a feature. Instant response, keyboard and pen shortcuts, no spinners for local actions.

[[08-0034]]
- **Stripe docs / Notion onboarding:** plain words. Every setting says what it does in one line, with a preview where it helps.

[[08-0035]]
- **Samsung One UI and Apple:** the calm, even finish.

[[08-0036]]
**Feeling words**

[[08-0037]]
Premium, clear, inspiring; never AI-made.

[[08-0038]]
### The core principles

[[08-0039]]
**1. The content is the hero.**

[[08-0040]]
- The page is the loudest thing on screen; bars, menus and cards are quiet and step aside.

[[08-0041]]
- Dark mode never uses pure black. Night uses two charcoals, like the Mac: the main area about #1E1E1E, the side bar a little lighter; the warm Sketchbook ink stays on top.

[[08-0042]]
- Both themes, Day and Night, designed with equal care.

[[08-0043]]
- Text lines are about 72 characters wide by default; text size and other reading settings change this automatically.

[[08-0044]]
**2. Simple by default, everything within reach.**

[[08-0045]]
- Essentials visible; everything else one tap away.

[[08-0046]]
- No feature is ever dropped to make a screen simpler.

[[08-0047]]
- Prefer a layout that needs no sideways scroll (overflow goes into "more"); use a sideways scroll only when it is really needed.

[[08-0048]]
- Only one card open at a time, and no card opens from a card.

[[08-0049]]
- Pick on top, manage below.

[[08-0050]]
- Quick pickers close themselves after a pick.

[[08-0051]]
- Starter presets only set starting values and never hide a setting; "Show all settings" reveals every advanced option.

[[08-0052]]
- Depth is folded, one tap away: a page keeps its clean look; the full story (what you get, why, how it works, plan, decisions, history) sits one tap away, folded, and must not spoil the look.

[[08-0053]]
- A card keeps its size and gets no extra line: its title itself says its true purpose.

[[08-0054]]
**3. One job, one part, one name.**

[[08-0055]]
- A thing is built once, used everywhere, and called the same everywhere: in the app, in Settings and in the specs.

[[08-0056]]
- One name per option. The same words for beginners and experts.

[[08-0057]]
- No duplicates: one way to reach each thing. For example, view-switch boxes that repeated the tab bar were removed, and so was a drawn graph that the real graph already covered.

[[08-0058]]
- Labels are names only, with no small type words after them (like "app", "sketch", "clean"): "I like the clean UI".

[[08-0059]]
- A new look applies everywhere at once, not in one place only.

[[08-0060]]
**4. Calm, precise motion.**

[[08-0061]]
- Things glide, never jump; nothing jitters or flickers.

[[08-0062]]
- Nothing animates while typing or drawing.

[[08-0063]]
- Reduced motion turns movement into fades or instant changes.

[[08-0064]]
- A changed control shows nothing extra: the control's own change (a switch flipping, a new value) is the proof.

[[08-0065]]
**5. Every tap has a target.**

[[08-0066]]
- Every control is at least 44 points, big enough to tap with a finger.

[[08-0067]]
- Controls that look small get a bigger, invisible tap area around them.

[[08-0068]]
- Content keeps clear space so nothing hides under a bar.

[[08-0069]]
- Everything works by click, keyboard, finger or pen.

[[08-0070]]
- Hover names are an extra, never the only way to find something.

[[08-0071]]
- Every icon-only button has a hidden name that screen readers say aloud (for example "Delete" on a trash icon).

[[08-0072]]
**6. Shape it as you like.**

[[08-0073]]
- Items go anywhere: columns, sticky notes, pictures beside their text, layouts you can save.

[[08-0074]]
- Bars can be arranged, pinned, docked on any side, or shrunk to a small chip.

[[08-0075]]
- Bars can be dragged, and they snap to the edges.

[[08-0076]]
- A bar never covers the selection.

[[08-0077]]
- While you drag, the page rearranges live so you see the result.

[[08-0078]]
**7. Honest feedback, one Undo.**

[[08-0079]]
- Every change shows at once: the changed part shows its new state, new items slide or fade in, a message offers Undo, rows show tiny live previews.

[[08-0080]]
- One Undo reverses any change.

[[08-0081]]
- Delete sits last in menus, in red, the only red button on a bar.

[[08-0082]]
- Before a big delete, a dialog asks: "Are you sure you want to delete this?", with the item's name (for example "Are you sure you want to delete the notebook Physics?").

[[08-0083]]
- Messages appear only for errors, for Undo, or for results not visible on screen.

[[08-0084]]
- AI changes are shown for approval first, with one-tap undo.

[[08-0085]]
- One problem message at a time: when several things go wrong, only the most important one shows; a bright banner for things that need me now, a calm banner for the rest.

[[08-0086]]
- Honest labels, no surprise costs: a free AI says "Free; Google may use data to improve products"; AI spends money only with my consent and within limits.

[[08-0087]]
- Anything the AI makes can be changed with the normal tools: a pen mark or highlight erased, a picture moved and resized, each shape, its text and each arrow changed, any text, card or mind map edited.

[[08-0088]]
**8. Fast is a feature.**

[[08-0089]]
- Local actions respond at once, with no spinners for things on the device.

[[08-0090]]
- New screens load only when opened, so the app starts fast.

[[08-0091]]
- While things move, up to 120 frames per second where the screen supports it, otherwise 60.

[[08-0092]]
- When nothing moves, the screen drops to a lower rate to save battery.

[[08-0093]]
- Movement uses spring animations: things keep their speed, then slow down and settle naturally.

[[08-0094]]
- When you drop a dragged item, a spring carries it into its place with the speed of your finger, and as it arrives it gives a light squeeze (bigger after a fast flick, barely visible after a slow drop): one smooth motion, never a snap or jump.

[[08-0095]]
- Anything can be grabbed mid-motion and follows the finger at once.

[[08-0096]]
- Each feature states its speed limit: the most time it may take.

[[08-0097]]
**9. Reliable, never stuck.**

[[08-0098]]
- A fault is made to happen again on purpose, fixed at its root, and tested again.

[[08-0099]]
- Tricky cases are always tested: fast taps, pen versus finger, offline, reload.

[[08-0100]]
- Nothing waits without a message and a way out (like Cancel or Back).

[[08-0101]]
- Mistake-proof design: the wrong action is made impossible (poka-yoke), for example a Save button that cannot be pressed twice.

[[08-0102]]
**10. Plain words, the same everywhere.**

[[08-0103]]
- One-line explanations in everyday language.

[[08-0104]]
- Sentence case: "Time range", not "Time Range".

[[08-0105]]
- A rule is about twelve words.

[[08-0106]]
- Specific names: "Fountain pen", not "Pen"; "Time range", not "Period".

[[08-0107]]
- Plain words for hard words: a "Words" pop-up explains Database, View, Chart, Formula, Rollup and Block in everyday words.

[[08-0108]]
**11. Customisation you can see.**

[[08-0109]]
- Everything is customisable, and customising has its own proper screen, not a hidden list of switches.

[[08-0110]]
- That screen shows pictures of each choice, live previews that change as you adjust, and starter presets that set many options in one tap.

[[08-0111]]
- A setting is never just a word and a switch when a picture can show what it does.

[[08-0112]]
**12. The frame stays intact.**

[[08-0113]]
- The main bars and the side panel are solid and fixed.

[[08-0114]]
- Nothing floats over them or hides them, because the tools on them are what the work needs.

[[08-0115]]
- Pop-ups, selection bars and messages live inside the content area, never across the frame.

[[08-0116]]
- A floating bar joins the frame only once pinned.

[[08-0117]]
**13. Everything that opens can be closed, the same way everywhere.**

[[08-0118]]
- Every menu, pop-up, sheet and dialog has a ✕ to close it.

[[08-0119]]
- The ✕ has a 44 px tap area, so it is easy to hit even when the icon looks small.

[[08-0120]]
- Where it sits: on sheets, ✕ top left and ✓ top right; on small dialogs, ✕ top right.

[[08-0121]]
- Other ways to close: choosing an item, a tap outside, Esc, or scrolling the page. Quick pickers close themselves after a pick.

[[08-0122]]
- The first tap outside only closes; it never also presses what is underneath. Taps inside never reach the page.

[[08-0123]]
- One pop-up open at a time.

[[08-0124]]
- Closing never loses work by surprise: on a sheet nothing changes until ✓, and ✕ cancels. An edit or layout mode has ✓ to keep, ✕ to cancel and a Reset.

[[08-0125]]
- Dialogs: Enter confirms, Esc cancels; the footer has Cancel plus one action on the right.

[[08-0126]]
- Typing fields in the app (search and the like) get a ✕ to clear them, because Pencil typos are common.

[[08-0127]]
- Toasts carry ✕ and Undo. A reminder box's ✕ offers "Remind me later" and "Don't remind me", both undoable.

[[08-0128]]
- A card closes faster than it opens: 130 ms out, 200 ms in.

[[08-0129]]
- Two exceptions: the Action bar has no ✕ (its pin folds it instead), and the recording pill can never be dismissed, because it is the proof the microphone is on.

[[08-0130]]
- Full details: Part 3, More, sheets, dialogs and menus.

[[08-0131]]
### Simple, but nothing lost

[[08-0132]]
**Beginner and Professional**

[[08-0133]]
- Beginners see calm essentials.

[[08-0134]]
- Professionals get everything, grouped by task, most-used first, with rare options one tap deeper.

[[08-0135]]
- Both levels customise the same way: anyone can add a feature with one click, or remove one they do not need. A beginner can build up towards Professional; a professional can trim down to only what they use. For example, the Beginner tool bar shows 3 of 10 tools, with "+" and edit to add the rest.

[[08-0136]]
- Customising works in two places: right where the feature sits (one click) and in Settings. Users shape anything to their own needs: whatever they want, however they want.

[[08-0137]]
- No feature is lost at either level; a removed feature can always be added back.

[[08-0138]]
- The words are the same at both levels.

[[08-0139]]
**One owner, one design**

[[08-0140]]
- First ask who the build is for.

[[08-0141]]
- A personal build (like the vault): the defaults are my picks: it starts in Professional, with every tool there. No first-run guides, no general-user tuning, no extra languages.

[[08-0142]]
- An app for other people: Beginner and Professional levels apply, and a guided tour runs on first launch, matched to experience (New, Used a little, Experienced). It can be replayed from Help.

[[08-0143]]
**New look, old features: all of them**

[[08-0144]]
"The theme and the colours I loved the new ones, but the functionality and the features I loved the old one. We did not utilize all the features. They were there for a purpose."

[[08-0145]]
- Every redesigned screen keeps every function of the old one.

[[08-0146]]
- A picture that drops a button, count, view, filter, menu or panel is wrong, however nice it looks.

[[08-0147]]
- Before a new screen is shown, it gets a checklist of the old features, each ticked off in the new picture.

[[08-0148]]
- We make a plan first, then build, so losing a feature is unlikely; the checklist is the safety check.

[[08-0149]]
**Never delete a look**

[[08-0150]]
"Don't delete the old stuff. If there is something new, just add a theme out of it, maybe a theme view, so that we don't lose features."

[[08-0151]]
- When a screen gets a new design, its old look is never thrown away.

[[08-0152]]
- The old look becomes a theme you can pick only when I say so.

[[08-0153]]
- Otherwise it is saved in History, with its picture, as a record.

[[08-0154]]
- Either way, no feature is lost.

[[08-0155]]
**Keep, but don't crowd**

[[08-0156]]
"Many features have been lost in the name of simplicity." "Nothing should be left untouched. At the same time, nothing important should be ruined just for the sake of keeping everything."

[[08-0157]]
*When simplifying:*

[[08-0158]]
- Every feature must still have a place afterwards.

[[08-0159]]
- Each leftover item is kept, changed or dropped, with a reason.

[[08-0160]]
*When it gets crowded:*

[[08-0161]]
- A crowded screen is flagged.

[[08-0162]]
- What is important is never ruined just to keep everything.

[[08-0163]]
### The Sketchbook way

[[08-0164]]
**The eight Sketchbook rules**

[[08-0165]]
1. **Picture first, words label.** The drawing carries the idea; words only name things.

[[08-0166]]
2. **Clean bones, hand-made skin.** Strict spacing and alignment; loose pen, letters and paint. Pages look hand-made but are never cluttered: even spacing, clear blocks, balance.

[[08-0167]]
3. **One big idea per block.** Size shows importance: one big idea, smaller related things around it.

[[08-0168]]
4. **Every page is a path.** Numbers, arrows or a road guide the eye, so a page reads like a journey or a story: a road, a process, a storyboard.

[[08-0169]]
5. **Colour means something, the same everywhere.** Uniform in every theme: area colours, tab order, where things sit on each page kind, icon meanings, a heading with a bar under it.

[[08-0170]]
6. **Dashboards are clean maps, not drawings.** They read at a glance: percentages, cards, small charts, a heading with a bar under it. The hand-made style does not suit them; paint only as small accents.

   &#91;image: Reference: coloured number boxes with an icon, a big number and the change\]

   Picture: coloured number boxes with an icon, a big number and the change.

   &#91;image: Reference: a full analytics page built from calm modular blocks\]

   Picture: a full analytics page built from calm modular blocks: lots of information, nothing messy.

[[08-0171]]
7. **One drawing kit everywhere.** Boxes, dividers, numbers, bullets, task and idea icons, boxes joined by arrows, clouds and shapes that group ideas. Every theme draws the same set in its own way.

[[08-0172]]
8. **Clouds yes; glow, neon and gloss only where the theme fits.**
   - Clouds are allowed: cloud shapes that group ideas, and hand-drawn decorative clouds in small doses.
   - Sketchbook theme (warm paper and ink): no gloss, no neon. No glow either.
   - Galaxy graph and night visuals: glow fits ("bigger waves of light, more like a nebula"). Neon stays out, even there.
   - No generic "AI gloss" look anywhere.

[[08-0173]]
**What my picks show**

[[08-0174]]
- **Realistic but hand-drawn pictures.** Icons feel drawn yet real (without a pen or hand in them), coloured-pencil texture, watercolour dots.

[[08-0175]]
&#91;image: Reference: diagrams that look interactive and human-made\]

[[08-0176]]
- **Tiny handwriting for tiny facts.** Small labels and keys in small handwriting.

[[08-0177]]
&#91;image: Reference: the font and the drawn arrows\]

[[08-0178]]
- **Familiar finding.** Folders that look like Mac or Windows.

[[08-0179]]
&#91;image: Reference: file finder like Mac or Windows folders\]

[[08-0180]]
- **Too much information is harmful; make it more like human.**

[[08-0181]]
**One family, different products**

[[08-0182]]
All screens share the same theme (paper, ink, palette, fonts, icons, corners), but each screen is its own kind of product with its own way of drawing.

[[08-0183]]
- **Mind map:** the most visual and artistic (illustrator, sketchnote).

[[08-0184]]
&#91;image: Reference: mind map A, the sketchnote poster\]

[[08-0185]]
- **Summary:** its own visual story (road, storyboard).

[[08-0186]]
- **Notes:** a hand-made reading page (paint boxes, quotes).

[[08-0187]]
&#91;image: Screen: Notes, notebook look\]

[[08-0188]]
- **Database:** focused on accuracy; a clean table, only a light touch of the theme.

[[08-0189]]
&#91;image: Screen: Database, ledger view\]

[[08-0190]]
- **Dashboard:** visual data: graphs, a map, numbers at a glance.

[[08-0191]]
&#91;image: Screen: Page dashboard, path layout\]

[[08-0192]]
- **Side panels:** their own product, modelled on the Cupertino Obsidian theme's side bar and categories, in our own version.

[[08-0193]]
&#91;image: Screen: Side bar, areas\]

[[08-0194]]
"The same pattern repeats in most places" is a fault: each tab must have its own character.

[[08-0195]]
**Art factor**

[[08-0196]]
Keep the theme; raise the art. For illustrations (banners, summary road, mind map art, galaxy graph, home banner):

[[08-0197]]
- **Refined edges:** clean ink outlines and a framed border, like a woodblock print.

[[08-0198]]
&#91;image: Reference: woodblock print, Liberty and Fuji with cherry blossom\]

[[08-0199]]
- **Organised story:** every element placed to lead the eye; the picture tells a story.

[[08-0200]]
&#91;image: Reference: Hokusai indigo wave banner (loved)\]

[[08-0201]]
- **Soft blends:** areas (sky and water, day and night) flow into each other gradually.

[[08-0202]]
&#91;image: Reference: sunset sea blend\]

[[08-0203]]
- **Ornamental curling clouds and rich detail,** but only in small doses; never a busy picture behind work ("too much distraction").

[[08-0204]]
&#91;image: Reference: art nouveau clouds and temple\]

[[08-0205]]
Pictures are decoration at the edges (banners, empty states, covers); reading and data areas stay calm.

[[08-0206]]
### Not AI-made

[[08-0207]]
**What to avoid**

[[08-0208]]
- Inter or Roboto everywhere.

[[08-0209]]
- Purple-on-white gradients.

[[08-0210]]
- Glow and neon, except where the theme fits (see Sketchbook rule 8).

[[08-0211]]
- Glassy gloss on content.

[[08-0212]]
- Three identical feature cards.

[[08-0213]]
- Cookie-cutter layouts.

[[08-0214]]
- Flat empty backgrounds.

[[08-0215]]
- Placeholder text.

[[08-0216]]
**Instead**

[[08-0217]]
- Commit to one look.

[[08-0218]]
- Strong size and weight contrast.

[[08-0219]]
- Real content.

[[08-0220]]
- Many kinds of element, few of each.

[[08-0221]]
- "Fewer things at once, more useful."

[[08-0222]]
- Depth one tap away.

[[08-0223]]
**Quality bar**

[[08-0224]]
- Text contrast 4.5:1 or more; large text 3:1 or more; icons and controls 3:1 or more.

[[08-0225]]
- Touch targets 44 pt or more.

[[08-0226]]
- No overlap, no cut-off text.

[[08-0227]]
- Paint covers whole words.

[[08-0228]]
- Light and dark (night paper) both done.

[[08-0229]]
- iPad first; the PC uses the same design.

[[08-0230]]
**The finish line**

[[08-0231]]
No bugs, looks like the approved pictures, works properly, reliable, and refined in the small things (hover, selected and drag states in natural tones): "a finished product".

[[08-0232]]
### Real, meaningful content

[[08-0233]]
- **Tell the story, not just the count.** A view shows what went in, what came out, how long it took, how many rounds, the flow and what was learned. "Not I made a lot of pizzas, but this much flour was needed, this much is done, cooked this long, this many cycles."

[[08-0234]]
- **Real data, never generic.** Every chart, ring, board and flow shows our own real flow, read from our records. Visual quality now, no compromise.

[[08-0235]]
- **Stories must give an idea.** A summary story that tells nothing is a fault: "What do I get an idea from this story? It is meaningless."

[[08-0236]]
- **New parts look new and feel alive.** Cards that look like "the oldest kind of way" are rejected; every new part follows the new design rules and is visually interactive (tappable counts, live bars). A page format that is less interactive than earlier pages is sent back, even if its content passes.

[[08-0237]]
&#91;image: Reference: project cards with cover photos\]

[[08-0238]]
Project cards: cover photos make the page feel alive; clear order on each card (name, dates and category, progress, tasks left, days to deadline).

[[08-0239]]
### Inspiration and references

[[08-0240]]
**Likes:** editorial calm, Swiss minimalism, dark SaaS (the way Linear, Apple, Notion and Raycast do it), modular cards, soft organic corners. Loved apps: Notion, GoodNotes, Notability. The calm, even finish of Samsung One UI and Apple.

[[08-0241]]
**Rejections:** a bar that looks out of place; a control that does not show its purpose; previews that pop out too much or cover the result; empty previews; subtle changes you cannot see; a blurry reading bar; dull list rows; old icons in a new picture; the heavy, uneven, loud look of generic old Android; too many changes at once.

[[08-0242]]
References are for learning, never for copying.

[[08-0243]]
**Style references** (style only, colours from the theme):

[[08-0244]]
&#91;image: Reference: coloured number boxes with an icon, a big number and the change\]

[[08-0245]]
Modular cards: coloured boxes with an icon, a big number and the change.

[[08-0246]]
&#91;image: Reference: a full analytics page built from calm modular blocks\]

[[08-0247]]
A whole page of calm, modular blocks: lots of information, nothing messy.

[[08-0248]]
**Artists, not AI.** The pages "looked AI-made"; the look should be an artist's, "like a professional artist with a lot of creativity, maybe a doodle artist or a great theme artist".

[[08-0249]]
**Artists liked most** (strongest first):

[[08-0250]]
- Makayla Lewis and Eva-Lotta Lamm (Visual starter kit): "the most best ones".

[[08-0251]]
- Dear Data and Austin Kleon: "liked a lot".

[[08-0252]]
- Verbal to Visual: liked.

[[08-0253]]
- Brandy Agerbeck: the watercolour paint dots, "so realistic, but different and unique and pretty".

[[08-0254]]
What this means for the look: white or warm paper, black ink hand lettering, airy space (Eva-Lotta), bold colour and small characters (Makayla), colour as hand-drawn data marks with a legend (Dear Data), marker lists (Kleon), real watercolour dots as colour accents (Brandy).

[[08-0255]]
**Liked in other people's vaults and note pages:**

[[08-0256]]
1. A right side bar as a cockpit: a calendar on top, then tasks (Overdue, Due today, Due in the next two weeks).

[[08-0257]]
2. A small local graph at the top left, a round cluster of dots.

[[08-0258]]
3. A big real photo at the top of a page, the page's colours matching the photo.

[[08-0259]]
4. Graphs with big labelled dots and one accent colour for links.

[[08-0260]]
5. Clean bordered boxes for Projects, Areas, Resources, Archives: tinted fills, coloured borders, a one-line definition, numbered links.

[[08-0261]]
6. Coloured folder bars in the file tree (each top folder a soft colour band).

[[08-0262]]
7. Area cards with a picture on top, life-progress and task-progress bars.

[[08-0263]]
8. Handwritten-style study notes: title lettering, highlighter marks, small drawings, grid paper, pastel colours.

[[08-0264]]
9. Card views with cover images and ratings; canvases with pictures and arrows; sticky-note cards with handwriting.

[[08-0265]]
**Not liked:** a generated look, icon patterns that feel templated, mixed emoji.

[[08-0266]]
**Student Notebook (Vanilla):** "So clean and tidy and so beautiful and elegant. It could be used in a design principle for how to categorise things and make it really beautiful."

[[08-0267]]
**How references are used:** "These are references to learn from. Do not forget the old things we have decided on; I loved them too. These are what could be improved versions of them, so we can make the best design principle in one go, and then just repeat it again and again."

[[08-0268]]
**Top ten app lessons.** We take functions and interactions, never an app's art, icons or exact layout.

[[08-0269]]
1. **Kindle:** minimal chrome; the book comes first; settings live in one sheet inside the reader.

[[08-0270]]
2. **GoodNotes:** tool, then its options, then a detail card; the same everywhere.

[[08-0271]]
3. **Notion:** one data layer with many views; templates drive growth; avoid the blank page.

[[08-0272]]
4. **OneNote:** the binder structure (notebook, coloured section tabs, pages) is intuitive; avoid sync confusion with clear status text.

[[08-0273]]
5. **Word:** a heading tree beside the document is the best long-text navigation.

[[08-0274]]
6. **Anki:** power comes from filters; beginners suffer from jargon (suspend, bury, ease); use plain words.

[[08-0275]]
7. **Readwise:** highlights only matter if you see them again; the review loop makes them stick.

[[08-0276]]
8. **Sunsama, Todoist, TickTick:** a calm daily ritual beats a big dashboard; capture must be one step.

[[08-0277]]
9. **Toggl:** one big button, projects only; timers survive reloads.

[[08-0278]]
10. **Audible:** the sleep timer and the mini player earn their place; make them reachable everywhere.
