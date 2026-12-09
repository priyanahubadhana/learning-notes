# S12 · part 5 of 7 · Design principles (V2 record)

Part of [S12 · Two-axis review: standards and spec](../S12-mp-code-review.md) (contents, and how our workflow fits Matt's /mp-code-review). The same principles as kept in the original Design Rulebook Version 2.

## Our workflow, word for word (V3) · 169 blocks

<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record)</sub>

<a id="b15-0001"></a>

#### Design Rulebook Version 2

<a id="b15-0002"></a>

Dec 7, 2026 · @PRIYANSHU

<a id="b15-0003"></a>

Everything learned and liked in Design Testing Version 1, organised as one clean rulebook to turn into design skills. Each rule appears once, with its picture beside it.

<a id="b15-0004"></a>

**Goal.** This rulebook is the one source of truth for how my apps look and behave, so any AI can design screens I would approve without asking again. It is a clean, reorganised copy of Design Testing Version 1: every rule, every quote in my own words and every fitting picture, with nothing lost. Each picture sits right beside the rule it shows. Replaced or removed rules live in History. The end goal is to turn this rulebook into design skills.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 1. Principles</sub>

<a id="b15-0005"></a>

#### 1. Principles

<a id="b15-0006"></a>

Shared by everything.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 1. Principles › North star and feeling</sub>

<a id="b15-0007"></a>

#### North star and feeling

<a id="b15-0008"></a>

**North star**

<a id="b15-0009"></a>

Deep capability that feels effortless, like Apple: a simple surface with complex features underneath.

<a id="b15-0010"></a>

- Smart defaults; nothing to set up before you start.

<a id="b15-0011"></a>

- Essentials first; more one tap deeper (progressive disclosure).

<a id="b15-0012"></a>

- The same patterns on every device.

<a id="b15-0013"></a>

- Pages are purpose driven, simple and uniform.

<a id="b15-0014"></a>

- Calm visuals.

<a id="b15-0036"></a>

**Feeling words**

<a id="b15-0037"></a>

Premium, clear, inspiring; never AI-made.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 1. Principles › The core principles</sub>

<a id="b15-0038"></a>

#### The core principles

<a id="b15-0039"></a>

**1. The content is the hero.**

<a id="b15-0040"></a>

- The page is the loudest thing on screen; bars, menus and cards are quiet and step aside.

<a id="b15-0041"></a>

- Dark mode never uses pure black. Night uses two charcoals, like the Mac: the main area about #1E1E1E, the side bar a little lighter; the warm Sketchbook ink stays on top.

<a id="b15-0042"></a>

- Both themes, Day and Night, designed with equal care.

<a id="b15-0043"></a>

- Text lines are about 72 characters wide by default; text size and other reading settings change this automatically.

<a id="b15-0044"></a>

**2. Simple by default, everything within reach.**

<a id="b15-0045"></a>

- Essentials visible; everything else one tap away.

<a id="b15-0046"></a>

- No feature is ever dropped to make a screen simpler.

<a id="b15-0047"></a>

- Prefer a layout that needs no sideways scroll (overflow goes into "more"); use a sideways scroll only when it is really needed.

<a id="b15-0048"></a>

- Only one card open at a time, and no card opens from a card.

<a id="b15-0049"></a>

- Pick on top, manage below.

<a id="b15-0050"></a>

- Quick pickers close themselves after a pick.

<a id="b15-0051"></a>

- Starter presets only set starting values and never hide a setting; "Show all settings" reveals every advanced option.

<a id="b15-0052"></a>

- Depth is folded, one tap away: a page keeps its clean look; the full story (what you get, why, how it works, plan, decisions, history) sits one tap away, folded, and must not spoil the look.

<a id="b15-0053"></a>

- A card keeps its size and gets no extra line: its title itself says its true purpose.

<a id="b15-0060"></a>

**4. Calm, precise motion.**

<a id="b15-0061"></a>

