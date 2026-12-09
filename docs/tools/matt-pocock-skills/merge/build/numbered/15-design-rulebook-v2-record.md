[[15-0001]]
# Design Rulebook Version 2

[[15-0002]]
Dec 7, 2026 · @PRIYANSHU

[[15-0003]]
Everything learned and liked in Design Testing Version 1, organised as one clean rulebook to turn into design skills. Each rule appears once, with its picture beside it.

[[15-0004]]
**Goal.** This rulebook is the one source of truth for how my apps look and behave, so any AI can design screens I would approve without asking again. It is a clean, reorganised copy of Design Testing Version 1: every rule, every quote in my own words and every fitting picture, with nothing lost. Each picture sits right beside the rule it shows. Replaced or removed rules live in History. The end goal is to turn this rulebook into design skills.

[[15-0005]]
## 1. Principles

[[15-0006]]
Shared by everything.

[[15-0007]]
### North star and feeling

[[15-0008]]
**North star**

[[15-0009]]
Deep capability that feels effortless, like Apple: a simple surface with complex features underneath.

[[15-0010]]
- Smart defaults; nothing to set up before you start.

[[15-0011]]
- Essentials first; more one tap deeper (progressive disclosure).

[[15-0012]]
- The same patterns on every device.

[[15-0013]]
- Pages are purpose driven, simple and uniform.

[[15-0014]]
- Calm visuals.

[[15-0015]]
**The main design rule: clean, tidy, elegant**

[[15-0016]]
Every screen feels calm, sorted into clear boxes, nothing crowded.

[[15-0017]]
&#91;image: Reference: a calm home page with a soft banner, thin dividers, three equal columns and one soft colour\]

[[15-0018]]
What makes it work:

[[15-0019]]
- A soft banner at the top, with a big icon and the page name.

[[15-0020]]
- Thin divider bars separate the page into sections.

[[15-0021]]
- Three equal columns: links on the left, a quote and a picture in the middle, lists on the right.

[[15-0022]]
- Small spaced-out capital headings on a pale strip.

[[15-0023]]
- Little pictures between sections make it feel warm, not empty.

[[15-0024]]
- Bottom part: Reminders and Quick notes side by side, each with "+ Add new".

[[15-0025]]
- One soft colour used everywhere, so it looks calm and elegant.

[[15-0026]]
The picture gives ideas only; colours and style come from the theme.

[[15-0027]]
**Brands we borrow from**

[[15-0028]]
- **Apple:** see North star.

[[15-0029]]
- **Toyota:** reliable, never stuck.

[[15-0030]]
- **Dieter Rams / Braun:** as little design as possible. Useful, understandable, unobtrusive, honest, thorough to the last detail.

[[15-0031]]
- **Muji:** quiet, no clutter. The content is the hero, not the frame around it.

[[15-0032]]
- **Leica / premium craft:** every control feels precise; motion is smooth; nothing jitters, flickers or jumps.

[[15-0033]]
- **Linear / Things 3:** speed is a feature. Instant response, keyboard and pen shortcuts, no spinners for local actions.

[[15-0034]]
- **Stripe docs / Notion onboarding:** plain words. Every setting says what it does in one line, with a preview where it helps.

[[15-0035]]
- **Samsung One UI and Apple:** the calm, even finish.

[[15-0036]]
**Feeling words**

[[15-0037]]
Premium, clear, inspiring; never AI-made.

[[15-0038]]
### The core principles

[[15-0039]]
**1. The content is the hero.**

[[15-0040]]
- The page is the loudest thing on screen; bars, menus and cards are quiet and step aside.

[[15-0041]]
- Dark mode never uses pure black. Night uses two charcoals, like the Mac: the main area about #1E1E1E, the side bar a little lighter; the warm Sketchbook ink stays on top.

[[15-0042]]
- Both themes, Day and Night, designed with equal care.

[[15-0043]]
- Text lines are about 72 characters wide by default; text size and other reading settings change this automatically.

[[15-0044]]
**2. Simple by default, everything within reach.**

[[15-0045]]
- Essentials visible; everything else one tap away.

[[15-0046]]
- No feature is ever dropped to make a screen simpler.

[[15-0047]]
- Prefer a layout that needs no sideways scroll (overflow goes into "more"); use a sideways scroll only when it is really needed.

[[15-0048]]
- Only one card open at a time, and no card opens from a card.

[[15-0049]]
- Pick on top, manage below.

[[15-0050]]
- Quick pickers close themselves after a pick.

[[15-0051]]
- Starter presets only set starting values and never hide a setting; "Show all settings" reveals every advanced option.

[[15-0052]]
- Depth is folded, one tap away: a page keeps its clean look; the full story (what you get, why, how it works, plan, decisions, history) sits one tap away, folded, and must not spoil the look.

[[15-0053]]
- A card keeps its size and gets no extra line: its title itself says its true purpose.

[[15-0054]]
**3. One job, one part, one name.**

[[15-0055]]
- A thing is built once, used everywhere, and called the same everywhere: in the app, in Settings and in the specs.

[[15-0056]]
- One name per option. The same words for beginners and experts.

[[15-0057]]
- No duplicates: one way to reach each thing. For example, view-switch boxes that repeated the tab bar were removed, and so was a drawn graph that the real graph already covered.

[[15-0058]]
- Labels are names only, with no small type words after them (like "app", "sketch", "clean"): "I like the clean UI".

[[15-0059]]
- A new look applies everywhere at once, not in one place only.

[[15-0060]]
**4. Calm, precise motion.**

[[15-0061]]
- Things glide, never jump; nothing jitters or flickers.

[[15-0062]]
- Nothing animates while typing or drawing.

[[15-0063]]
- Reduced motion turns movement into fades or instant changes.

[[15-0064]]
- A changed control shows nothing extra: the control's own change (a switch flipping, a new value) is the proof.

[[15-0065]]
**5. Every tap has a target.**

[[15-0066]]
- Every control is at least 44 points, big enough to tap with a finger.

[[15-0067]]
- Controls that look small get a bigger, invisible tap area around them.

[[15-0068]]
- Content keeps clear space so nothing hides under a bar.

[[15-0069]]
- Everything works by click, keyboard, finger or pen.

[[15-0070]]
- Hover names are an extra, never the only way to find something.

[[15-0071]]
- Every icon-only button has a hidden name that screen readers say aloud (for example "Delete" on a trash icon).

[[15-0072]]
**6. Shape it as you like.**

[[15-0073]]
- Items go anywhere: columns, sticky notes, pictures beside their text, layouts you can save.

[[15-0074]]
- Bars can be arranged, pinned, docked on any side, or shrunk to a small chip.

[[15-0075]]
- Bars can be dragged, and they snap to the edges.

[[15-0076]]
- A bar never covers the selection.

[[15-0077]]
- While you drag, the page rearranges live so you see the result.

[[15-0078]]
**7. Honest feedback, one Undo.**

[[15-0079]]
- Every change shows at once: the changed part shows its new state, new items slide or fade in, a message offers Undo, rows show tiny live previews.

[[15-0080]]
- One Undo reverses any change.

[[15-0081]]
- Delete sits last in menus, in red, the only red button on a bar.

[[15-0082]]
- Before a big delete, a dialog asks: "Are you sure you want to delete this?", with the item's name (for example "Are you sure you want to delete the notebook Physics?").

[[15-0083]]
- Messages appear only for errors, for Undo, or for results not visible on screen.

[[15-0084]]
- AI changes are shown for approval first, with one-tap undo.

[[15-0085]]
- One problem message at a time: when several things go wrong, only the most important one shows; a bright banner for things that need me now, a calm banner for the rest.

[[15-0086]]
- Honest labels, no surprise costs: a free AI says "Free; Google may use data to improve products"; AI spends money only with my consent and within limits.

[[15-0087]]
- Anything the AI makes can be changed with the normal tools: a pen mark or highlight erased, a picture moved and resized, each shape, its text and each arrow changed, any text, card or mind map edited.

[[15-0088]]
**8. Fast is a feature.**

[[15-0089]]
- Local actions respond at once, with no spinners for things on the device.

[[15-0090]]
- New screens load only when opened, so the app starts fast.

[[15-0091]]
- While things move, up to 120 frames per second where the screen supports it, otherwise 60.

[[15-0092]]
- When nothing moves, the screen drops to a lower rate to save battery.

[[15-0093]]
- Movement uses spring animations: things keep their speed, then slow down and settle naturally.

[[15-0094]]
- When you drop a dragged item, a spring carries it into its place with the speed of your finger, and as it arrives it gives a light squeeze (bigger after a fast flick, barely visible after a slow drop): one smooth motion, never a snap or jump.

[[15-0095]]
- Anything can be grabbed mid-motion and follows the finger at once.

[[15-0096]]
- Each feature states its speed limit: the most time it may take.

[[15-0097]]
**9. Reliable, never stuck.**

[[15-0098]]
- A fault is made to happen again on purpose, fixed at its root, and tested again.

[[15-0099]]
- Tricky cases are always tested: fast taps, pen versus finger, offline, reload.

[[15-0100]]
- Nothing waits without a message and a way out (like Cancel or Back).

[[15-0101]]
- Mistake-proof design: the wrong action is made impossible (poka-yoke), for example a Save button that cannot be pressed twice.

[[15-0102]]
**10. Plain words, the same everywhere.**

[[15-0103]]
- One-line explanations in everyday language.

[[15-0104]]
- Sentence case: "Time range", not "Time Range".

[[15-0105]]
- A rule is about twelve words.

[[15-0106]]
- Specific names: "Fountain pen", not "Pen"; "Time range", not "Period".

[[15-0107]]
- Plain words for hard words: a "Words" pop-up explains Database, View, Chart, Formula, Rollup and Block in everyday words.

[[15-0108]]
**11. Customisation you can see.**

[[15-0109]]
- Everything is customisable, and customising has its own proper screen, not a hidden list of switches.

[[15-0110]]
- That screen shows pictures of each choice, live previews that change as you adjust, and starter presets that set many options in one tap.

[[15-0111]]
- A setting is never just a word and a switch when a picture can show what it does.

[[15-0112]]
**12. The frame stays intact.**

[[15-0113]]
- The main bars and the side panel are solid and fixed.

[[15-0114]]
- Nothing floats over them or hides them, because the tools on them are what the work needs.

[[15-0115]]
- Pop-ups, selection bars and messages live inside the content area, never across the frame.

[[15-0116]]
- A floating bar joins the frame only once pinned.

[[15-0117]]
**13. Everything that opens can be closed, the same way everywhere.**

[[15-0118]]
- Every menu, pop-up, sheet and dialog has a ✕ to close it.

[[15-0119]]
- The ✕ has a 44 px tap area, so it is easy to hit even when the icon looks small.

[[15-0120]]
- Where it sits: on sheets, ✕ top left and ✓ top right; on small dialogs, ✕ top right.

[[15-0121]]
- Other ways to close: choosing an item, a tap outside, Esc, or scrolling the page. Quick pickers close themselves after a pick.

[[15-0122]]
- The first tap outside only closes; it never also presses what is underneath. Taps inside never reach the page.

[[15-0123]]
- One pop-up open at a time.

[[15-0124]]
- Closing never loses work by surprise: on a sheet nothing changes until ✓, and ✕ cancels. An edit or layout mode has ✓ to keep, ✕ to cancel and a Reset.

[[15-0125]]
- Dialogs: Enter confirms, Esc cancels; the footer has Cancel plus one action on the right.

[[15-0126]]
- Typing fields in the app (search and the like) get a ✕ to clear them, because Pencil typos are common.

[[15-0127]]
- Toasts carry ✕ and Undo. A reminder box's ✕ offers "Remind me later" and "Don't remind me", both undoable.

[[15-0128]]
- A card closes faster than it opens: 130 ms out, 200 ms in.

[[15-0129]]
- Two exceptions: the Action bar has no ✕ (its pin folds it instead), and the recording pill can never be dismissed, because it is the proof the microphone is on.

[[15-0130]]
- Full details: Part 3, More, sheets, dialogs and menus.

[[15-0131]]
### Simple, but nothing lost

[[15-0132]]
**Beginner and Professional**

[[15-0133]]
- Beginners see calm essentials.

[[15-0134]]
- Professionals get everything, grouped by task, most-used first, with rare options one tap deeper.

[[15-0135]]
- Both levels customise the same way: anyone can add a feature with one click, or remove one they do not need. A beginner can build up towards Professional; a professional can trim down to only what they use. For example, the Beginner tool bar shows 3 of 10 tools, with "+" and edit to add the rest.

[[15-0136]]
- Customising works in two places: right where the feature sits (one click) and in Settings. Users shape anything to their own needs: whatever they want, however they want.

[[15-0137]]
- No feature is lost at either level; a removed feature can always be added back.

[[15-0138]]
- The words are the same at both levels.

[[15-0139]]
**One owner, one design**

[[15-0140]]
- First ask who the build is for.

[[15-0141]]
- A personal build (like the vault): the defaults are my picks: it starts in Professional, with every tool there. No first-run guides, no general-user tuning, no extra languages.

[[15-0142]]
- An app for other people: Beginner and Professional levels apply, and a guided tour runs on first launch, matched to experience (New, Used a little, Experienced). It can be replayed from Help.

[[15-0143]]
**New look, old features: all of them**

[[15-0144]]
"The theme and the colours I loved the new ones, but the functionality and the features I loved the old one. We did not utilize all the features. They were there for a purpose."

[[15-0145]]
- Every redesigned screen keeps every function of the old one.

[[15-0146]]
- A picture that drops a button, count, view, filter, menu or panel is wrong, however nice it looks.

[[15-0147]]
- Before a new screen is shown, it gets a checklist of the old features, each ticked off in the new picture.

[[15-0148]]
- We make a plan first, then build, so losing a feature is unlikely; the checklist is the safety check.

[[15-0149]]
**Never delete a look**

[[15-0150]]
"Don't delete the old stuff. If there is something new, just add a theme out of it, maybe a theme view, so that we don't lose features."

[[15-0151]]
- When a screen gets a new design, its old look is never thrown away.

[[15-0152]]
- The old look becomes a theme you can pick only when I say so.

[[15-0153]]
- Otherwise it is saved in History, with its picture, as a record.

[[15-0154]]
- Either way, no feature is lost.

[[15-0155]]
**Keep, but don't crowd**

[[15-0156]]
"Many features have been lost in the name of simplicity." "Nothing should be left untouched. At the same time, nothing important should be ruined just for the sake of keeping everything."

[[15-0157]]
*When simplifying:*

[[15-0158]]
- Every feature must still have a place afterwards.

[[15-0159]]
- Each leftover item is kept, changed or dropped, with a reason.

[[15-0160]]
*When it gets crowded:*

[[15-0161]]
- A crowded screen is flagged.

[[15-0162]]
- What is important is never ruined just to keep everything.

[[15-0163]]
### The Sketchbook way

[[15-0164]]
**The eight Sketchbook rules**

[[15-0165]]
1. **Picture first, words label.** The drawing carries the idea; words only name things.

[[15-0166]]
2. **Clean bones, hand-made skin.** Strict spacing and alignment; loose pen, letters and paint. Pages look hand-made but are never cluttered: even spacing, clear blocks, balance.

[[15-0167]]
3. **One big idea per block.** Size shows importance: one big idea, smaller related things around it.

[[15-0168]]
4. **Every page is a path.** Numbers, arrows or a road guide the eye, so a page reads like a journey or a story: a road, a process, a storyboard.

[[15-0169]]
5. **Colour means something, the same everywhere.** Uniform in every theme: area colours, tab order, where things sit on each page kind, icon meanings, a heading with a bar under it.

[[15-0170]]
6. **Dashboards are clean maps, not drawings.** They read at a glance: percentages, cards, small charts, a heading with a bar under it. The hand-made style does not suit them; paint only as small accents.

   &#91;image: Reference: coloured number boxes with an icon, a big number and the change\]

   Picture: coloured number boxes with an icon, a big number and the change.

   &#91;image: Reference: a full analytics page built from calm modular blocks\]

   Picture: a full analytics page built from calm modular blocks: lots of information, nothing messy.

[[15-0171]]
7. **One drawing kit everywhere.** Boxes, dividers, numbers, bullets, task and idea icons, boxes joined by arrows, clouds and shapes that group ideas. Every theme draws the same set in its own way.

[[15-0172]]
8. **Clouds yes; glow, neon and gloss only where the theme fits.**
   - Clouds are allowed: cloud shapes that group ideas, and hand-drawn decorative clouds in small doses.
   - Sketchbook theme (warm paper and ink): no gloss, no neon. No glow either.
   - Galaxy graph and night visuals: glow fits ("bigger waves of light, more like a nebula"). Neon stays out, even there.
   - No generic "AI gloss" look anywhere.

[[15-0173]]
**What my picks show**

[[15-0174]]
- **Realistic but hand-drawn pictures.** Icons feel drawn yet real (without a pen or hand in them), coloured-pencil texture, watercolour dots.

[[15-0175]]
&#91;image: Reference: diagrams that look interactive and human-made\]

[[15-0176]]
- **Tiny handwriting for tiny facts.** Small labels and keys in small handwriting.

[[15-0177]]
&#91;image: Reference: the font and the drawn arrows\]

[[15-0178]]
- **Familiar finding.** Folders that look like Mac or Windows.

[[15-0179]]
&#91;image: Reference: file finder like Mac or Windows folders\]

[[15-0180]]
- **Too much information is harmful; make it more like human.**

[[15-0181]]
**One family, different products**

[[15-0182]]
All screens share the same theme (paper, ink, palette, fonts, icons, corners), but each screen is its own kind of product with its own way of drawing.

[[15-0183]]
- **Mind map:** the most visual and artistic (illustrator, sketchnote).

[[15-0184]]
&#91;image: Reference: mind map A, the sketchnote poster\]

[[15-0185]]
- **Summary:** its own visual story (road, storyboard).

[[15-0186]]
- **Notes:** a hand-made reading page (paint boxes, quotes).

[[15-0187]]
&#91;image: Screen: Notes, notebook look\]

[[15-0188]]
- **Database:** focused on accuracy; a clean table, only a light touch of the theme.

[[15-0189]]
&#91;image: Screen: Database, ledger view\]

[[15-0190]]
- **Dashboard:** visual data: graphs, a map, numbers at a glance.

[[15-0191]]
&#91;image: Screen: Page dashboard, path layout\]

[[15-0192]]
- **Side panels:** their own product, modelled on the Cupertino Obsidian theme's side bar and categories, in our own version.

[[15-0193]]
&#91;image: Screen: Side bar, areas\]

[[15-0194]]
"The same pattern repeats in most places" is a fault: each tab must have its own character.

[[15-0195]]
**Art factor**

[[15-0196]]
Keep the theme; raise the art. For illustrations (banners, summary road, mind map art, galaxy graph, home banner):

[[15-0197]]
- **Refined edges:** clean ink outlines and a framed border, like a woodblock print.

[[15-0198]]
&#91;image: Reference: woodblock print, Liberty and Fuji with cherry blossom\]

[[15-0199]]
- **Organised story:** every element placed to lead the eye; the picture tells a story.

[[15-0200]]
&#91;image: Reference: Hokusai indigo wave banner (loved)\]

[[15-0201]]
- **Soft blends:** areas (sky and water, day and night) flow into each other gradually.

[[15-0202]]
&#91;image: Reference: sunset sea blend\]

[[15-0203]]
- **Ornamental curling clouds and rich detail,** but only in small doses; never a busy picture behind work ("too much distraction").

[[15-0204]]
&#91;image: Reference: art nouveau clouds and temple\]

[[15-0205]]
Pictures are decoration at the edges (banners, empty states, covers); reading and data areas stay calm.

[[15-0206]]
### Not AI-made

[[15-0207]]
**What to avoid**

[[15-0208]]
- Inter or Roboto everywhere.

[[15-0209]]
- Purple-on-white gradients.

[[15-0210]]
- Glow and neon, except where the theme fits (see Sketchbook rule 8).

[[15-0211]]
- Glassy gloss on content.

[[15-0212]]
- Three identical feature cards.

[[15-0213]]
- Cookie-cutter layouts.

[[15-0214]]
- Flat empty backgrounds.

[[15-0215]]
- Placeholder text.

[[15-0216]]
**Instead**

[[15-0217]]
- Commit to one look.

[[15-0218]]
- Strong size and weight contrast.

[[15-0219]]
- Real content.

[[15-0220]]
- Many kinds of element, few of each.

[[15-0221]]
- "Fewer things at once, more useful."

[[15-0222]]
- Depth one tap away.

[[15-0223]]
**Quality bar**

[[15-0224]]
- Text contrast 4.5:1 or more; large text 3:1 or more; icons and controls 3:1 or more.

[[15-0225]]
- Touch targets 44 pt or more.

[[15-0226]]
- No overlap, no cut-off text.

[[15-0227]]
- Paint covers whole words.

[[15-0228]]
- Light and dark (night paper) both done.

[[15-0229]]
- iPad first; the PC uses the same design.

[[15-0230]]
**The finish line**

[[15-0231]]
No bugs, looks like the approved pictures, works properly, reliable, and refined in the small things (hover, selected and drag states in natural tones): "a finished product".

[[15-0232]]
### Real, meaningful content

[[15-0233]]
- **Tell the story, not just the count.** A view shows what went in, what came out, how long it took, how many rounds, the flow and what was learned. "Not I made a lot of pizzas, but this much flour was needed, this much is done, cooked this long, this many cycles."

[[15-0234]]
- **Real data, never generic.** Every chart, ring, board and flow shows our own real flow, read from our records. Visual quality now, no compromise.

[[15-0235]]
- **Stories must give an idea.** A summary story that tells nothing is a fault: "What do I get an idea from this story? It is meaningless."

[[15-0236]]
- **New parts look new and feel alive.** Cards that look like "the oldest kind of way" are rejected; every new part follows the new design rules and is visually interactive (tappable counts, live bars). A page format that is less interactive than earlier pages is sent back, even if its content passes.

[[15-0237]]
&#91;image: Reference: project cards with cover photos\]

[[15-0238]]
Project cards: cover photos make the page feel alive; clear order on each card (name, dates and category, progress, tasks left, days to deadline).

[[15-0239]]
### Inspiration and references

[[15-0240]]
**Likes:** editorial calm, Swiss minimalism, dark SaaS (the way Linear, Apple, Notion and Raycast do it), modular cards, soft organic corners. Loved apps: Notion, GoodNotes, Notability. The calm, even finish of Samsung One UI and Apple.

[[15-0241]]
**Rejections:** a bar that looks out of place; a control that does not show its purpose; previews that pop out too much or cover the result; empty previews; subtle changes you cannot see; a blurry reading bar; dull list rows; old icons in a new picture; the heavy, uneven, loud look of generic old Android; too many changes at once.

[[15-0242]]
References are for learning, never for copying.

[[15-0243]]
**Style references** (style only, colours from the theme):

[[15-0244]]
&#91;image: Reference: coloured number boxes with an icon, a big number and the change\]

[[15-0245]]
Modular cards: coloured boxes with an icon, a big number and the change.

[[15-0246]]
&#91;image: Reference: a full analytics page built from calm modular blocks\]

[[15-0247]]
A whole page of calm, modular blocks: lots of information, nothing messy.

[[15-0248]]
**Artists, not AI.** The pages "looked AI-made"; the look should be an artist's, "like a professional artist with a lot of creativity, maybe a doodle artist or a great theme artist".

[[15-0249]]
**Artists liked most** (strongest first):

[[15-0250]]
- Makayla Lewis and Eva-Lotta Lamm (Visual starter kit): "the most best ones".

[[15-0251]]
- Dear Data and Austin Kleon: "liked a lot".

[[15-0252]]
- Verbal to Visual: liked.

[[15-0253]]
- Brandy Agerbeck: the watercolour paint dots, "so realistic, but different and unique and pretty".

[[15-0254]]
What this means for the look: white or warm paper, black ink hand lettering, airy space (Eva-Lotta), bold colour and small characters (Makayla), colour as hand-drawn data marks with a legend (Dear Data), marker lists (Kleon), real watercolour dots as colour accents (Brandy).

[[15-0255]]
**Liked in other people's vaults and note pages:**

[[15-0256]]
1. A right side bar as a cockpit: a calendar on top, then tasks (Overdue, Due today, Due in the next two weeks).

[[15-0257]]
2. A small local graph at the top left, a round cluster of dots.

[[15-0258]]
3. A big real photo at the top of a page, the page's colours matching the photo.

[[15-0259]]
4. Graphs with big labelled dots and one accent colour for links.

[[15-0260]]
5. Clean bordered boxes for Projects, Areas, Resources, Archives: tinted fills, coloured borders, a one-line definition, numbered links.

[[15-0261]]
6. Coloured folder bars in the file tree (each top folder a soft colour band).

[[15-0262]]
7. Area cards with a picture on top, life-progress and task-progress bars.

[[15-0263]]
8. Handwritten-style study notes: title lettering, highlighter marks, small drawings, grid paper, pastel colours.

[[15-0264]]
9. Card views with cover images and ratings; canvases with pictures and arrows; sticky-note cards with handwriting.

[[15-0265]]
**Not liked:** a generated look, icon patterns that feel templated, mixed emoji.

[[15-0266]]
**Student Notebook (Vanilla):** "So clean and tidy and so beautiful and elegant. It could be used in a design principle for how to categorise things and make it really beautiful."

[[15-0267]]
**How references are used:** "These are references to learn from. Do not forget the old things we have decided on; I loved them too. These are what could be improved versions of them, so we can make the best design principle in one go, and then just repeat it again and again."

[[15-0268]]
**Top ten app lessons.** We take functions and interactions, never an app's art, icons or exact layout.

