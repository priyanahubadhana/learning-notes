# S12 · Two-axis review: standards and spec

> **Matt's /mp-code-review:** Review the changes since a fixed point (commit, branch, tag, or merge-base) along two axes: Standards (does the code follow this repo's documented coding standards?) and Spec (does the code match what the originating issue/spec asked for?). Runs both reviews in parallel sub-agents and reports them side by side. Use when the user wants to review a branch, a PR, work-in-progress changes, or asks to \"review since X\".  
> Skill file: [.claude/skills/mp-code-review/SKILL.md](../../.claude/skills/mp-code-review/SKILL.md)


## How our workflow fits here

- **Fit:** V3 Verification and the 10-check Final Audit are the review in a fresh chat; Built is set by program, Passes by owner.
- **Plain:** a fresh inspector checks the whole house, not the builder.
- **Also:** [01-0023](S12-mp-code-review.md#b01-0023) (done when proven), [16-0037](S12-mp-code-review.md#b16-0037) (test steps for owner).

<sub>Note from ticket T1.</sub>

- **Fit:** The design checklist (tokens, 44 pt, Undo, contrast, i18n) is the Standards axis for any review of screens.
- **Plain:** A pilot's pre-flight list, run on every screen.
- **Also:** [04-0019](S32-chief-of-staff.md#b04-0019) (S01) says the manager reviews once and checks design against the approved picture.

<sub>Note from ticket T2.</sub>

- **Fit:** Treat the design rulebook and theme as the repo's documented design standards. The Standards axis checks each changed screen against them. The Spec axis checks the "old features ticked off" list.
- **Plain:** A checklist the inspector holds up against every new screen, like a building code.
- **Clash:** [08-0143](S12-mp-code-review.md#b08-0143)..[08-0162](S12-mp-code-review.md#b08-0162) V3 says every redesigned screen keeps all old functions, and a change is wrong otherwise / Matt's /mp-code-review says "Speculative Generality: ... delete it" and flags code beyond the spec → the combined workflow follows V3; owner decides.
- **Also:** [09-0030](S12-mp-code-review.md#b09-0030) palette table (S99); [08-0054](S04-domain-modeling.md#b08-0054) one name per thing (S04); [09-0112](S12-mp-code-review.md#b09-0112) feelings become numbers (S24).

<sub>Note from ticket T3.</sub>

- **Fit:** A reviewer checks every screen against these shared rules: same close button, one toast style, fixed sizes and layers, Day, Night and phone-width check.
- **Plain:** A checklist an inspector walks through on every screen.
- **Also:** [10-0451](S12-mp-code-review.md#b10-0451) Day, Night and phone-width check; [10-0291](S12-mp-code-review.md#b10-0291) distinct icons.

<sub>Note from ticket T4.</sub>

- **Fit:** The V2 record lists design standards. Check each screen against them: 44 pt targets, one Undo, no lost feature, tokens, motion, bars. This is the V2 record; it feeds the Standards axis.
- **Plain:** These are the design rules a reviewer holds every screen up against.

<sub>Note from ticket T6.</sub>

- **Fit:** Check each screen against these V2 record standards: bars, sheets, dialogs, toasts, fixed sizes, layers, touch and device rules, settings and tab rules. Treat each rule as a review check for the Standards axis. Report any dropped feature as a Spec fault. These are the V2 record; V3 holds the current rules.
- **Plain:** A reviewer uses this list to check that every screen follows the same look and behaviour rules.

<sub>Note from ticket T7.</sub>

- **Fit:** The V2 record gives the standards a reviewer checks screens against: the design checklist, chart rules, "same product, new look keeps every feature", and Nielsen's ten for self-review. Check the Spec axis with these.
- **Plain:** The list used to check that a screen looks right and loses nothing.

<sub>Note from ticket T8.</sub>

## Our workflow, word for word (V3) · 737 blocks


<sub>From V3: Workflow › 2. Spec-first preparation</sub>

<a id="b01-0023"></a>

**Done when proven.** A feature counts as done only when it is proven: it passes the AI's own technical tests, and the AI has used it the way a real person would. For the book reader, the AI opens a PDF or EPUB, reads through it and confirms reading is smooth. The proof is planned here, alongside the tests.


<sub>From V3: Workflow › 7. Verification</sub>

<a id="b01-0048"></a>

#### 7. Verification

<a id="b01-0049"></a>

A separate loop right after Execute. Nothing is called done without proof.

<a id="b01-0050"></a>

- **Spec checks:** each spec feature works as the spec says.

<a id="b01-0051"></a>

- **The AI's own tests:** the technical tests the AI decides on all pass.

<a id="b01-0052"></a>

- **User testing:** the AI uses the build the way a real person would, such as opening a book and reading through it.

<a id="b01-0053"></a>

- Anything that fails goes back to Execute.

<a id="b01-0054"></a>

- Skill: /verify, which makes the AI run the checks and show proof before saying "done".

<a id="b01-0057"></a>

- **Two labels.** "Built" is set by a program, once the work is merged and every check passes. "Passes" is set only by you, after your own test.

<a id="b01-0058"></a>

- **Your test at the end of each phase.** One big-picture test on the real device per phase, not per task. The user-based tests in each spec cover most of it before you get there.

<a id="b01-0059"></a>

Skill: /verify. Principles: User-based tests; Done when proven.


<sub>From V3: Workflow › 9. Final Audit Check</sub>

<a id="b01-0067"></a>

#### 9. Final Audit Check

<a id="b01-0068"></a>

The last check once the feedback loops are finished. It checks the finished build as a whole, in a fresh chat that didn't build it, so the AI isn't marking its own homework. Ten checks, run by the AI in one fresh chat. It ends with a short report, pass or fail for each check with proof, and you decide whether to install.

<a id="b01-0069"></a>

1. **Every test together.** Re-run all spec, technical and user tests on the finished build, to catch anything a later ticket broke.

<a id="b01-0070"></a>

2. **Against the goal.** Compare the result with the original goal and reference images, not only the specs.

<a id="b01-0071"></a>

3. **Security.** Look for hardcoded passwords and API keys, scan outside packages for known problems, and confirm every screen or action that needs a login checks for one.

<a id="b01-0072"></a>

4. **Privacy.** List what data the app stores and which permissions it asks for. For mobile apps, use the OWASP MASVS checklist. Privacy by default, secure inputs (from the notes app's quality standard, added 9 Dec 2026).

<a id="b01-0073"></a>

5. **Speed and stability.** Check speed, memory over a long session and crashes, with no slowdown against the last version. Book reader example: leave the app for five minutes, come back and check it kept your page.

<a id="b01-0074"></a>

6. **Accessibility.** Screen readers, larger text and good contrast.

<a id="b01-0075"></a>

7. **Polish.** The UI lessons are applied everywhere.

<a id="b01-0076"></a>

8. **A way back.** Know exactly how to return to the last working version before installing.

<a id="b01-0077"></a>

9. **Fresh eyes.** Run the audit in a new chat that didn't build the app.

<a id="b01-0078"></a>

10. **Lessons.** Add anything new to this workflow doc.

<a id="b01-0079"></a>

Skills: /code-review, /security-review, /design-check (checks screens against a DESIGN.md holding the UI lessons; the existing /design makes new designs and doesn't do this). Each tool adds its own checks: for the video tool, export quality and file formats replace app store rules. The Polish check covers every Design principle.


<sub>From V3: Workflow › UI lessons for the app</sub>

<a id="b01-0092"></a>

#### UI lessons for the app

<a id="b01-0093"></a>

Empty states tell the user what to do next; labels are short and in sentence case; don't rely on browser pop-ups for confirmations. These are the Design principles (full text below).


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2</sub>

<a id="b08-0001"></a>

#### Design Rulebook Version 2

<a id="b08-0002"></a>

Dec 7, 2026 · @PRIYANSHU

<a id="b08-0003"></a>

Everything learned and liked in Design Testing Version 1, organised as one clean rulebook to turn into design skills. Each rule appears once, with its picture beside it.

<a id="b08-0004"></a>

**Goal.** This rulebook is the one source of truth for how my apps look and behave, so any AI can design screens I would approve without asking again. It is a clean, reorganised copy of Design Testing Version 1: every rule, every quote in my own words and every fitting picture, with nothing lost. Each picture sits right beside the rule it shows. Replaced or removed rules live in History. The end goal is to turn this rulebook into design skills.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles</sub>

<a id="b08-0005"></a>

#### 1. Principles

<a id="b08-0006"></a>

Shared by everything.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › North star and feeling</sub>

<a id="b08-0007"></a>

#### North star and feeling

<a id="b08-0008"></a>

**North star**

<a id="b08-0009"></a>

Deep capability that feels effortless, like Apple: a simple surface with complex features underneath.

<a id="b08-0010"></a>

- Smart defaults; nothing to set up before you start.

<a id="b08-0011"></a>

- Essentials first; more one tap deeper (progressive disclosure).

<a id="b08-0012"></a>

- The same patterns on every device.

<a id="b08-0013"></a>

- Pages are purpose driven, simple and uniform.

<a id="b08-0014"></a>

- Calm visuals.

<a id="b08-0036"></a>

**Feeling words**

<a id="b08-0037"></a>

Premium, clear, inspiring; never AI-made.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › The core principles</sub>

<a id="b08-0038"></a>

#### The core principles

<a id="b08-0039"></a>

**1. The content is the hero.**

<a id="b08-0040"></a>

- The page is the loudest thing on screen; bars, menus and cards are quiet and step aside.

<a id="b08-0041"></a>

- Dark mode never uses pure black. Night uses two charcoals, like the Mac: the main area about #1E1E1E, the side bar a little lighter; the warm Sketchbook ink stays on top.

<a id="b08-0042"></a>

- Both themes, Day and Night, designed with equal care.

<a id="b08-0043"></a>

- Text lines are about 72 characters wide by default; text size and other reading settings change this automatically.

<a id="b08-0044"></a>

**2. Simple by default, everything within reach.**

<a id="b08-0045"></a>

- Essentials visible; everything else one tap away.

<a id="b08-0046"></a>

- No feature is ever dropped to make a screen simpler.

<a id="b08-0047"></a>

- Prefer a layout that needs no sideways scroll (overflow goes into "more"); use a sideways scroll only when it is really needed.

<a id="b08-0048"></a>

- Only one card open at a time, and no card opens from a card.

<a id="b08-0049"></a>

- Pick on top, manage below.

<a id="b08-0050"></a>

- Quick pickers close themselves after a pick.

<a id="b08-0051"></a>

- Starter presets only set starting values and never hide a setting; "Show all settings" reveals every advanced option.

<a id="b08-0052"></a>

- Depth is folded, one tap away: a page keeps its clean look; the full story (what you get, why, how it works, plan, decisions, history) sits one tap away, folded, and must not spoil the look.

<a id="b08-0053"></a>

- A card keeps its size and gets no extra line: its title itself says its true purpose.

<a id="b08-0060"></a>

**4. Calm, precise motion.**

<a id="b08-0061"></a>

- Things glide, never jump; nothing jitters or flickers.

<a id="b08-0062"></a>

- Nothing animates while typing or drawing.

<a id="b08-0063"></a>

- Reduced motion turns movement into fades or instant changes.

<a id="b08-0064"></a>

- A changed control shows nothing extra: the control's own change (a switch flipping, a new value) is the proof.

<a id="b08-0065"></a>

**5. Every tap has a target.**

<a id="b08-0066"></a>

- Every control is at least 44 points, big enough to tap with a finger.

<a id="b08-0067"></a>

- Controls that look small get a bigger, invisible tap area around them.

<a id="b08-0068"></a>

- Content keeps clear space so nothing hides under a bar.

<a id="b08-0069"></a>

- Everything works by click, keyboard, finger or pen.

<a id="b08-0070"></a>

- Hover names are an extra, never the only way to find something.

<a id="b08-0071"></a>

- Every icon-only button has a hidden name that screen readers say aloud (for example "Delete" on a trash icon).

<a id="b08-0072"></a>

**6. Shape it as you like.**

<a id="b08-0073"></a>

- Items go anywhere: columns, sticky notes, pictures beside their text, layouts you can save.

<a id="b08-0074"></a>

- Bars can be arranged, pinned, docked on any side, or shrunk to a small chip.

<a id="b08-0075"></a>

- Bars can be dragged, and they snap to the edges.

<a id="b08-0076"></a>

- A bar never covers the selection.

<a id="b08-0077"></a>

- While you drag, the page rearranges live so you see the result.

<a id="b08-0078"></a>

**7. Honest feedback, one Undo.**

<a id="b08-0079"></a>

- Every change shows at once: the changed part shows its new state, new items slide or fade in, a message offers Undo, rows show tiny live previews.

<a id="b08-0080"></a>

- One Undo reverses any change.

<a id="b08-0081"></a>

- Delete sits last in menus, in red, the only red button on a bar.

<a id="b08-0082"></a>

- Before a big delete, a dialog asks: "Are you sure you want to delete this?", with the item's name (for example "Are you sure you want to delete the notebook Physics?").

<a id="b08-0083"></a>

- Messages appear only for errors, for Undo, or for results not visible on screen.

<a id="b08-0084"></a>

- AI changes are shown for approval first, with one-tap undo.

<a id="b08-0085"></a>

- One problem message at a time: when several things go wrong, only the most important one shows; a bright banner for things that need me now, a calm banner for the rest.

<a id="b08-0086"></a>

- Honest labels, no surprise costs: a free AI says "Free; Google may use data to improve products"; AI spends money only with my consent and within limits.

<a id="b08-0087"></a>

- Anything the AI makes can be changed with the normal tools: a pen mark or highlight erased, a picture moved and resized, each shape, its text and each arrow changed, any text, card or mind map edited.

<a id="b08-0088"></a>

**8. Fast is a feature.**

<a id="b08-0089"></a>

- Local actions respond at once, with no spinners for things on the device.

<a id="b08-0090"></a>

- New screens load only when opened, so the app starts fast.

<a id="b08-0091"></a>

- While things move, up to 120 frames per second where the screen supports it, otherwise 60.

<a id="b08-0092"></a>

- When nothing moves, the screen drops to a lower rate to save battery.

<a id="b08-0093"></a>

- Movement uses spring animations: things keep their speed, then slow down and settle naturally.

<a id="b08-0094"></a>

- When you drop a dragged item, a spring carries it into its place with the speed of your finger, and as it arrives it gives a light squeeze (bigger after a fast flick, barely visible after a slow drop): one smooth motion, never a snap or jump.

<a id="b08-0095"></a>

- Anything can be grabbed mid-motion and follows the finger at once.

<a id="b08-0096"></a>

- Each feature states its speed limit: the most time it may take.

<a id="b08-0100"></a>

- Nothing waits without a message and a way out (like Cancel or Back).

<a id="b08-0101"></a>

- Mistake-proof design: the wrong action is made impossible (poka-yoke), for example a Save button that cannot be pressed twice.

<a id="b08-0108"></a>

**11. Customisation you can see.**

<a id="b08-0109"></a>

- Everything is customisable, and customising has its own proper screen, not a hidden list of switches.

<a id="b08-0110"></a>

- That screen shows pictures of each choice, live previews that change as you adjust, and starter presets that set many options in one tap.

<a id="b08-0111"></a>

- A setting is never just a word and a switch when a picture can show what it does.

<a id="b08-0112"></a>

**12. The frame stays intact.**

<a id="b08-0113"></a>

- The main bars and the side panel are solid and fixed.

<a id="b08-0114"></a>

- Nothing floats over them or hides them, because the tools on them are what the work needs.

<a id="b08-0115"></a>

- Pop-ups, selection bars and messages live inside the content area, never across the frame.

<a id="b08-0116"></a>

- A floating bar joins the frame only once pinned.

<a id="b08-0117"></a>

**13. Everything that opens can be closed, the same way everywhere.**

<a id="b08-0118"></a>

- Every menu, pop-up, sheet and dialog has a ✕ to close it.

<a id="b08-0119"></a>

- The ✕ has a 44 px tap area, so it is easy to hit even when the icon looks small.

<a id="b08-0120"></a>

- Where it sits: on sheets, ✕ top left and ✓ top right; on small dialogs, ✕ top right.

<a id="b08-0121"></a>

- Other ways to close: choosing an item, a tap outside, Esc, or scrolling the page. Quick pickers close themselves after a pick.

<a id="b08-0122"></a>

- The first tap outside only closes; it never also presses what is underneath. Taps inside never reach the page.

<a id="b08-0123"></a>

- One pop-up open at a time.

<a id="b08-0124"></a>

- Closing never loses work by surprise: on a sheet nothing changes until ✓, and ✕ cancels. An edit or layout mode has ✓ to keep, ✕ to cancel and a Reset.

<a id="b08-0125"></a>

- Dialogs: Enter confirms, Esc cancels; the footer has Cancel plus one action on the right.

<a id="b08-0126"></a>

- Typing fields in the app (search and the like) get a ✕ to clear them, because Pencil typos are common.

<a id="b08-0127"></a>

- Toasts carry ✕ and Undo. A reminder box's ✕ offers "Remind me later" and "Don't remind me", both undoable.

<a id="b08-0128"></a>

- A card closes faster than it opens: 130 ms out, 200 ms in.

<a id="b08-0129"></a>

- Two exceptions: the Action bar has no ✕ (its pin folds it instead), and the recording pill can never be dismissed, because it is the proof the microphone is on.

<a id="b08-0130"></a>

- Full details: Part 3, More, sheets, dialogs and menus.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › Simple, but nothing lost</sub>

<a id="b08-0131"></a>

#### Simple, but nothing lost

<a id="b08-0132"></a>

**Beginner and Professional**

<a id="b08-0133"></a>

- Beginners see calm essentials.

<a id="b08-0134"></a>

- Professionals get everything, grouped by task, most-used first, with rare options one tap deeper.

<a id="b08-0135"></a>

- Both levels customise the same way: anyone can add a feature with one click, or remove one they do not need. A beginner can build up towards Professional; a professional can trim down to only what they use. For example, the Beginner tool bar shows 3 of 10 tools, with "+" and edit to add the rest.

<a id="b08-0136"></a>

- Customising works in two places: right where the feature sits (one click) and in Settings. Users shape anything to their own needs: whatever they want, however they want.

<a id="b08-0137"></a>

- No feature is lost at either level; a removed feature can always be added back.

<a id="b08-0138"></a>

- The words are the same at both levels.

<a id="b08-0139"></a>

**One owner, one design**

<a id="b08-0140"></a>

- First ask who the build is for.

<a id="b08-0141"></a>

- A personal build (like the vault): the defaults are my picks: it starts in Professional, with every tool there. No first-run guides, no general-user tuning, no extra languages.

<a id="b08-0142"></a>

- An app for other people: Beginner and Professional levels apply, and a guided tour runs on first launch, matched to experience (New, Used a little, Experienced). It can be replayed from Help.

<a id="b08-0143"></a>

**New look, old features: all of them**

<a id="b08-0144"></a>

"The theme and the colours I loved the new ones, but the functionality and the features I loved the old one. We did not utilize all the features. They were there for a purpose."

<a id="b08-0145"></a>

- Every redesigned screen keeps every function of the old one.

<a id="b08-0146"></a>

- A picture that drops a button, count, view, filter, menu or panel is wrong, however nice it looks.

<a id="b08-0147"></a>

- Before a new screen is shown, it gets a checklist of the old features, each ticked off in the new picture.

<a id="b08-0148"></a>

- We make a plan first, then build, so losing a feature is unlikely; the checklist is the safety check.

<a id="b08-0149"></a>

**Never delete a look**

<a id="b08-0150"></a>

"Don't delete the old stuff. If there is something new, just add a theme out of it, maybe a theme view, so that we don't lose features."

<a id="b08-0151"></a>

- When a screen gets a new design, its old look is never thrown away.

<a id="b08-0152"></a>

- The old look becomes a theme you can pick only when I say so.

<a id="b08-0153"></a>

- Otherwise it is saved in History, with its picture, as a record.

<a id="b08-0154"></a>

- Either way, no feature is lost.

<a id="b08-0155"></a>

**Keep, but don't crowd**

<a id="b08-0156"></a>

"Many features have been lost in the name of simplicity." "Nothing should be left untouched. At the same time, nothing important should be ruined just for the sake of keeping everything."

<a id="b08-0157"></a>

*When simplifying:*

<a id="b08-0158"></a>

- Every feature must still have a place afterwards.

<a id="b08-0159"></a>

- Each leftover item is kept, changed or dropped, with a reason.

<a id="b08-0160"></a>

*When it gets crowded:*

<a id="b08-0161"></a>

- A crowded screen is flagged.

<a id="b08-0162"></a>

- What is important is never ruined just to keep everything.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › The Sketchbook way</sub>

<a id="b08-0163"></a>

#### The Sketchbook way

<a id="b08-0164"></a>

**The eight Sketchbook rules**

<a id="b08-0165"></a>

1. **Picture first, words label.** The drawing carries the idea; words only name things.

<a id="b08-0166"></a>

2. **Clean bones, hand-made skin.** Strict spacing and alignment; loose pen, letters and paint. Pages look hand-made but are never cluttered: even spacing, clear blocks, balance.

<a id="b08-0167"></a>

3. **One big idea per block.** Size shows importance: one big idea, smaller related things around it.

<a id="b08-0168"></a>

4. **Every page is a path.** Numbers, arrows or a road guide the eye, so a page reads like a journey or a story: a road, a process, a storyboard.

<a id="b08-0169"></a>

5. **Colour means something, the same everywhere.** Uniform in every theme: area colours, tab order, where things sit on each page kind, icon meanings, a heading with a bar under it.

<a id="b08-0170"></a>

6. **Dashboards are clean maps, not drawings.** They read at a glance: percentages, cards, small charts, a heading with a bar under it. The hand-made style does not suit them; paint only as small accents.

   &#91;image: Reference: coloured number boxes with an icon, a big number and the change\]

   Picture: coloured number boxes with an icon, a big number and the change.

   &#91;image: Reference: a full analytics page built from calm modular blocks\]

   Picture: a full analytics page built from calm modular blocks: lots of information, nothing messy.

<a id="b08-0171"></a>

7. **One drawing kit everywhere.** Boxes, dividers, numbers, bullets, task and idea icons, boxes joined by arrows, clouds and shapes that group ideas. Every theme draws the same set in its own way.

<a id="b08-0172"></a>

8. **Clouds yes; glow, neon and gloss only where the theme fits.**
   - Clouds are allowed: cloud shapes that group ideas, and hand-drawn decorative clouds in small doses.
   - Sketchbook theme (warm paper and ink): no gloss, no neon. No glow either.
   - Galaxy graph and night visuals: glow fits ("bigger waves of light, more like a nebula"). Neon stays out, even there.
   - No generic "AI gloss" look anywhere.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › Not AI-made</sub>

<a id="b08-0206"></a>

#### Not AI-made

<a id="b08-0207"></a>

**What to avoid**

<a id="b08-0208"></a>

- Inter or Roboto everywhere.

<a id="b08-0209"></a>

- Purple-on-white gradients.

<a id="b08-0210"></a>

- Glow and neon, except where the theme fits (see Sketchbook rule 8).

<a id="b08-0211"></a>

- Glassy gloss on content.

<a id="b08-0212"></a>

- Three identical feature cards.

<a id="b08-0213"></a>

- Cookie-cutter layouts.

<a id="b08-0214"></a>

- Flat empty backgrounds.

<a id="b08-0215"></a>

- Placeholder text.

<a id="b08-0216"></a>

**Instead**

<a id="b08-0217"></a>

- Commit to one look.

<a id="b08-0218"></a>

- Strong size and weight contrast.

<a id="b08-0219"></a>

- Real content.

<a id="b08-0220"></a>

- Many kinds of element, few of each.

<a id="b08-0221"></a>

- "Fewer things at once, more useful."

<a id="b08-0222"></a>

- Depth one tap away.

<a id="b08-0223"></a>

**Quality bar**

<a id="b08-0224"></a>

- Text contrast 4.5:1 or more; large text 3:1 or more; icons and controls 3:1 or more.

<a id="b08-0225"></a>

- Touch targets 44 pt or more.

<a id="b08-0226"></a>

- No overlap, no cut-off text.

<a id="b08-0227"></a>

- Paint covers whole words.

<a id="b08-0228"></a>

- Light and dark (night paper) both done.

<a id="b08-0229"></a>

- iPad first; the PC uses the same design.

<a id="b08-0230"></a>

**The finish line**

<a id="b08-0231"></a>

No bugs, looks like the approved pictures, works properly, reliable, and refined in the small things (hover, selected and drag states in natural tones): "a finished product".


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › Real, meaningful content</sub>

<a id="b08-0232"></a>

#### Real, meaningful content

<a id="b08-0233"></a>

- **Tell the story, not just the count.** A view shows what went in, what came out, how long it took, how many rounds, the flow and what was learned. "Not I made a lot of pizzas, but this much flour was needed, this much is done, cooked this long, this many cycles."

<a id="b08-0234"></a>

- **Real data, never generic.** Every chart, ring, board and flow shows our own real flow, read from our records. Visual quality now, no compromise.

<a id="b08-0235"></a>

- **Stories must give an idea.** A summary story that tells nothing is a fault: "What do I get an idea from this story? It is meaningless."

<a id="b08-0236"></a>

- **New parts look new and feel alive.** Cards that look like "the oldest kind of way" are rejected; every new part follows the new design rules and is visually interactive (tappable counts, live bars). A page format that is less interactive than earlier pages is sent back, even if its content passes.

<a id="b08-0237"></a>

&#91;image: Reference: project cards with cover photos\]

<a id="b08-0238"></a>

Project cards: cover photos make the page feel alive; clear order on each card (name, dates and category, progress, tasks left, days to deadline).


<sub>From V3: Design › 2. Theme</sub>

<a id="b09-0001"></a>

#### 2. Theme

<a id="b09-0002"></a>

The theme is Sketchbook: one base theme shared by everything, plus small tweaks per task, with two looks only, Day and Night. No violet, no glass. Where an older shared rule differs from Sketchbook, Sketchbook wins.


<sub>From V3: Design › 2. Theme › The Sketchbook look › Colours</sub>

<a id="b09-0012"></a>

#### Colours

<a id="b09-0013"></a>

**Day and Night**

<a id="b09-0014"></a>

- Two themes only: Day and Night. Sepia is removed (my own removal); a saved "sepia" opens as Day. Day is the default.

<a id="b09-0015"></a>

- Day and Night follow Obsidian. The theme follows Obsidian's own light or dark setting. Picking dark in Obsidian shows Night; tapping the Day card in the plugin's Settings switches Obsidian to light.

<a id="b09-0016"></a>

- Drawings follow the theme. Every drawing (mind maps, summary boards, sketches, diagrams) uses a light paper (the AI's choice from the paper references) and dark ink by day, and the Night theme's own colours at night. Never a light day sheet on the Night screen.

<a id="b09-0017"></a>

- Plain paper behind boards. No dotted background on canvas boards: a simple clean background in the theme's paper colour while the new look is on. With the new look off, Obsidian's default stays.

<a id="b09-0030"></a>

**Final palette** (every text pair checked at 4.5:1 or more)

<a id="b09-0031"></a>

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

<a id="b09-0032"></a>

- Card-type pills (concept, example, question, problem, fix, source, my take) each have a soft tint and an ink; a type pill always shows icon + word, never colour alone.

<a id="b09-0033"></a>

- Graph phase colours 0 to 8 are never a status, accent or danger colour.

<a id="b09-0034"></a>

- Never type a colour by hand; change the palette and rebuild the tokens.

<a id="b09-0035"></a>

- Faded text uses the muted colour, never opacity, so it still passes 4.5:1 by day and night (for example past days in a calendar).

<a id="b09-0036"></a>

- Bar colours match the theme. Progress bars that are too dark or too bright for the theme are wrong.

<a id="b09-0037"></a>

- One named contrast exception: the Day muted text at 4.49:1 is accepted as a named exception to the 4.5:1 rule; buttons under 44 pt are fixed in the polish round.

<a id="b09-0038"></a>

- Open check: the "Again" wine red next to the Personal brick red must be checked on the real iPad screen at night.

<a id="b09-0039"></a>

- Detail text (Day): #2B3445, a darker ink than muted for small detail lines in drawings, so they are never pale or blurry. Night: #DDD6C8, a slightly dimmer cream than the main ink.

<a id="b09-0040"></a>

- **Paper is the AI's choice.** The exact paper colour is not fixed: the AI picks the paper that suits each page or drawing, from these references, all kept: cool light grey (#eceff1, the palette's Day paper), sketchbook cream, and the Database tab's warm papers (#fffaf3 by day; #1f1c19 / #2a2622 at night). The Night theme itself stays charcoal.

<a id="b09-0041"></a>

&#91;image: Reference: final colours by day on the PC\]

<a id="b09-0042"></a>

Final colours by day: Moonlit day paper, Mist side bar, ink outline on the open page.

<a id="b09-0043"></a>

&#91;image: Reference: final colours by night on the PC\]

<a id="b09-0044"></a>

Final colours by night: Hokusai warm dark paper, the old night highlight on the open page.

<a id="b09-0045"></a>

&#91;image: Reference: the Database tab in the final colours\]

<a id="b09-0046"></a>

Database tab, day and night.

<a id="b09-0047"></a>

**Progress style**

<a id="b09-0048"></a>

Bars for progress; a ring only for the Pomodoro clock; a donut only for parts of a whole; plain numbers for counts; the streak as plain text.


<sub>From V3: Design › 2. Theme › The Sketchbook look › Letters and fonts</sub>

<a id="b09-0049"></a>

#### Letters and fonts

<a id="b09-0050"></a>

- **Reading font:** Atkinson Hyperlegible ("easy to read"; picked over Nunito).

<a id="b09-0051"></a>

- **UI font:** the system font first (SF on Apple devices), then Inter. Numbers in stats line up (tabular numbers); steady digits for timers.

<a id="b09-0052"></a>

- **Headings** clean; handwriting only as small accents. Handwriting faces: Patrick Hand (titles), Kalam Bold (marker titles), Caveat (tiny notes and tags).

<a id="b09-0053"></a>

- **Type scale:** display 40, h1 30, h2 24, h3 18, body 16, small 13, micro 11. Page text 15 px or more; text lines about 72 characters wide by default, changing automatically with text size and other reading settings.

<a id="b09-0054"></a>

- **Frame sizes:** the frame uses only four sizes (h3, body, small, micro). Card and group labels are 12.5 px semibold, sentence case, no capitals or letter-spacing.

<a id="b09-0055"></a>

- **No slashed zero.** Atkinson Hyperlegible's slashed zero ("Ø4") is turned off through font settings, or numbers use Nunito.

<a id="b09-0056"></a>

&#91;image: Reference: Nunito against Atkinson Hyperlegible, side by side\]

<a id="b09-0057"></a>

Reading letters: Nunito (left) against Atkinson Hyperlegible (right). Picked: Atkinson, "easy to read".

<a id="b09-0058"></a>

**Quick fonts:** Easy to read (Atkinson Hyperlegible, the default), Classic (Literata), Handwritten (Patrick Hand).

<a id="b09-0059"></a>

&#91;image: Reference: which three quick fonts are offered first\]

<a id="b09-0060"></a>

Quick fonts. Decided: A, Easy to read, Classic, Handwritten.

<a id="b09-0061"></a>

**More fonts:** Inter, Lexend, JetBrains Mono, Caveat, OpenDyslexic. A Bookerly-style reading face (Literata) is opt-in.

<a id="b09-0062"></a>

**Fonts in more detail** (free, open licence, self-hosted): for long reading, Literata, Source Serif 4, Atkinson Hyperlegible and Lexend; for handwriting, Caveat, Kalam (also Devanagari, good for Hindi), Patrick Hand and Shantell Sans. Label the easy font "Easier reading", not "for dyslexia", and keep spacing sliders. Show each font in a live preview tile with my own sentence; cap the list. Fonts are self-hosted and load only when chosen or previewed.


<sub>From V3: Design › 2. Theme › The Sketchbook look › Icons</sub>

<a id="b09-0063"></a>

#### Icons

<a id="b09-0064"></a>

- **Style:** Lucide only, 1.75 stroke on a 24 grid, rounded ends, no fills, current text colour.

<a id="b09-0065"></a>

- **Sizes:** 20 in the app, 16 in dense rows, 24 in the side rail.

<a id="b09-0066"></a>

- **Icon tiles:** a 32 px square, radius 8, soft accent or grey fill.

<a id="b09-0067"></a>

- **Levels:** Beginners see icons only; Professionals see icon and name.

<a id="b09-0068"></a>

- **Labels:** every icon-only button has a screen-reader label and a tooltip.

<a id="b09-0069"></a>

- **Picks:** Library = books on a shelf; Notebooks = ruled notebook; Review = repeat arrows around a card. Pen, pencil, marker and highlighter each get their own icon.

<a id="b09-0070"></a>

- **Never:** arrow characters used as icons; a sparkle icon; old icons in a new picture.

<a id="b09-0071"></a>

&#91;image: Reference: icon stroke 1.6 or 1.75\]

<a id="b09-0072"></a>

Icon stroke. Decided: B, 1.75 (the picture won over the newer document).

<a id="b09-0073"></a>

&#91;image: Reference: rail icons for Notebooks and Review\]

<a id="b09-0074"></a>

Rail icons. Decided: A, ruled notebook and repeat arrows around a card.


<sub>From V3: Design › 2. Theme › The Sketchbook look › Spacing, corners and layers</sub>

<a id="b09-0075"></a>

#### Spacing, corners and layers

<a id="b09-0076"></a>

- **Spacing:** 4-point grid only: 2, 4, 8, 12, 16, 20, 24, 32, 40, 48 (48 is the normal top; 64 and 80 only when needed, for rare big page-level gaps such as around a large banner). Inside a control 8 to 12; related items 8; groups 16 to 24; sections 32 to 48. Page margins: 16 phone, 24 tablet, 32 desktop.

<a id="b09-0077"></a>

- **Radius:** input 8, menu and well 14, card and dialog 20, sheet 24, chips pill, toast 14 (pill on one line). Buttons, chips and segmented controls are pills; chips inside rows and shortcut keys 6; sidebar and command palette 16.

<a id="b09-0078"></a>

- **Nested corners:** inner radius = outer radius minus padding.

<a id="b09-0079"></a>

- **Layers, low to high:** base 0, sticky 10, rail and tab bar 20, floating bar 25, drawers 30, sheet 35, dialog 40, pop menu 45, status bar 50, pills 55, toast 60. A menu opened inside a dialog shows on top of it, so every choice can be seen.

<a id="b09-0080"></a>

- **Elevation:** resting card, menu, dialog; day shadows light and blue-ink tinted, night shadows black and deeper.

<a id="b09-0081"></a>

&#91;image: Reference: how round are menus, cards, panels and toasts\]


<sub>From V3: Design › 2. Theme › The Sketchbook look › Motion</sub>

<a id="b09-0083"></a>

#### Motion

<a id="b09-0084"></a>

| Name | Value | Used for |
| --- | --- | --- |
| fast | 120 ms | hover, press, colour |
| medium | 180 ms | menus, tooltips, chips |
| slow | 240 ms | dialogs, sidebar, card flip |
| card open / close | 200 ms / 130 ms | fade, scale .96 to 1, rise 6 px |
| new pick | .93 to 1 in 280 ms | a chosen option pops |
| changed control | nothing extra | the control's own change shows it |
| press | scale .97 | buttons |

<a id="b09-0085"></a>

- Curve: cubic-bezier(0.22, 1, 0.36, 1), ease-out, no bounce (except the satisfying motion below). Exit takes about two thirds of the enter time (80 / 120 / 160). A gentle spring with no visible bounce for toggles and drops. A switch's knob (thumb) slides across in about 380 ms (see the satisfying motion below).

<a id="b09-0086"></a>

- Satisfying motion: real springs, like Apple, with a little game feel, like dropping a troop in Clash Royale. Used for drag and drop, the main button presses and card decks; everything else stays calm. Everything that moves here uses a spring, not a fixed time: it keeps the finger's speed when let go, moves in one continuous motion (no stop and start), and can be grabbed again mid-motion. Spring: stiffness about 170, damping about 26 (no visible bounce). One feel, adjusted for size and distance so it feels the same: things that travel far, like a tool bar docking to a side, use a softer spring (about 110 and 21), carry only about half of the flick speed, and change shape smoothly (about 420 ms) when they turn upright; bigger things lift less (cards 1.1×, bars and decks about 1.06×, text boxes 1.05×, list rows 1.04×). The same feel everywhere something is dragged: cards, list rows, text boxes, bars (docking too) and card decks; text boxes lift a little less (1.05). Pick up: a quick wiggle (about 300 ms), a lift to 1.1× with a deeper shadow, a soft paper tap and a tiny vibration. Drag: the item sticks to the finger with no lag; a see-through copy shows where it will land (lists also show a drop line). The landing spot pops in the theme's own accent colour, so it is clear where the item will dock without breaking the calm: a soft accent fill with a dashed accent border, and the drop line and dock zones in the same accent. In any theme, take its accent; in Sketchbook that is blue (Day: fill #dae7f3, border and line #1d65a0; Night: fill #2d3441, border and line #9cbbe3), and the other items spring aside to make room. Drop: the spring carries the item into place; as it arrives it gives a light squeeze, bigger after a fast flick and barely visible after a slow drop, with a quiet wood tap and a tiny vibration. Let go without moving: it springs back into the same spot with the same gentle settle and squeeze. Tapping the pin gives the same light squeeze and a soft click. New items spring in. Sounds: short (30 to 150 ms), soft, low and warm, never sharp; paper and wood only; they can be turned off in Settings. Switches: the knob slides in about 380 ms, stretches a little while pressed, and makes a soft click. Main buttons: press in to about 0.93× in 60 ms with a paper tap, then spring back in about 300 ms; ordinary buttons keep the calm press (0.97×, about 120 ms). Card decks: flick the top card sideways to send it to the back; a small drag springs it back; the cards behind sit slightly smaller and lower. The wiggle plays the moment an item is picked up, after any hold that item needs. Sounds start only after the first tap, because phones block sound until then. Reduced motion: no wiggle, squeeze or spring; the item simply moves into place. The approved demo of all of this is the "Satisfying motion demo" page (https://claude.ai/artifact/Qhcp7ERoLJ4fbfo9CXzeZd): build it the same way in every app.

<a id="b09-0087"></a>

- Nothing extra on a changed control: the control's own change is the proof, with no glow and no ink tick; each change is still one Undo.

<a id="b09-0088"></a>

- Reduced motion: every movement becomes a 120 ms fade; lifting, gliding, sliding and card motion become instant, but the states still change.

<a id="b09-0089"></a>

- Nothing animates while typing or drawing.

<a id="b09-0090"></a>

&#91;image: Reference: one set of motion times or a loose 150 ms\]


<sub>From V3: Design › 2. Theme › The Sketchbook look › Component looks</sub>

<a id="b09-0092"></a>

#### Component looks

<a id="b09-0093"></a>

- **Buttons:** main (accent fill, pill), secondary (light fill, border), soft (soft accent fill), ghost (no fill), danger (wine red). Each has normal, hover, pressed (scale .97), focus ring, disabled (40 %), and loading (spinner replaces the icon, width stays).

<a id="b09-0094"></a>

- **Inputs:** 44 high, radius 8, label above, hint below. Errors show a red border plus an icon and a message, never colour alone.

<a id="b09-0095"></a>

- **Cards:** light surface, radius 20, padding 16; hover lifts; selected shows a 1.5 px accent ring; pressed scale .99; while dragged, a card lifts and tilts 2°, with the tilt off under reduced motion.

<a id="b09-0096"></a>

- **Menus:** solid paper, rows radius 8, group labels small, shortcuts on the right, danger items last after a divider.

<a id="b09-0097"></a>

- **Tabs and segmented controls:** a pill track; the selected pill slides. Tabs inside pages may use an underline.

<a id="b09-0098"></a>

- **Active tool:** shows by more than colour: a short ink underline sits under the chosen tool, not only a colour tint.

<a id="b09-0099"></a>

- **Chips:** pill, 28 high, optional × with a full-size tap area.

<a id="b09-0100"></a>

- **Toasts:** solid; pause on hover.

<a id="b09-0101"></a>

- **Dialogs:** at most 420 wide, main action last, Esc closes.

<a id="b09-0102"></a>

- **Loading:** skeleton blocks at the content's real size, shown after 300 ms; no shimmer under reduced motion.

<a id="b09-0103"></a>

- **Focus:** a 2 px accent ring with a 2 px gap on every control.

<a id="b09-0104"></a>

- **Scroll bars:** one shared scroll bar for every list, never two side by side, with at least 3:1 contrast: a thin pill on a track, with no arrows.


<sub>From V3: Design › 2. Theme › The Sketchbook look › Density</sub>

<a id="b09-0105"></a>

#### Density

<a id="b09-0106"></a>

- **Comfortable** (default): 44 pt controls and rows.

<a id="b09-0107"></a>

- **Compact:** tightens spacing only, one step down in lists. Targets stay 44 and text never shrinks.

<a id="b09-0108"></a>

&#91;image: Reference: can Compact mode shrink targets\]


<sub>From V3: Design › 2. Theme › The Sketchbook look › How the theme works</sub>

<a id="b09-0110"></a>

#### How the theme works

<a id="b09-0111"></a>

- Everything uses named values (tokens): colours, spacing, radius, type, shadow and motion. No typed-in hex codes or arbitrary pixel values.

<a id="b09-0112"></a>

- Feelings become numbers: an answer like "too heavy" or "too round" is turned into a number by the AI and written back into the theme, so nothing is guessed.

<a id="b09-0113"></a>

- To use the look in another app: copy the tokens file and the fonts folder (free OFL fonts), use the variables for colours, paper, fonts, radii and spacing, build screens from the parts and follow the rules.


<sub>From V3: Design › 3. App screens › The frame › More, sheets, dialogs and menus</sub>

<a id="b10-0190"></a>

#### More, sheets, dialogs and menus

<a id="b10-0191"></a>

**Closing, the same everywhere**

<a id="b10-0192"></a>

- Every menu, pop-up and dialog has a ✕ to close it.

<a id="b10-0193"></a>

- Pop-ups: one open at a time; the ✕ is 44 px; they close on choosing, on a tap outside, on Esc or on scroll.

<a id="b10-0194"></a>

- Cards and sheets are a layer: taps inside never reach the page; the first tap outside only closes.

<a id="b10-0195"></a>

- An edit or layout mode has ✓ to keep, ✕ to cancel and a Reset. Done and Delete must be easy to see; a Done with no purpose is removed.

<a id="b10-0196"></a>

- Every typing field inside the app (search and the like, not the page itself) gets a ✕ to clear it, because Pencil typos are common.

<a id="b10-0197"></a>

- Reminder boxes have a ✕ that offers "Remind me later" and "Don't remind me", both undoable.

<a id="b10-0198"></a>

**More**

<a id="b10-0199"></a>

- One control per screen, last, with ▾, ending in "Customise bar…".

<a id="b10-0202"></a>

**More sheet**

<a id="b10-0203"></a>

- A fixed box, 376 wide, whose size never depends on content.

<a id="b10-0204"></a>

- ✕ top left, ✓ top right.

<a id="b10-0205"></a>

- Pick on top, edit below. Nothing changes until ✓.

<a id="b10-0206"></a>

- The page stays visible beside it for live previews.

<a id="b10-0218"></a>

**Small dialogs**

<a id="b10-0219"></a>

- Centred, at most 420 wide, corner radius 20 (the same as cards).

<a id="b10-0220"></a>

- ✕ top right; title 17 px.

<a id="b10-0221"></a>

- Footer: Cancel plus one action on the right.

<a id="b10-0222"></a>

- A destructive action is in danger red and asks "Are you sure you want to delete \[name\]?", as in principle 7.

<a id="b10-0223"></a>

- Enter confirms, Esc cancels.

<a id="b10-0224"></a>

**Pop menus and pop-ups**

<a id="b10-0225"></a>

- 44 px rows, icon and words; danger items last, after a divider.

<a id="b10-0226"></a>

- An explanation (like "Built from") opens as a pop-up over the page, never by replacing the page, so I don't lose where I was.


<sub>From V3: Design › 3. App screens › The frame › Toasts and messages</sub>

<a id="b10-0234"></a>

#### Toasts and messages

<a id="b10-0235"></a>

**Toasts**

<a id="b10-0236"></a>

- A pill at the bottom right, on every device, with ✕ and Undo. One at a time.

<a id="b10-0237"></a>

- Only for Undo and problems, never a plain "done".

<a id="b10-0238"></a>

- A plain message stays 2.6 s. A message with Undo stays 8 s, and every Undo message carries an Undo icon.

<a id="b10-0239"></a>

- Map and graph-like views keep their side Undo and Redo buttons; everything else uses the 8-second Undo message.

<a id="b10-0240"></a>

- A full pill on one line; corner 14 on two lines.

<a id="b10-0241"></a>

- A toast never replaces an Undo toast, and never covers a title or a sheet footer.

<a id="b10-0242"></a>

- Bottom-right stack, from low to high: status bar, then pills, then toast.

<a id="b10-0245"></a>

**Calm problem messages**

<a id="b10-0246"></a>

- A refused paste says "Couldn't paste. Try again." and nothing changes.

<a id="b10-0247"></a>

- A refused camera shows one plain line, "Allow the camera in Settings", with how to do it.

<a id="b10-0248"></a>

**The recording pill**

<a id="b10-0249"></a>

- It can never be folded away or dismissed, because it is the proof the microphone is on.


<sub>From V3: Design › 3. App screens › The frame › Sizes</sub>

<a id="b10-0250"></a>

#### Sizes

<a id="b10-0251"></a>

The frame uses one small set of fixed sizes, all in px.

<a id="b10-0252"></a>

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

<a id="b10-0253"></a>

**Breakpoints:** two only, 640 (phone) and 1180 (wide).

<a id="b10-0254"></a>

**Layers, low to high:** base 0, sticky 10, rail and tab bar 20, floating bar 25, drawers 30, sheet 35, dialog 40, pop menu 45, status bar 50, pills 55, toast 60. A menu opened inside a dialog shows on top of it. While a dialog is open, the page behind it is dimmed and locked, so a stray tap selects nothing there; a tap outside an open menu closes only the menu.


<sub>From V3: Design › 3. App screens › The frame › Customising: one pattern everywhere</sub>

<a id="b10-0267"></a>

#### Customising: one pattern everywhere

<a id="b10-0268"></a>

Tap the thing, a ✎ or ⋯ appears, a 376 px card opens beside it, the card changes only that thing, one Undo. Used by boxes, pages, dashboard blocks, bars, views and Home.


<sub>From V3: Design › 3. App screens › The frame › Touch, layers and cards</sub>

<a id="b10-0275"></a>

#### Touch, layers and cards

<a id="b10-0276"></a>

- Every Pencil feature works with Scribble on; turning Scribble off is never the fix.

<a id="b10-0277"></a>

- Resize handles sit outside the box; their hit area never covers the text.

<a id="b10-0278"></a>

- Cards and sheets are a layer: taps inside never reach the page; the first outside tap only closes.

<a id="b10-0279"></a>

- An overflow arrow gets its own slot, never over a control.

<a id="b10-0280"></a>

Undo and Redo, the Action bar and the bottom-right stack have their rules under The frame, Bars, and Toasts and messages.


<sub>From V3: Design › 3. App screens › The frame › Tools and menus</sub>

<a id="b10-0291"></a>

- Distinct icons for Pen, Pencil, Marker and Highlighter.


<sub>From V3: Design › 3. App screens › The frame › From my chats</sub>

<a id="b10-0451"></a>

- Every screen is checked in Day and Night and at phone width; things I noticed then: the Night highlight was too faint, the settings were cramped, the jump chips were misaligned.


<sub>From V3: Design › 6. How we work on design › Same product, new look › Checklist for every design and review</sub>

<a id="b13-0035"></a>

#### Checklist for every design and review

<a id="b13-0036"></a>

- [ ] Every colour, size, radius, layer and motion value comes from the tokens; nothing typed by hand.

<a id="b13-0037"></a>

- [ ] Every old function of this area has a place; none is dropped.

<a id="b13-0038"></a>

- [ ] The picture for this screen is approved before the build.

<a id="b13-0039"></a>

- [ ] The look matches the approved picture; where the picture is silent, the rules decide.

<a id="b13-0040"></a>

- [ ] Nothing hover-only.

<a id="b13-0041"></a>

- [ ] Every control is 44 pt or more and works by click, key, finger and Pencil (Scribble on).

<a id="b13-0042"></a>

- [ ] Danger uses the wine red with an icon and a word; the Personal red is not danger.

<a id="b13-0043"></a>

- [ ] Colour is never the only signal; every text pair passes WCAG AA.

<a id="b13-0044"></a>

- [ ] Control edges use the strong line colour.

<a id="b13-0045"></a>

- [ ] Motion uses the tokens; nothing animates while typing or drawing; reduced motion works.

<a id="b13-0046"></a>

- [ ] Each change has one Undo; toasts only for Undo and problems.

<a id="b13-0047"></a>

- [ ] Customising follows the one pattern: tap, ✎ or ⋯, a card beside it; one card at a time.

<a id="b13-0048"></a>

- [ ] Nothing covers the words or the fixed frame.

<a id="b13-0049"></a>

- [ ] Day and Night both checked; no glass, no pure black. Why: in the notes app's 80 tasks, the first review most often failed on the look, not the code; the repeat fault was dark-mode pictures that came out light. In plain words: the food was fine, but the plate went back to the kitchen. (Lesson added 9 Dec 2026.)

<a id="b13-0050"></a>

- [ ] Edge cases tested: fast taps, Pencil versus finger, offline, reload, small screen.

<a id="b13-0051"></a>

- [ ] Plain words, sentence case, one name per option.

<a id="b13-0052"></a>

- [ ] No glow, no neon, no sparkle icon, no "AI gloss".

<a id="b13-0053"></a>

- [ ] Accessible: keyboard path, labels, contrast, reduced motion. (Same rule as the Workflow tab's "Accessibility. Screen readers, larger text and good contrast.": one rule, not two.) (Contrast and reduced motion are also checked in the WCAG AA and Motion ticks above, on purpose: not a duplicate to fix.)

<a id="b13-0054"></a>

- [ ] Every text through i18n keys, in every language.

<a id="b13-0055"></a>

- [ ] Speed budget stated and tested. (Same rule as Principles › 8: "Each feature states its speed limit": one rule, not two.)

<a id="b13-0056"></a>

- [ ] Flexible: what is customisable, and where in Settings (simple default, advanced ▾).

<a id="b13-0057"></a>

- [ ] Also tested: app switch, a big notebook. No data loss. (From the notes app's quality standard, added 9 Dec 2026.)

<a id="b13-0058"></a>

- [ ] Switches for on/off. Segmented controls for choices, sliders for amounts, swatches for colours. (From the notes app's owner UI patterns, added 9 Dec 2026.)

<a id="b13-0059"></a>

- [ ] Live previews. Style, border, size and layout changes show immediately on the object. In plain words: like tasting a milkshake while you add sugar, you see each change at once, not after pressing Apply. (From the notes app's owner UI patterns, added 9 Dec 2026.)

<a id="b13-0060"></a>

- [ ] Long-hold (with feedback) for moves. Hold-to-unlock rings for locks. In plain words: to move something, press and hold until it looks picked up, like lifting a cup before you carry it; to unlock, hold while a ring fills, like holding a gas-stove knob in before it lights, so a quick tap never does it by accident. (From the notes app's owner UI patterns, added 9 Dec 2026.)

<a id="b13-0061"></a>

The checks from Accessible to Flexible come word for word from the learning-notes app's Design and quality check (spec template v2, owner, 22 Nov 2026). Added 9 Dec 2026.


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


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens</sub>

<a id="b15-0392"></a>

#### 3. App screens


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › The frame</sub>

<a id="b15-0394"></a>

#### The frame

<a id="b15-0395"></a>

**Side rail**

<a id="b15-0403"></a>

**Top bar**

<a id="b15-0404"></a>

- 52 high, flat.

<a id="b15-0432"></a>

Final side bar: loved.

<a id="b15-0436"></a>

Projects open: loved.

<a id="b15-0438"></a>

Side bar, areas.

<a id="b15-0439"></a>

**Scrolling**


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Bars</sub>

<a id="b15-0441"></a>

#### Bars

<a id="b15-0476"></a>

Tool bar you can edit.

<a id="b15-0499"></a>

Step 2, the bar open.

<a id="b15-0540"></a>

Docked at the bottom.

<a id="b15-0543"></a>

**Customise bar…**

<a id="b15-0558"></a>

**Selection bars**

<a id="b15-0564"></a>

**Floating bars**


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › More, sheets, dialogs and menus</sub>

<a id="b15-0578"></a>

#### More, sheets, dialogs and menus

<a id="b15-0579"></a>

**Closing, the same everywhere**

<a id="b15-0580"></a>

- Every menu, pop-up and dialog has a ✕ to close it.

<a id="b15-0581"></a>

- Pop-ups: one open at a time; the ✕ is 44 px; they close on choosing, on a tap outside, on Esc or on scroll.

<a id="b15-0582"></a>

- Cards and sheets are a layer: taps inside never reach the page; the first tap outside only closes.

<a id="b15-0583"></a>

- An edit or layout mode has ✓ to keep, ✕ to cancel and a Reset. Done and Delete must be easy to see; a Done with no purpose is removed.

<a id="b15-0584"></a>

- Every typing field inside the app (search and the like, not the page itself) gets a ✕ to clear it, because Pencil typos are common.

<a id="b15-0585"></a>

- Reminder boxes have a ✕ that offers "Remind me later" and "Don't remind me", both undoable.

<a id="b15-0586"></a>

**More**

<a id="b15-0587"></a>

- One control per screen, last, with ▾, ending in "Customise bar…".

<a id="b15-0590"></a>

**More sheet**

<a id="b15-0591"></a>

- A fixed box, 376 wide, whose size never depends on content.

<a id="b15-0592"></a>

- ✕ top left, ✓ top right.

<a id="b15-0593"></a>

- Pick on top, edit below. Nothing changes until ✓.

<a id="b15-0594"></a>

- The page stays visible beside it for live previews.

<a id="b15-0603"></a>

**Page ⋯ sheet**

<a id="b15-0606"></a>

**Small dialogs**

<a id="b15-0607"></a>

- Centred, at most 420 wide, corner radius 20 (the same as cards).

<a id="b15-0608"></a>

- ✕ top right; title 17 px.

<a id="b15-0609"></a>

- Footer: Cancel plus one action on the right.

<a id="b15-0610"></a>

- A destructive action is in danger red and asks "Are you sure you want to delete \[name\]?", as in principle 7.

<a id="b15-0611"></a>

- Enter confirms, Esc cancels.

<a id="b15-0612"></a>

**Pop menus and pop-ups**

<a id="b15-0613"></a>

- 44 px rows, icon and words; danger items last, after a divider.

<a id="b15-0614"></a>

- An explanation (like "Built from") opens as a pop-up over the page, never by replacing the page, so I don't lose where I was.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Toasts and messages</sub>

<a id="b15-0622"></a>

#### Toasts and messages

<a id="b15-0623"></a>

**Toasts**

<a id="b15-0624"></a>

- A pill at the bottom right, on every device, with ✕ and Undo. One at a time.

<a id="b15-0625"></a>

- Only for Undo and problems, never a plain "done".

<a id="b15-0626"></a>

- A plain message stays 2.6 s. A message with Undo stays 8 s, and every Undo message carries an Undo icon.

<a id="b15-0627"></a>

- Map and graph-like views keep their side Undo and Redo buttons; everything else uses the 8-second Undo message.

<a id="b15-0628"></a>

- A full pill on one line; corner 14 on two lines.

<a id="b15-0629"></a>

- A toast never replaces an Undo toast, and never covers a title or a sheet footer.

<a id="b15-0630"></a>

- Bottom-right stack, from low to high: status bar, then pills, then toast.

<a id="b15-0633"></a>

**Calm problem messages**

<a id="b15-0634"></a>

- A refused paste says "Couldn't paste. Try again." and nothing changes.

<a id="b15-0635"></a>

- A refused camera shows one plain line, "Allow the camera in Settings", with how to do it.

<a id="b15-0636"></a>

**The recording pill**

<a id="b15-0637"></a>

- It can never be folded away or dismissed, because it is the proof the microphone is on.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Sizes</sub>

<a id="b15-0638"></a>

#### Sizes

<a id="b15-0639"></a>

The frame uses one small set of fixed sizes, all in px.

<a id="b15-0640"></a>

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

<a id="b15-0641"></a>

**Breakpoints:** two only, 640 (phone) and 1180 (wide).

<a id="b15-0642"></a>

**Layers, low to high:** base 0, sticky 10, rail and tab bar 20, floating bar 25, drawers 30, sheet 35, dialog 40, pop menu 45, status bar 50, pills 55, toast 60. A menu opened inside a dialog shows on top of it. While a dialog is open, the page behind it is dimmed and locked, so a stray tap selects nothing there; a tap outside an open menu closes only the menu.

<a id="b15-0652"></a>

Tool bar height: 64.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Customising: one pattern everywhere</sub>

<a id="b15-0655"></a>

#### Customising: one pattern everywhere

<a id="b15-0656"></a>

Tap the thing, a ✎ or ⋯ appears, a 376 px card opens beside it, the card changes only that thing, one Undo. Used by boxes, pages, dashboard blocks, bars, views and Home.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Touch, layers and cards</sub>

<a id="b15-0663"></a>

#### Touch, layers and cards

<a id="b15-0664"></a>

- Every Pencil feature works with Scribble on; turning Scribble off is never the fix.

<a id="b15-0665"></a>

- Resize handles sit outside the box; their hit area never covers the text.

<a id="b15-0666"></a>

- Cards and sheets are a layer: taps inside never reach the page; the first outside tap only closes.

<a id="b15-0667"></a>

- An overflow arrow gets its own slot, never over a control.

<a id="b15-0668"></a>

Undo and Redo, the Action bar and the bottom-right stack have their rules under The frame, Bars, and Toasts and messages.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Devices and Obsidian</sub>

<a id="b15-0669"></a>

#### Devices and Obsidian


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Tools and menus</sub>

<a id="b15-0677"></a>

#### Tools and menus

<a id="b15-0679"></a>

- Distinct icons for Pen, Pencil, Marker and Highlighter.

<a id="b15-0680"></a>

**Writing menus**


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › What the products already have</sub>

<a id="b15-0721"></a>

#### What the products already have


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › The customisation screen</sub>

<a id="b15-0725"></a>

#### The customisation screen


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Tabs</sub>

<a id="b15-0736"></a>

#### Tabs


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Screen looks and patterns</sub>

<a id="b15-0738"></a>

#### Screen looks and patterns

<a id="b15-0757"></a>

&#91;image: Reference: project cards with cover photos\]

<a id="b15-0758"></a>

Project cards: cover photos make the page feel alive; clear order on each card (name, dates and category, progress, tasks left, days to deadline).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Comments</sub>

<a id="b15-0759"></a>

#### Comments


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Boards</sub>

<a id="b15-0765"></a>

#### Boards


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Overview and control pages</sub>

<a id="b15-0770"></a>

#### Overview and control pages


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Screens in detail</sub>

<a id="b15-0775"></a>

#### Screens in detail


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Boxes, notes and small details</sub>

<a id="b15-0790"></a>

#### Boxes, notes and small details


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › From my mock-up comments</sub>

<a id="b15-0802"></a>

#### From my mock-up comments

<a id="b15-0808"></a>

**Bars and tools**


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › From my chats</sub>

<a id="b15-0825"></a>

#### From my chats

<a id="b15-0831"></a>

**Search**

<a id="b15-0837"></a>

**Settings and checks**

<a id="b15-0839"></a>

- Every screen is checked in Day and Night and at phone width; things I noticed then: the Night highlight was too faint, the settings were cramped, the jump chips were misaligned.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › Charts and project visuals</sub>

<a id="b15-1135"></a>

#### Charts and project visuals


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › More visual rules</sub>

<a id="b15-1144"></a>

#### More visual rules


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 7. How we work › Same product, new look</sub>

<a id="b15-1311"></a>

#### Same product, new look


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 7. How we work › Checklist for every design and review</sub>

<a id="b15-1341"></a>

#### Checklist for every design and review

<a id="b15-1342"></a>

- [ ] Every colour, size, radius, layer and motion value comes from the tokens; nothing typed by hand.

<a id="b15-1343"></a>

- [ ] Every old function of this area has a place; none is dropped.

<a id="b15-1344"></a>

- [ ] The picture for this screen is approved before the build.

<a id="b15-1345"></a>

- [ ] The look matches the approved picture; where the picture is silent, the rules decide.

<a id="b15-1346"></a>

- [ ] Nothing hover-only.

<a id="b15-1347"></a>

- [ ] Every control is 44 pt or more and works by click, key, finger and Pencil (Scribble on).

<a id="b15-1348"></a>

- [ ] Danger uses the wine red with an icon and a word; the Personal red is not danger.

<a id="b15-1349"></a>

- [ ] Colour is never the only signal; every text pair passes WCAG AA.

<a id="b15-1350"></a>

- [ ] Control edges use the strong line colour.

<a id="b15-1351"></a>

- [ ] Motion uses the tokens; nothing animates while typing or drawing; reduced motion works.

<a id="b15-1352"></a>

- [ ] Each change has one Undo; toasts only for Undo and problems.

<a id="b15-1353"></a>

- [ ] Customising follows the one pattern: tap, ✎ or ⋯, a card beside it; one card at a time.

<a id="b15-1354"></a>

- [ ] Nothing covers the words or the fixed frame.

<a id="b15-1355"></a>

- [ ] Day and Night both checked; no glass, no pure black.

<a id="b15-1356"></a>

- [ ] Edge cases tested: fast taps, Pencil versus finger, offline, reload, small screen.

<a id="b15-1357"></a>

- [ ] Plain words, sentence case, one name per option.

<a id="b15-1358"></a>

- [ ] No glow, no neon, no sparkle icon, no "AI gloss".


<sub>From V3: Principles › Personal preference › Test steps</sub>

<a id="b16-0036"></a>

#### Test steps

<a id="b16-0037"></a>

When I need to test something, Claude gives at most three short lines, each with a gesture icon, and says where in the app to look. Used in: Verification, Feedback Loop.