- Things glide, never jump; nothing jitters or flickers.

<a id="b15-0062"></a>

- Nothing animates while typing or drawing.

<a id="b15-0063"></a>

- Reduced motion turns movement into fades or instant changes.

<a id="b15-0064"></a>

- A changed control shows nothing extra: the control's own change (a switch flipping, a new value) is the proof.

<a id="b15-0065"></a>

**5. Every tap has a target.**

<a id="b15-0066"></a>

- Every control is at least 44 points, big enough to tap with a finger.

<a id="b15-0067"></a>

- Controls that look small get a bigger, invisible tap area around them.

<a id="b15-0068"></a>

- Content keeps clear space so nothing hides under a bar.

<a id="b15-0069"></a>

- Everything works by click, keyboard, finger or pen.

<a id="b15-0070"></a>

- Hover names are an extra, never the only way to find something.

<a id="b15-0071"></a>

- Every icon-only button has a hidden name that screen readers say aloud (for example "Delete" on a trash icon).

<a id="b15-0072"></a>

**6. Shape it as you like.**

<a id="b15-0073"></a>

- Items go anywhere: columns, sticky notes, pictures beside their text, layouts you can save.

<a id="b15-0074"></a>

- Bars can be arranged, pinned, docked on any side, or shrunk to a small chip.

<a id="b15-0075"></a>

- Bars can be dragged, and they snap to the edges.

<a id="b15-0076"></a>

- A bar never covers the selection.

<a id="b15-0077"></a>

- While you drag, the page rearranges live so you see the result.

<a id="b15-0078"></a>

**7. Honest feedback, one Undo.**

<a id="b15-0079"></a>

- Every change shows at once: the changed part shows its new state, new items slide or fade in, a message offers Undo, rows show tiny live previews.

<a id="b15-0080"></a>

- One Undo reverses any change.

<a id="b15-0081"></a>

- Delete sits last in menus, in red, the only red button on a bar.

<a id="b15-0082"></a>

- Before a big delete, a dialog asks: "Are you sure you want to delete this?", with the item's name (for example "Are you sure you want to delete the notebook Physics?").

<a id="b15-0083"></a>

- Messages appear only for errors, for Undo, or for results not visible on screen.

<a id="b15-0084"></a>

- AI changes are shown for approval first, with one-tap undo.

<a id="b15-0085"></a>

- One problem message at a time: when several things go wrong, only the most important one shows; a bright banner for things that need me now, a calm banner for the rest.

<a id="b15-0086"></a>

- Honest labels, no surprise costs: a free AI says "Free; Google may use data to improve products"; AI spends money only with my consent and within limits.

<a id="b15-0087"></a>

- Anything the AI makes can be changed with the normal tools: a pen mark or highlight erased, a picture moved and resized, each shape, its text and each arrow changed, any text, card or mind map edited.

<a id="b15-0088"></a>

**8. Fast is a feature.**

<a id="b15-0089"></a>

- Local actions respond at once, with no spinners for things on the device.

<a id="b15-0090"></a>

- New screens load only when opened, so the app starts fast.

<a id="b15-0091"></a>

- While things move, up to 120 frames per second where the screen supports it, otherwise 60.

<a id="b15-0092"></a>

- When nothing moves, the screen drops to a lower rate to save battery.

<a id="b15-0093"></a>

- Movement uses spring animations: things keep their speed, then slow down and settle naturally.

<a id="b15-0094"></a>

- When you drop a dragged item, a spring carries it into its place with the speed of your finger, and as it arrives it gives a light squeeze (bigger after a fast flick, barely visible after a slow drop): one smooth motion, never a snap or jump.

<a id="b15-0095"></a>

- Anything can be grabbed mid-motion and follows the finger at once.

<a id="b15-0096"></a>

- Each feature states its speed limit: the most time it may take.

<a id="b15-0100"></a>

- Nothing waits without a message and a way out (like Cancel or Back).