[[15-0269]]
1. **Kindle:** minimal chrome; the book comes first; settings live in one sheet inside the reader.

[[15-0270]]
2. **GoodNotes:** tool, then its options, then a detail card; the same everywhere.

[[15-0271]]
3. **Notion:** one data layer with many views; templates drive growth; avoid the blank page.

[[15-0272]]
4. **OneNote:** the binder structure (notebook, coloured section tabs, pages) is intuitive; avoid sync confusion with clear status text.

[[15-0273]]
5. **Word:** a heading tree beside the document is the best long-text navigation.

[[15-0274]]
6. **Anki:** power comes from filters; beginners suffer from jargon (suspend, bury, ease); use plain words.

[[15-0275]]
7. **Readwise:** highlights only matter if you see them again; the review loop makes them stick.

[[15-0276]]
8. **Sunsama, Todoist, TickTick:** a calm daily ritual beats a big dashboard; capture must be one step.

[[15-0277]]
9. **Toggl:** one big button, projects only; timers survive reloads.

[[15-0278]]
10. **Audible:** the sleep timer and the mini player earn their place; make them reachable everywhere.

[[15-0279]]
## 2. Theme

[[15-0280]]
The theme is Sketchbook: one base theme shared by everything, plus small tweaks per task, with two looks only, Day and Night. No violet, no glass. Where an older shared rule differs from Sketchbook, Sketchbook wins.

[[15-0281]]
### The Sketchbook look

[[15-0282]]
Final values live in the palette and token files; copy those, never retype colours.

[[15-0283]]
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

[[15-0284]]
**Lines, paint and paper**

[[15-0285]]
- Lines: ink (slightly wobbly) and clean only. No pencil line.

[[15-0286]]
- Paint: watercolour with few white specks; paint always covers the whole word or shape, never a thin line or a small dot behind it. Pencil colour may cover a whole note like a sticky note.

[[15-0287]]
- Paper: sketchbook cream; pencil paper is textured with fine grain.

[[15-0288]]
**Parts (drawing kit)**

[[15-0289]]
| Part | Chosen or liked |
| --- | --- |
| Title | icon on a big paint dot beside the title (loved); full paint behind the title; no thin one-line highlight |
| Boxes | ink box, pencil box (loved), colour outline (dashboards), container with a tab, pencil sticky note |
| Icons | Lucide, one meaning each; on a watercolour dot, pencil dot, or clean outline tile (dashboards); big drawn icon with paint; no pen or hand in pictures |
| Dividers, numbers | paint kit and pencil kit |
| Tags | handwritten; the database uses clear labels: icon + "Study page", coloured dot + "Active" |

[[15-0290]]
### Colours

[[15-0291]]
**Day and Night**

[[15-0292]]
- Two themes only: Day and Night. Sepia is removed (my own removal); a saved "sepia" opens as Day. Day is the default.

[[15-0293]]
- Day and Night follow Obsidian. The theme follows Obsidian's own light or dark setting. Picking dark in Obsidian shows Night; tapping the Day card in the plugin's Settings switches Obsidian to light.

[[15-0294]]
- Drawings follow the theme. Every drawing (mind maps, summary boards, sketches, diagrams) uses a light paper (the AI's choice from the paper references) and dark ink by day, and the Night theme's own colours at night. Never a light day sheet on the Night screen.

[[15-0295]]
- Plain paper behind boards. No dotted background on canvas boards: a simple clean background in the theme's paper colour while the new look is on. With the new look off, Obsidian's default stays.

[[15-0296]]
**Picks behind the palette** (merged into one final palette)

[[15-0297]]
- Night paper: Hokusai indigo's warm dark paper ("I liked only Night paper").

[[15-0298]]
- Day paper: Moonlit's light day paper ("I liked only Day paper, not the side bar").

[[15-0299]]
- Side bar: Sunset's side bar; by day the side bar is Mist #e3e7eb.

[[15-0300]]
- Database tab: Moonlit night and Sunset day both liked; database colours unchanged.

[[15-0301]]
- Open-page highlight: hand-drawn ink outline by day; the old night highlight #2d3441 at night.

[[15-0302]]
- Accent: not yellow, violet or area-only; derived from my picture references (indigo wave, moonlit blues, sunset teal-peach). The accent (blue) is for main buttons and focus only.

[[15-0303]]
- Danger: one wine red with an icon and a word, for Delete, "Again" and problems. The Personal red is never a danger colour.

[[15-0304]]
- Selection: quiet ink grey.

[[15-0305]]
- Area colours (Personal, Knowledge, Projects) keep their meaning in both themes.

[[15-0306]]
- Control edges (line-strong, 3:1 or more): day #7c818a, night #77736c.

[[15-0307]]
- First draft of area colours (partly superseded by the final palette): Personal red #e2574c, Knowledge blue #3fa9e0, Projects purple #8a5cc9, Archive yellow #f2b632, Done green #7fb342, Due orange #f08a3c. Ink #1d1b18, paper #fbf8f1, muted #6d665b.

[[15-0308]]
**Final palette** (every text pair checked at 4.5:1 or more)

[[15-0309]]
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

[[15-0310]]
- Card-type pills (concept, example, question, problem, fix, source, my take) each have a soft tint and an ink; a type pill always shows icon + word, never colour alone.

[[15-0311]]
- Graph phase colours 0 to 8 are never a status, accent or danger colour.

[[15-0312]]
- Never type a colour by hand; change the palette and rebuild the tokens.

[[15-0313]]
- Faded text uses the muted colour, never opacity, so it still passes 4.5:1 by day and night (for example past days in a calendar).

[[15-0314]]
- Bar colours match the theme. Progress bars that are too dark or too bright for the theme are wrong.

[[15-0315]]
- One named contrast exception: the Day muted text at 4.49:1 is accepted as a named exception to the 4.5:1 rule; buttons under 44 pt are fixed in the polish round.

[[15-0316]]
- Open check: the "Again" wine red next to the Personal brick red must be checked on the real iPad screen at night.

[[15-0317]]
- Detail text (Day): #2B3445, a darker ink than muted for small detail lines in drawings, so they are never pale or blurry. Night: #DDD6C8, a slightly dimmer cream than the main ink.

[[15-0318]]
- **Paper is the AI's choice.** The exact paper colour is not fixed: the AI picks the paper that suits each page or drawing, from these references, all kept: cool light grey (#eceff1, the palette's Day paper), sketchbook cream, and the Database tab's warm papers (#fffaf3 by day; #1f1c19 / #2a2622 at night). The Night theme itself stays charcoal.

[[15-0319]]
&#91;image: Reference: final colours by day on the PC\]

[[15-0320]]
Final colours by day: Moonlit day paper, Mist side bar, ink outline on the open page.

[[15-0321]]
&#91;image: Reference: final colours by night on the PC\]

[[15-0322]]
Final colours by night: Hokusai warm dark paper, the old night highlight on the open page.

[[15-0323]]
&#91;image: Reference: the Database tab in the final colours\]

[[15-0324]]
Database tab, day and night.

[[15-0325]]
**Progress style**

[[15-0326]]
Bars for progress; a ring only for the Pomodoro clock; a donut only for parts of a whole; plain numbers for counts; the streak as plain text.

[[15-0327]]
### Letters and fonts

[[15-0328]]
- **Reading font:** Atkinson Hyperlegible ("easy to read"; picked over Nunito).

[[15-0329]]
- **UI font:** the system font first (SF on Apple devices), then Inter. Numbers in stats line up (tabular numbers); steady digits for timers.

[[15-0330]]
- **Headings** clean; handwriting only as small accents. Handwriting faces: Patrick Hand (titles), Kalam Bold (marker titles), Caveat (tiny notes and tags).

[[15-0331]]
- **Type scale:** display 40, h1 30, h2 24, h3 18, body 16, small 13, micro 11. Page text 15 px or more; text lines about 72 characters wide by default, changing automatically with text size and other reading settings.

[[15-0332]]
- **Frame sizes:** the frame uses only four sizes (h3, body, small, micro). Card and group labels are 12.5 px semibold, sentence case, no capitals or letter-spacing.

[[15-0333]]
- **No slashed zero.** Atkinson Hyperlegible's slashed zero ("Ø4") is turned off through font settings, or numbers use Nunito.

[[15-0334]]
&#91;image: Reference: Nunito against Atkinson Hyperlegible, side by side\]

[[15-0335]]
Reading letters: Nunito (left) against Atkinson Hyperlegible (right). Picked: Atkinson, "easy to read".

[[15-0336]]
**Quick fonts:** Easy to read (Atkinson Hyperlegible, the default), Classic (Literata), Handwritten (Patrick Hand).

[[15-0337]]
&#91;image: Reference: which three quick fonts are offered first\]

[[15-0338]]
Quick fonts. Decided: A, Easy to read, Classic, Handwritten.

[[15-0339]]
**More fonts:** Inter, Lexend, JetBrains Mono, Caveat, OpenDyslexic. A Bookerly-style reading face (Literata) is opt-in.

[[15-0340]]
**Fonts in more detail** (free, open licence, self-hosted): for long reading, Literata, Source Serif 4, Atkinson Hyperlegible and Lexend; for handwriting, Caveat, Kalam (also Devanagari, good for Hindi), Patrick Hand and Shantell Sans. Label the easy font "Easier reading", not "for dyslexia", and keep spacing sliders. Show each font in a live preview tile with my own sentence; cap the list. Fonts are self-hosted and load only when chosen or previewed.

[[15-0341]]
### Icons

[[15-0342]]
- **Style:** Lucide only, 1.75 stroke on a 24 grid, rounded ends, no fills, current text colour.

[[15-0343]]
- **Sizes:** 20 in the app, 16 in dense rows, 24 in the side rail.

[[15-0344]]
- **Icon tiles:** a 32 px square, radius 8, soft accent or grey fill.

[[15-0345]]
- **Levels:** Beginners see icons only; Professionals see icon and name.

[[15-0346]]
- **Labels:** every icon-only button has a screen-reader label and a tooltip.

[[15-0347]]
- **Picks:** Library = books on a shelf; Notebooks = ruled notebook; Review = repeat arrows around a card. Pen, pencil, marker and highlighter each get their own icon.

[[15-0348]]
- **Never:** arrow characters used as icons; a sparkle icon; old icons in a new picture.

[[15-0349]]
&#91;image: Reference: icon stroke 1.6 or 1.75\]

[[15-0350]]
Icon stroke. Decided: B, 1.75 (the picture won over the newer document).

[[15-0351]]
&#91;image: Reference: rail icons for Notebooks and Review\]

[[15-0352]]
Rail icons. Decided: A, ruled notebook and repeat arrows around a card.

[[15-0353]]
### Spacing, corners and layers

[[15-0354]]
- **Spacing:** 4-point grid only: 2, 4, 8, 12, 16, 20, 24, 32, 40, 48 (48 is the normal top; 64 and 80 only when needed, for rare big page-level gaps such as around a large banner). Inside a control 8 to 12; related items 8; groups 16 to 24; sections 32 to 48. Page margins: 16 phone, 24 tablet, 32 desktop.

[[15-0355]]
- **Radius:** input 8, menu and well 14, card and dialog 20, sheet 24, chips pill, toast 14 (pill on one line). Buttons, chips and segmented controls are pills; chips inside rows and shortcut keys 6; sidebar and command palette 16.

[[15-0356]]
- **Nested corners:** inner radius = outer radius minus padding.

[[15-0357]]
- **Layers, low to high:** base 0, sticky 10, rail and tab bar 20, floating bar 25, drawers 30, sheet 35, dialog 40, pop menu 45, status bar 50, pills 55, toast 60. A menu opened inside a dialog shows on top of it, so every choice can be seen.

[[15-0358]]
- **Elevation:** resting card, menu, dialog; day shadows light and blue-ink tinted, night shadows black and deeper.

[[15-0359]]
&#91;image: Reference: how round are menus, cards, panels and toasts\]

[[15-0360]]
Radii. Decided: mixed; menus take B ("this one looks better"), everything else A (cards 20, inputs 8, sheets 24).

[[15-0361]]
### Motion

[[15-0362]]
| Name | Value | Used for |
| --- | --- | --- |
| fast | 120 ms | hover, press, colour |
| medium | 180 ms | menus, tooltips, chips |
| slow | 240 ms | dialogs, sidebar, card flip |
| card open / close | 200 ms / 130 ms | fade, scale .96 to 1, rise 6 px |
| new pick | .93 to 1 in 280 ms | a chosen option pops |
| changed control | nothing extra | the control's own change shows it |
| press | scale .97 | buttons |

[[15-0363]]
- Curve: cubic-bezier(0.22, 1, 0.36, 1), ease-out, no bounce (except the satisfying motion below). Exit takes about two thirds of the enter time (80 / 120 / 160). A gentle spring with no visible bounce for toggles and drops. A switch's knob (thumb) slides across in about 380 ms (see the satisfying motion below).