<a id="b15-0101"></a>

- Mistake-proof design: the wrong action is made impossible (poka-yoke), for example a Save button that cannot be pressed twice.

<a id="b15-0108"></a>

**11. Customisation you can see.**

<a id="b15-0109"></a>

- Everything is customisable, and customising has its own proper screen, not a hidden list of switches.

<a id="b15-0110"></a>

- That screen shows pictures of each choice, live previews that change as you adjust, and starter presets that set many options in one tap.

<a id="b15-0111"></a>

- A setting is never just a word and a switch when a picture can show what it does.

<a id="b15-0112"></a>

**12. The frame stays intact.**

<a id="b15-0113"></a>

- The main bars and the side panel are solid and fixed.

<a id="b15-0114"></a>

- Nothing floats over them or hides them, because the tools on them are what the work needs.

<a id="b15-0115"></a>

- Pop-ups, selection bars and messages live inside the content area, never across the frame.

<a id="b15-0116"></a>

- A floating bar joins the frame only once pinned.

<a id="b15-0117"></a>

**13. Everything that opens can be closed, the same way everywhere.**

<a id="b15-0118"></a>

- Every menu, pop-up, sheet and dialog has a ✕ to close it.

<a id="b15-0119"></a>

- The ✕ has a 44 px tap area, so it is easy to hit even when the icon looks small.

<a id="b15-0120"></a>

- Where it sits: on sheets, ✕ top left and ✓ top right; on small dialogs, ✕ top right.

<a id="b15-0121"></a>

- Other ways to close: choosing an item, a tap outside, Esc, or scrolling the page. Quick pickers close themselves after a pick.

<a id="b15-0122"></a>

- The first tap outside only closes; it never also presses what is underneath. Taps inside never reach the page.

<a id="b15-0123"></a>

- One pop-up open at a time.

<a id="b15-0124"></a>

- Closing never loses work by surprise: on a sheet nothing changes until ✓, and ✕ cancels. An edit or layout mode has ✓ to keep, ✕ to cancel and a Reset.

<a id="b15-0125"></a>

- Dialogs: Enter confirms, Esc cancels; the footer has Cancel plus one action on the right.

<a id="b15-0126"></a>

- Typing fields in the app (search and the like) get a ✕ to clear them, because Pencil typos are common.

<a id="b15-0127"></a>

- Toasts carry ✕ and Undo. A reminder box's ✕ offers "Remind me later" and "Don't remind me", both undoable.

<a id="b15-0128"></a>

- A card closes faster than it opens: 130 ms out, 200 ms in.

<a id="b15-0129"></a>

- Two exceptions: the Action bar has no ✕ (its pin folds it instead), and the recording pill can never be dismissed, because it is the proof the microphone is on.

<a id="b15-0130"></a>

- Full details: Part 3, More, sheets, dialogs and menus.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 1. Principles › Simple, but nothing lost</sub>

<a id="b15-0131"></a>

#### Simple, but nothing lost

<a id="b15-0132"></a>

**Beginner and Professional**

<a id="b15-0133"></a>

- Beginners see calm essentials.

<a id="b15-0134"></a>

- Professionals get everything, grouped by task, most-used first, with rare options one tap deeper.

<a id="b15-0135"></a>

- Both levels customise the same way: anyone can add a feature with one click, or remove one they do not need. A beginner can build up towards Professional; a professional can trim down to only what they use. For example, the Beginner tool bar shows 3 of 10 tools, with "+" and edit to add the rest.

<a id="b15-0136"></a>

- Customising works in two places: right where the feature sits (one click) and in Settings. Users shape anything to their own needs: whatever they want, however they want.

<a id="b15-0137"></a>

- No feature is lost at either level; a removed feature can always be added back.

<a id="b15-0138"></a>

- The words are the same at both levels.

<a id="b15-0139"></a>

**One owner, one design**

<a id="b15-0140"></a>

- First ask who the build is for.

<a id="b15-0141"></a>

- A personal build (like the vault): the defaults are my picks: it starts in Professional, with every tool there. No first-run guides, no general-user tuning, no extra languages.

<a id="b15-0142"></a>

- An app for other people: Beginner and Professional levels apply, and a guided tour runs on first launch, matched to experience (New, Used a little, Experienced). It can be replayed from Help.

<a id="b15-0143"></a>

**New look, old features: all of them**

<a id="b15-0144"></a>

"The theme and the colours I loved the new ones, but the functionality and the features I loved the old one. We did not utilize all the features. They were there for a purpose."

<a id="b15-0145"></a>

- Every redesigned screen keeps every function of the old one.

<a id="b15-0146"></a>

- A picture that drops a button, count, view, filter, menu or panel is wrong, however nice it looks.

<a id="b15-0147"></a>

- Before a new screen is shown, it gets a checklist of the old features, each ticked off in the new picture.

<a id="b15-0148"></a>

- We make a plan first, then build, so losing a feature is unlikely; the checklist is the safety check.

<a id="b15-0149"></a>

**Never delete a look**

<a id="b15-0150"></a>

"Don't delete the old stuff. If there is something new, just add a theme out of it, maybe a theme view, so that we don't lose features."

<a id="b15-0151"></a>

- When a screen gets a new design, its old look is never thrown away.

<a id="b15-0152"></a>

- The old look becomes a theme you can pick only when I say so.

<a id="b15-0153"></a>

- Otherwise it is saved in History, with its picture, as a record.

<a id="b15-0154"></a>

- Either way, no feature is lost.

<a id="b15-0155"></a>

**Keep, but don't crowd**

<a id="b15-0156"></a>

"Many features have been lost in the name of simplicity." "Nothing should be left untouched. At the same time, nothing important should be ruined just for the sake of keeping everything."

<a id="b15-0157"></a>

*When simplifying:*

<a id="b15-0158"></a>

- Every feature must still have a place afterwards.

<a id="b15-0159"></a>

- Each leftover item is kept, changed or dropped, with a reason.

<a id="b15-0160"></a>

*When it gets crowded:*

<a id="b15-0161"></a>

- A crowded screen is flagged.

<a id="b15-0162"></a>

- What is important is never ruined just to keep everything.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 1. Principles › The Sketchbook way</sub>

<a id="b15-0163"></a>

#### The Sketchbook way

<a id="b15-0164"></a>

**The eight Sketchbook rules**

<a id="b15-0165"></a>

1. **Picture first, words label.** The drawing carries the idea; words only name things.

<a id="b15-0166"></a>

2. **Clean bones, hand-made skin.** Strict spacing and alignment; loose pen, letters and paint. Pages look hand-made but are never cluttered: even spacing, clear blocks, balance.

<a id="b15-0167"></a>

3. **One big idea per block.** Size shows importance: one big idea, smaller related things around it.

<a id="b15-0168"></a>

4. **Every page is a path.** Numbers, arrows or a road guide the eye, so a page reads like a journey or a story: a road, a process, a storyboard.

<a id="b15-0169"></a>

5. **Colour means something, the same everywhere.** Uniform in every theme: area colours, tab order, where things sit on each page kind, icon meanings, a heading with a bar under it.

<a id="b15-0170"></a>

6. **Dashboards are clean maps, not drawings.** They read at a glance: percentages, cards, small charts, a heading with a bar under it. The hand-made style does not suit them; paint only as small accents.

   &#91;image: Reference: coloured number boxes with an icon, a big number and the change\]

   Picture: coloured number boxes with an icon, a big number and the change.

   &#91;image: Reference: a full analytics page built from calm modular blocks\]

   Picture: a full analytics page built from calm modular blocks: lots of information, nothing messy.

<a id="b15-0171"></a>