[[15-0364]]
- Satisfying motion: real springs, like Apple, with a little game feel, like dropping a troop in Clash Royale. Used for drag and drop, the main button presses and card decks; everything else stays calm. Everything that moves here uses a spring, not a fixed time: it keeps the finger's speed when let go, moves in one continuous motion (no stop and start), and can be grabbed again mid-motion. Spring: stiffness about 170, damping about 26 (no visible bounce). One feel, adjusted for size and distance so it feels the same: things that travel far, like a tool bar docking to a side, use a softer spring (about 110 and 21), carry only about half of the flick speed, and change shape smoothly (about 420 ms) when they turn upright; bigger things lift less (cards 1.1×, bars and decks about 1.06×, text boxes 1.05×, list rows 1.04×). The same feel everywhere something is dragged: cards, list rows, text boxes, bars (docking too) and card decks; text boxes lift a little less (1.05). Pick up: a quick wiggle (about 300 ms), a lift to 1.1× with a deeper shadow, a soft paper tap and a tiny vibration. Drag: the item sticks to the finger with no lag; a see-through copy shows where it will land (lists also show a drop line). The landing spot pops in the theme's own accent colour, so it is clear where the item will dock without breaking the calm: a soft accent fill with a dashed accent border, and the drop line and dock zones in the same accent. In any theme, take its accent; in Sketchbook that is blue (Day: fill #dae7f3, border and line #1d65a0; Night: fill #2d3441, border and line #9cbbe3), and the other items spring aside to make room. Drop: the spring carries the item into place; as it arrives it gives a light squeeze, bigger after a fast flick and barely visible after a slow drop, with a quiet wood tap and a tiny vibration. Let go without moving: it springs back into the same spot with the same gentle settle and squeeze. Tapping the pin gives the same light squeeze and a soft click. New items spring in. Sounds: short (30 to 150 ms), soft, low and warm, never sharp; paper and wood only; they can be turned off in Settings. Switches: the knob slides in about 380 ms, stretches a little while pressed, and makes a soft click. Main buttons: press in to about 0.93× in 60 ms with a paper tap, then spring back in about 300 ms; ordinary buttons keep the calm press (0.97×, about 120 ms). Card decks: flick the top card sideways to send it to the back; a small drag springs it back; the cards behind sit slightly smaller and lower. The wiggle plays the moment an item is picked up, after any hold that item needs. Sounds start only after the first tap, because phones block sound until then. Reduced motion: no wiggle, squeeze or spring; the item simply moves into place. The approved demo of all of this is the "Satisfying motion demo" page (https://claude.ai/artifact/Qhcp7ERoLJ4fbfo9CXzeZd): build it the same way in every app.

[[15-0365]]
- Nothing extra on a changed control: the control's own change is the proof, with no glow and no ink tick; each change is still one Undo.

[[15-0366]]
- Reduced motion: every movement becomes a 120 ms fade; lifting, gliding, sliding and card motion become instant, but the states still change.

[[15-0367]]
- Nothing animates while typing or drawing.

[[15-0368]]
&#91;image: Reference: one set of motion times or a loose 150 ms\]

[[15-0369]]
Motion scale. Decided: A, one motion scale.

[[15-0370]]
### Component looks

[[15-0371]]
- **Buttons:** main (accent fill, pill), secondary (light fill, border), soft (soft accent fill), ghost (no fill), danger (wine red). Each has normal, hover, pressed (scale .97), focus ring, disabled (40 %), and loading (spinner replaces the icon, width stays).

[[15-0372]]
- **Inputs:** 44 high, radius 8, label above, hint below. Errors show a red border plus an icon and a message, never colour alone.

[[15-0373]]
- **Cards:** light surface, radius 20, padding 16; hover lifts; selected shows a 1.5 px accent ring; pressed scale .99; while dragged, a card lifts and tilts 2°, with the tilt off under reduced motion.

[[15-0374]]
- **Menus:** solid paper, rows radius 8, group labels small, shortcuts on the right, danger items last after a divider.

[[15-0375]]
- **Tabs and segmented controls:** a pill track; the selected pill slides. Tabs inside pages may use an underline.

[[15-0376]]
- **Active tool:** shows by more than colour: a short ink underline sits under the chosen tool, not only a colour tint.

[[15-0377]]
- **Chips:** pill, 28 high, optional × with a full-size tap area.

[[15-0378]]
- **Toasts:** solid; pause on hover.

[[15-0379]]
- **Dialogs:** at most 420 wide, main action last, Esc closes.

[[15-0380]]
- **Loading:** skeleton blocks at the content's real size, shown after 300 ms; no shimmer under reduced motion.

[[15-0381]]
- **Focus:** a 2 px accent ring with a 2 px gap on every control.

[[15-0382]]
- **Scroll bars:** one shared scroll bar for every list, never two side by side, with at least 3:1 contrast: a thin pill on a track, with no arrows.

[[15-0383]]
### Density

[[15-0384]]
- **Comfortable** (default): 44 pt controls and rows.

[[15-0385]]
- **Compact:** tightens spacing only, one step down in lists. Targets stay 44 and text never shrinks.

[[15-0386]]
&#91;image: Reference: can Compact mode shrink targets\]

[[15-0387]]
Compact density. Decided: A, targets stay 44; only spacing tightens.

[[15-0388]]
### How the theme works

[[15-0389]]
- Everything uses named values (tokens): colours, spacing, radius, type, shadow and motion. No typed-in hex codes or arbitrary pixel values.

[[15-0390]]
- Feelings become numbers: an answer like "too heavy" or "too round" is turned into a number by the AI and written back into the theme, so nothing is guessed.

[[15-0391]]
- To use the look in another app: copy the tokens file and the fonts folder (free OFL fonts), use the variables for colours, paper, fonts, radii and spacing, build screens from the parts and follow the rules.

[[15-0392]]
## 3. App screens

[[15-0393]]
The whole UI: layouts, components, wireframes and mock-ups.

[[15-0394]]
### The frame

[[15-0395]]
**Side rail**

[[15-0396]]
- Order: logo, then the main spaces, then Day/Night, then the gear.

[[15-0397]]
- 56 wide, with 44 buttons.

[[15-0398]]
- The active space gets a soft fill and a 3 px edge bar.

[[15-0399]]
- Badges show counts ("17 due").

[[15-0400]]
- Spaces can be hidden, except the main one.

[[15-0401]]
- The gear opens one menu, the same everywhere.

[[15-0402]]
- On phones the rail becomes a bottom tab bar, with "More" holding the gear menu.

[[15-0403]]
**Top bar**

[[15-0404]]
- 52 high, flat.

[[15-0405]]
- Left to right: side bar toggle, panel toggle, breadcrumbs, "Saved", Search (Ctrl K), at most 3 screen actions with "Done" last.

[[15-0406]]
- Undo and Redo per device: on the iPad, Undo and Redo both sit on the tool bar; on the iPhone, Undo sits on the tool row and Redo waits in ⋯ (it can be added to the row with Customise bar…); the PC has no buttons, only the keys (Ctrl+Z Undo; Ctrl+Shift+Z or Ctrl+Y Redo).

[[15-0407]]
- A screen's own title and tabs sit in the content, never in the top bar.

[[15-0408]]
&#91;image: Reference: top bar controls, Back and Forward or Undo and Redo\]

[[15-0409]]
Top bar controls. Decided: A, Undo and Redo at the top left, no Back and Forward. Later replaced by Undo and Redo per device (above).

[[15-0410]]
**Side bar and left panel**

[[15-0411]]
- The side bar lists what the space holds; the panel shows what is open, with tabs (for example Pages, Outline, Resources).

[[15-0412]]
- Docked on wide screens, drawers on phones. On an upright iPad the side bar slides over the page.

[[15-0413]]
- The current item is highlighted and centred.

[[15-0414]]
- Hold and drag to reorder, with Undo.

[[15-0415]]
&#91;image: Reference: side list width 288 or 264\]

[[15-0416]]
Side list width. Decided: A, 288 ("a bit bigger, easier to tap").

[[15-0417]]
**The side bar look, learned from Cupertino**

[[15-0418]]
- Top-level folders are bold headers with a chevron; children are lighter and indented.

[[15-0419]]
- No file icons on note rows. Type icons only on things that are not notes, such as a .base table or a .canvas board.

[[15-0420]]
- Almost no colour (Cupertino tints the frame by only 2 %).

[[15-0421]]
- Archive rows are quiet.

[[15-0422]]
- Page tabs are a floating pill, centred.

[[15-0423]]
**Side bar references: what each one gives**

[[15-0424]]
&#91;image: Reference: side bar A, quiet list\]

[[15-0425]]
A, Quiet list (closest to Cupertino): the base, "the best one".

[[15-0426]]
&#91;image: Reference: side bar B, grouped cards\]

[[15-0427]]
B, Grouped cards: take its groups and the Today and Due now tiles ("loved here").

[[15-0428]]
&#91;image: Reference: side bar C, paper index\]

[[15-0429]]
C, Paper index: take the hand-drawn ink outline on the open item, and the bigger area text and images. The night iPad version is liked.

[[15-0430]]
**The final side bar (loved)**

[[15-0431]]
&#91;image: Screen: Side bar, final\]

[[15-0432]]
Final side bar: loved.

[[15-0433]]
&#91;image: Screen: Side bar, groups at the bottom and gear menu\]

[[15-0434]]
Groups at the bottom and the gear menu: loved.

[[15-0435]]
&#91;image: Screen: Side bar, Projects open\]

[[15-0436]]
Projects open: loved.

[[15-0437]]
&#91;image: Screen: Side bar, areas\]

[[15-0438]]
Side bar, areas.

[[15-0439]]
**Scrolling**

[[15-0440]]
- The page itself never scrolls; only the inner areas do.

[[15-0441]]
### Bars

[[15-0442]]
**Five names, used everywhere**

[[15-0443]]
- Tool bar, Action bar, Selection bar, Hold menu, Mini circle bar (a bar folded into a small circle). ("Pickers" are now called Selection bar.)

[[15-0444]]
- The same tool never appears in two bars; the second bar holds only what the first does not.

[[15-0445]]
- "Every change must be applied everywhere the thing is used."

[[15-0446]]
&#91;image: Reference: one set of names for bars\]

[[15-0447]]
Names. Decided: A, one set of names everywhere.

[[15-0448]]
&#91;image: Reference: does a held button show its name\]

[[15-0449]]
Names on hold. Decided: A, hover shows the name with a pen or mouse; a held finger shows nothing for now.

[[15-0450]]
**Tool bar ("organised like GoodNotes")**

[[15-0451]]
- Tools: Undo and Redo first, at the far left (on the iPhone, Undo here and Redo in ⋯), then Text, Pen, Eraser, Shapes, Lasso, Insert, then ⋯ (with ▾, ending in "Customise bar…") and Minimise.

[[15-0452]]
- Backspace and New line sit side by side (hold New line for Heading, Checklist, Divider).

[[15-0453]]
- Hold and slide picks a tool.

[[15-0454]]
- Tap a tool: it becomes active (accent tint) and its row appears below. Tap again: its card opens. One card at a time; taps inside a card never reach the page; the text selection is kept.

[[15-0455]]
- Tool row: 44 px chips on one line, never scrolling sideways; names fold first, then into "⋯ n". Order: options, Favourites, a hairline, "+" and "☰".

[[15-0456]]
- Tool options read in this order: type ▾, then size, then colour, then feel. Only 3 or 4 colours show; the rest sit under ▾.

[[15-0457]]
- Colour is shown as a dot with no name; size is shown visually, not as a word like "medium".

[[15-0458]]
- Pen: Type ▾ (six tiles with a sample stroke: Fountain, Ballpoint, Brush, Pencil, Marker, Highlighter), Size ▾ (three dots), Colour ▾ (six swatches; Pro adds your own), Feel ▾, Favourites.

[[15-0459]]
- Text: Box ▾, Format ▾ (tabs Text, Style, Paragraph; active styles show "on"), B, I, Favourites.

[[15-0460]]
- Insert card: Picture, Table, Shape, Camera, Callout, Card. Pro adds File, Audio, Write pad, Handwriting, Tape, Magnifier, Ruler, page links, database, mind map, templates.

[[15-0461]]
- Favourites on every tab: "+" adds (tool, setup, preview, name); "☰" organises (live preview, drag, move to start or end, remove with Undo, reset). Favourites are capped at about 5 so the row stays calm.

[[15-0462]]
- "All tools" is grouped by task and searchable. Icon-only tools get a long-press tooltip and a "What is this?" line.

[[15-0463]]
- "Back to (tool)" chip (Professional): shows the last tool's icon; one tap swaps back.

[[15-0464]]
- The ⋯ menu pattern: a top row of icon tiles with labels, then folded ▾ groups, all folded when it opens. Items already on the bar are left out.

[[15-0465]]
- Every tool icon shows clearly what it does, with even proportions; no two icons look alike (learn from GoodNotes, Notability, OneNote and Apple Notes). A sticky-note button looks like a sticky note.

[[15-0466]]
- Controls keep enough distance from the typing cursor and from each other (for example the scroll arrow apart from Backspace), so nothing is pressed by mistake.

[[15-0467]]
- Wherever a row has more items than fit, a tiny scroll indicator shows it, the same everywhere: "it takes very little to no space and it's really pretty".

[[15-0468]]
&#91;image: Reference: tool bar height 64 or 52\]

[[15-0469]]
Tool bar height. Decided: A, 64.

[[15-0470]]
**Editing and layouts of the tool bar**

[[15-0471]]
- Edit it on the bar itself: touch and hold, drag, Done. Core tools are locked; removed tools wait in a "More tools" tray.

[[15-0472]]
- The tool bar has a Customise option to choose and order tools; the old app's tools (lasso, text, pen, eraser and the rest) come to it.

[[15-0473]]
- While dragging a bar, faint drop zones show where it will land.

[[15-0474]]
- Layouts (Pro): Beginner, Professional, up to 3 of your own, per device, reset.

[[15-0475]]
&#91;image: Feature picture: Tool bar you can edit\]

[[15-0476]]
Tool bar you can edit.

[[15-0477]]
**Tool bar while writing**

[[15-0478]]
- Only one of our keyboard bars at a time.

[[15-0479]]
- "Hide tool bar while writing": the tool bar can hide itself and leave a small "Show toolbar" pill.

[[15-0480]]
- The floating format bar keeps its size and place.

[[15-0481]]
- Dark mode draws the default black pen as light ink.

[[15-0482]]
- On the iPhone the tool bar starts folded as a small circle in a bottom corner, above Obsidian's own mobile toolbar. A tap opens it; scrolling, a tap on the page or » folds it again. Why: no Pencil on the iPhone, mostly keyboard typing. iPad and PC are unchanged.

[[15-0483]]
**Folding into a circle (iPhone)**

[[15-0484]]
"Should just scroll away ... into a circle kind of thing" in a corner, and open again when needed. Why: on the iPhone there is no Pencil and most work is typing; the bar is mainly for the iPad.

[[15-0485]]
- Folded at the start: the Mini circle bar, a small round button showing the icon of the active tool (the pen at first), in the bottom right corner, just above Obsidian's own mobile bar.

[[15-0486]]
- Folded, the page gets the top space back, so more lines show while you type.

[[15-0487]]
- The circle moves up and down with the keyboard and never covers the text you type.

[[15-0488]]
- Obsidian's own bar above the keyboard, and the keyboard, do not change.

[[15-0489]]
- Holding the circle moves it; it needs no grip. A tap on the circle opens the same two-row bar as the approved iPhone look, in its place at the top; the page moves down and the circle hides.

[[15-0490]]
- Undo is on the tool row, one tap; Redo waits in ⋯ with the other extra tools, and can be added to the row with Customise bar…

[[15-0491]]
- » folds the bar back into the circle. Scrolling the page or tapping the text also folds it; you never need to close it by hand.

[[15-0492]]
- Folded or open is saved on each device, not synced.

[[15-0493]]
- iPad keeps the full bar (made for the iPad and the Pencil); the PC does not change.

[[15-0494]]
&#91;image: Picture: the fold in three steps, folded, bar open, folded again\]

[[15-0495]]
The whole flow: folded, tap the circle, bar open; scroll, tap the page or », folded again.

[[15-0496]]
&#91;image: Picture: step 1, folded, the circle in the bottom right corner, Day and Night\]

[[15-0497]]
Step 1, folded: the start state, Day and Night.

[[15-0498]]
&#91;image: Picture: step 2, tap the circle and the two-row bar opens\]

[[15-0499]]
Step 2, the bar open.

[[15-0500]]
&#91;image: Picture: step 3, scroll or tap the page and the bar folds\]

[[15-0501]]
Step 3, the bar folds by itself.

[[15-0502]]
&#91;image: Picture: which bottom corner holds the circle, right or left\]

[[15-0503]]
Circle corner. Decided: A, the right corner (the right thumb reaches it; most iPhone apps put a round button there).

[[15-0504]]
**Floating tool bar: one rulebook for both apps**

[[15-0505]]
One set of floating tool bar rules for both the Learning Notes app and the Obsidian plugin:

[[15-0506]]
| Topic | Where the rules are |
| --- | --- |
| 1. Folding into a circle (iPhone) | Folding into a circle (iPhone), above |
| 2. Pin icon (pinned and unpinned) | Moving, docking and pinning a bar |
| 3. Six-dot grip | Moving, docking and pinning a bar |
| 4. Docking on four sides, and the gaps near the frame borders | Moving, docking and pinning a bar |
| 5. Where a bar rests after drag and drop | Moving, docking and pinning a bar; Action bar |

[[15-0507]]
**Action bar (one bar for any selection)**

[[15-0508]]
- No fixed place: it floats near the selection and never covers it (tries below, above, right, left). It never goes over the words or past the page.

[[15-0509]]
- Starts with ⠿ and the pin (empty = floating, filled = pinned; no ✕). A pin keeps it in place; the grip drags and docks it on four sides, per device. It ends with », which folds it into the Mini circle bar, a small circle (like the iPhone tool bar); a tap on the circle opens it again, and holding the circle moves it (it needs no grip). The pin and the fold are separate: pinned with nothing selected, the bar stays open in its place until you press ».

[[15-0510]]
- Caret or words: B/I ▾, Colour, Size, Font, Highlight, Cut, Copy, Paste ▾, Delete, ⋯ (Make card, Add to summary, Revise mark, Customise bar…; words add Link).

[[15-0511]]
- Box: Edit text, B/I ▾, Colour, Size, Font, Align ▾, List ▾, Box style, then the same ending. Picture: the ending only.

[[15-0512]]
- Paste ▾ remembers the last format per notebook; one press pastes.

[[15-0513]]
- Look: Size shows the number + ▾; Font shows "Aa" + ▾; Colour is a filled circle + ▾ ("never a letter with a line"); Box style is a rounded square with a colour drop; every list button has ▾; Paste is one split button; Delete is the only red.

[[15-0514]]
- "Keeps Cut, Copy, Paste and Delete where my hand expects them, and stays put when I pin it." Nothing moves.

[[15-0515]]
&#91;image: Close-up: the six-dot grip and the pin at the top of the Action bar\]

[[15-0516]]
Close-up: the six-dot grip (drag) and the pin (keeps the bar in one place).

[[15-0517]]
&#91;image: Close-up: Undo, ⋯ and the » fold arrow on the bar\]

[[15-0518]]
Close-up: » (callout 6, drawn here as a double up-arrow) folds the bar into a circle.

[[15-0519]]
&#91;image: Close-up: the bar folded into a small circle\]

[[15-0520]]
Close-up: the folded circle; a tap opens the bar again, and holding it moves it.

[[15-0521]]
**Moving, docking and pinning a bar**

[[15-0522]]
- A bar's room is the page column inside the app frame, less any panel lying over it. It never sits over the rail, the side bar or the top bar.

[[15-0523]]
- The page column keeps a small gap near each of its four borders: top, left, right and bottom. These are the dock zones. While you drag, they show as faint labelled strips (TOP, LEFT, RIGHT, BOTTOM).

[[15-0524]]
- Drag by the six-dot grip ⠿ (44 px hit area). A tap on the grip (the finger moves under 8 px) moves nothing.

[[15-0525]]
- Dropped within 24 px of an edge, the bar docks there. By finger, the left and right zones reach 96 px from the edge and top and bottom 64 px, because the iPad takes the very edge. A touch the system cancels inside a zone still docks.

[[15-0526]]
- Docked left or right, the bar stands upright in the gap beside the page; docked top or bottom, it lies flat. It rests in its own gap over the page; the page does not move.

[[15-0527]]
- Dragged along a docked edge, it slides along that edge. Dropped half off the screen, it settles back fully inside.

[[15-0528]]
- The pin: empty = floating, filled = pinned. Pinned or docked, the bar stays on every page and after a restart, stored on the device. Pinned, it joins the frame: nothing covers it.

[[15-0529]]
- Unpinned, it floats at the first free of the five places (below, above, upright right, upright left, under the Tool bar).

[[15-0530]]
- When a panel opens over the page, a docked bar re-docks to the new edges at once. A pinned bar with no room left folds (the pin is kept) and comes back when the panel closes.

[[15-0531]]
- Pinned with nothing selected, it stays open in its place. » folds it into a small circle; a tap on the circle opens it again.

[[15-0532]]
- A press on the bar never reaches the page: no caret move, no typing, no ink behind. While the grip is held, and for 450 ms after, the page takes no touch.

[[15-0533]]
- A floating bar is at most 760 px wide, starts centred just above the bottom edge, and keeps its place as a share of the room it has.

[[15-0534]]
- Minimised bars become chips on the right edge, starting 64 px below the top bar, stacked 8 px apart.

[[15-0535]]
&#91;image: Screenshot: the four dock zones while dragging the bar\]

[[15-0536]]
The four dock zones inside the page column, shown while dragging.

[[15-0537]]
&#91;image: Screenshot: bar docked on the right, upright, with the grip and the pin\]

[[15-0538]]
Docked on the right: the bar stands upright in the gap beside the page, with the six-dot grip and the pin at the top.

[[15-0539]]
&#91;image: Screenshot: bar docked at the bottom\]

[[15-0540]]
Docked at the bottom.

[[15-0541]]
&#91;image: Screenshot: pinned bar with nothing selected\]

[[15-0542]]
Pinned, with nothing selected (older look with ⋯ and ✕; now the pinned bar stays open, and » folds it into a circle).

[[15-0543]]
**Customise bar…**

[[15-0544]]
- The last row of ⋯, on every bar; it opens on the kind of selection you are in.

[[15-0545]]
- Presets (Edit, Study, or your own), one set of buttons for each kind of selection, and a live preview.

[[15-0546]]
- Drag ≡ to reorder; − sends a button under ⋯; + brings it back onto the bar; Reset puts the standard back.

[[15-0547]]
- ✓ saves and closes; ✕ closes and keeps the old set. Sets are stored on the device.

[[15-0548]]
- Nothing can be lost: every button is on the bar or under ⋯. The Mini circle bar has its own tab here too, so it can be customised like every other bar.

[[15-0549]]
- Mini circle bar: it shows the icon of the tool that is active right now. Its tab in Customise bar… lets each person add the few tools they always use (for example two or three) to reach them from the circle, or grow it into a complete tool bar. It offers the same customising as the tool bar; only because it is small does it start with one tool by default.

[[15-0550]]
**Hold menu (right-click or long-press)**

[[15-0551]]
- A small row at the press point.

[[15-0552]]
- Beginner: Cut, Copy, Paste ▾, Delete, ⋯.

[[15-0553]]
- Full: Paste ▾, Copy, Cut, Duplicate, Turn into ▾, Colour ▾, Add to favourites, Comment, Delete.

[[15-0554]]
- ⋯ opens a command list in place.

[[15-0555]]
- Works on rows too (pages, notebooks, tasks).

[[15-0556]]
- Never covers selection handles.

[[15-0557]]
- Right-click always opens it, also on a misspelled word.

[[15-0558]]
**Selection bars**

[[15-0559]]
- Colour: one click applies and closes; an accent ring marks the chosen one.

[[15-0560]]
- Font: three quick fonts, each in its own face, plus "More fonts…"; ✓ on the current one.

[[15-0561]]
- Size: slider, −, number, + with a live sample; one Undo per drag.

[[15-0562]]
&#91;image: Reference: our approved selection bar with presets\]

[[15-0563]]
Our own approved picture: a selection bar with presets.

[[15-0564]]
**Floating bars**

[[15-0565]]
- Bottom centre, always with a minimise button.

[[15-0566]]
- The minimise button is big and easy to see; a gentle reminder highlight can show where it is.

[[15-0567]]
- Minimised bars become an accent chip on the right edge, with an icon and a label.

[[15-0568]]
- Content keeps 84 px clear at the bottom.

[[15-0569]]
**GoodNotes references (a loved app: learn, never copy)**

[[15-0570]]
&#91;image: Reference: GoodNotes bar, default state\]

[[15-0571]]
The bar in its default state.

[[15-0572]]
&#91;image: Reference: GoodNotes More menu open\]

[[15-0573]]
The More menu opening from the bar.

[[15-0574]]
&#91;image: Reference: GoodNotes lasso selection of text\]

[[15-0575]]
Lasso selection of text and the bar that follows it.

[[15-0576]]
&#91;image: Reference: GoodNotes bar with a mixed selection\]

[[15-0577]]
The bar for a mixed selection. GoodNotes has a pin on its bar and no Edit button; ours has both.

[[15-0578]]
### More, sheets, dialogs and menus

[[15-0579]]
**Closing, the same everywhere**

[[15-0580]]
- Every menu, pop-up and dialog has a ✕ to close it.

[[15-0581]]
- Pop-ups: one open at a time; the ✕ is 44 px; they close on choosing, on a tap outside, on Esc or on scroll.

[[15-0582]]
- Cards and sheets are a layer: taps inside never reach the page; the first tap outside only closes.

[[15-0583]]
- An edit or layout mode has ✓ to keep, ✕ to cancel and a Reset. Done and Delete must be easy to see; a Done with no purpose is removed.

[[15-0584]]
- Every typing field inside the app (search and the like, not the page itself) gets a ✕ to clear it, because Pencil typos are common.

[[15-0585]]
- Reminder boxes have a ✕ that offers "Remind me later" and "Don't remind me", both undoable.

[[15-0586]]
**More**

[[15-0587]]
- One control per screen, last, with ▾, ending in "Customise bar…".

[[15-0588]]
&#91;image: Reference: More first and dots last, or one control\]

[[15-0589]]
More and the three dots. Decided: B plus an arrow, one control, last ("cleaner like this").

[[15-0590]]
**More sheet**

[[15-0591]]
- A fixed box, 376 wide, whose size never depends on content.

[[15-0592]]
- ✕ top left, ✓ top right.

[[15-0593]]
- Pick on top, edit below. Nothing changes until ✓.

[[15-0594]]
- The page stays visible beside it for live previews.

[[15-0595]]
&#91;image: Reference: where the check and cross sit on sheets\]

[[15-0596]]
Check and cross on sheets. Decided: A, ✕ top left, ✓ top right.

[[15-0597]]
&#91;image: Reference: More sheet width 440 or 376\]

[[15-0598]]
Sheet width. Decided: B, 376 ("the smaller the better here").

[[15-0599]]
&#91;image: Screen: Home, + View sheet\]

[[15-0600]]
The "+ View" sheet: loved.

[[15-0601]]
&#91;image: Screen: Calendar, add session sheet\]

[[15-0602]]
The "+ Add session" sheet: loved.

[[15-0603]]
**Page ⋯ sheet**

[[15-0604]]
- Beginner: 8 items (Rename, Move, Duplicate, Export, History, Lock, Delete, Reading mode).

[[15-0605]]
- Pro: groups Page, View, Share, Protect, Tools; up to 5 pinned tiles on top.

[[15-0606]]
**Small dialogs**

[[15-0607]]
- Centred, at most 420 wide, corner radius 20 (the same as cards).

[[15-0608]]
- ✕ top right; title 17 px.

[[15-0609]]
- Footer: Cancel plus one action on the right.

[[15-0610]]
- A destructive action is in danger red and asks "Are you sure you want to delete \[name\]?", as in principle 7.

[[15-0611]]
- Enter confirms, Esc cancels.

[[15-0612]]
**Pop menus and pop-ups**

[[15-0613]]
- 44 px rows, icon and words; danger items last, after a divider.

[[15-0614]]
- An explanation (like "Built from") opens as a pop-up over the page, never by replacing the page, so I don't lose where I was.

[[15-0615]]
&#91;image: Screen: Home, where this comes from pop-up\]

[[15-0616]]
The "Where this comes from" pop-up: loved.

[[15-0617]]
&#91;image: Screen: Database, columns pop-over\]

[[15-0618]]
Study columns and the Columns switches: loved.

[[15-0619]]
**"/" command list (writing menu)**

[[15-0620]]
- Beginner: about 12 items (Basic, Study, Insert) plus "Show all" (Basic, Lists, Study, Media, Data, Page).

[[15-0621]]
- Filter by name, recent 3, favourites, "Arrange this menu", "My blocks".

[[15-0622]]
### Toasts and messages

[[15-0623]]
**Toasts**

[[15-0624]]
- A pill at the bottom right, on every device, with ✕ and Undo. One at a time.

[[15-0625]]
- Only for Undo and problems, never a plain "done".

[[15-0626]]
- A plain message stays 2.6 s. A message with Undo stays 8 s, and every Undo message carries an Undo icon.

[[15-0627]]
- Map and graph-like views keep their side Undo and Redo buttons; everything else uses the 8-second Undo message.

[[15-0628]]
- A full pill on one line; corner 14 on two lines.

[[15-0629]]
- A toast never replaces an Undo toast, and never covers a title or a sheet footer.

[[15-0630]]
- Bottom-right stack, from low to high: status bar, then pills, then toast.

[[15-0631]]
&#91;image: Reference: toast as a pill at the bottom centre or a box at the bottom right\]

[[15-0632]]
Toasts. Decided: a pill, but at the bottom right on every device, with ✕ and Undo.

[[15-0633]]
**Calm problem messages**

[[15-0634]]
- A refused paste says "Couldn't paste. Try again." and nothing changes.

[[15-0635]]
- A refused camera shows one plain line, "Allow the camera in Settings", with how to do it.

[[15-0636]]
**The recording pill**

[[15-0637]]
- It can never be folded away or dismissed, because it is the proof the microphone is on.

[[15-0638]]
### Sizes

[[15-0639]]
The frame uses one small set of fixed sizes, all in px.

[[15-0640]]
| Part | Size (px) |
| --- | --- |
| Side rail | 56 wide |
| Top bar | 52 high |
| Side bar | 288 wide |
| Panel | 264 wide |
| Tool bar | 64 high |
| Tab bar | 56 high |
| Floating bar | 760 wide at most |
| Sheet | 376 wide |
| Small dialog | 420 wide at most |
| Command palette | 640 wide |
| Phone screen | built for 390 wide or wider |
| Tap target | 44 at least |
| Gap | 12 |

[[15-0641]]
**Breakpoints:** two only, 640 (phone) and 1180 (wide).

[[15-0642]]
**Layers, low to high:** base 0, sticky 10, rail and tab bar 20, floating bar 25, drawers 30, sheet 35, dialog 40, pop menu 45, status bar 50, pills 55, toast 60. A menu opened inside a dialog shows on top of it. While a dialog is open, the page behind it is dimmed and locked, so a stray tap selects nothing there; a tap outside an open menu closes only the menu.

[[15-0643]]
&#91;embedded content: Layers · a menu inside a dialog\]

[[15-0644]]
Layers: a menu opened inside a dialog sits on top, so every choice can be seen.

[[15-0645]]
&#91;image: Screen: Home, where this comes from pop-up\]

[[15-0646]]
Layers: the "Where this comes from" pop-up sits above the page, and the page behind it stays still.

[[15-0647]]
&#91;image: Screen: Database, columns pop-over\]

[[15-0648]]
Layers: the Columns pop-over sits above the table it changes.

[[15-0649]]
&#91;image: Reference: side list width 288 or 264\]

[[15-0650]]
Side bar width: 288 ("a bit bigger, easier to tap").

[[15-0651]]
&#91;image: Reference: tool bar height 64 or 52\]

[[15-0652]]
Tool bar height: 64.

[[15-0653]]
&#91;image: Reference: More sheet width 440 or 376\]

[[15-0654]]
Sheet width: 376 ("the smaller the better here").

[[15-0655]]
### Customising: one pattern everywhere

[[15-0656]]
Tap the thing, a ✎ or ⋯ appears, a 376 px card opens beside it, the card changes only that thing, one Undo. Used by boxes, pages, dashboard blocks, bars, views and Home.

[[15-0657]]
&#91;image: Reference: our approved selection bar with presets\]

[[15-0658]]
Our own approved picture: a selection bar with presets.

[[15-0659]]
&#91;image: Reference: GoodNotes style presets\]

[[15-0660]]
GoodNotes style presets: the calm Beginner model.

[[15-0661]]
&#91;image: Reference: GoodNotes advanced style options\]

[[15-0662]]
GoodNotes advanced style: everything one tap deeper.

[[15-0663]]
### Touch, layers and cards

[[15-0664]]
- Every Pencil feature works with Scribble on; turning Scribble off is never the fix.

[[15-0665]]
- Resize handles sit outside the box; their hit area never covers the text.

[[15-0666]]
- Cards and sheets are a layer: taps inside never reach the page; the first outside tap only closes.

[[15-0667]]
- An overflow arrow gets its own slot, never over a control.

[[15-0668]]
Undo and Redo, the Action bar and the bottom-right stack have their rules under The frame, Bars, and Toasts and messages.

[[15-0669]]
### Devices and Obsidian

[[15-0670]]
- iPhone keeps Obsidian's own way of working (its toolbar and gestures); the look comes inside that, as close to PC and iPad as it allows.

[[15-0671]]
- Inside that, our own tool bar folds into the Mini circle bar on the iPhone; Obsidian's own parts (shown dashed grey in the picture below) do not change.

[[15-0672]]
- Never replace Obsidian's file explorer, editor, Sync or plugin behaviour; such a case goes to me first.

[[15-0673]]
- In Obsidian there is no Level: it is always the Professional screen.

[[15-0674]]
- Test order: PC, then iPad, then iPhone. Edge cases: fast taps, Pencil versus finger, offline, reload, app switch, small screen, big notebook.

[[15-0675]]
&#91;image: Picture: the fold in three steps, folded, bar open, folded again\]

[[15-0676]]
iPhone in Obsidian: our bar folds and opens; dashed grey marks Obsidian's own parts, which stay as they are.

[[15-0677]]
### Tools and menus

[[15-0678]]
The tool bar, Action bar, Hold menu, selection bars, pop-ups, Page ⋯ sheet and "/" list have their rules under Bars and under More, sheets, dialogs and menus. This heading holds the rest.

[[15-0679]]
- Distinct icons for Pen, Pencil, Marker and Highlighter.

[[15-0680]]
**Writing menus**

[[15-0681]]
- Block handle "+" and ⠿ (28 px inside a 44 target): Delete, Duplicate, Turn into ▾, Move up or down; hold 0.3 s to drag with a drop line.

[[15-0682]]
- Paste keeps the look of what you copied, with no question; Paste ▾ offers Keep original, Plain text, As text box, As table, As quote, Link or Embed, Clean up with AI.

[[15-0683]]
- New-page card: Blank, default template, More templates…, paper style, "Always start with…".

[[15-0684]]
**Search everything:** one search (Ctrl K) over pages, tools and settings; each row shows the icon, name, where it lives, shortcut and "Pin to bar"; recent, favourites and recommended when empty; "N results" live. The command palette: 640 wide, a 56 px input, 44 px rows, shortcut hints in the footer, a dimmed backdrop. "Nothing is hard to find."

[[15-0685]]
**Device modes:** Computer, Touch and Pencil presets (bar place, button size, hover tips, shortcut hints); auto switch with Undo; Touch and Pencil never under 44; no jump between modes.

[[15-0686]]
**Help and tips:** tips after 450 ms (keyboard only after Tab), an ⓘ on touch; meaning plus an example in 130 characters or fewer; help lines under harder features; "Show help" switch, and the layout does not move when it is off.

[[15-0687]]
**Keyboard shortcuts:** Alt+N new page, Alt+Shift+N sub-page, Alt+R review, Alt+T today's journal, Ctrl+K search, Ctrl+Shift+K features, Ctrl+\\ hide menu, Ctrl+Shift+V plain paste, "/" block menu, Esc closes, double-click renames; in review Space or Enter and 1 to 4; ⌘ and ⌥ shown on Apple devices.

[[15-0688]]
**Databases and calendar** (one of my three daily tools)

[[15-0689]]
- Views: Table, Board, Calendar, Gallery, List and Dashboard. Deleting a view is soft and can be undone; the last view of a database cannot be deleted.

[[15-0690]]
- Scrolling inside a database never selects rows; a tap selects; only a hold (300 ms, with grow feedback) starts a drag.

[[15-0691]]
- The database header wraps to "⋯ more" on narrow widths and never scrolls sideways; on a phone, a wide table scrolls sideways only inside its own frame, never the page.

[[15-0692]]
- Calendar: a finger holds a chip 0.35 s to drag; the Pencil drags at once; multi-day rows use an End date column; the Year view's dot gets stronger with more rows, with no numbers, to stay calm; Pencil users get ◀▶ buttons as well as the swipe.

[[15-0693]]
- Dashboards: weeks start on Monday, months on the 1st; deleting a chart never touches the data.

[[15-0694]]
- A broken import row is listed for checking, never silently dropped.

[[15-0695]]
**Patterns taken from inspiration apps** (the tool bar patterns are under Bars)

[[15-0696]]
- **Ink:** separate scale and rotate handles (not combined); hold at the end of a stroke to snap to a perfect shape; layers with eye, lock and rename, shown as a small stack icon with a count; the eraser shows a circle at the chosen size.

[[15-0697]]
- **Spaces and search:** fixed tabs with one search always at the top; names get two lines, not an ellipsis; always show a breadcrumb; search results grouped by space with a snippet; a "Linked from" list.

[[15-0698]]
- **Library and reader:** a cover gallery with a progress bar and a "Continue" button; one "Aa" sheet (Font, Layout, Themes, More) inside the reader only; Page Flip (peek ahead with a slider and "back to where I was"); time left in chapter and book; a highlight pop-up with colours first, then Note, Copy, Look up, Pin; "Original page / Reflowed" switch for PDFs.

[[15-0699]]
- **Review:** a deck is a saved filter; every deck card shows three small numbers (New, Learning, Due); one plain "Pause" instead of suspend and bury; four answer buttons with the next interval printed on each; a "N cards match" preview; a "Review 10 now" button; streaks without nagging notifications.

[[15-0700]]
- **Home:** an optional morning "plan the day" and evening "shut down", one screen each; Top 3 as big tickable lines with "2 of 3"; quick add with plain-word dates; a manual drag-in Eisenhower matrix; a running-timer chip visible everywhere; habits as a 7-day strip, no heavy chart; overdue carried over calmly with "Plan again", never a red shame list; one scroll, big cards, empty sections hidden.

[[15-0701]]
- **Read aloud:** a mini player pill (title, play/pause, stop) above the tab bar in every space; speed chips; a sleep timer (minutes or end of chapter); "Read from here"; the sentence being read is highlighted.

[[15-0702]]
- **Views:** a small segmented view switcher, remembered per tab; "Duplicate view" and "Reset to default"; start with 3 starter templates, the rest behind "More".

[[15-0703]]
### Screen feedback

[[15-0704]]
My verdict on the first screens: "more than what I could expect".

[[15-0705]]
- **Different dashboards for different things:** the review, the notebook, the library and the study page each need their own dashboard and their own database. "Learn from our Learning Notes app, we discussed a lot there."

[[15-0706]]
- **Study-page dashboard:** the blocks layout is loved. History covers all time with a Day / Week / Month / Year filter (default: all), not just the next 7 days. Confidence becomes a "how much did I like it" star rating, to pick favourites later.

[[15-0707]]
- **Classic views:** keep the idea, but make it universal through the view feature: anyone who wants something different adds their own view.

[[15-0708]]
- **Notes:** the notebook look loved "very, very much"; card types loved. Editing must follow the design principle and the tool bar we designed (old frames, tools, purpose). Reading mode must keep every discussed function (notes, pages, links).

[[15-0709]]
- **Database:** everything loved (classic, ledger, index, grouped, columns, views, kanban, peek, group progress). PC proportions match the iPad.

[[15-0710]]
- **Review:** the index card and the whole session loved. The classic tab is a simpler database-like view so questions and answers are easy to sort and see; blurred answers and the partition liked. Stats should be more informative, more information shown more simply.

[[15-0711]]
- **Review side bar:** I hide it with a toggle if I want; never hidden automatically.

[[15-0712]]
### My words by area

[[15-0713]]
- **Summary:** "a visual diagram, a flow chart with text blocks, different colours, different sizes of text by importance"; "too many words are noise". Reference: the GoodNotes "Bacterial cell" page.

[[15-0714]]
- **Mind map:** "see in a glimpse and get a complete idea"; zoom, drag, the whole diagram available; "too many restrictions" disliked.

[[15-0715]]
- **Notes:** "more of a text document" with coloured boxes and diagrams between parts; sources at the end.

[[15-0716]]
- **Database:** the front page works like a Notion database; pages and sub-pages like heading 1, 2, 3; not a dense table.

[[15-0717]]
- **Dashboard:** "the main view of everything, opens first"; Home "purpose-first: fewer things at once, more useful"; the Home templates mock-up was loved.

[[15-0718]]
- **Review:** readable on the phone on the way to the office.

[[15-0719]]
- **Paper look:** "B Calm edge".

[[15-0720]]
- **Disliked:** too computerised samples; cluttered; not made with the app's own tools; blurry bars; buttons that hide their purpose; previews covering the result; invisible small changes; dull rows; too many changes at once; grey paper shadows.

[[15-0721]]
### What the products already have

[[15-0722]]
A redesign only re-skins these; nothing is dropped or invented.

[[15-0723]]
- **Vault plugin:** rail (Home, Library, Notebooks, Review, Projects, Assistant, AI, theme toggle, trash); Home dashboards (reviews per day, cards by state, streak, continue reading, projects, notebooks, open tasks, board, maps, recently changed; cockpit with today's tasks, due cards, habits); notebook front page (continue reading, review this notebook, chapters table, progress, maps and drawings, cover picture); study tabs (Dashboard, Summary, Mind map, Notes, Database, Review); review session and stats; calendar month view; Library with PDF highlights; study timer; favourites; clickable sketch maps.

[[15-0724]]
- **Learning Notes app:** rail and phone tab bar; side bar (Today, Search, Review, Quick access, notebook tree, Tags, Templates, Saved searches); Home with arrangeable cards (Top 3, task matrix, time blocks, focus timer, routines, briefing, cards due, day record, evening review, daily highlight, streaks, heatmaps); notebook overview; database views (Table, Board, Calendar, Gallery, List); Library and reader; Review (Again, Hard, Good, Easy); search with Ctrl K; Settings v5; Journal; Templates.

[[15-0725]]
### The customisation screen

[[15-0726]]
Principle 11 in practice.

[[15-0727]]
- **First launch:** one question ("How well do you know this app?": New, Used a little, Experienced) plus 4 starter cards with pictures. Starters only set starting values and never hide anything. The level (Beginner or Professional) is a starter, never a filter.

[[15-0728]]
- **Groups:** about 6 short groups, each with a grey value line. Common rows first, then one "Advanced" row with a count.

[[15-0729]]
- **Feature switches:** inside their own group, with "Turn on all in this group".

[[15-0730]]
- **"Show all settings":** opens every Advanced row without turning anything on.

[[15-0731]]
- **Search:** one search finds settings, tools and switches; act on a result in place; when opened, the result gets a short hand-drawn ink outline (like side bar C) that fades after about a second. Glow only on themes where it fits, such as the galaxy graph at night.

[[15-0732]]
- **Reset:** by row, group or everything, always with Undo; notes never touched.

[[15-0733]]
- **Pictures:** only on rows that change the look; wide screens get a big live preview.

[[15-0734]]
- **Per device:** some settings say "This device" and stay there; the rest follow you.

[[15-0735]]
- **Rare tools:** test tools stay in Advanced, found by search.

[[15-0736]]
### Tabs

[[15-0737]]
Six by default, Summary first; "Edit tabs…" per notebook (hide, reorder, rename).

[[15-0738]]
### Screen looks and patterns

[[15-0739]]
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

[[15-0740]]
- Views (Board, Week planner) are view types, like Notion's, not separate pages.

[[15-0741]]
- Streaks are plain "7 days", never a flame or badge. No money cards for now.

[[15-0742]]
- AI label: "Made with your AI · Keep as mine · Remove"; no dotted outline.

[[15-0743]]
- No picture, no build: every new screen part is drawn and approved before it is built.

[[15-0744]]
**Screen references** (ideas only; colours come from the theme)

[[15-0745]]
&#91;image: Reference: tile dashboard with equal boxes and a search line\]

[[15-0746]]
Tile dashboard: equal boxes in neat rows, each with a title; a search line "Ask a question about your notes"; my graph instead of maps. (Home itself is not this grid; only the galaxy graph idea is taken.)

[[15-0747]]
&#91;image: Reference: table grouped by status\]

[[15-0748]]
Database grouped by status: very well sorted; Priority and Category as coloured labels; photos small in the row; long notes cut short with "…".

[[15-0749]]
&#91;image: Reference: view tabs and hours worked\]

[[15-0750]]
One table, many views switched with tabs; Hours worked and Hours worked total; a "Lateness" column with a red dot.

[[15-0751]]
&#91;image: Reference: Pomodoro timer with boxes around it\]

[[15-0752]]
Pomodoro: everything except the tree. Timer in the middle, boxes on both sides; big numbers with short labels; the mode bar shows the round.

[[15-0753]]
&#91;image: Reference: Pomodoro statistics boxes and chart\]

[[15-0754]]
Pomodoro stats: 4 boxes in a row (total focus time, sessions, average session, streak) and the Pomodoros-per-day chart.

[[15-0755]]
&#91;image: Reference: project summary with big numbers and small charts\]

[[15-0756]]
Projects summary: 4 boxes with an icon, a big number and a label; 3 small charts under them.

[[15-0757]]
&#91;image: Reference: project cards with cover photos\]

[[15-0758]]
Project cards: cover photos make the page feel alive; clear order on each card (name, dates and category, progress, tasks left, days to deadline).

[[15-0759]]
### Comments

[[15-0760]]
Comments work like Notion and Claude artifact comments.

[[15-0761]]
- No hover icon in the margin on lines without a comment; a Comment button sits in our tool bar instead. Lines with a comment show a small bubble with the count.

[[15-0762]]
- After tapping Comment, the block nearest the mouse, finger or Pencil is outlined; a tap picks it and the thread lives on that block.

[[15-0763]]
- The thread card sits in the right margin with the author picture, name and date; the commented text gets a soft highlight. The "Add a comment…" box has an attachment option and no @mention. Hover actions: Resolve (tick) and "⋯" with Edit, Copy link, Delete, Mark as unread. An attached picture shows as a 200 pt thumbnail, full size on tap.

[[15-0764]]
- On a board card the comment count is a tappable chip with a speech-bubble icon.

[[15-0765]]
### Boards

[[15-0766]]
- Cards snap into slots like a Kanban board, never overlapping; the order inside a lane is the build order.

[[15-0767]]
- A drag never opens the card, on any device; a click without a move opens it. On touch, the first tap selects (so dragging works) and a second tap or a small Open button opens. The Open button stays 44 px at any zoom.

[[15-0768]]
- A moved card shows a "Moving" chip with Undo. If there is a problem, the card keeps its new place with a "Check this" chip and buttons Use my fix, Keep my move, Let's talk.

[[15-0769]]
- View switches (Board, Mind map, Flow) live in the tab bar outside the canvas, so they stay 44 px when the map is zoomed out.

[[15-0770]]
### Overview and control pages

[[15-0771]]
- **Look:** Miro look, Jira structure. Views as tabs (overview, graph, mind map, flow, Kanban) plus a Home tab of tiles from which every part opens. Each view has a scope picker (whole project or one part).

[[15-0772]]
- **Order on the page:** a summary on top, then fixed sections, like Apple Health. On top: status, what needs me, one number per question. A tracker is a ring, one sentence and its steps, with detail folded. Warnings suggest one step and wait for my tap.

[[15-0773]]
- **Depth switch:** One line | Visual (default) | Status | In depth.

[[15-0774]]
- **Filters:** one grouped filter control (phone and iPad friendly); a chip beside "Whole project" names the current part and applies its filters in one tap; one tick opens every detail.

[[15-0775]]
### Screens in detail

[[15-0776]]
- **Home:** a paint-dot house, "Good evening, Priyanshu" and a one-line summary at the top. Top 3 shows "1 of 3"; a tap ticks and the item stays, only ✕ removes it; a fourth is refused, never swapped; yesterday's three show with ✓ or ✕. Home is a dashboard I can build myself (add, remove, drag sections and tabs, such as a "Morning" tab), and learning progress can use my own weights per activity.

[[15-0777]]
- **Projects:** view tabs Classic · Ongoing · Kanban · Gantt (greyed, "later") · Archived · + View, then Search, Filter and Sort; no Costs tab. Archived cards show faded covers, the date they were archived and a Bring back button.

[[15-0778]]
- **Notebook covers:** pick a print (Mountain road, Wave, Rice terraces, Night garden, Plain paper) or my own file.

[[15-0779]]
- **Calendar:** no unlabelled colour dots; on the iPad, wider cells and no time stamps (the PC keeps them).

[[15-0780]]
- **Review:** works one-handed on the phone, with the answer bar in the thumb zone; the next 7 days shown as a hand-ruled table with pencil-hatched bars (only on this page).

[[15-0781]]
- **Reading:** a progress chip such as "42 % · about 5 min left", resume where I stopped, bookmarks as ribbons in the margin.

[[15-0782]]
- **Bin:** Restore and Delete forever are visible buttons, never hover-only; rows say "Deleted 3 days ago".

[[15-0783]]
- **Reader lock:** a calm popover, clear icon states and a small shake when a tap is ignored; one mode where nothing responds (a page left on display).

[[15-0784]]
- **Vault map pages:** each opens with a cover picture, a hero card with a one-line purpose, a nav row of links, then stat tiles and side-by-side columns. Home starts with "My three doors" and a clickable mind map of the second brain.

[[15-0785]]
- **iPhone:** the page tab row gets an arrow and a small scroll bar so every tab can be reached; the old app's tools (lasso, text, pen, eraser and the rest) come to the tool bar. The phone top bar row keeps 44 px buttons and is built for screens 390 px wide or wider; the divider stays; nothing shrinks below 44.

[[15-0786]]
- **iPad upright:** the side bar slides over the page. Enter opens the first search result. Starters are Simple, Everything on and Classic look; the gear menu keeps a Starter row.

[[15-0787]]
- **Approved Settings and frame pictures:** search window; states sheet with the Arrange window; starters; Changed by me and Reset everything; gear menu; pin chooser, device tag, build line, Undo row; new-features list; iPad upright drawer.

[[15-0788]]
- **Editing is restyled, not rebuilt:** Obsidian still edits; its slash menu, \[\[ links and # tags stay untouched.

[[15-0789]]
- **Maps one click away:** a notebook's first click is its dashboard with its sub-pages; projects are dashboards fed by their notebooks.

[[15-0790]]
### Boxes, notes and small details

[[15-0791]]
- **Text box handles:** a bigger, clearer grab tab (≡) on top of the box, like Notability. Handles are easy with the Pencil: 44 pt hit area or more, grow when grabbed, live resize, never switching to ink mid-drag.

[[15-0792]]
- **Moving a text box:** the ≡ grab tab is the only way to drag; hold it about 0.1 s and the box lifts with the same satisfying drop feel as cards (wiggle, glide, small squeeze, wood tap), but a smaller lift of 1.05 so the writing is not disturbed.

[[15-0793]]
- **Sticky notes in the reader:** a new one opens for editing; a tap shows a read view like real paper (tilted −0.6°, one rounder corner, only ✕ and ✏️); a long-press of 0.4 s lifts it to move anywhere on the page.

[[15-0794]]
- **Reader padlock:** modes Everything works, Reading mode, View only (and Frozen for Professional); hold 1.5 s with a filling ring to unlock; in View only, a tap on a tool gives a small shake and a message; the text says it is a comfort lock, not security.

[[15-0795]]
- **Text style extras:** a Title style (the biggest heading, centred), justify and a toggle list.

[[15-0796]]
- **Zoom pill:** pinch zoom shows the zoom % in a small pill for 2 seconds.

[[15-0797]]
- **Recording chip:** one recording at a time app-wide, shown as a red chip "Recording 0:12 · Stop".

[[15-0798]]
- **Pictures from the web** never load by themselves: a "Load picture" card shows the site name; Professional can choose "Always load from this site".

[[15-0799]]
- **AI changes waiting for me:** an Inbox shows why each one waits, with Show changes (new words in green, old words struck through), Accept and Reject.

[[15-0800]]
- **Settings previews and tours:** settings show visual previews; the guided tour can be replayed from Help, and more tours download on demand.

[[15-0801]]
- **Updates:** a full-screen update is forced only when needed (a storage change or data fix), with a 5-second countdown; other updates stay optional with a small pill.

[[15-0802]]
### From my mock-up comments

[[15-0803]]
**Holding, dragging and spacing**

[[15-0804]]
- A hold (with the small movement that happens naturally) opens a thing's options; only a deliberate drag moves it. Moving things like sticky notes needs a longer hold, so nothing moves by mistake.

[[15-0805]]
- While dragging, the other items slide away live to show where the drop will land, with both a drop line and a see-through copy of the item; ▲▼ arrows give a second way to move items up and down.

[[15-0806]]
- In layout editing, only the boxes move; text inside is never selected.

[[15-0807]]
- A grab bar (≡) is only for dragging; a ⋯ right next to it holds the extra options.

[[15-0808]]
**Bars and tools**

[[15-0809]]
- Every icon must show clearly what its tool does, with even proportions; no two icons may look alike (learn from GoodNotes, Notability, OneNote and Apple Notes); a sticky-note button should look like a sticky note.

[[15-0810]]
- The minimise button of a bar must be big and easy to see; a gentle reminder highlight can show where it is.

[[15-0811]]
- Link has Unlink beside it; a box can be locked from its bar; box style replaces a row of dotted toggles. On the phone's edit bar: text size, highlight and bold, with the rest in ⋯.

[[15-0812]]
**Previews and settings**

[[15-0813]]
- A preview must change for every setting, look exactly like the app, never be blurry and never cover what it previews.

[[15-0814]]
- One setting page with a picker for which item (for example which notebook) is being changed, instead of a separate page per item.

[[15-0815]]
- Names describe the thing, not a code: voices are listed by kind (male or female, high or low pitch), with favourites pinned at the top.

[[15-0816]]
- Hover shows a tool's name; holding shows a one-line description; a setting turns this on or off; new users see the hint and the name by default.

[[15-0817]]
- AI: a "Claude ▾" picker for the model, Auto by default, an effort level, and the cost always visible.

[[15-0818]]
**Panels, reader and pages**

[[15-0819]]
- Panels never open by themselves; they open only when I tap.

[[15-0820]]
- A notebook's side panel has a Pages tab that works like Acrobat (reorder, add, delete pages), an Outline centred on where I am, and tabs I can add or remove with +.

[[15-0821]]
- The reader turns pages by tapping near the left or right edge, with a smooth page animation like Kindle; its side tabs default to Outline, Pages, then Annotations.

[[15-0822]]
- A book's info card keeps the shape of a book (squarish), not a wide strip.

[[15-0823]]
- On a paper page, if a table or object runs past the page, the app offers to turn it into an endless-scroll page.

[[15-0824]]
- Home timeline: a slider sets how long a block is (10 minutes to 10 hours).

[[15-0825]]
### From my chats

[[15-0826]]
Design wishes I only said in chat.

[[15-0827]]
**Reading and study pages**

[[15-0828]]
- I prefer dark mode, and I read on the iPad in portrait, like a book.

[[15-0829]]
- Study notes should be visual and interactive (diagrams, icons, flowcharts, pen drawings, colour) but never hard on the eyes; use a font made for long reading.

[[15-0830]]
- Order of study material: mind map first (to come back to again and again), then review cards with the answer hidden until tapped (like GoodNotes tape), then detailed notes, short notes and visual notes. Complete, but not overly detailed.

[[15-0831]]
**Search**

[[15-0832]]
- One search that opens small as a pop-up and grows into a full screen; on the phone it is full screen.

[[15-0833]]
- Shopping-style filters that narrow step by step (type, then notebook, then tag, then details), like Amazon; only the filters that apply are shown, each with a count.

[[15-0834]]
- Simple by default, with "More filters" for advanced use; as customisable as possible while staying minimal; views List, Compact and Grouped, remembered.

[[15-0835]]
- "Did you mean…?" appears only when a search finds nothing. Pickers are touch-friendly on phones. Tags stay neutral grey unless I pick a colour.

[[15-0836]]
- Hidden shortcuts must be findable on screen (for example a dashed "try it" box for # and \[\[).

[[15-0837]]
**Settings and checks**

[[15-0838]]
- Each control sits below its label, with a "Reset to default" link once changed; a wrong value shows a red message and is never saved.

[[15-0839]]
- Every screen is checked in Day and Night and at phone width; things I noticed then: the Night highlight was too faint, the settings were cramped, the jump chips were misaligned.

[[15-0840]]
### My own note-making style

[[15-0841]]
- I don't type or write full sentences. A big page holds only 10 to 20 big lines.

[[15-0842]]
- **Keyword notes:** only the key words. Example from learning spec-driven development: a bullet "Done when proven".

[[15-0843]]
- **Flow notes:** a big down arrow links one idea to the next. Example: "Done when proven" ↓ "proven to me" ↓ "when it's done, share proof".

[[15-0844]]
- **Cycle diagrams:** a process drawn in a circle with arrows, so it reads as a loop, not a straight line. Example: build → test → review → fix → review by me → install → final review → repeat.

[[15-0845]]
- I always make my notes this way, and "these always work for me".

[[15-0846]]
- The name for it: visual note-taking (keyword notes, flow notes and cycle diagrams); with small drawings or icons added, it is called sketchnoting.

[[15-0847]]
### Screen pictures

[[15-0848]]
Screens drawn in the Sketchbook look, PC by day; my feedback on them is under Screen feedback. Each screen also has iPad and Night versions.

[[15-0849]]
&#91;image: Screen: Calendar, month view\]

[[15-0850]]
Calendar, month view.

[[15-0851]]
&#91;image: Screen: Page dashboard, path layout\]

[[15-0852]]
Page dashboard, path layout.

[[15-0853]]
&#91;image: Screen: Database, ledger view\]

[[15-0854]]
Database, ledger view (Ongoing).

[[15-0855]]
&#91;image: Screen: Home, grouped cards\]

[[15-0856]]
Home, grouped cards.

[[15-0857]]
&#91;image: Screen: Library, shelf\]

[[15-0858]]
Library, shelf. Liked: "I liked all of them. They look beautiful."

[[15-0859]]
&#91;image: Screen: Notebook front page, book\]

[[15-0860]]
Notebook front page, book look. Liked.

[[15-0861]]
&#91;image: Screen: Notes, notebook look\]

[[15-0862]]
Notes, notebook look.

[[15-0863]]
&#91;image: Screen: Pomodoro, focus\]

[[15-0864]]
Pomodoro, focus.

[[15-0865]]
&#91;image: Screen: Projects, Ongoing\]

[[15-0866]]
Projects, Ongoing. Liked.

[[15-0867]]
&#91;image: Screen: Review session\]

[[15-0868]]
Review session.

[[15-0869]]
&#91;image: Screen: Settings, Appearance\]

[[15-0870]]
Settings, Appearance. Liked.

[[15-0871]]
&#91;image: Screen: Side bar, areas\]

[[15-0872]]
Side bar, areas.

[[15-0873]]
**Feature pictures from the Obsidian build** (approved)

[[15-0874]]
&#91;image: Feature picture: iPhone look\]

[[15-0875]]
iPhone look (approved with changes).

[[15-0876]]
&#91;image: Feature picture: iPhone look: the choices\]

[[15-0877]]
iPhone look: the choices.

[[15-0878]]
&#91;image: Feature picture: iPhone look: the drawer\]

[[15-0879]]
iPhone look: the drawer.

[[15-0880]]
&#91;image: Feature picture: iPhone look: what was learned from the old app\]

[[15-0881]]
iPhone look: what was learned from the old app.

[[15-0882]]
&#91;image: Feature picture: Old app's phone edit bar (reference)\]

[[15-0883]]
Old app's phone edit bar (reference).

[[15-0884]]
&#91;image: Feature picture: iPhone look: what stays Obsidian's\]

[[15-0885]]
iPhone look: what stays Obsidian's.

[[15-0886]]
&#91;image: Feature picture: Bin keeps deleted items 30 days\]

[[15-0887]]
Bin keeps deleted items 30 days.

[[15-0888]]
&#91;image: Feature picture: See a backup before you restore\]

[[15-0889]]
See a backup before you restore.

[[15-0890]]
&#91;image: Feature picture: Search filters and tag list\]

[[15-0891]]
Search filters and tag list.

[[15-0892]]
&#91;image: Feature picture: Space check before a backup\]

[[15-0893]]
Space check before a backup.

[[15-0894]]
&#91;image: Feature picture: Tool bar you can edit\]

[[15-0895]]
Tool bar you can edit.

[[15-0896]]
### More screen pictures I loved

[[15-0897]]
Only Sketchbook screens I gave a heart to, with my note where I wrote one. Rejected looks and test screenshots are left out.

[[15-0898]]
**Calendar**

[[15-0899]]
&#91;image: Screen: Calendar, week planner\]

[[15-0900]]
Week planner: loved.

[[15-0901]]
&#91;image: Screen: Calendar, year heat grid\]

[[15-0902]]
Year heat grid: loved.

[[15-0903]]
&#91;image: Screen: Calendar, day view\]

[[15-0904]]
Day view: hearted, but "too cluttered; redesign it to suit the purpose, not too cluttered, following our design principles".

[[15-0905]]
&#91;image: Screen: Calendar, add session sheet\]

[[15-0906]]
The "+ Add session" sheet: loved.

[[15-0907]]
**Page dashboard**

[[15-0908]]
&#91;image: Screen: Review dashboard, blocks\]

[[15-0909]]
Review dashboard in the Blocks look: loved ("I loved each and every one in the whole tab").

[[15-0910]]
&#91;image: Screen: Page dashboard, classic as a fact sheet\]

[[15-0911]]
Classic as a fact sheet: loved; keep it, but make it universally usable through views.

[[15-0912]]
**Database**

[[15-0913]]
&#91;image: Screen: Database, index look\]

[[15-0914]]
Index look: loved ("I loved every other theme here").

[[15-0915]]
&#91;image: Screen: Database, kanban\]

[[15-0916]]
Kanban view: loved.

[[15-0917]]
&#91;image: Screen: Database, side peek at night\]

[[15-0918]]
Side peek (new idea): loved.

[[15-0919]]
&#91;image: Screen: Database, columns pop-over\]

[[15-0920]]
Study columns and the Columns switches: loved.

[[15-0921]]
&#91;image: Screen: Database switcher\]

[[15-0922]]
View tabs and the database switcher: loved.

[[15-0923]]
**Home**

[[15-0924]]
&#91;image: Screen: Home, week\]

[[15-0925]]
Home on Week: loved.

[[15-0926]]
&#91;image: Screen: Home, where this comes from pop-up\]

[[15-0927]]
"Where this comes from" pop-up: loved.

[[15-0928]]
&#91;image: Screen: Home, + View sheet\]

[[15-0929]]
The "+ View" sheet: loved.

[[15-0930]]
&#91;image: Screen: Home, grouped, night\]

[[15-0931]]
Grouped Home by night (wave banner, one time-range bar, Today group, learning donut, vault map with 3 doors, galaxy at the bottom): all loved.

[[15-0932]]
**Notes**

[[15-0933]]
&#91;image: Screen: Notes, card types\]

[[15-0934]]
Card types, one icon and one soft colour each: "Loved everything!"

[[15-0935]]
&#91;image: Screen: Notes, empty new page\]

[[15-0936]]
Empty new page: loved.

[[15-0937]]
&#91;image: Screen: Notes while editing\]

[[15-0938]]
Notes while editing: hearted, but "not following the design principle": it misses the tool bar we spent so long perfecting; look at the old frames for the tools, purpose and functions.

[[15-0939]]
**Focus (Pomodoro)**

[[15-0940]]
&#91;image: Screen: Focus, running\]

[[15-0941]]
Running state: loved.

[[15-0942]]
&#91;image: Screen: Focus, mini floating timer\]

[[15-0943]]
Mini floating timer on another screen: loved.

[[15-0944]]
&#91;image: Screen: Focus card on Home\]

[[15-0945]]
Home Focus card: loved.

[[15-0946]]
&#91;image: Screen: Focus stats, month\]

[[15-0947]]
Stat tiles, bars, progress grid and "where the time went": loved.

[[15-0948]]
**Review**

[[15-0949]]
&#91;image: Screen: Review tab, index card view\]

[[15-0950]]
Index card view of the Review tab (new): loved.

[[15-0951]]
&#91;image: Screen: Review session, question side\]

[[15-0952]]
Session, question side: loved.

[[15-0953]]
&#91;image: Screen: Review session, answer side and ratings\]

[[15-0954]]
Session, answer side and ratings: loved.

[[15-0955]]
&#91;image: Screen: Review decks\]

[[15-0956]]
Decks: loved.

[[15-0957]]
&#91;image: Screen: Review browse and card editor\]

[[15-0958]]
Browse and card editor: loved.

[[15-0959]]
&#91;image: Screen: Review study log\]

[[15-0960]]
Study log (new stats): loved.

[[15-0961]]
&#91;image: Screen: Review card faces and types\]

[[15-0962]]
Card faces and card types: loved.

[[15-0963]]
**Side bar (final)**

[[15-0964]]
&#91;image: Screen: Side bar, final\]

[[15-0965]]
Final side bar: loved.

[[15-0966]]
&#91;image: Screen: Side bar, groups at the bottom and gear menu\]

[[15-0967]]
Groups at the bottom and the gear menu: loved.

[[15-0968]]
&#91;image: Screen: Side bar, Projects open\]

[[15-0969]]
Projects open: loved.

[[15-0970]]
## 4. Visuals

[[15-0971]]
How the AI picks a diagram, the seven diagram types, and how each kind of visual looks.

[[15-0972]]
### How the AI picks a diagram

[[15-0973]]
The AI follows these steps in order, top to bottom, every time it makes a diagram:

[[15-0974]]
1. **Pick the main purpose.** Ask what the reader needs to understand most. Purposes: process (steps in order), structure (how parts fit), ideas (mind maps, brainstorming), connections (what links to what), data (charts), comparison (side-by-side choices).

[[15-0975]]
2. **Tie? Make two diagrams.** If two purposes are equally strong, draw two small diagrams instead of one crowded one.

[[15-0976]]
3. **Choose the skills.** There will be several diagram skills. Use whichever fit the purpose, mixing them if needed.

[[15-0977]]
4. **Too big? Zoom in.** If one step holds too much, draw a small diagram of it beside the main one, of any type and with whichever skill fits, linked to that step by an arrow. Example: a process loop where one step opens into its own flowchart.

[[15-0978]]
### The seven diagram types

[[15-0979]]
Three groups, each answering one question. The AI asks which question the reader has, then picks from that group.

[[15-0980]]
1. **How does it work?**
   - **Flowchart:** steps, loops and decisions.
   - **Timeline:** what happens when (plans, Gantt, week planner, focus grid).

[[15-0981]]
2. **How does it fit?**
   - **Mind map:** ideas that branch and link (topics, notes, Obsidian-style connections).
   - **Board:** items you move around (brainstorming, Kanban, Miro-style planning).

[[15-0982]]
3. **What does it look like?**
   - **Image:** design references with notes right beside each picture.
   - **UI mockup:** an app screen before it is built, from rough wireframe to polished mockup.
   - **HTML view:** a page to click, compare and pick (charts, comparisons, pickers that show options side by side).

[[15-0983]]
#### Reference pictures by type

[[15-0984]]
Ideas only; colours and style come from the theme.

[[15-0985]]
**Timeline**

[[15-0986]]
&#91;image: Reference: week planner with days across, hours down and soft-coloured study blocks\]

[[15-0987]]
Week planner: days across, hours down; rounded pastel blocks, each with a small tag, a title and a time; a side panel with the overall % in a donut.

[[15-0988]]
&#91;image: Reference: progress grid with days across and weeks down\]

[[15-0989]]
Focus grid: only the "Progress Report" grid (bottom right). Days across, weeks down; a darker square means more focus. Theme colours, not red.

[[15-0990]]
**Board**

[[15-0991]]
&#91;image: Reference: four framed areas on one board: flow chart, brainstorm, to-do columns, timeline\]

[[15-0992]]
Miro-style board: four tools on one page, each in its own rounded box; sticky notes in colour groups; cards with a coloured edge and a status label.

[[15-0993]]
&#91;image: Reference: plan grid with months across and areas down, big sticky notes and arrows\]

[[15-0994]]
Plan grid: months across, areas down, each area with a title and a short question; big bright sticky notes for goals; the arrows and visual markers are awesome too; clean white board, soft colours, lots of space.

[[15-0995]]
**HTML view (data and charts)**

[[15-0996]]
&#91;image: Reference: donut chart with small numbers beside it\]

[[15-0997]]
Donut with numbers beside it: one look shows everything; each number small and quiet, a label on top and a small change under it.

[[15-0998]]
&#91;image: Reference: dashboard split into neat blocks: table, bar chart and big numbers\]

[[15-0999]]
Dashboard in blocks: one block per kind of information, each with a small grey title; table rows show a % with a thin bar; a row turns light red when something is off.

[[15-1000]]
**Flowchart, mind map, image and UI mockup:** the flowchart's look is in the "Style choices" table and Part 5 (Versions); mind map pictures are under the mind map headings below; image and UI mockup pictures are in Part 3 (App screens).

[[15-1001]]
### Flowchart: style choices

[[15-1002]]
The flowchart's starting look, from the first test diagram (Part 5, Versions). Later versions change it only where Part 5 says so.

[[15-1003]]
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

[[15-1004]]
### Mind map

[[15-1005]]
- **Main: A, the sketchnote poster.** Topic in a centre circle, outlined drawn icons, a word next to every drawing, clean ink lines (never paint-brush lines). "I liked icons and text here, it's clean and easy to understand; also I can see small doodles or emoji, it's lovely."

[[15-1006]]
- **Second theme: B, the notebook page.** "Very clear, will be used in some concepts."

[[15-1007]]
- The night version is liked too.

[[15-1008]]
- Liked earlier: organic branches, labelled containers, a tidy tree. Clouds are not the default, but there is no rule against them: add them whenever they make a map more interactive and appealing. Mind maps can have different themes and ready-made shapes.

[[15-1009]]
- The app's mind maps come in three themes: Calm, Bold and Paper.

[[15-1010]]
&#91;image: Reference: mind map A, the sketchnote poster\]

[[15-1011]]
A, sketchnote poster (main): topic in a centre circle, numbered branches, drawn icons, a word next to every drawing.

[[15-1012]]
&#91;image: Reference: mind map B, the notebook page\]

[[15-1013]]
B, notebook page (second theme): lined paper, labelled boxes, open arrows, little lists.

[[15-1014]]
&#91;image: Reference: mind map night version\]

[[15-1015]]
Night version on warm dark paper (liked). The look is the reference; the colours follow the Night theme's charcoal (Part 2), not this warm brown.

[[15-1016]]
**My words**

[[15-1017]]
"I liked the icons, and the topic in a circle in the centre: loved it. The way the diagrams are outlined, I loved them. But they need to be more descriptive: a word should be near each. I hated the paintbrush lines on the branches. I want it more like an artist's creation." Branch colours did not work well; watercolour zones only partly. The current mind map in "Prompting well" was also really pretty: keep it as a theme.

[[15-1018]]
**How a sketch mind map is drawn**

[[15-1019]]
- Centre: an ellipse about 320 × 140, title size 36, a pale accent fill.

[[15-1020]]
- Branches: 5 to 8, spread evenly round the centre; branch label size 24; a thick arrow (stroke 4) from the centre; one colour per branch.

[[15-1021]]
- Sub-items: 2 to 4 per branch, further out, size 18, thin lines (stroke 2), the branch's colour, with air between them.

[[15-1022]]
- One doodle (about 80 px) beside each branch label; key words highlighted with a translucent highlight behind the text.

[[15-1023]]
- Paper follows the theme (Part 2, Colours): cream by day; the Night theme's colours at night, with light ink, as in the liked night picture above.

[[15-1024]]
- What reads well: one image in the centre, short key words, branches thick at the root and thin at the tips, air between branches, at least three colours with one per branch, hierarchy by line weight and lettering size.

[[15-1025]]
### Galaxy graph

[[15-1026]]
- None of the three background pictures won: the wave looked great at night but did not match the day art; the knowledge-graph picture was too loud and distracting.

[[15-1027]]
- The real wish: the graph itself looks like a galaxy: nodes as soft star lights instead of plain dots and lines, so the big view looks like a galaxy. It grows with the vault.

[[15-1028]]
- Day and night must match.

[[15-1029]]
&#91;image: Reference: graph with the wave picture behind it, night\]

[[15-1030]]
Wave behind the graph, night: "looks great for night".

[[15-1031]]
&#91;image: Reference: graph with the wave picture behind it, day\]

[[15-1032]]
Wave by day: too different from the night art, no uniformity.

[[15-1033]]
&#91;image: Reference: knowledge-graph picture behind the graph\]

[[15-1034]]
Knowledge-graph picture: too loud, distracts focus; colour and art good but needs improvement.

[[15-1035]]
**What the wish became: the galaxy of notes**

[[15-1036]]
&#91;image: Reference: galaxy of notes at night\]

[[15-1037]]
Galaxy of notes, night: nodes as soft star lights, areas as galaxies, it grows with the vault.

[[15-1038]]
&#91;image: Reference: galaxy of notes by day\]

[[15-1039]]
The same galaxy by day, matching the night.

[[15-1040]]
&#91;image: Reference: galaxy panels on Home\]

[[15-1041]]
Galaxy panels at the bottom of Home ("Your sky"), night and day.

[[15-1042]]
**The full direction**

[[15-1043]]
- Liked from references: Places & Spaces science maps ("pretty in totality, broader perspective lines, very artistic, depth-like but very organised from afar"); 3D bloom brightness; Cosmograph diagrams ("mesmerising").

[[15-1044]]
- Wish: "more of a galaxy, bigger flow, bigger waves of light, more like a nebula"; lines and lights thicker.

[[15-1045]]
- My own references: thousands of crisp tiny points with hair-thin links; the Orion nebula (vivid, sharp stars on rich cloud); small galaxies linked by thin crisp orbit lines; aurora curtains; bands of light waves. Stars look like real dots, as in Milky Way photos. (These pictures are under Reference pictures, all in one place.)

[[15-1046]]
- Never blurry. Linked galaxies plus fine light lines, arranged in one circle (from far, one round disc); Home panels circular too.

[[15-1047]]
- The edge is a free flow made by the spiral itself, never a drawn circle or hard border.

[[15-1048]]
- No fake stars: the galaxy grows as my system grows, simpler at first.

[[15-1049]]
**The galaxy as built**

[[15-1050]]
- Stars are crisp pinpoints with only a tiny halo; the most-linked notes get thin diffraction spikes. Nebulae are fine filament lines over a faint cloud.

[[15-1051]]
- At night the light is drawn as glowing light; by day the same field becomes a watercolour wash, like an old star atlas.

[[15-1052]]
- Links are a soft band with a fine bright core, bundled into "waves of light".

[[15-1053]]
- Motion is only a slow sway and twinkle, fully still under reduced motion.

[[15-1054]]
### Banners and illustrations

[[15-1055]]
- **Hokusai indigo wave banner: loved.** "Concept and theme is solid"; the clouds should be more artistic.

[[15-1056]]
- **Sakura pixel banner: no.** "Too pixelated, I like art kind of style."

[[15-1057]]
- Illustrations follow the art factor (Part 1, The Sketchbook way): woodblock-style edges, an organised story, soft blends, ornament in small doses, only at the edges.

[[15-1058]]
&#91;image: Reference: Hokusai indigo wave banner (loved)\]

[[15-1059]]
Hokusai indigo wave banner: loved; make the clouds more artistic.

[[15-1060]]
&#91;image: Reference: sakura pixel sunset banner\]

[[15-1061]]
Sakura pixel banner: rejected, too pixelated.

[[15-1062]]
**Moving banners:** subtle, calm and looping; small sways of 3 to 5 seconds; nothing fast. (The sakura banner itself was rejected; this motion rule stands.)

[[15-1063]]
### Illustration style: coloured pencil storybook

[[15-1064]]
- Hand-drawn in coloured pencil and crayon, with visible sketchy strokes.

[[15-1065]]
- Soft pastel colours: grassy greens, sky blues, warm browns.

[[15-1066]]
- Thin, slightly wobbly dark outlines; flat, simple shading.

[[15-1067]]
- A plain off-white background.

[[15-1068]]
- Cute storybook style: simple shapes, and a cartoon character with a big head and expressive eyes.

[[15-1069]]
- Hand-lettered labels in bold capitals, with little arrows pointing to things.

[[15-1070]]
Reference picture (by poteto; style only, learn from it, never copy):

[[15-1071]]
&#91;image: Reference: coloured pencil storybook style, two castles across a river with hand-lettered labels and arrows, a big-headed character in the middle\]

[[15-1072]]
### Summary page

[[15-1073]]
No repeated "in one picture" title. Four equal boxes good; the bigger box with a pencil outline good; storyboard frames good; journey road: icons loved, the path needs work.

[[15-1074]]
**The journey path:** the path itself tells the story of growth, one stop per stage, with an icon at each stop. It can be used for any journey (learning a subject, a project, the café).

[[15-1075]]
- Past stages are drawn as done, the current stage is highlighted, and future stages are lighter or dotted because they are still ahead.

[[15-1076]]
- Example, my app-building journey: I started by just using Claude to make an app; then I learned to write documents and use Claude with guidelines and principles; now I am moving to skills; in future maybe agents, or bots managing other bots.

[[15-1077]]
**How the journey path looks**

[[15-1078]]
- **Layout:** stops alternate left and right with even gaps; each label sits on the side away from the road, so no two stops look merged. Stops are numbered and read top to bottom.

[[15-1079]]
- **The road:** one smooth road with clean ink edges (ink #141c2b) and a soft blue wash inside (#dae7f3). A dashed centre line in the palette's gold (#c8963e) runs along the part already walked. The part still ahead is the same road, faded, with a faint grey dashed centre line.

[[15-1080]]
- **Stops:** done stops have a gold ring and a small gold tick; the current stop uses the screen's one bold fill (#1f3d6b) with a soft blue halo, and its key line "I am here now" gets the yellow highlight; stops ahead are faded.

[[15-1081]]
- **Icons:** one clean thin-line icon set, the same stroke on every icon (for example chat bubble, document, stacked layers, robot); never rough home-drawn shapes.

[[15-1082]]
- **Never:** broken or hatched road edges, a white strip down the middle, green for done stops, or a cloud with no reason to be there.

[[15-1083]]
- **No overlaps:** the road stops just short of each stop with a small paper gap, so no stop sits on top of the road. The current stop's glow is a thin ring around it, never a filled disc over the road.

[[15-1084]]
- **Lettering:** a big hand-lettered title, then big stop names, then detail lines; detail text is a dark ink (#2B3445 by day) at a readable size, never pale or blurry.

[[15-1085]]
- **Colour and impact:** each stop takes an area colour from the palette with a matching soft tint behind its icon and a small rounded tag (for example "Beginning" purple #5f4a96, "Levelled up" blue #1d65a0, "Next goal" red #a8433a); the icon takes the stop's colour. Done stops keep their gold ring and tick on top. A gold progress bar under the title shows how far along the journey is ("2 of 4 done").

[[15-1086]]
- **Icons:** large (about two thirds of the stop) and exactly centred in their circle.

[[15-1087]]
- **Two colours per stop:** the stop name is written in the stop's colour, and its note in a second colour that suits it, never the same one (by day: purple name with gold-brown note, blue with terracotta, navy with teal, red with blue; at night the lighter versions of the same pairs).

[[15-1088]]
- **Crisp marker notes:** each note sits on a sharp, slightly hand-cut marker strip in the note colour's soft tint, with bold text; never soft, blurry crayon swipes.

[[15-1089]]
- **Centred heading:** the title, subtitle and progress bar are centred, so the drawing looks balanced on a phone.

[[15-1090]]
- **Text never over the drawing:** every label, tag and note keeps clear space from the road and the stops (about 20 px). If a label would touch the road, move the label or reshape the road. Check every stop, including where the road leaves a stop and where it arrives (the notes and tag of a right-hand stop sit above the road that leaves it).

[[15-1091]]
- **Both themes:** the same drawing works by day and at night on the charcoal Night paper, with the Night palette's colours.

[[15-1092]]
&#91;image: Approved journey path: my app-building journey, Day (left) and Night on charcoal (right)\]

[[15-1093]]
Approved journey path, Day and Night: smooth inked road with gold dashes, gold done stops, two colours per stop, crisp marker notes, centred heading, large centred icons, no text over the drawing.

[[15-1094]]
### Diagram and page taste

[[15-1095]]
My gallery picks, each with its picture.

[[15-1096]]
- A small diagram plus a small box: neat, clean, lots of information yet cleanly presented.

[[15-1097]]
&#91;image: Reference Y3: small diagram plus small box\]

[[15-1098]]
- A dashboard with percentages, cards and charts at the top: readable without thinking.

[[15-1099]]
&#91;image: Reference Y4: dashboard with percentages, cards and charts at the top\]

[[15-1100]]
- A file finder like Mac or Windows folders: familiar.

[[15-1101]]
&#91;image: Reference: file finder like Mac or Windows folders\]

[[15-1102]]
- Clean, balanced spacing and good-quality diagrams.

[[15-1103]]
&#91;image: Reference Y6: clean, balanced spacing, good-quality diagrams\]

[[15-1104]]
- Diagrams that look interactive and human-made; many sections, organised.

[[15-1105]]
&#91;image: Reference: diagrams that look interactive and human-made\]

[[15-1106]]
- The font and the drawn arrows; learning from annotated screenshots.

[[15-1107]]
&#91;image: Reference: the font and the drawn arrows\]

[[15-1108]]
- Font and objects that read like a visual story, a book vibe: loved.

[[15-1109]]
&#91;image: Reference Y10: font and objects that read like a visual story, a book vibe. Loved\]

[[15-1110]]
- A centred story path (good for build stages), text over diagrams; overall only average.

[[15-1111]]
&#91;image: Reference Y11: centred story path (good for build stages), text over diagrams\]

[[15-1112]]
- A graph synced with the image, translucent: loved.

[[15-1113]]
&#91;image: Reference Y15: graph view that is visually appealing, synced with the image, translucent. Loved\]

[[15-1114]]
- Few words, deep meaning through diagrams and flowcharts, sections forming a dashboard: "awesome".

[[15-1115]]
&#91;image: Reference Y20: few words, deep meaning through diagrams and flowcharts, sections forming a dashboard\]

[[15-1116]]
### My visual principle

[[15-1117]]
**In one line:** complex things become a page where the picture does the explaining and the words only label it.

[[15-1118]]
What my reference pictures share:

[[15-1119]]
- Hand-made, not boxed: handwriting, hand-drawn arrows, small doodles; never a grid of grey rectangles.

[[15-1120]]
- One idea in the middle, five to eight branches outward, each branch a short phrase plus a tiny picture.

[[15-1121]]
- Picture before words: a bicycle, a bomb, a ballot box carry the idea; the words only label it.

[[15-1122]]
- Warm paper, few colours: cream or white paper, black ink, three or four accent colours used for meaning (one per branch), highlights under key words.

[[15-1123]]
- Playful but orderly: lettering size makes the hierarchy (big title, medium branch names, small details).

[[15-1124]]
- Dashboards calm and data-rich: big numbers, soft tiles, lots of air.

[[15-1125]]
**Look per page kind (switchable per page):**

[[15-1126]]
| Page kind | Look | Notes |
| --- | --- | --- |
| Summary boards, mind maps | Sketch: hand-drawn lines and font, doodles, warm paper | I may draw over it on the iPad; the generated part is the skeleton |
| Feature maps, big data sets, trackers | Clean: one colour per group, titled group frames, readable at every zoom | order over charm |
| Study pages | the app's design system as built | unchanged |
| Home, tracker dashboards | dashboard: big numbers, tiles, charts | numbers at a glance |

[[15-1127]]
**Drawings:**

[[15-1128]]
- Every generated drawing is an editable Excalidraw or Canvas file, never a flat picture.

[[15-1129]]
- Free doodle and icon libraries may be used, plus a library of our own drawn in the Excalidraw style, reused everywhere for consistency.

[[15-1130]]
- No AI-generated pictures that cost money.

[[15-1131]]
- Each look starts with ONE sample I approve; then the rest follow.

[[15-1132]]
- Hand-made feel: roughness 1 (artist) or 2 (cartoonist); font Excalifont (the free successor of Virgil), or a custom font; stroke widths 1, 2 or 4.

[[15-1133]]
- Colours come from the final palette (Part 2), not older sketch colours.

[[15-1134]]
- Clean look (Canvas): a column per layer, nodes stacked evenly with even gaps, one colour per group, the group label names the area; arrows only between neighbouring layers.

[[15-1135]]
### Charts and project visuals

[[15-1136]]
- **Clean bars, exact numbers on request.** Bars stay clean; a toggle under them shows the exact percent. "Show numbers" is closed by default and stays open on that device until I close it (not synced).

[[15-1137]]
- **Time shown by length, not clock.** Day plan blocks are sized by how long they take (2 h, 3 h), with no clock times.

[[15-1138]]
- **Charts I loved:** the plan-against-actual chart (keep it); a themed done and pending visual with an "at this pace" time; time and cost side by side, totals by default, with a date filter. Keep every purpose chart built before.

[[15-1139]]
- **Flow over time.** The Flow view is the journey over time with time and cost: simple on top, depth on tap. A flowchart view shows the whole flow in one easy picture beside the mind map.

[[15-1140]]
- **Hill chart and budget bar.** Each part shows a hill chart from "Finding out how" (left) to "Only doing it" (right), and a budget bar written as text, such as ▰▰▰▱▱▱ 1.5 of 3 days · then we cut, not add days. Status colours in plan maps: done green, building orange, to do grey.

[[15-1141]]
- **Board cards** have a picture on top; the dashboard sits at the top of the board.

[[15-1142]]
- **The graph is the real Obsidian graph,** never a drawn copy: coloured by life area (or by part, for a project), home pages (maps) shown in gold, archives hidden. My own graph settings are never changed.

[[15-1143]]
- **Canvas maps:** one colour per part, titled group frames, a readable default zoom and status chips; Excalidraw where it looks better.

[[15-1144]]
### More visual rules

[[15-1145]]
- **Review stats:** a retention line with the target band shaded, due-forecast bars, a mastery bar per notebook and a heatmap, filtered by notebook and time range.

[[15-1146]]
- **Dashboard map:** loved the organisation; remove the "Remembered" review-card ring.

[[15-1147]]
- **Section labels (new idea):** a small ribbon label as a section label inside Notes, for sub-headings.

[[15-1148]]
- **Highlight meanings:** purple for a section heading, blue for a key term, pink for a limit, green for a rule, yellow for the key lines on a page (about one or two is recommended, not a hard limit: highlight more when the lines need it, but too much yellow stops meaning anything). Purple marks structure and yellow marks importance, so they never clash. Each colour has one job, so a page can be scanned for every limit or every rule at a glance. Soft highlighter tints taken from the final palette (Part 2).

[[15-1149]]
### Reference pictures, all in one place

[[15-1150]]
Every picture here is taste to learn from, never something to copy into the app.

[[15-1151]]
**Mood pictures I chose, taste only, never to copy into the app:** purple-gold knowledge graph art; moonlit blue cliffs; blue-flower samurai (night blue); sunset mountains with a motorbike (teal sky, peach and orange); a "Daily mindmap" with curved coloured lines and words; an illustrated Japan map poster (aged paper, muted red, small drawings, labels); a hand-drawn mind map on lined paper (outlined boxes, arrows, bulb, gears); a pastel concept map; a Hokusai-style wave (indigo, cream, ochre).

[[15-1152]]
&#91;image: Reference 21: purple-gold knowledge graph art\]

[[15-1153]]
Picture 21: Purple-gold knowledge graph art.

[[15-1154]]
&#91;image: Reference 22: moonlit blue cliffs (night)\]

[[15-1155]]
Picture 22: Moonlit blue cliffs (night).

[[15-1156]]
&#91;image: Reference 23: blue-flower samurai (night blue)\]

[[15-1157]]
Picture 23: Blue-flower samurai (night blue).

[[15-1158]]
&#91;image: Reference 24: sunset mountains and a motorbike (teal sky, peach and orange)\]

[[15-1159]]
Picture 24: Sunset mountains and a motorbike (teal sky, peach and orange).

[[15-1160]]
&#91;image: Reference 25: "Daily mindmap": curved coloured lines with words, a teal box on cream\]

[[15-1161]]
Picture 25: "Daily mindmap": curved coloured lines with words, a teal box on cream.

[[15-1162]]
&#91;image: Reference 26: illustrated Japan map poster: aged paper, muted red, small drawings, labels\]

[[15-1163]]
Picture 26: Illustrated Japan map poster: aged paper, muted red, small drawings, labels.

[[15-1164]]
&#91;image: Reference 27: hand-drawn mind map on lined paper: outlined boxes, arrows, bulb, gears\]

[[15-1165]]
Picture 27: Hand-drawn mind map on lined paper: outlined boxes, arrows, bulb, gears.

[[15-1166]]
&#91;image: Reference 28: pastel concept map\]

[[15-1167]]
Picture 28: Pastel concept map.

[[15-1168]]
&#91;image: Reference 29: Hokusai-style wave: indigo, cream, ochre\]

[[15-1169]]
Picture 29: Hokusai-style wave: indigo, cream, ochre.

[[15-1170]]
&#91;image: Reference 30: Student Notebook (Vanilla) theme\]

[[15-1171]]
Picture 30: Student Notebook (Vanilla): "So clean and tidy and so beautiful and elegant." Used for how to categorise things.

[[15-1172]]
**Art factor pictures**

[[15-1173]]
&#91;image: Reference 31: woodblock print, Liberty and Fuji with cherry blossom\]

[[15-1174]]
Picture 31: Woodblock print, Liberty and Fuji with cherry blossom: "pretty refined, I like the edges here" (clean framed edges, ink outlines, flat layered colour).

[[15-1175]]
&#91;image: Reference 32: sunrise rice terraces\]

[[15-1176]]
Picture 32: Sunrise rice terraces.

[[15-1177]]
&#91;image: Reference 33: sunset sea blend\]

[[15-1178]]
Picture 33: Sunset sea blend: areas flowing softly into each other.

[[15-1179]]
&#91;image: Reference 34: art nouveau clouds and temple\]

[[15-1180]]
Picture 34: Art nouveau clouds and temple: ornamental curling clouds.

[[15-1181]]
**Galaxy graph pictures (my own references)**

[[15-1182]]
&#91;image: Reference 35: dense graph of thousands of crisp tiny points and hair-thin links\]

[[15-1183]]
Picture 35: Dense graph of thousands of crisp tiny points and hair-thin links.

[[15-1184]]
&#91;image: Reference 36: Orion nebula\]

[[15-1185]]
Picture 36: Orion nebula: vivid, sharp stars on a rich cloud.

[[15-1186]]
&#91;image: Reference 37: small galaxies linked by thin crisp orbit lines with nebula filaments\]

[[15-1187]]
Picture 37: Small galaxies linked by thin crisp orbit lines with nebula filaments.

[[15-1188]]
&#91;image: Reference 38: aurora\]

[[15-1189]]
Picture 38: Aurora: sharp curtains of light with a reflection.

[[15-1190]]
&#91;image: Reference 39: "Waterlicht" blue light waves\]

[[15-1191]]
Picture 39: "Waterlicht" blue light waves: crisp bands of light across the sky.

[[15-1192]]
&#91;image: Reference 41: Milky Way colours\]

[[15-1193]]
Picture 41: Milky Way colours.

[[15-1194]]
&#91;image: Reference 42: Andromeda galaxy\]

[[15-1195]]
Picture 42: Andromeda galaxy.

[[15-1196]]
&#91;image: Reference 43: Milky Way over a tree\]

[[15-1197]]
Picture 43: Milky Way over a tree.

[[15-1198]]
**My gallery pictures Y1 to Y21**

[[15-1199]]
Pictures I gave for the artist gallery. Notes are mine where I wrote one; where I wrote none, the line says what the picture shows.

[[15-1200]]
&#91;image: Reference Y1: my own vault in dark mode\]

[[15-1201]]
Y1: no note from me; it shows my own vault in dark mode, Projects side bar, phases as columns on a board, AI helper panel on the right.

[[15-1202]]
&#91;image: Reference Y2: my own vault, phases as boxed lanes\]

[[15-1203]]
Y2: no note from me; it shows my own vault, phases as boxed lanes of feature cards joined by lines.

[[15-1204]]
&#91;image: Reference Y3: small diagram plus small box\]

[[15-1205]]
Y3: small diagram plus small box; neat, clean, lots of information yet cleanly presented.

[[15-1206]]
&#91;image: Reference Y4: dashboard with percentages, cards and charts at the top\]

[[15-1207]]
Y4: dashboard with percentages, cards and charts at the top; readable without thinking.

[[15-1208]]
&#91;image: Reference Y5: file finder like Mac or Windows folders\]

[[15-1209]]
Y5: file finder like Mac or Windows folders; familiar.

[[15-1210]]
&#91;image: Reference Y6: clean, balanced spacing, good-quality diagrams\]

[[15-1211]]
Y6: clean, balanced spacing, good-quality diagrams.

[[15-1212]]
&#91;image: Reference Y7: diagrams that look interactive and human-made\]

[[15-1213]]
Y7: diagrams that look interactive and human-made; many sections, organised.

[[15-1214]]
&#91;image: Reference Y8: the font and the drawn arrows\]

[[15-1215]]
Y8: the font and the drawn arrows; learning from annotated screenshots.

[[15-1216]]
&#91;image: Reference Y9: dense colourful sketchnote of a talk\]

[[15-1217]]
Y9: no note from me; it shows a dense, colourful sketchnote of an Alan Kay talk (Melinda Walker): bold marker lettering, doodles, bright colours.

[[15-1218]]
&#91;image: Reference Y10: font and objects that read like a visual story, a book vibe. Loved\]

[[15-1219]]
Y10: font and objects that read like a visual story, a book vibe. Loved.

[[15-1220]]
&#91;image: Reference Y11: centred story path (good for build stages), text over diagrams\]

[[15-1221]]
Y11: centred story path (good for build stages), text over diagrams; overall only average.

[[15-1222]]
&#91;image: Reference Y12: hand-drawn sketchnote in a spiral sketchbook\]

[[15-1223]]
Y12: no note from me; it shows a hand-drawn sketchnote "Design systems at scale" in a spiral sketchbook: black ink lettering, small doodles, a touch of colour.

[[15-1224]]
&#91;image: Reference Y13: KPI dashboard advert\]

[[15-1225]]
Y13: no note from me; it shows a KPI dashboard advert: dark navy, glossy blue 3D icons, charts on a laptop.

[[15-1226]]
&#91;image: Reference Y14: CRM dashboard\]

[[15-1227]]
Y14: no note from me; it shows a CRM dashboard: white page, blue number tiles, line charts and donuts.

[[15-1228]]
&#91;image: Reference Y15: graph view that is visually appealing, synced with the image, translucent. Loved\]

[[15-1229]]
Y15: graph view that is visually appealing, synced with the image, translucent. Loved.

[[15-1230]]
&#91;image: Reference Y16: dark dashboard with gradient cards\]

[[15-1231]]
Y16: no note from me; it shows a dark dashboard with purple and pink gradient cards and an area chart.

[[15-1232]]
&#91;image: Reference Y17: Obsidian Excalidraw plugin page with a sketched mind map\]

[[15-1233]]
Y17: no note from me; it shows the Obsidian Excalidraw plugin page, with a hand-sketched mind map example.

[[15-1234]]
&#91;image: Reference Y18: my vault notebook page in dark mode with stat tiles\]

[[15-1235]]
Y18: no note from me; it shows my own vault notebook page in dark mode: stat tiles (learned, due) and a "Pages by folder" table.

[[15-1236]]
&#91;image: Reference Y19: the same notebook page with more stat tiles\]

[[15-1237]]
Y19: no note from me; it shows the same notebook page with more stat tiles (pages, review cards, due, learned).

[[15-1238]]
&#91;image: Reference Y20: few words, deep meaning through diagrams and flowcharts, sections forming a dashboard\]

[[15-1239]]
Y20: few words, deep meaning through diagrams and flowcharts, sections forming a dashboard. "Awesome".

[[15-1240]]
&#91;image: Reference Y21: Brandy Agerbeck's site, watercolour paint dots\]

[[15-1241]]
Y21: Brandy Agerbeck's site: the watercolour paint dots. "Look so realistic, but different and unique and pretty".

[[15-1242]]
**Where pictures live:** every picture sits right beside the rule it belongs to, even when that means showing it twice. The thousands of other original pictures (redrawn screens, mock-ups, proof screenshots, galaxy versions, palettes, banners, app test shots) are listed with their folders in Version 1's picture index, for when an original is needed.

[[15-1243]]
### Design notes from my other projects

[[15-1244]]
ARIA (dating coach) and the Indo-Western clothing outreach have no design decisions yet.

[[15-1245]]
**Urban Nursery plant shop website (my friend's business)**

[[15-1246]]
- **My picks:** Bloomscape is the reference I like most; The Sill screenshot for its quote slider. A rotating quote and review slider with dots; a Google reviews pop-up card that slides in after 2 to 3 screens of scrolling, with a close button; it should feel like a real app running on the phone.

[[15-1247]]
- **Proposed, not yet confirmed by my friend:** photos lead (big, bright plant photos, little text); calm colours (forest green and cream, terracotta only for buttons); lots of space (a few products per row); soft rounded cards with light shadows and a gentle zoom on hover; mobile first (big buttons, a bottom navigation bar).

[[15-1248]]
- **The first mock-up's look:** small green labels above each section, big headings with one italic green word, soft mint cards, calm cream space, Fraunces for headings and DM Sans for text.

[[15-1249]]
**Notion-like app (first idea of the Learning Notes App)**

[[15-1250]]
- Minimal, simple to use and professional, focused on learning. Three themes: Day, Night and a soothing yellowish tint (this later became Sepia, which I removed).

[[15-1251]]
**Instagram photo editing**

[[15-1252]]
- **The feel:** wholesome, colourful, genuine and classy, with quiet confidence; an "Intellectual Traveler" editorial look.

[[15-1253]]
- **The grade:** warm brown base tones, cinematic colour grading, 35mm film grain, 4:5 vertical framing.

[[15-1254]]
- **Framing:** show the full group or context, never an isolated crop.

[[15-1255]]
- **Visual study notes from video transcripts:** emoji section markers, icon anchors, and picture placeholders that show the full screen for context.

[[15-1256]]
## 5. Versions

[[15-1257]]
One fixed piece of content is redrawn in every version, so each new diagram skill can be judged side by side against the last.

[[15-1258]]
### How the version test works

[[15-1259]]
- **Fixed test subject:** Anthropic's guide on how to make a skill ([Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)). It stays the same in every version.

[[15-1260]]
- **Each version** redraws that same content, using whatever diagram skills we have added by then.

[[15-1261]]
- **Each version records:** the diagram, how the content was turned into it, what we used, the style choices, and my verdict.

[[15-1262]]
- **Compare** versions side by side to judge whether a skill made the picture better and more to our liking.

[[15-1263]]
### How we got here

[[15-1264]]
1. Asked what "graph engineering" is; three meanings came up (knowledge graphs, AI agent workflows, graph databases).

[[15-1265]]
2. Looked at pictures of each; my YouTube slide matched AI agent workflows.

[[15-1266]]
3. Lesson from the slide: draw the steps first, so weak steps become visible and can be fixed.

[[15-1267]]
4. Tried examples from our app: mind map (too complex), note to flashcard (no loop), flashcard review (had a guessing step that rarely applies).

[[15-1268]]
5. Settled on making a skill in Claude Code: it has a real loop and its source is fixed, so it works as a test subject.

[[15-1269]]
6. Drew it, checked it, showed me, added it here.

[[15-1270]]
### Working rules

[[15-1271]]
These hold only for this version test, not for the rest of the design work.

[[15-1272]]
- Only this doc is changed; nothing else in the project.

[[15-1273]]
- No word limit here: note everything, to split into several skills later.

[[15-1274]]
- Same test subject every version; only the diagram method changes.

[[15-1275]]
### Version 1: baseline, no diagram skill

[[15-1276]]
**Diagram**

[[15-1277]]
&#91;image: How to make a skill in Claude Code, drawn as a graph: try the task without a skill, note where Claude struggles, write 3 tests, write SKILL.md, run the tests, all pass? then use it; failures and new problems loop back to SKILL.md\]

[[15-1278]]
The yellow "no" line is the test-and-fix loop; the bottom line is the real-use loop.

[[15-1279]]
**How the context became the diagram**

[[15-1280]]
1. **Gather the context.** Collect the source: our conversation plus Anthropic's guide.

[[15-1281]]
2. **Find the shape.** Decide what kind of thing it is: a straight list, a loop, a branch or a hierarchy. Making a skill is a sequence with one decision and two loops.

[[15-1282]]
3. **Cut it into steps.** One box per step: a bold action name ("Write 3 tests") plus at most one short line of detail.

[[15-1283]]
4. **Draw the connections.** Arrows show order. The decision gets labelled exits ("yes", "no"). Each loop gets a line saying why it loops back.

[[15-1284]]
5. **Lay it out for reading.** Left to right, then wrap to the next row. The main path stays straight; loops run around the outside so no lines cross.

[[15-1285]]
6. **Use colour for meaning.** Blue = start, purple = the key step, yellow = the decision, green = the end. Everything else stays black.

[[15-1286]]
7. **Cut words.** The diagram holds only names and short labels; the full explanation stays in the text beside it.

[[15-1287]]
8. **Check it.** Render it, look at it, fix overlaps, then show it to me before adding it here.

[[15-1288]]
**What we used**

[[15-1289]]
- **Idea:** a YouTube slide, "Make it draw the graph, from input to output".

[[15-1290]]
- **Content:** Anthropic's skill authoring guide.

[[15-1291]]
- **Tools:** a hand-written SVG image, checked by rendering it in a browser. No diagram skill yet, which makes this the baseline.

[[15-1292]]
**How to recreate it**

[[15-1293]]
Paste this prompt, with the next diagram skill loaded:

[[15-1294]]
> Read Anthropic's skill authoring best practices. Turn "how to make a skill" into one diagram. Find its shape first, one box per step, labelled arrows, loops routed around the outside, colour only for meaning, short labels only. Render and check it before showing me. Then tell me how you turned the content into the diagram.

[[15-1295]]
**Verdict**

[[15-1296]]
- [ ] My rating of Version 1 and what I would change: open.

[[15-1297]]
### Next versions

[[15-1298]]
- Version 2: redraw the same guide with a diagram skill I share (candidates from GitHub: skill-flowchart, diagram-design, graph-engineering). Record it the same way and compare with Version 1.

[[15-1299]]
## 6. Approved mock-ups: what was approved and why

[[15-1300]]
Each row: what I approved, the conditions I set, and why I likely approved it: Claude's reading of the reason, written so I can correct it later. Where a "why" is wrong, edit it; the corrected reason becomes a rule. Where a later rule in Parts 1 to 3 differs (for example where Undo and Redo sit, or glow), that later rule wins most of the time; the old approvals stay as a record. When planning, or whenever I could confirm it better, ask me first.

[[15-1301]]
| Mock-up | What was approved, with conditions | Why it was likely approved (Claude's reading, to edit) |
| --- | --- | --- |
| Search and Review | "Okay to pass"; fix overlapping image and text in Review's More; the reader bar and drawing bar minimise separately; Listen: hold opens settings only | It kept every function, used familiar patterns, and the flaws were small layout issues, so passing now and fixing in the build was cheaper |
| Book annotations and reader | "Highlight where I land" glow on by default, can be turned off; sticky notes open as a read view that looks like a real sticky note, only ✎ edits; tap Listen to read, hold for settings; page edits change the real book with Undo and Restore; ✕ on every dialog; customisable panel tabs | It feels like a real book and real paper (Kindle calm) while keeping control: nothing happens by surprise, everything can be undone, and power stays one tap away |
| Home dashboard | Drag with live reflow (others slide away); a wide widget dropped between small ones lands there; sizes S, M, L shown visibly, a widget never vanishes; "Where this comes from" opens its own pop-up; "Period" renamed "Time range"; plain one-idea help lines; add a "Pending items" card | Honest, visible feedback and plain words: I can see what moves and where data comes from, and nothing disappears |
| Settings v3 | Approved; the preview illustration that popped out too much was redone in calm theme colours | The structure was right; only the loud preview broke "calm" and "previews never shout" |
| Tool bar v6 | Visible feedback for every change (glow, slide, Undo toast, tiny live preview); Professional can pin any setting with "+", overflow in "⋯ more pinned ▾", never sideways scroll; the Box card opens beside the box; remove duplicate minimise and a Done with no purpose | Deep customisation without clutter: Beginner stays calm, Professional gets everything, and nothing ever covers my work |
| AI mode v4 | Approved with my comments; every AI tool is a defined action the AI can chain into a plan; the "Plan ready" toast must not cover the plan title | AI I can see and trust: plans built from known actions, shown before they run, never hiding what matters |
| Library v2 | Continue reading first with covers; one "+ Add"; shelves only in the side panel; filters in More with an active-filter chip; one universal tag picker; highlights first with export choices; Professional = one extra row | The book comes first (Kindle), one way to add, one tag picker everywhere: one job, one part, one name |
| Tool bar v8 and v9 | v8: favourites on the Text row too (same as Pen); its card system became the model for the whole app. v9: v8 plus Undo and Redo in the top bar instead of arrows | One pattern everywhere (GoodNotes-like tool, options, card), and Undo and Redo where my hand expects them |
| Favourites, Organise, long-press strip, Paste | Favourites inside the tool row with "+" and "☰" (live preview, drag, Undo, Reset); the custom ★ tool removed; long-press = right-click = a GoodNotes-style strip; paste keeps the original look by default, Paste ▾ offers formats; fix the bar covering selection handles | Fewer special cases (no ★ tool), muscle memory from GoodNotes, and paste that just works with no question |
| Phase 1 fixes | Side list bar; right sheets below the top bar; page options folded; "Pin an action" with ✕ and ✓ at the top; must-have update screens; no jump between Computer and Pencil mode | It removed friction and surprises (jumps, covered bars) without adding new things |
| Settings v4: NOT approved | "Too many changes"; start again from v3 and add only what is needed | Too many changes at once breaks trust; I want small steps from what I already approved |
| Settings v5 | The approved base: starter cards, about 6 groups, Advanced, "Show all settings", changed-by-me dots, search; "Your layouts" hidden until after my test; recount all 169 old switches, nothing dropped; per-setting "this device / everywhere"; "Reset to Simple starter" | Customisation I can see and undo, levels that never hide anything, and every old feature kept |
| Tool bar settings rows | Five rows plus a "Layout: Beginner / Professional" shortcut that sets all five at once; single rows still changeable | My reason: in an app for others, one click switches Beginner and Professional, and anyone can add, remove or edit settings and tools to build Beginner up to Professional (Part 1, Beginner and Professional). In a build for myself, it starts in Professional with every tool there (Part 1, One owner, one design) |
| Close ✕ on notices | ✕ on the leading edge, Undo or the action on the trailing edge, message between; ✕ drawn 10 px in a faint 22 px circle, 44 px tap area; the update notice keeps "Later" | Always a way out, without the ✕ shouting |
| Text box states like GoodNotes | Typing: a thin border, no dots; one tap outside: the box stays selected (8 dots, ≡ handle, bar); a second tap outside: nothing selected; the frame matches the box's fill | Familiar from GoodNotes and calm while writing; the edit handles appear only when I mean to adjust |
| Box size and hints | A new box is a full-width one-line block (like Notion) that grows downward; "Tap here to keep writing" and "Type here" removed; later even the first box's hint was dropped | Less noise: hints that do not work or repeat are clutter; the page should look like a clean page |
| First tap in a box | A tap on or near the text (1.5 to 2 letters past the end) puts the cursor; a tap in the empty part selects the box; every tap acts at once (1 caret, 2 word, 3 line); an empty box made by mistake vanishes; only the Text tool makes a box | Accuracy and speed: what I touch is what I get, with no waiting and no leftovers |
| Selected box: one bar like GoodNotes | One bar for text look and box actions (colour, size, Aa, B/I, align, list, fill, Cut, Paste ▾, Delete, ⋯); each button opens a small strip under it; the bar can be moved, pinned and docked on four sides; never inside the box over the words, never past the page; toggles first (toggle heading, toggle list) | The GoodNotes bar I already like, improved with my own wish (pin and dock), and toggles first because I use them most |
| Paste and the Pencil buttons | Top row: Mic, Backspace, Enter, Paste ▾; the floating Pencil bar gets Paste ▾ too; Paste ▾ offers Keep look (default), Plain text, More; one name per option everywhere ("Keep look") | My main iPad flow is editing with the Pencil and Scribble (about 60 %); paste must be one tap and named the same everywhere |
| Lasso and text selection | The Lasso stays exactly as it is; precise text selection lives in the Lasso (circle letters; double, triple, four taps for word, line, paragraph); a generous circle (half a letter counts); a dashed line follows the Pencil and fades; selection is a soft fill with round handles | Keep what already works (the Lasso), add precision where it belongs, and be forgiving rather than fussy |
| One smart selection bar | One bar that changes with the selection (text, ink, mixed, pictures), based on the GoodNotes-style box bar; presets Edit and Study; Auto by default, a setting for one fixed bar; every old button still reachable | Fewer bars to learn, my favourite bar as the base, and nothing dropped |
| Action bar, PC picture | The selection bar named Action bar; Size shows the number; Font shows "Aa"; Colour a filled circle; Paste a split button; Delete the only red | Clear, honest controls whose look shows what they do |

[[15-1302]]
**Patterns behind the approvals (Claude's reading)**

[[15-1303]]
- I approve when every old function is kept and something gets simpler.

[[15-1304]]
- I approve familiar models (GoodNotes, Kindle, Notion) improved with my own wishes, never copied.

[[15-1305]]
- I approve calm: no loud previews, no repeated hints, no surprise moves.

[[15-1306]]
- I approve control I can see and undo: live previews, glow, Undo, Reset.

[[15-1307]]
- I reject too many changes at once (Settings v4).

[[15-1308]]
- I approve with conditions: small fixes go into the build rather than blocking the picture.

[[15-1309]]
## 7. How we work

[[15-1310]]
How we make design decisions together: how we decide, which rule wins, the clash log, the checklist, recording, tools and cost, and research.

[[15-1311]]
### Same product, new look

[[15-1312]]
- A new look changes only the style; every feature stays.

[[15-1313]]
- New screens show only what the app really has or plans to have.

[[15-1314]]
- No invented tabs, areas, buttons or panels. A new idea is written down as a suggestion and waits for my yes.

[[15-1315]]
- Before drawing a screen, take a picture of the real one and keep every part in the same spot.

[[15-1316]]
- Inside that, the designer can still make it look nicer, and can show a better idea next to the faithful version, marked "new idea".

[[15-1317]]
### Old ideas, new touch

[[15-1318]]
"Please do not lose the new feature you added. I loved them. They had a touch of Obsidian that I liked."

[[15-1319]]
- The old app gives ideas, not a copy.

[[15-1320]]
- When the old app and a newer design differ, which one wins is decided case by case: ask me each time it comes up.

[[15-1321]]
- New features I liked are never lost when going back to old ideas.

[[15-1322]]
### How design briefs are shown to me

[[15-1323]]
- A design brief puts each picture right next to my note about it, grouped by screen, never "see Image 1"; a markdown-only brief was "too complicated".

[[15-1324]]
### Adding new work to the doc

[[15-1325]]
- Explain first, show the picture, then add it to the doc only after I confirm.

[[15-1326]]
### How we decide

[[15-1327]]
- Picker pages with ♡ for each choice; picks save to a file with my notes (for example colours, reading letters, mind map, side bar, graph background, moving banners).

[[15-1328]]
- My notes on a heart matter more than the heart itself ("I liked only the night paper").

[[15-1329]]
- Answers in feelings are turned into numbers and written back.

[[15-1330]]
### Pages made for me

[[15-1331]]
- Every page for me (a picture for a yes, a plan, a report) is a private Claude Artifact I can comment on.

[[15-1332]]
- Copy the liked sample: the conclusion first ("In short" box); PC and phone side by side at the same scale; orange numbered rings on what is new, with one short note per ring; "real" and "sample" badges on numbers; before and after pairs with an Undo message; plain short words, no ids; my theme and Atkinson Hyperlegible, Day with a Night button; the picks at the end, grouped, each with options and "my pick".

[[15-1333]]
### Which rule wins

[[15-1334]]
- The new design (Sketchbook system, its tokens and the approved pictures) wins on a clash.

[[15-1335]]
- Where the new design is silent, the old app rules apply (principles, quality standard, UI patterns, owner decisions, the old system table).

[[15-1336]]
- My own newer word always wins over an older document.

[[15-1337]]
### Clash log (which side won)

[[15-1338]]
| # | Clash | Won |
| --- | --- | --- |
| 1 | violet accent and violet-tinted neutrals vs blue accent and warm paper | new |
| 2 | glass bars and a violet wash vs no glass, no glow, no AI gloss | new: solid parts |
| 3 | Night, Day, Sepia vs Day and Night | new; I removed Sepia |
| 4 | system font then Inter vs Atkinson Hyperlegible | new |
| 5 | handwritten titles vs clean headings, handwriting as accents | new |
| 6 | red for Delete vs one wine red with icon and word | new |
| 7 | old ease curve vs the new token curve | new |
| 8 | old radii vs the new radius table | new |
| 9 | toasts also for results not visible vs only Undo and problems | new |
| 10 | Lucide rail icons vs my own drawings | new |
| 11 | Dashboard tab first vs Summary first | new |
| 12 | Undo and Redo always at top left vs a setting hides it on the PC | new (adds the setting) |
| 13 | soft purple text selection vs quiet ink grey | new |
| 14 | same patterns on every device vs iPhone keeps Obsidian's toolbar | my newer rule |
| 15 | More at the front vs More last | old (the newer of the two); new design silent |
| 16 | icon stroke 1.6 vs 1.75 | old pick 1.75; new design silent |
| 17 | Level starter vs always Professional | dropped |
| 18 | never delete a look vs Sepia removed | my word |

[[15-1339]]
### Recording

[[15-1340]]
- Every decision goes into the design system with its status: settled (decided and locked; build it this way), liked (I liked it, but it is not locked and may still change) or open (not decided yet; needs my answer). My feedback is kept in my own words. Never lose a pick.

[[15-1341]]
### Checklist for every design and review

[[15-1342]]
- [ ] Every colour, size, radius, layer and motion value comes from the tokens; nothing typed by hand.

[[15-1343]]
- [ ] Every old function of this area has a place; none is dropped.

[[15-1344]]
- [ ] The picture for this screen is approved before the build.

[[15-1345]]
- [ ] The look matches the approved picture; where the picture is silent, the rules decide.

[[15-1346]]
- [ ] Nothing hover-only.

[[15-1347]]
- [ ] Every control is 44 pt or more and works by click, key, finger and Pencil (Scribble on).

[[15-1348]]
- [ ] Danger uses the wine red with an icon and a word; the Personal red is not danger.

[[15-1349]]
- [ ] Colour is never the only signal; every text pair passes WCAG AA.

[[15-1350]]
- [ ] Control edges use the strong line colour.

[[15-1351]]
- [ ] Motion uses the tokens; nothing animates while typing or drawing; reduced motion works.

[[15-1352]]
- [ ] Each change has one Undo; toasts only for Undo and problems.

[[15-1353]]
- [ ] Customising follows the one pattern: tap, ✎ or ⋯, a card beside it; one card at a time.

[[15-1354]]
- [ ] Nothing covers the words or the fixed frame.

[[15-1355]]
- [ ] Day and Night both checked; no glass, no pure black.

[[15-1356]]
- [ ] Edge cases tested: fast taps, Pencil versus finger, offline, reload, small screen.

[[15-1357]]
- [ ] Plain words, sentence case, one name per option.

[[15-1358]]
- [ ] No glow, no neon, no sparkle icon, no "AI gloss".

[[15-1359]]
### How design work is done

[[15-1360]]
- Divide the work into smaller parts; several strong worker agents, then an advisor agent reviews, then it comes back to me, so no context is lost.

[[15-1361]]
- Show only what changed, each with a fresh comment box.

[[15-1362]]
- Pages for me are Artifacts, so I can comment on them.

[[15-1363]]
### Finding my taste (never ask "do you like it?")

[[15-1364]]
- Start from 3 to 5 target feeling words; show clearly different options; collect quick gut picks; check them against the words.

[[15-1365]]
- Methods, best first: this-or-that picture pairs (change ONE thing, random sides); pick 1 of 3 style tiles; pick up to 3 words it should feel like and 1 it must never (about 25 shuffled words, about 40 % negative); sliders only to confirm; thumbs on things I already know; optional text last.

[[15-1366]]
- Keep a round to 12 items or about 8 minutes. End with a "what we heard" summary to confirm.

[[15-1367]]
- Each answer maps to a token: airy or packed to spacing; round or sharp to radius; soft or bold to colour strength; hand-made or clean to heading font and box style; light or dark to theme. A "never" word becomes a hard rule.

[[15-1368]]
- Picks save to the PC by themselves; every picker page also has Save to PC and Copy buttons.

[[15-1369]]
### Making and checking pictures

[[15-1370]]
- Live HTML or SVG pages, big and full width (I judge on the iPad), reusing the shared drawing helpers (watercolour, wash, ink, pencil).

[[15-1371]]
- One shared kit for every picture (header, rail, range bar) and one source for sample numbers; never hand-type numbers.

[[15-1372]]
- Screenshot every screen and look at it before showing me.

[[15-1373]]
- Ask with pictures, not words; show only what changed.

[[15-1374]]
- Each place gets its own character; the heavy hand-made outline only on key cards, to avoid "the same pattern everywhere".

[[15-1375]]
- Today's look always stays as the view "Classic" (today's layout, drawn in the current palette inside the shared frame); new looks are added as views, plus "+ View".

[[15-1376]]
- "New idea" proposals: a yellow label next to the faithful version, at most 3 per round.

[[15-1377]]
- Self-review before showing (Nielsen's ten, short): visible status; real-world words; undo and escape; consistency with the system; error prevention; recognition over recall; shortcuts for experts; minimal design; clear errors; help where needed. Plus: does it match the approved picture and the rules?

[[15-1378]]
### Building the look into a product

[[15-1379]]
- Tokens to Obsidian: a CSS snippet mapping tokens onto Obsidian's variables for light and dark, no !important, with Style Settings switches; the new look behind an on/off switch, the old look one tap away.

[[15-1380]]
- Tokens to a web app: the same tokens file (or design-token JSON via Style Dictionary). Share tokens, not component code.

[[15-1381]]
- Each task: a short spec (goal, where, done when, do not touch, report); a builder builds; the manager reviews once against the spec and the approved picture.

[[15-1382]]
- One worker per place, one adviser per batch.

[[15-1383]]
### Tools and cost

[[15-1384]]
- Free and local: Style Dictionary, Obsidian snippets and Style Settings, Playwright screenshots, Anthropic skills (frontend-design, theme-factory, canvas-design), shadcn MCP, Penpot MCP (open source).

[[15-1385]]
- Figma writing needs a paid seat: ask me before any account or money.

[[15-1386]]
### Research behind the method

[[15-1387]]
#### Design-system practice

[[15-1388]]
- The working sequence loops: research, information architecture, wireframes, visual design, prototype, usability test, handoff, iteration. Each step has a known output (personas, journey maps, site maps, flowcharts, wireframes, prototypes, test reports).

[[15-1389]]
- Tokens in three tiers: primitive values, semantic roles, component tokens. Components read only semantic or component tokens. The shared format is DTCG (stable version 2025.10).

[[15-1390]]
- One visual language across apps: share tokens and principles, not component code; each platform builds its own components from the tokens. Themes are sets of values for the same token names (brand, mode, density). For a plugin inside another app, the host's theme variables drive the semantic tier.

[[15-1391]]
- Fixed scales for spacing, type, radii and elevation; strong hierarchy through clear jumps in size and weight; WCAG 2.2 AA (text 4.5:1, large text and non-text 3:1; targets at least 24 px, 44 px at the stricter level we use).

[[15-1392]]
- Governance: contribution backed by evidence; versions follow deprecate, migrate, remove.

[[15-1393]]
- New components pass the GOV.UK gate: useful, unique, usable, consistent, versatile; plus Nielsen's ten and the WCAG checks.

[[15-1394]]
- Why AI pages look generic: they drift to the average of their training. Fix: decide the specific look and the system (type, colour, spacing, radius) before generating anything, then use real content.

[[15-1395]]
#### Finding taste (for a non-designer)

[[15-1396]]
- Pin 3 to 5 target words first, then show concrete visual options and score reactions against the words. Image-based forced choices work best; open "what do you like?" questions and long rating grids work worst.

[[15-1397]]
- Questionnaire order: context and goals, target words, visual reactions (pairs or tiles), anti-goals (what would be wrong), optional notes last. 15 questions or fewer, under 10 minutes (ideally 5 to 8 items).

[[15-1398]]
- Narrow each word in context (what "bold" means here), turn it into settings for colour, type, spacing and density, shape and imagery, then check the first draft back against the words.

[[15-1399]]
- Mood boards set the feeling before any mock-up; mark notes on them as keep (green) or avoid (red). Use one board per mood and never mix opposite moods (calm and serious with fun and cute). Boards are about visuals, not features.

[[15-1400]]
- Style tiles sit between a mood board and a mock-up: fonts, colours and sample buttons and headings, with no layout. Several fully finished mock-ups can hurt, because people mix pieces into a "Frankencomp" and feel falsely finished.

[[15-1401]]
- Pick words, then narrow them: metaphor questions ("if this app were a vehicle, which one?") and opposite pairs (modern or old-fashioned) bring out the words; each word is then narrowed in context ("premium" can mean refined, exclusive or simply minimal).

[[15-1402]]
- Perception maps: place references on two axes (traditional to progressive, understated to bold); disagreements are the most useful result, and references guide the feeling, never final choices.

[[15-1403]]
- Avoid near-identical options: they make people invent an answer (the "query effect"); never ask only "do you like it?", always "which, and why?" against the target words.

[[15-1404]]
#### Tools an agent can use

[[15-1405]]
- Penpot (open source, free): official MCP that can read and write components, styles, tokens and pages; the best free option.

[[15-1406]]
- Figma: an agent can edit through the Figma MCP (beta), but it needs a paid plan and will become usage-based.

[[15-1407]]
- Miro, Framer and Canva have official MCP servers; Excalidraw and tldraw mostly community ones.

[[15-1408]]
- Anthropic design skills (frontend-design, theme-factory, canvas-design, brand-guidelines, web-artifacts-builder, webapp-testing) and the shadcn/ui MCP are free.

[[15-1409]]
- Style Dictionary turns one DTCG tokens file into CSS for both the web app and Obsidian (Obsidian themes are CSS variables; Style Settings adds switches).

[[15-1410]]
- Playwright MCP drives a real browser for screenshots and design review.

[[15-1411]]
(Read from the takeaways of three research notes: AI design tooling, design-system practice, taste elicitation.)

[[15-1412]]
## 8. Sources and audit

[[15-1413]]
Where every rule came from, and how carefully each source was checked. Version 2 is built from Design Testing Version 1, part by part, with nothing lost; Version 1 was built from the sources below.

[[15-1414]]
### Every source checked

[[15-1415]]
"Read in full" = every line read; "line check" = every line compared with the doc, and the lines not yet in it were read; "searched" = only lines with my own words or look rules were pulled out and checked.

[[15-1416]]
| Source | Where it lives | How it was checked | Status |
| --- | --- | --- | --- |
| Obsidian plugin design files: design system, design rules, design principles, visual principle, owner references, owner taste, picker notes, screen frame notes, briefs and fixes | the plugin's design folder | read in full, then line check | added |
| The plugin's design system file and the picker files (colours, reading font, mind map, side bar, extras) | the plugin's design folder | read in full | added; cutting comes later |
| Plugin decisions log (145 entries, 76 mine) | the plugin's docs folder | read in full | added |
| Owner pages and comment files (end talk, home-status comments, feature keep list) | the plugin's owner folder | line check | added |
| Validation tables (17 files) and the register addendum | the plugin's validation folder | searched | added |
| App audits (home data, study, write with AI, shell look) | the plugin's app audit folder | line check | added |
| Design research (taste, design systems, AI tooling) and theme research | the plugin's research notes | read, then line check | added |
| Feature references (progress brief, Recall, calendar) | the plugin's design references folder | searched | added (no new taste found) |
| Obsidian vault: decision notes, feature notes, guide pages, the AI instructions file, design styles | my test vault | read in full | added |
| Learning Notes app design files (owner decisions, principles, quality standard, system, shell spec, screens, UI patterns) | the app's design folder | read, then line check | added |
| Owner decisions, for Part 6 (Approved mock-ups) | the app's design folder | approval sections read in full; text-box and selection sections skimmed, with very long lines cut short; bug register, planning and reader-revamp sections not read in detail | added |
| App earlier decisions, found wishes, mock-up feedback | the app's plans folder | line check | added |
| App feature specs (97 files) | the app's features folder | searched | added |
| My comments on about 40 Claude mock-up pages | my Claude artifacts | read in full | added |
| Other projects (plant website, Notion-like app, Instagram, ARIA, Indo-Western) | past Claude chats and memory notes | searched | added (ARIA and Indo-Western: nothing found) |
| Past Claude chats in general | claude.ai | searched for design topics only, then a full sweep of 12 design searches | most was already in files; the new parts are in Part 3, From my chats |
| Pictures: 74 key pictures | design folders and vault | placed with captions | added |
| Pictures: about 6,000 more (variants, proofs, app test screenshots) | see "Where pictures live" in Part 4 | listed by folder only | indexed, not placed one by one |

[[15-1417]]
The 12 chat searches: look, colour, fonts, tool bar, mock-up feedback, dark mode, galaxy and mind map, plant website, Instagram, settings, study notes, search.

[[15-1418]]
Not covered: picture pages saved as HTML in my folders (their pictures are in the folder index), and any design talk in chats that never reached a file or a mock-up comment.

[[15-1419]]
### What the picture folders hold

[[15-1420]]
About 18,000 picture files across my three folders. Only a small part is about design; the rest are copies and proof shots.

[[15-1421]]
| Group | Count | Useful for design? |
| --- | --- | --- |
| Copies inside the app's code worktrees | about 9,750 | no: duplicates of files elsewhere |
| App test screenshots | about 3,250 | no: proof that a build step worked |
| Review rounds (seven live rounds) | about 1,440 | no: earlier rounds, replaced by the finals |
| Mock-up build checks | about 1,100 | no: screenshots taken while building mock-ups |
| Validation proof shots and owner model shots | about 660 | mostly no: checks, not looks |
| Automatic test screenshots | about 100 | no |
| Sketchbook screen frames | about 400 | yes: the current design; loved ones are in Part 3 |
| Galaxy, palette, side bar, mind map, extras | about 340 | yes: finals are in Part 4 and Part 2 |
| Final mock-ups | about 220 | partly: approved ones are in Part 6 |
| Vault pictures and other | about 900 | mood and reference pictures are in Part 4; the rest are covers and icons |

[[15-1422]]
Left out on purpose: rejected looks (Classic Notes, Classic Review tab, the Reading mode frame, the galaxy references I did not heart, the sakura banner apart from its one "rejected" picture), old violet-and-glass screens (in History), and every test or proof screenshot.

[[15-1423]]
## History

[[15-1424]]
Looks and rules tried, then removed or replaced.

[[15-1425]]
- **"Changed by me" markers** on customised settings: removed from principle 11.

[[15-1426]]
- **"You can undo this."** as the big-delete dialog text: replaced by "Are you sure you want to delete this?"

[[15-1427]]
- **Pure black in dark mode:** looked at (pure black, black papyrus, black night paper); chose two charcoals instead.

[[15-1428]]
* **Every old look kept as a theme automatically:** replaced; an old look becomes a theme only on request, otherwise it goes to History.

[[15-1429]]
* **Touch targets "44 px or more on iPad":** replaced by "44 pt or more", one unit everywhere, matching principle 5. On an iPad both are the same size.

[[15-1430]]
* **Sepia theme:** removed (my own removal); only Day and Night remain, and a saved "sepia" opens as Day.

[[15-1431]]
* **Older type scale** (replaced by the Sketchbook scale): display 40/48 700 (greetings, onboarding); title 32/40 700 (page titles); h1 24/32 650 (in-page headings); h2 20/28 600 (sections); h3 17/24 600 (card titles); body 15/24, 16/26 on the page, 400; small 13/20 500 (meta, labels); micro 11/16 600 (group labels, shortcuts).

[[15-1432]]
* **Older radius table** (replaced by the Sketchbook radius line): inputs, menus and menu rows, small buttons 8; chips inside rows, shortcut keys 6; wells inside cards 14; sidebar, command palette 16; cards, selection bars, panels 20; sheets, dialogs, hero cards 24; buttons, chips, segmented controls pill; toast pill on one line, 14 on two.

[[15-1433]]
* **Changed control glows once, 700 ms:** replaced by a short ink tick under the control, because Sketchbook has no glow.

[[15-1434]]
* **App scroll bar with a 22 px gutter and arrows:** replaced by a thin pill on a track, with no arrows, for the Obsidian look.

[[15-1435]]
* **Undo message for 6 s:** replaced by 8 s for every Undo message, with an Undo icon (more time to tap Undo; Google's Material guide allows 4 to 10 s).

[[15-1436]]
* **Small dialogs at most 480 wide:** replaced by 420, from the app's own spec; 480 only added empty space on each side.

[[15-1437]]
* **Two layer lists:** replaced by one numbered list with the pop menu above the dialog. Old Part 2 list: base 0, sticky 10, rail 20, menu 30, modal 40, status bar 50, pills 55, toast 60 (menu below dialog). Old Part 3 list: tab bar, floating bar, drawers, sheet, dialog, pop menu, toast.

[[15-1438]]
* **Small dialogs, "You can undo this.":** the destructive-action line said a delete shows in danger red with "You can undo this." Replaced by the one wording everywhere, "Are you sure you want to delete \[name\]?"

[[15-1439]]
- **Sepia in the screen check:** "Every screen is checked in Day, Night and Sepia" became Day and Night, because Sepia was removed from the theme.

[[15-1440]]
* **One Undo and Redo pair at the top left, hidden by a setting on the PC:** replaced by Undo and Redo per device (iPhone and iPad the same; the PC uses keys only). The brief "Redo beside Undo on the iPhone" change and the split "Undo on the iPhone tool row, Redo in ⋯" are replaced too.

[[15-1441]]
* **Top bar order with Undo and Redo** ("side bar toggle, panel toggle, Undo and Redo (no Back or Forward), breadcrumbs, …"): Undo and Redo taken out of the top bar order, to match Undo and Redo per device.

[[15-1442]]
* **Search result "glows when opened":** replaced by a short hand-drawn ink outline that fades after about a second; glow only on themes where it fits. Also offered: no mark at all, and glow everywhere.

[[15-1443]]
* **Undo and Redo both on the tool bar on the iPhone:** replaced by Undo on the iPhone tool row and Redo in ⋯, which can be added to the row with Customise bar…. The iPad keeps both on the tool bar.

[[15-1444]]
* **Pinned Action bar with nothing selected shows only ⋯ and ✕ (✕ unpins and hides it):** replaced: the pinned bar stays open, and a separate » button folds it into a small circle (a tap opens it again). Also replaced: "Pinned, it folds into a round pin button when nothing is selected", because the pin and the fold are separate buttons.

[[15-1445]]
* **Small dialogs with corner radius 24 (from the app spec):** replaced by 20, the same as cards, to match the theme's radius scale (card and dialog 20, sheet 24).

[[15-1446]]
* **Folded circle "with the pen icon":** replaced by the Mini circle bar showing the icon of the active tool (the pen at first).

[[15-1447]]
- **"Changed by me" on the customisation screen:** a dot on changed rows; tap it for the default and Reset; a page lists every change. Removed, to match principle 11.

[[15-1448]]
* Text lines "at most 72 characters wide": replaced by "about 72 characters by default", changing automatically with text size and other reading settings.

[[15-1449]]
- Overflow "never a sideways scroll": replaced by "prefer a layout with no sideways scroll; use one only when it is really needed".

[[15-1450]]
* Sketchbook rule 8, "No clouds, no glow, no neon, no AI gloss": replaced by "clouds yes; glow, neon and gloss only where the theme fits" (clouds allowed, glow only where the theme fits such as the galaxy graph at night, never neon, no AI gloss anywhere).

[[15-1451]]
* Mind map, "Never clouds": replaced by "Clouds are not the default, but there is no rule against them: add them whenever they make a map more interactive and appealing."

[[15-1452]]
* Mind map recipe, "Paper background; a dark export for Night": replaced by "Drawings follow the theme" (Part 2, Colours).

[[15-1453]]
* Part 2, Colours, "Sketch drawings stay cream at night. In Night, a sketch drawing keeps its cream paper, like a sheet on a dark desk; no separate dark export unless I ask.": replaced by "Drawings follow the theme": cream by day, the Night theme's colours at night, for every drawing.

[[15-1454]]
* Part 4, "Where every other picture lives" (a table of picture folders with full paths): folded into one line, "Where pictures live"; the full table stays in Version 1.

[[15-1455]]
* Journey path drafts turned down: a thin single line with stops crowding together; stops sitting on top of the road with a filled glow over it; small, off-centre icons; pale grey detail text; a name and note in the same colour; soft, blurry crayon swipes behind notes; a left-leaning heading; notes touching the faded road; a road with broken, hatched edges and pencil ticks; green rings for done stops; rough home-drawn icons; a white strip down the middle of the road; an unneeded cloud at the top.

[[15-1456]]
* Part 2, "Drawings follow the theme": "cream paper and dark ink by day" and "Never a cream day sheet on the Night screen" replaced by "a light paper (the AI's choice from the paper references)" and "Never a light day sheet"; the exact paper is now the AI's choice (cool grey, sketchbook cream, Database warm papers all kept as references).

[[15-1457]]
* Part 2, Final palette, Night column (warm brown): paper #1f1c19, card #2a2622, side bar #181614, lines #3b352e. Replaced by charcoal, chosen side by side on the night journey drawing: paper #1E1E1E, card #252525, side bar #2A2A2A (a little lighter, as Part 1 says), lines #3A3A3A.

[[15-1458]]
* Part 4, More visual rules, "Highlight meanings (sample, not approved yet)": approved; "not approved yet" removed.

[[15-1459]]
- "Where the old app and Obsidian differ, the Obsidian touch wins": replaced by "which one wins is decided case by case, when it comes up".

[[15-1460]]
* Changed control marked by a short ink tick under it (and before that, a one-time glow): replaced by nothing extra; the control's own change (a switch flipping, a new value) is the proof. Also tried: a "✓ Saved" beside it and a warm paper wash; both turned down as too much.

[[15-1461]]
- "Scrolling and drawing stay smooth (60 fps)": replaced by up to 120 frames per second where the screen supports it, otherwise 60.

[[15-1462]]
* Switch knob slides in 280 ms: replaced by about 380 ms, Apple-smooth, with a small stretch while pressed and a soft click, because 280 ms felt too instant.

[[15-1463]]
- Drop landing "settles calmly, with no snap or jump" (no squeeze), and a bigger squash with a spring-back (about 360 ms): both replaced by a gentle glide plus a small, soft squeeze as it lands (about 300 ms).

[[15-1464]]
* Text box lifts slightly (scale 1.02) when grabbed: replaced by the same satisfying drop feel as cards, with a smaller lift of 1.05.

[[15-1465]]
- Drops on fixed timings (a glide of about 280 to 460 ms, then a separate squeeze of 300 to 520 ms) and an ink ripple on landing: replaced by real springs that keep the finger's speed, in one continuous motion, with a squeeze that matches the arrival speed and no ripple, because fixed timings never felt fully smooth. Lists with only a drop line: now both a drop line and a see-through copy.

[[15-1466]]
* Part 7, Recording, old wording: "Every decision goes into the design system with its date and status (settled, liked or open)." Replaced: status only, with what each status means; no dates, to match Version 2's rule.

[[15-1467]]
- Part 8, Sources and audit, old wording: Version 1's audit table named each source by its folder path, and its heading and notes carried dates (audit, chat sweep and picture sort, all 7 Dec 2026; the design system file, 28 to 29 Nov). Replaced: sources named in plain words, no paths or dates, to match Version 2's rule. The old paths, in table order: C:\\claude\\obsidian\\docs\\design; C:\\claude\\obsidian\\docs\\DECISIONS.md; C:\\claude\\obsidian\\docs\\owner; C:\\claude\\obsidian\\docs\\design\\validation; C:\\claude\\obsidian\\docs\\design\\app-audit; C:\\claude\\obsidian\\docs\\design\\research\_notes and theme research; C:\\claude\\obsidian\\docs\\design-refs; Downloads\\Priyanshu Test (the vault); Downloads\\learning-notes\\docs\\design; Downloads\\learning-notes\\docs\\plans; Downloads\\learning-notes\\docs\\features. Old file names: DESIGN-SYSTEM.md, round4.html and the Round 4 pick files, CLAUDE.md, design CSS. Picture folders: learning-notes/screenshots, docs/reviews (live-r1 to r7), \*-build-shots, e2e, docs/design/frames, learning-notes/docs/mockups.

[[15-1468]]
- Version 1's old handoff, "Learning Notes design is complete": its list of sources read and not yet read, and its prompt asking the next AI to sweep the vault and my other projects. Done: that sweep is the audit in Part 8, and the sources it listed as not yet read are all in the table.

[[15-1469]]
### Past looks kept for reference

[[15-1470]]
Looks I used before and moved out of the rulebook. Kept here so nothing is lost; any of them can come back later as a theme, on request.

[[15-1471]]
#### Violet and glass (View A, Learning Notes app)

[[15-1472]]
**Decided:** Sketchbook (View B) is the theme. "View A I used in the past; there are many things I liked in it too. But the purple and glass theme I did not like in comparison to the sketch one." Only the violet and glass parts moved here; View A's other rules (fonts, icons, spacing and corners, motion, component looks, density, 44 pt targets) stay in the rulebook as shared rules.

[[15-1473]]
&#91;image: Reference: View A violet and glass next to View B Sketchbook\]

[[15-1474]]
The comparison that led to the decision.

[[15-1475]]
**Colour (violet)**

[[15-1476]]
- **Accent:** violet, only for main buttons, selection and focus. Light #6941E0, dark #A08CFF, sepia #5F37D4.

[[15-1477]]
- **Neutrals:** a faint violet tint (hue about 285) so the whole palette reads as one. Written as oklch with hex fallbacks.

[[15-1478]]
- **Background wash:** a soft violet-to-blue gradient behind the frame, fixed, never scrolling; plain under reduced transparency.

[[15-1479]]
- **Meaning colours:** green for good and saved; amber for "hard" and "due soon"; red for Delete and the Review's "Again"; orange for copy selection. Soft fills = the colour at 10 % (light) or 16 % (dark).

[[15-1480]]
- **Themes:** Day, Night and Sepia; Day the default for everyone. Text selection a soft purple fill with round handles.

[[15-1481]]
- **Charts:** six colours, chart 1 the accent; heatmaps in five shades of the accent.

[[15-1482]]
| Token | Use | Light | Dark |
| --- | --- | --- | --- |
| canvas | behind everything | #F4F3F8 | #0F0E13 |
| surface-0 | paper, page | #FFFFFF | #16151B |
| surface-1 | cards, sidebar | #FAFAFC | #1D1C23 |
| surface-2 | menus, popovers | #FFFFFF | #25242C |
| surface-3 | dialogs, palette | #FFFFFF | #2E2D36 |
| ink | main text | #18171C | #ECEBF2 |
| ink-soft | secondary text | #4D4B55 | #B8B6C3 |
| muted | hints, meta | #6B6976 | #8F8D9B |
| line | hairline dividers | #ECEAF1 | #2A2931 |
| line-strong | input borders (3:1) | #8A8796 | #6E6C7A |
| accent | main button, focus, selection | #6941E0 | #A08CFF |
| success | good, saved | #1D7A50 | #4CC28B |
| warn | hard, due soon | #8F5200 | #E8A541 |
| danger | Delete, "Again" | #C0352B | #FF7A6B |
| select | copy selection | #C2410C | #FFB454 |

[[15-1483]]
&#91;image: Reference: default theme, follow the device or Night\]

[[15-1484]]
Default theme. Decided then: Day for everyone, Night set on my own devices.

[[15-1485]]
&#91;image: Reference: is Again in Review red, or only Delete\]

[[15-1486]]
Red. Decided then: B, red for Delete and for the Review's "Again".

[[15-1487]]
**Glass and depth**

[[15-1488]]
- **Two glasses:** frame glass (bars, sidebar, menus): 72 % light / 70 % dark fill, blur 16 bars, 20 sidebar, 24 menus. Card glass (cards, selection bars, panels): 88 to 92 % fill, blur 28, with a 1 px top highlight.

[[15-1489]]
- **Rules:** at most three blurred things on screen; blur never animates; the page is always solid; a "Reduce glass" switch (Automatic / Solid), switching itself when the device slows down.

[[15-1490]]
- **Glass in other rules:** glass only on the frame, never on the content; menus in frame glass; toasts solid, never glass.

[[15-1491]]
- **Depth:** level 0 the page; level 1 cards and tiles; level 2 menus and floating sidebar; level 3 dialogs and the command palette.

[[15-1492]]
- **Liked style at the time:** glassmorphism (frosted, translucent, layered).

[[15-1493]]
&#91;image: Reference: two glasses, frame and card, or one glass\]

[[15-1494]]
Glass. Decided then: A, two glasses on purpose.

[[15-1495]]
**Mixing Sketchbook with glass (tried, not chosen)**

[[15-1496]]
&#91;image: Reference: Mix 1, glass frame and sketchbook page\]

[[15-1497]]
Mix 1: glass frame, sketchbook page.

[[15-1498]]
&#91;image: Reference: Mix 2, solid paper frame, glass only on floating bars\]

[[15-1499]]
Mix 2: solid paper frame, glass only on floating bars. Decision: no glass at all; Sketchbook only.

[[15-1500]]
#### Other looks tried and set aside

[[15-1501]]
- **Three switchable themes (first draft):** A, watercolour sketchbook (cream paper, black ink, watercolour strokes behind titles); B, coloured-pencil workshop (pencil-texture paper, bold marker, clouds and journey roads); C, night studio (dark, glass cards over a faint painted graph). Night studio was rejected; the Sketchbook look carried on.

[[15-1502]]
- **Glass dashboards:** a Power BI style look with dark glass tiles and soft gradients for Home and trackers (liked at the time). Replaced by clean, calm dashboards on paper.

[[15-1503]]
- **Wasp yellow accent** and the **violet accent** were both dropped for a blue accent taken from my picture references.

[[15-1504]]
- **Sepia theme:** removed by me; only Day and Night remain (also listed above).

[[15-1505]]
#### Early sketch palette for drawings (replaced)

[[15-1506]]
The first Excalidraw sketch kit used cream paper #fdf6e3 and ink #1e1e1e, with accents orange #e8590c, green #2f9e44, blue #1971c2 and an amber highlight #f08c00; the app's violet only as an accent, and red kept for danger. Replaced by the final palette. It came from the plugin's UI/UX designer skill.

[[15-1507]]
#### Obsidian base themes I tried (set aside)

[[15-1508]]
Liked at first: Wasp (yellow), AnuPpuccin (picture banners), Oat Latte (warm paper); later none of them as a base.

[[15-1509]]
&#91;image: Theme tried: AnuPpuccin, dark, home\]

[[15-1510]]
AnuPpuccin, dark, home.

[[15-1511]]
&#91;image: Theme tried: AnuPpuccin, dark, page\]

[[15-1512]]
AnuPpuccin, dark, page.

[[15-1513]]
&#91;image: Theme tried: AnuPpuccin, light, home\]

[[15-1514]]
AnuPpuccin, light, home.

[[15-1515]]
&#91;image: Theme tried: AnuPpuccin, light, page\]

[[15-1516]]
AnuPpuccin, light, page.

[[15-1517]]
&#91;image: Theme tried: Oat Latte, light, home\]

[[15-1518]]
Oat Latte, light, home.

[[15-1519]]
&#91;image: Theme tried: Oat Latte, light, page\]

[[15-1520]]
Oat Latte, light, page.

[[15-1521]]
&#91;image: Theme tried: Wasp, dark, home\]

[[15-1522]]
Wasp, dark, home.

[[15-1523]]
&#91;image: Theme tried: Wasp, dark, page\]

[[15-1524]]
Wasp, dark, page.

[[15-1525]]
## Handoff for the next chat

[[15-1526]]
Stopped on 8 Dec 2026, with every part of Version 1 built into Version 2: Parts 1 to 8, History (with Version 1's History tab as "Past looks kept for reference") and App behaviour notes. Parts 1 to 3 were audited word by word against Version 1, and the whole doc was checked once for order, leftover dates, file paths and round names (none in the rulebook). Version 2 is built from Design Testing Version 1 (https://claude.ai/artifact/RzXLrZXTDh5EyB2ivXVuSV), which must not be changed any more.

[[15-1527]]
**How we work on this doc**

[[15-1528]]
- Nothing from Version 1 may be lost; it is only reorganised. Every rule, my own words in quotes, and every picture that fits.

[[15-1529]]
- No dates, source file names or "decided on" notes in Version 2.

[[15-1530]]
- Every picture goes right beside the rule it belongs to, even if a picture appears more than once. Copy pictures from Version 1 into this doc as each piece is written.

[[15-1531]]
- Go one small piece at a time: read it to me in full, in simple words, wait for my yes, then write it in.

  Each piece is now written straight into the doc with its pictures, and I review it here. Anything I turn down is taken out and logged in History.

[[15-1532]]
- Ask one question at a time, with options explained and a recommendation marked. I am a beginner.

[[15-1533]]
- Removed or replaced items go to History, never just deleted.

[[15-1534]]
- Process rules (how we decide and work) go to Part 7, not Principles.

[[15-1535]]
- Tokens are scarce: say before any big step.

[[15-1536]]
- Always go part by part, one heading at a time, so nothing gets cluttered.

[[15-1537]]
- How the app works (not how it looks) goes to App behaviour notes at the end, not into the rulebook.

[[15-1538]]
- A gap that only needs a missing line (the picture or app already shows the answer) is written straight in and reported to me; ask only about real choices.

[[15-1539]]
- To show an icon or idea, cut a close-up from a reference picture already in the doc (crop it) and put it beside the rule; the full picture stays where it is.

[[15-1540]]
**Done (in this doc)**

[[15-1541]]
- Part 1, headings 1 to 4: North star and feeling; The core principles (12); Simple, but nothing lost; The Sketchbook way.

[[15-1542]]
- Part 1, heading 5: "What to avoid", "Instead", the quality bar and the finish line (touch targets settled as 44 pt). Heading 6: Real, meaningful content, with the project cards picture. Heading 7: Inspiration and references, in full (likes, rejections, style references, artists, vaults, Student Notebook, how references are used, top ten app lessons).

[[15-1543]]
- Part 7: Same product, new look; Old ideas, new touch. Goal at the top of the doc. Part 2, Theme, in full with its ten pictures (Sepia settled: removed).

[[15-1544]]
- Part 1: "One owner, one design" under Simple, but nothing lost (split by who the build is for).

[[15-1545]]
- Part 3, heading 1: The frame (side rail, top bar, side bar and panel, Cupertino side bar look, side bar references A, B and C, final side bar, scrolling), with 9 pictures. Version 1 lines merged in: Undo and Redo setting on the PC, upright iPad side bar, Cupertino side bar. Heading 2: Bars (names, tool bar, editing and layouts, while writing, Action bar, Hold menu, Selection bars, floating bars, GoodNotes references), with 9 pictures; merged in the detailed tool and menu lines and my mock-up comments about bars. Heading 3: More, sheets, dialogs and menus (closing rules, More, More sheet, Page sheet, small dialogs, pop menus, "/" list), with 7 pictures. Heading 4: Toasts and messages, with 1 picture (Undo message settled as 8 s; 6 s is in History). Part 1: principle 13, closing the same way everywhere, gathered from every close rule in Version 1. Small dialogs settled as 420 (Part 2 updated; 480 in History). Bars gained "Moving, docking and pinning a bar" and "Customise bar…", from the Learning Notes app's own specs (drag-and-dock, bar place, bar shell, customiser) and 4 app screenshots. Bars also gained "Folding into a circle (iPhone)" from the Obsidian vault, with 5 pictures, and a table of which bar topics are confirmed for the Obsidian plugin. Settled: the Learning Notes app and the Obsidian plugin share one set of tool bar rules, the circle fold included. Heading 5: Sizes (table, breakpoints, layers), with 3 pictures repeated from earlier headings; small dialog 420 added to the table. Heading 6: Customising, one pattern everywhere, with 3 pictures (2 copied from Version 1). Heading 7: Touch, layers and cards (4 new lines; 3 already under The frame, Bars, Toasts). Heading 8: Devices and Obsidian. Heading 9: Tools and menus (only the lines not already under Bars and More: icons, writing menus, search, device modes, help, shortcuts, databases and calendar, inspiration-app patterns). Headings 10 to 12: Screen feedback; My words by area; What the products already have. Headings 13 to 15: The customisation screen; Tabs; Screen looks and patterns, with 7 screen-reference pictures (6 copied from Version 1). Headings 16 to 23: Comments; Boards; Overview and control pages; Screens in detail; Boxes, notes and small details; From my mock-up comments; From my chats; My own note-making style. Lines already in Version 2 were not repeated. "How design briefs are shown to me" went to Part 7; the Sepia screen check went to History. Headings 24 and 25: Screen pictures (23 pictures) and More screen pictures I loved (33 pictures); 43 copied from Version 1, 13 reused. Settled: Undo and Redo per device, iPad both on the tool bar, iPhone Undo on the tool row and Redo in ⋯ (can be added), the PC keys only (old rule in History). Settled: "Changed by me" moved to History; Liked is one page property, and folders are where a page lives ("Move to…" like a file manager). "Maps one click away" added under Screens in detail. Part 3 is finished.

[[15-1546]]
- History: four entries. Picture audit of Parts 1 to 3: all 95 pictures found, none missing. Word-by-word audit of Part 1: nothing lost; settled line width (about 72 by default), sideways scroll (only when needed), clouds and glow, old app versus Obsidian (case by case, ask me), changed control shows nothing extra, 120 fps; old wording in History.

[[15-1547]]
- Motion settled while auditing Part 2: changed controls show nothing extra; the "Satisfying motion" rule under Part 2, Motion (real springs, one feel adjusted for size, soft paper and wood sounds, blue accent landing spots, lists with drop line and see-through copy, card decks, bars and pin). Approved demo: "Satisfying motion demo" (https://claude.ai/artifact/Qhcp7ERoLJ4fbfo9CXzeZd). Principle 8, text boxes, lists and the switch were updated to match; every old version is in History.

[[15-1548]]
- Part 3 audit, headings 1 to 4 (The frame; Bars; More, sheets, dialogs and menus; Toasts and messages): nothing lost. Settled: Undo and Redo out of the top bar order; search result gets a fading ink outline, no glow; iPad Undo and Redo first on the tool bar, iPhone Undo on the row and Redo in ⋯ (can be added); the Action bar's pin only keeps it in place and a separate » folds it into the Mini circle bar (tap to open, hold to move); the Mini circle bar is the fifth bar name, shows the active tool's icon, starts with one tool and has the same customising as the tool bar; 3 close-ups cut from reference pictures beside the Action bar rule; small dialogs corner 20. Every old version is in History.

[[15-1549]]
- Part 3 audit, heading 5 (Sizes): nothing lost. Filled in the table: floating bar 760 at most, command palette 640, phone screen 390 or wider. Settled: one numbered layer list in Part 2 and Part 3, pop menu above dialog; the page behind a dialog is dimmed and locked, and a tap outside a menu closes only the menu. Added a drawing of a menu inside a dialog and 2 screen pictures beside the layer rule. The two old lists are in History.

[[15-1550]]
- Part 3 audit, headings 6 to 8 (Customising: one pattern everywhere; Touch, layers and cards; Devices and Obsidian): nothing lost. Filled in: on the iPhone in Obsidian our tool bar folds into the Mini circle bar while Obsidian's own parts stay, with the fold picture beside the rule.

[[15-1551]]
- Part 3 audit, headings 9 to 25: nothing lost; source file names left out on purpose; all 55 screen pictures and their notes are there. Settled: one delete wording everywhere, "Are you sure you want to delete \[name\]?" in danger red (old Small dialogs line in History). Part 3 audit is finished.

[[15-1552]]
- Part 4, headings 1 and 2: How the AI picks a diagram; The seven diagram types, with Reference pictures by type (6 pictures copied from Version 1). "Pickers like Round 4" written as "pickers that show options side by side" (no round names in Version 2). Headings 3 to 5: Flowchart: style choices (Version 1's table); Mind map (with My words; 3 pictures, 1 reused); Galaxy graph (with The full direction; 6 pictures). The mind map's app behaviour went to App behaviour notes. Settled: clouds on mind maps are not the default but not forbidden, added whenever they make a map more interactive and appealing (old line in History). Headings 6 and 7: Banners and illustrations (2 pictures, 1 reused); Illustration style: coloured pencil storybook (1 picture). Headings 8 and 9: Summary page; Diagram and page taste, each pick with its gallery picture (10 pictures, 3 reused); Y11's "overall only average" added from the gallery note. Heading 10: My visual principle (with Look per page kind and Drawings). Version 1's "How the drawings are built" was split, nothing lost: the mind map sizes went under Mind map, the hand-made feel and clean-look layout under My visual principle, and the tools, sources and risks to App behaviour notes. Settled: every drawing follows the theme, cream by day and the Night theme's colours at night (Part 2 rule replaced; old wording in History). Headings 11 and 12: Charts and project visuals; More visual rules. Placed by topic: "The galaxy as built" under Galaxy graph, "Moving banners" under Banners; the mood-pictures line waits for Reference pictures, all in one place, to sit beside those pictures. Heading 13: Reference pictures, all in one place, pictures 21 to 43 (22 pictures: 19 copied, 3 reused; Version 1 has no picture 40), with the mood-pictures line on top. File paths left out on purpose. Then My gallery pictures Y1 to Y21 under the same heading, all 21 (11 copied, 10 reused); "Claude's description" written as "it shows". Settled: the picture index folded into one line, "Where pictures live" (old table noted in History). Heading 14: Design notes from my other projects (chat names and dates left out). Settled: highlight meanings approved (purple heading, blue key term, pink limit, green rule), plus yellow for key lines (about one or two per page recommended, more when needed). Settled: the journey path tells a story of growth (done, current, ahead), with my app-building journey as the example; its look is recorded under "How the journey path looks" (smooth inked road, blue wash, gold dashed centre line, gold done stops, thin-line icons), and the turned-down drafts are in History. Part 4 is finished; Version 1's "Version 1: baseline" test diagram goes to Part 5. Next: Part 5 (Versions).

[[15-1553]]
- Settled while building Part 4, each written in with old wording in History: drawings follow the theme (cream paper by day, Night colours at night); Night paper is charcoal everywhere (Part 2 palette Night column now #1E1E1E paper, #252525 card, #2A2A2A side bar, #3A3A3A lines); detail text colour #2B3445 by day and #DDD6C8 at night; highlight colours approved, plus yellow for key lines (about one or two per page, not a hard limit); the journey path rule and its full look (smooth inked road, gold dashed centre line, gold done stops, two colours per stop, crisp marker notes, centred heading, large centred icons, text never over the drawing, day and night).

[[15-1554]]
- Part 5, first piece: How the version test works; How we got here; Version 1: baseline, no diagram skill (diagram picture copied from Version 1; file name left out); Next versions. "You" written as "me". Working rules: rules 1, 3 and 4 stay in Part 5, marked as only for this version test; rule 2 (explain, show the picture, add after my yes) went to Part 7 as "Adding new work to the doc". The rest of Version 1's Part 5 is written into Part 7 after "Adding new work to the doc": How we decide; Pages made for me; Which rule wins; Clash log (dates left out); Recording; Checklist (as tick boxes); How design work is done; Finding my taste; Making and checking pictures; Building the look into a product; Tools and cost; Research behind the method (with the extra taste research merged in, source path left out). "How to use this in another app" became one line in Part 2, How the theme travels (the never-hard-code line was already there). "Sources added" waits for Part 8. Settled: Recording keeps status only (settled, liked, open, each explained), no dates; old wording in History. Part 5 is finished.

[[15-1555]]
- Part 6, Approved mock-ups: the full table of 22 mock-ups and the patterns behind the approvals, with dates and the source file left out. Added one line on top: where a later rule in Parts 1 to 3 differs (Undo and Redo place, glow), the later rule wins most of the time, and Claude asks me first when planning or when I could confirm better (settled). Version 1's "Tool bar settings rows" had lost its "why" (a broken cell); my own reason was written in (Beginner builds up to Professional in apps for others; my own builds start in Professional), and compared with what Version 2 already said (Part 1 principle 2, Beginner and Professional, One owner, one design; Part 3 first launch and Show all settings): it all matched, so only two missing details were added in Part 1: the Beginner tool bar example (3 of 10 tools, "+" and edit) and Professional by default in my own builds. Version 1's note on which approval sections were read waits for Part 8. Part 6 is finished; next are Part 8 (Sources and audit) and the History tab.

[[15-1556]]
- Part 8, Sources and audit: the table of every source checked (18 rows) and the picture folders table (10 groups), with the not-covered and left-out-on-purpose lines. Settled: sources named in plain words, no folder paths or dates (the paths, file names and dates are in History). Merged in: the design system and picker files from Version 1's Part 5 "Sources added", and which owner-decision sections were read for Part 6. Version 1's old handoff noted in History (its sweep is this audit). Part 8 is finished; next is the History tab.

[[15-1557]]
- History tab: Version 1's History tab written in under History as "Past looks kept for reference": Violet and glass (the decision in my words, colour list, token table, glass and depth, mixing Sketchbook with glass), Other looks tried and set aside, Early sketch palette for drawings, Obsidian base themes I tried, with all 14 pictures copied from Version 1. Dates and file paths left out; "44 px targets" written as 44 pt to match principle 5. The "Obsidian base themes liked at first" line was merged into its own heading. Every part of Version 1 is now in Version 2. Next: suggest the list of skills.

[[15-1558]]
- Final organisation audit: Parts 1 to 8, History, Handoff and App behaviour notes are in order; no dates, file paths or round names left in the rulebook (only in History and this Handoff, on purpose). Settled: Part 7's 16 bold topic lines became headings, and the three research groups became sub-headings, so Part 7 matches the other Parts. Same words.

[[15-1559]]
**Next, in order**

[[15-1560]]
1. Word-by-word audit, one Part at a time: Part 1 is done; Part 2 is checked (nothing lost; line width matched to Part 1; the satisfying spring motion rule written under Motion, with landing spots in the theme's accent colour). Part 2 is finished (spacing: 48 normal top, 64 and 80 only when needed; "plus small tweaks per task" restored). Next: Part 3, heading by heading. Heading 1 (The frame) is checked: nothing lost; Undo and Redo taken out of the top bar order. The search result now gets a fading ink outline instead of a glow. Heading 2 (Bars) is checked: nothing lost; iPhone Undo on the row and Redo in ⋯ (can be added); the Action bar's pin and » fold are separate buttons; hold the circle to move it, tap to open; Undo and Redo first on the tool bar. Headings 3 and 4 (More, sheets, dialogs and menus; Toasts and messages) are checked: nothing lost; small dialogs settled as corner 20. Heading 5 (Sizes) is checked: nothing lost; one layer list. Headings 6 to 8 (Customising; Touch, layers and cards; Devices and Obsidian) are checked: nothing lost. Heading 9 (Tools and menus) is checked: nothing lost; every Version 1 line is under Tools and menus, Bars, More, or Part 2 (Icons, Principles). Headings 10 to 12 (Screen feedback; My words by area; What the products already have) are checked: nothing lost. Headings 13 to 23 are checked: nothing lost (source file names left out on purpose). Settled: one delete wording everywhere, "Are you sure you want to delete \[name\]?" in danger red. Headings 24 and 25 (the screen pictures) are checked: all 55 pictures and their notes are there. Part 3 audit is finished. Next: Part 4 (Visuals), then Parts 5 to 8. Each line of Version 1 is checked against Version 2; every difference is asked about one by one.

[[15-1561]]
2. Every part of Version 1 is built into Version 2, the History tab included (see Done). Word-by-word audit of Parts 4 to 8 is done: nothing lost; every Part 4 picture (61) and the Part 5 diagram are there. Filled in: Part 5 heading back to "How the context became the diagram" (Version 1's word); the research note line "(Read from the takeaways of three research notes: AI design tooling, design-system practice, taste elicitation.)" at the end of Research behind the method; Part 7's opening line back to its full list; "with very long lines cut short" in Part 8's owner-decisions row. Two empty "to come" placeholders for Parts 7 and 8 were removed. I confirmed the audit is complete. A full Word copy with every picture at full size is in my Google Drive folder on the PC (My Drive, "Design Rulebook Version 2.docx"), checked part by part against this doc; a copy of the Word file is also saved inside this doc (kept on purpose). Next: plan the skills fresh, one question at a time. Earlier skill planning was dropped.

[[15-1562]]
**Open questions for me**

[[15-1563]]
None right now.

[[15-1564]]
**Prompt to start the next chat**

[[15-1565]]
> Continue my Design Rulebook Version 2 (https://claude.ai/artifact/HZhWJg57UkqbGy3bcsh3mo). Read the "Handoff for the next chat" section at the end of it first and follow its rules. Do not change Version 1. The word-by-word audit is complete and approved; only the skills are left. Plan the skills fresh, one question at a time, with options explained and a recommendation.

[[15-1566]]
## App behaviour notes

[[15-1567]]
Not part of the design rulebook. Extras about how the app works, found while building this doc, kept here for when I build the app.

[[15-1568]]
- **Liked and folders:** "Liked doesn't make sense" as a feature of its own. Liked is just one page property, like tags and the other properties Obsidian and the Learning Notes app already have; it sorts and filters like any other property. A folder is where a page lives: "Move to…" changes its place, like a file manager on a computer.

[[15-1569]]
- **Mind maps:** one of my three daily tools. The layout is automatic, left to right; rearranging means dragging a branch onto another (it becomes the last child) or Alt + arrows; Escape keeps the typed text; "Save as picture" adds a picture below while the map stays editable.

[[15-1570]]
- **How the drawings are built (all free; nothing calls a paid service):**
  - Sketch look: a drawing is a Markdown file (Name.excalidraw.md) holding the scene as JSON; the Obsidian Excalidraw plugin opens and re-saves it. Two ways to make one: a Node script that writes the file (default; best for batches, Obsidian need not be open), or ExcalidrawAutomate scripts run inside Obsidian (for drawings edited in place). A custom font is set in the plugin. Verify the saved file format once with a hand-saved sample before generating in bulk; write minimal elements and let the plugin tidy them.
  - Mind map structure references: Excalidraw's mind-map guide (spider and tree maps), the Excalidraw Mindmap plugin (colour per branch, collapsible), sketchnote guides (borders, doodles, dividers).
  - Doodle sources: Excalidraw libraries (MIT): storytelling figures, stick figures, speech bubbles, post-its, software architecture, technology logos, lo-fi wireframing kit; a script can copy a library item into any drawing, keeping its group so it moves as one. SVG sets: Doodle Icons by Khushmeen (400+, CC0), Open Doodles by Pablo Stanley (people, CC0), Smashing's 100 doodle icons (credit requested). Keep our own doodle library and reuse it everywhere.
  - Clean look: Obsidian Canvas (JSON Canvas): text, file, link and group nodes; preset or hex colours; labelled groups; edges with sides, arrows and labels. Build the JSON properly, never by gluing strings, and check every edge points to a real node. Limits: no per-node fonts or shapes; slows above a few hundred nodes. For big sets, use a Bases table or cards view instead.
  - Dashboards in Obsidian: Dataview JS tiles in a grid, small inline SVG sparklines, bars and donuts, or a Charts plugin; give your own output a class so the styles reach it.
  - Study bases: each study page carries cover, subject, status, due and progress; a Bases cards view shows covers grouped by subject; a table view tracks with summaries. Covers are made locally, never from a paid image service.
  - Risks to remember: file formats can drift between plugin versions; text widths are estimates, so boxes may need padding; the first approved sample becomes the reference, since no ready warm-paper sketch gallery exists.