7. **One drawing kit everywhere.** Boxes, dividers, numbers, bullets, task and idea icons, boxes joined by arrows, clouds and shapes that group ideas. Every theme draws the same set in its own way.

<a id="b15-0172"></a>

8. **Clouds yes; glow, neon and gloss only where the theme fits.**
   - Clouds are allowed: cloud shapes that group ideas, and hand-drawn decorative clouds in small doses.
   - Sketchbook theme (warm paper and ink): no gloss, no neon. No glow either.
   - Galaxy graph and night visuals: glow fits ("bigger waves of light, more like a nebula"). Neon stays out, even there.
   - No generic "AI gloss" look anywhere.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 1. Principles › Not AI-made</sub>

<a id="b15-0206"></a>

#### Not AI-made

<a id="b15-0207"></a>

**What to avoid**

<a id="b15-0208"></a>

- Inter or Roboto everywhere.

<a id="b15-0209"></a>

- Purple-on-white gradients.

<a id="b15-0210"></a>

- Glow and neon, except where the theme fits (see Sketchbook rule 8).

<a id="b15-0211"></a>

- Glassy gloss on content.

<a id="b15-0212"></a>

- Three identical feature cards.

<a id="b15-0213"></a>

- Cookie-cutter layouts.

<a id="b15-0214"></a>

- Flat empty backgrounds.

<a id="b15-0215"></a>

- Placeholder text.

<a id="b15-0216"></a>

**Instead**

<a id="b15-0217"></a>

- Commit to one look.

<a id="b15-0218"></a>

- Strong size and weight contrast.

<a id="b15-0219"></a>

- Real content.

<a id="b15-0220"></a>

- Many kinds of element, few of each.

<a id="b15-0221"></a>

- "Fewer things at once, more useful."

<a id="b15-0222"></a>

- Depth one tap away.

<a id="b15-0223"></a>

**Quality bar**

<a id="b15-0224"></a>

- Text contrast 4.5:1 or more; large text 3:1 or more; icons and controls 3:1 or more.

<a id="b15-0225"></a>

- Touch targets 44 pt or more.

<a id="b15-0226"></a>

- No overlap, no cut-off text.

<a id="b15-0227"></a>

- Paint covers whole words.

<a id="b15-0228"></a>

- Light and dark (night paper) both done.

<a id="b15-0229"></a>

- iPad first; the PC uses the same design.

<a id="b15-0230"></a>

**The finish line**

<a id="b15-0231"></a>

No bugs, looks like the approved pictures, works properly, reliable, and refined in the small things (hover, selected and drag states in natural tones): "a finished product".


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 1. Principles › Real, meaningful content</sub>

<a id="b15-0232"></a>

#### Real, meaningful content

<a id="b15-0233"></a>

- **Tell the story, not just the count.** A view shows what went in, what came out, how long it took, how many rounds, the flow and what was learned. "Not I made a lot of pizzas, but this much flour was needed, this much is done, cooked this long, this many cycles."

<a id="b15-0234"></a>

- **Real data, never generic.** Every chart, ring, board and flow shows our own real flow, read from our records. Visual quality now, no compromise.

<a id="b15-0235"></a>

- **Stories must give an idea.** A summary story that tells nothing is a fault: "What do I get an idea from this story? It is meaningless."

<a id="b15-0236"></a>

- **New parts look new and feel alive.** Cards that look like "the oldest kind of way" are rejected; every new part follows the new design rules and is visually interactive (tappable counts, live bars). A page format that is less interactive than earlier pages is sent back, even if its content passes.

<a id="b15-0237"></a>

&#91;image: Reference: project cards with cover photos\]

<a id="b15-0238"></a>

Project cards: cover photos make the page feel alive; clear order on each card (name, dates and category, progress, tasks left, days to deadline).


---

[← 4. Screens and the review checklist](04-screens-and-review-checklist.md) · [Contents](../S12-mp-code-review.md) · [6. The theme (V2 record)](06-record-theme.md) →
