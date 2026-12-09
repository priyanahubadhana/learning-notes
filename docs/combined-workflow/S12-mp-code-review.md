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
- **Also:** [04-0019](S01-ask-matt.md#b04-0019) (S01) says the manager reviews once and checks design against the approved picture.

<sub>Note from ticket T2.</sub>

- **Fit:** Treat the design rulebook and theme as the repo's documented design standards. The Standards axis checks each changed screen against them. The Spec axis checks the "old features ticked off" list.
- **Plain:** A checklist the inspector holds up against every new screen, like a building code.
- **Clash:** [08-0143](S12-mp-code-review.md#b08-0143)..[08-0162](S12-mp-code-review.md#b08-0162) V3 says every redesigned screen keeps all old functions, and a change is wrong otherwise / Matt's /mp-code-review says "Speculative Generality: ... delete it" and flags code beyond the spec → the combined workflow follows V3; owner decides.
- **Also:** [09-0030](S99-our-own.md#b09-0030) palette table (S99); [08-0054](S04-domain-modeling.md#b08-0054) one name per thing (S04); [09-0112](S12-mp-code-review.md#b09-0112) feelings become numbers (S24).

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

## Our workflow, word for word (V3) · 1042 blocks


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

<a id="b08-0097"></a>

**9. Reliable, never stuck.**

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


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › Not AI-made</sub>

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

<a id="b09-0082"></a>

Radii. Decided: mixed; menus take B ("this one looks better"), everything else A (cards 20, inputs 8, sheets 24).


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

<a id="b09-0091"></a>

Motion scale. Decided: A, one motion scale.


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

<a id="b09-0109"></a>

Compact density. Decided: A, targets stay 44; only spacing tightens.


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

<a id="b15-0054"></a>

**3. One job, one part, one name.**

<a id="b15-0055"></a>

- A thing is built once, used everywhere, and called the same everywhere: in the app, in Settings and in the specs.

<a id="b15-0056"></a>

- One name per option. The same words for beginners and experts.

<a id="b15-0057"></a>

- No duplicates: one way to reach each thing. For example, view-switch boxes that repeated the tab bar were removed, and so was a drawn graph that the real graph already covered.

<a id="b15-0058"></a>

- Labels are names only, with no small type words after them (like "app", "sketch", "clean"): "I like the clean UI".

<a id="b15-0059"></a>

- A new look applies everywhere at once, not in one place only.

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

<a id="b15-0288"></a>

**Parts (drawing kit)**

<a id="b15-0289"></a>

| Part | Chosen or liked |
| --- | --- |
| Title | icon on a big paint dot beside the title (loved); full paint behind the title; no thin one-line highlight |
| Boxes | ink box, pencil box (loved), colour outline (dashboards), container with a tab, pencil sticky note |
| Icons | Lucide, one meaning each; on a watercolour dot, pencil dot, or clean outline tile (dashboards); big drawn icon with paint; no pen or hand in pictures |
| Dividers, numbers | paint kit and pencil kit |
| Tags | handwritten; the database uses clear labels: icon + "Study page", coloured dot + "Active" |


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

<a id="b15-0336"></a>

**Quick fonts:** Easy to read (Atkinson Hyperlegible, the default), Classic (Literata), Handwritten (Patrick Hand).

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

<a id="b15-0393"></a>

The whole UI: layouts, components, wireframes and mock-ups.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › The frame</sub>

<a id="b15-0394"></a>

#### The frame

<a id="b15-0395"></a>

**Side rail**

<a id="b15-0396"></a>

- Order: logo, then the main spaces, then Day/Night, then the gear.

<a id="b15-0397"></a>

- 56 wide, with 44 buttons.

<a id="b15-0398"></a>

- The active space gets a soft fill and a 3 px edge bar.

<a id="b15-0399"></a>

- Badges show counts ("17 due").

<a id="b15-0400"></a>

- Spaces can be hidden, except the main one.

<a id="b15-0401"></a>

- The gear opens one menu, the same everywhere.

<a id="b15-0402"></a>

- On phones the rail becomes a bottom tab bar, with "More" holding the gear menu.

<a id="b15-0403"></a>

**Top bar**

<a id="b15-0404"></a>

- 52 high, flat.

<a id="b15-0405"></a>

- Left to right: side bar toggle, panel toggle, breadcrumbs, "Saved", Search (Ctrl K), at most 3 screen actions with "Done" last.

<a id="b15-0406"></a>

- Undo and Redo per device: on the iPad, Undo and Redo both sit on the tool bar; on the iPhone, Undo sits on the tool row and Redo waits in ⋯ (it can be added to the row with Customise bar…); the PC has no buttons, only the keys (Ctrl+Z Undo; Ctrl+Shift+Z or Ctrl+Y Redo).

<a id="b15-0407"></a>

- A screen's own title and tabs sit in the content, never in the top bar.

<a id="b15-0410"></a>

**Side bar and left panel**

<a id="b15-0411"></a>

- The side bar lists what the space holds; the panel shows what is open, with tabs (for example Pages, Outline, Resources).

<a id="b15-0412"></a>

- Docked on wide screens, drawers on phones. On an upright iPad the side bar slides over the page.

<a id="b15-0413"></a>

- The current item is highlighted and centred.

<a id="b15-0414"></a>

- Hold and drag to reorder, with Undo.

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

<a id="b15-0430"></a>

**The final side bar (loved)**

<a id="b15-0431"></a>

&#91;image: Screen: Side bar, final\]

<a id="b15-0432"></a>

Final side bar: loved.

<a id="b15-0433"></a>

&#91;image: Screen: Side bar, groups at the bottom and gear menu\]

<a id="b15-0434"></a>

Groups at the bottom and the gear menu: loved.

<a id="b15-0435"></a>

&#91;image: Screen: Side bar, Projects open\]

<a id="b15-0436"></a>

Projects open: loved.

<a id="b15-0437"></a>

&#91;image: Screen: Side bar, areas\]

<a id="b15-0438"></a>

Side bar, areas.

<a id="b15-0439"></a>

**Scrolling**

<a id="b15-0440"></a>

- The page itself never scrolls; only the inner areas do.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Bars</sub>

<a id="b15-0441"></a>

#### Bars

<a id="b15-0442"></a>

**Five names, used everywhere**

<a id="b15-0443"></a>

- Tool bar, Action bar, Selection bar, Hold menu, Mini circle bar (a bar folded into a small circle). ("Pickers" are now called Selection bar.)

<a id="b15-0444"></a>

- The same tool never appears in two bars; the second bar holds only what the first does not.

<a id="b15-0445"></a>

- "Every change must be applied everywhere the thing is used."

<a id="b15-0450"></a>

**Tool bar ("organised like GoodNotes")**

<a id="b15-0451"></a>

- Tools: Undo and Redo first, at the far left (on the iPhone, Undo here and Redo in ⋯), then Text, Pen, Eraser, Shapes, Lasso, Insert, then ⋯ (with ▾, ending in "Customise bar…") and Minimise.

<a id="b15-0452"></a>

- Backspace and New line sit side by side (hold New line for Heading, Checklist, Divider).

<a id="b15-0453"></a>

- Hold and slide picks a tool.

<a id="b15-0454"></a>

- Tap a tool: it becomes active (accent tint) and its row appears below. Tap again: its card opens. One card at a time; taps inside a card never reach the page; the text selection is kept.

<a id="b15-0455"></a>

- Tool row: 44 px chips on one line, never scrolling sideways; names fold first, then into "⋯ n". Order: options, Favourites, a hairline, "+" and "☰".

<a id="b15-0456"></a>

- Tool options read in this order: type ▾, then size, then colour, then feel. Only 3 or 4 colours show; the rest sit under ▾.

<a id="b15-0457"></a>

- Colour is shown as a dot with no name; size is shown visually, not as a word like "medium".

<a id="b15-0458"></a>

- Pen: Type ▾ (six tiles with a sample stroke: Fountain, Ballpoint, Brush, Pencil, Marker, Highlighter), Size ▾ (three dots), Colour ▾ (six swatches; Pro adds your own), Feel ▾, Favourites.

<a id="b15-0459"></a>

- Text: Box ▾, Format ▾ (tabs Text, Style, Paragraph; active styles show "on"), B, I, Favourites.

<a id="b15-0460"></a>

- Insert card: Picture, Table, Shape, Camera, Callout, Card. Pro adds File, Audio, Write pad, Handwriting, Tape, Magnifier, Ruler, page links, database, mind map, templates.

<a id="b15-0461"></a>

- Favourites on every tab: "+" adds (tool, setup, preview, name); "☰" organises (live preview, drag, move to start or end, remove with Undo, reset). Favourites are capped at about 5 so the row stays calm.

<a id="b15-0462"></a>

- "All tools" is grouped by task and searchable. Icon-only tools get a long-press tooltip and a "What is this?" line.

<a id="b15-0463"></a>

- "Back to (tool)" chip (Professional): shows the last tool's icon; one tap swaps back.

<a id="b15-0464"></a>

- The ⋯ menu pattern: a top row of icon tiles with labels, then folded ▾ groups, all folded when it opens. Items already on the bar are left out.

<a id="b15-0465"></a>

- Every tool icon shows clearly what it does, with even proportions; no two icons look alike (learn from GoodNotes, Notability, OneNote and Apple Notes). A sticky-note button looks like a sticky note.

<a id="b15-0466"></a>

- Controls keep enough distance from the typing cursor and from each other (for example the scroll arrow apart from Backspace), so nothing is pressed by mistake.

<a id="b15-0467"></a>

- Wherever a row has more items than fit, a tiny scroll indicator shows it, the same everywhere: "it takes very little to no space and it's really pretty".

<a id="b15-0470"></a>

**Editing and layouts of the tool bar**

<a id="b15-0471"></a>

- Edit it on the bar itself: touch and hold, drag, Done. Core tools are locked; removed tools wait in a "More tools" tray.

<a id="b15-0472"></a>

- The tool bar has a Customise option to choose and order tools; the old app's tools (lasso, text, pen, eraser and the rest) come to it.

<a id="b15-0473"></a>

- While dragging a bar, faint drop zones show where it will land.

<a id="b15-0474"></a>

- Layouts (Pro): Beginner, Professional, up to 3 of your own, per device, reset.

<a id="b15-0475"></a>

&#91;image: Feature picture: Tool bar you can edit\]

<a id="b15-0476"></a>

Tool bar you can edit.

<a id="b15-0477"></a>

**Tool bar while writing**

<a id="b15-0478"></a>

- Only one of our keyboard bars at a time.

<a id="b15-0479"></a>

- "Hide tool bar while writing": the tool bar can hide itself and leave a small "Show toolbar" pill.

<a id="b15-0480"></a>

- The floating format bar keeps its size and place.

<a id="b15-0481"></a>

- Dark mode draws the default black pen as light ink.

<a id="b15-0482"></a>

- On the iPhone the tool bar starts folded as a small circle in a bottom corner, above Obsidian's own mobile toolbar. A tap opens it; scrolling, a tap on the page or » folds it again. Why: no Pencil on the iPhone, mostly keyboard typing. iPad and PC are unchanged.

<a id="b15-0483"></a>

**Folding into a circle (iPhone)**

<a id="b15-0484"></a>

"Should just scroll away ... into a circle kind of thing" in a corner, and open again when needed. Why: on the iPhone there is no Pencil and most work is typing; the bar is mainly for the iPad.

<a id="b15-0485"></a>

- Folded at the start: the Mini circle bar, a small round button showing the icon of the active tool (the pen at first), in the bottom right corner, just above Obsidian's own mobile bar.

<a id="b15-0486"></a>

- Folded, the page gets the top space back, so more lines show while you type.

<a id="b15-0487"></a>

- The circle moves up and down with the keyboard and never covers the text you type.

<a id="b15-0488"></a>

- Obsidian's own bar above the keyboard, and the keyboard, do not change.

<a id="b15-0489"></a>

- Holding the circle moves it; it needs no grip. A tap on the circle opens the same two-row bar as the approved iPhone look, in its place at the top; the page moves down and the circle hides.

<a id="b15-0490"></a>

- Undo is on the tool row, one tap; Redo waits in ⋯ with the other extra tools, and can be added to the row with Customise bar…

<a id="b15-0491"></a>

- » folds the bar back into the circle. Scrolling the page or tapping the text also folds it; you never need to close it by hand.

<a id="b15-0492"></a>

- Folded or open is saved on each device, not synced.

<a id="b15-0493"></a>

- iPad keeps the full bar (made for the iPad and the Pencil); the PC does not change.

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

<a id="b15-0499"></a>

Step 2, the bar open.

<a id="b15-0500"></a>

&#91;image: Picture: step 3, scroll or tap the page and the bar folds\]

<a id="b15-0501"></a>

Step 3, the bar folds by itself.

<a id="b15-0504"></a>

**Floating tool bar: one rulebook for both apps**

<a id="b15-0505"></a>

One set of floating tool bar rules for both the Learning Notes app and the Obsidian plugin:

<a id="b15-0506"></a>

| Topic | Where the rules are |
| --- | --- |
| 1. Folding into a circle (iPhone) | Folding into a circle (iPhone), above |
| 2. Pin icon (pinned and unpinned) | Moving, docking and pinning a bar |
| 3. Six-dot grip | Moving, docking and pinning a bar |
| 4. Docking on four sides, and the gaps near the frame borders | Moving, docking and pinning a bar |
| 5. Where a bar rests after drag and drop | Moving, docking and pinning a bar; Action bar |

<a id="b15-0507"></a>

**Action bar (one bar for any selection)**

<a id="b15-0508"></a>

- No fixed place: it floats near the selection and never covers it (tries below, above, right, left). It never goes over the words or past the page.

<a id="b15-0509"></a>

- Starts with ⠿ and the pin (empty = floating, filled = pinned; no ✕). A pin keeps it in place; the grip drags and docks it on four sides, per device. It ends with », which folds it into the Mini circle bar, a small circle (like the iPhone tool bar); a tap on the circle opens it again, and holding the circle moves it (it needs no grip). The pin and the fold are separate: pinned with nothing selected, the bar stays open in its place until you press ».

<a id="b15-0510"></a>

- Caret or words: B/I ▾, Colour, Size, Font, Highlight, Cut, Copy, Paste ▾, Delete, ⋯ (Make card, Add to summary, Revise mark, Customise bar…; words add Link).

<a id="b15-0511"></a>

- Box: Edit text, B/I ▾, Colour, Size, Font, Align ▾, List ▾, Box style, then the same ending. Picture: the ending only.

<a id="b15-0512"></a>

- Paste ▾ remembers the last format per notebook; one press pastes.

<a id="b15-0513"></a>

- Look: Size shows the number + ▾; Font shows "Aa" + ▾; Colour is a filled circle + ▾ ("never a letter with a line"); Box style is a rounded square with a colour drop; every list button has ▾; Paste is one split button; Delete is the only red.

<a id="b15-0514"></a>

- "Keeps Cut, Copy, Paste and Delete where my hand expects them, and stays put when I pin it." Nothing moves.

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

<a id="b15-0521"></a>

**Moving, docking and pinning a bar**

<a id="b15-0522"></a>

- A bar's room is the page column inside the app frame, less any panel lying over it. It never sits over the rail, the side bar or the top bar.

<a id="b15-0523"></a>

- The page column keeps a small gap near each of its four borders: top, left, right and bottom. These are the dock zones. While you drag, they show as faint labelled strips (TOP, LEFT, RIGHT, BOTTOM).

<a id="b15-0524"></a>

- Drag by the six-dot grip ⠿ (44 px hit area). A tap on the grip (the finger moves under 8 px) moves nothing.

<a id="b15-0525"></a>

- Dropped within 24 px of an edge, the bar docks there. By finger, the left and right zones reach 96 px from the edge and top and bottom 64 px, because the iPad takes the very edge. A touch the system cancels inside a zone still docks.

<a id="b15-0526"></a>

- Docked left or right, the bar stands upright in the gap beside the page; docked top or bottom, it lies flat. It rests in its own gap over the page; the page does not move.

<a id="b15-0527"></a>

- Dragged along a docked edge, it slides along that edge. Dropped half off the screen, it settles back fully inside.

<a id="b15-0528"></a>

- The pin: empty = floating, filled = pinned. Pinned or docked, the bar stays on every page and after a restart, stored on the device. Pinned, it joins the frame: nothing covers it.

<a id="b15-0529"></a>

- Unpinned, it floats at the first free of the five places (below, above, upright right, upright left, under the Tool bar).

<a id="b15-0530"></a>

- When a panel opens over the page, a docked bar re-docks to the new edges at once. A pinned bar with no room left folds (the pin is kept) and comes back when the panel closes.

<a id="b15-0531"></a>

- Pinned with nothing selected, it stays open in its place. » folds it into a small circle; a tap on the circle opens it again.

<a id="b15-0532"></a>

- A press on the bar never reaches the page: no caret move, no typing, no ink behind. While the grip is held, and for 450 ms after, the page takes no touch.

<a id="b15-0533"></a>

- A floating bar is at most 760 px wide, starts centred just above the bottom edge, and keeps its place as a share of the room it has.

<a id="b15-0534"></a>

- Minimised bars become chips on the right edge, starting 64 px below the top bar, stacked 8 px apart.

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

<a id="b15-0540"></a>

Docked at the bottom.

<a id="b15-0541"></a>

&#91;image: Screenshot: pinned bar with nothing selected\]

<a id="b15-0542"></a>

Pinned, with nothing selected (older look with ⋯ and ✕; now the pinned bar stays open, and » folds it into a circle).

<a id="b15-0543"></a>

**Customise bar…**

<a id="b15-0544"></a>

- The last row of ⋯, on every bar; it opens on the kind of selection you are in.

<a id="b15-0545"></a>

- Presets (Edit, Study, or your own), one set of buttons for each kind of selection, and a live preview.

<a id="b15-0546"></a>

- Drag ≡ to reorder; − sends a button under ⋯; + brings it back onto the bar; Reset puts the standard back.

<a id="b15-0547"></a>

- ✓ saves and closes; ✕ closes and keeps the old set. Sets are stored on the device.

<a id="b15-0548"></a>

- Nothing can be lost: every button is on the bar or under ⋯. The Mini circle bar has its own tab here too, so it can be customised like every other bar.

<a id="b15-0549"></a>

- Mini circle bar: it shows the icon of the tool that is active right now. Its tab in Customise bar… lets each person add the few tools they always use (for example two or three) to reach them from the circle, or grow it into a complete tool bar. It offers the same customising as the tool bar; only because it is small does it start with one tool by default.

<a id="b15-0550"></a>

**Hold menu (right-click or long-press)**

<a id="b15-0551"></a>

- A small row at the press point.

<a id="b15-0552"></a>

- Beginner: Cut, Copy, Paste ▾, Delete, ⋯.

<a id="b15-0553"></a>

- Full: Paste ▾, Copy, Cut, Duplicate, Turn into ▾, Colour ▾, Add to favourites, Comment, Delete.

<a id="b15-0554"></a>

- ⋯ opens a command list in place.

<a id="b15-0555"></a>

- Works on rows too (pages, notebooks, tasks).

<a id="b15-0556"></a>

- Never covers selection handles.

<a id="b15-0557"></a>

- Right-click always opens it, also on a misspelled word.

<a id="b15-0558"></a>

**Selection bars**

<a id="b15-0559"></a>

- Colour: one click applies and closes; an accent ring marks the chosen one.

<a id="b15-0560"></a>

- Font: three quick fonts, each in its own face, plus "More fonts…"; ✓ on the current one.

<a id="b15-0561"></a>

- Size: slider, −, number, + with a live sample; one Undo per drag.

<a id="b15-0562"></a>

&#91;image: Reference: our approved selection bar with presets\]

<a id="b15-0563"></a>

Our own approved picture: a selection bar with presets.

<a id="b15-0564"></a>

**Floating bars**

<a id="b15-0565"></a>

- Bottom centre, always with a minimise button.

<a id="b15-0566"></a>

- The minimise button is big and easy to see; a gentle reminder highlight can show where it is.

<a id="b15-0567"></a>

- Minimised bars become an accent chip on the right edge, with an icon and a label.

<a id="b15-0568"></a>

- Content keeps 84 px clear at the bottom.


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

<a id="b15-0588"></a>

&#91;image: Reference: More first and dots last, or one control\]

<a id="b15-0589"></a>

More and the three dots. Decided: B plus an arrow, one control, last ("cleaner like this").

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

<a id="b15-0603"></a>

**Page ⋯ sheet**

<a id="b15-0604"></a>

- Beginner: 8 items (Rename, Move, Duplicate, Export, History, Lock, Delete, Reading mode).

<a id="b15-0605"></a>

- Pro: groups Page, View, Share, Protect, Tools; up to 5 pinned tiles on top.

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

<a id="b15-0615"></a>

&#91;image: Screen: Home, where this comes from pop-up\]

<a id="b15-0616"></a>

The "Where this comes from" pop-up: loved.

<a id="b15-0617"></a>

&#91;image: Screen: Database, columns pop-over\]

<a id="b15-0618"></a>

Study columns and the Columns switches: loved.

<a id="b15-0619"></a>

**"/" command list (writing menu)**

<a id="b15-0620"></a>

- Beginner: about 12 items (Basic, Study, Insert) plus "Show all" (Basic, Lists, Study, Media, Data, Page).

<a id="b15-0621"></a>

- Filter by name, recent 3, favourites, "Arrange this menu", "My blocks".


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

<a id="b15-0631"></a>

&#91;image: Reference: toast as a pill at the bottom centre or a box at the bottom right\]

<a id="b15-0632"></a>

Toasts. Decided: a pill, but at the bottom right on every device, with ✕ and Undo.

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

<a id="b15-0651"></a>

&#91;image: Reference: tool bar height 64 or 52\]

<a id="b15-0652"></a>

Tool bar height: 64.

<a id="b15-0653"></a>

&#91;image: Reference: More sheet width 440 or 376\]

<a id="b15-0654"></a>

Sheet width: 376 ("the smaller the better here").


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Customising: one pattern everywhere</sub>

<a id="b15-0655"></a>

#### Customising: one pattern everywhere

<a id="b15-0656"></a>

Tap the thing, a ✎ or ⋯ appears, a 376 px card opens beside it, the card changes only that thing, one Undo. Used by boxes, pages, dashboard blocks, bars, views and Home.

<a id="b15-0657"></a>

&#91;image: Reference: our approved selection bar with presets\]

<a id="b15-0658"></a>

Our own approved picture: a selection bar with presets.

<a id="b15-0659"></a>

&#91;image: Reference: GoodNotes style presets\]

<a id="b15-0660"></a>

GoodNotes style presets: the calm Beginner model.

<a id="b15-0661"></a>

&#91;image: Reference: GoodNotes advanced style options\]

<a id="b15-0662"></a>

GoodNotes advanced style: everything one tap deeper.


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

<a id="b15-0670"></a>

- iPhone keeps Obsidian's own way of working (its toolbar and gestures); the look comes inside that, as close to PC and iPad as it allows.

<a id="b15-0671"></a>

- Inside that, our own tool bar folds into the Mini circle bar on the iPhone; Obsidian's own parts (shown dashed grey in the picture below) do not change.

<a id="b15-0672"></a>

- Never replace Obsidian's file explorer, editor, Sync or plugin behaviour; such a case goes to me first.

<a id="b15-0673"></a>

- In Obsidian there is no Level: it is always the Professional screen.

<a id="b15-0674"></a>

- Test order: PC, then iPad, then iPhone. Edge cases: fast taps, Pencil versus finger, offline, reload, app switch, small screen, big notebook.

<a id="b15-0675"></a>

&#91;image: Picture: the fold in three steps, folded, bar open, folded again\]

<a id="b15-0676"></a>

iPhone in Obsidian: our bar folds and opens; dashed grey marks Obsidian's own parts, which stay as they are.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Tools and menus</sub>

<a id="b15-0677"></a>

#### Tools and menus

<a id="b15-0678"></a>

The tool bar, Action bar, Hold menu, selection bars, pop-ups, Page ⋯ sheet and "/" list have their rules under Bars and under More, sheets, dialogs and menus. This heading holds the rest.

<a id="b15-0679"></a>

- Distinct icons for Pen, Pencil, Marker and Highlighter.

<a id="b15-0680"></a>

**Writing menus**

<a id="b15-0681"></a>

- Block handle "+" and ⠿ (28 px inside a 44 target): Delete, Duplicate, Turn into ▾, Move up or down; hold 0.3 s to drag with a drop line.

<a id="b15-0682"></a>

- Paste keeps the look of what you copied, with no question; Paste ▾ offers Keep original, Plain text, As text box, As table, As quote, Link or Embed, Clean up with AI.

<a id="b15-0683"></a>

- New-page card: Blank, default template, More templates…, paper style, "Always start with…".

<a id="b15-0684"></a>

**Search everything:** one search (Ctrl K) over pages, tools and settings; each row shows the icon, name, where it lives, shortcut and "Pin to bar"; recent, favourites and recommended when empty; "N results" live. The command palette: 640 wide, a 56 px input, 44 px rows, shortcut hints in the footer, a dimmed backdrop. "Nothing is hard to find."

<a id="b15-0685"></a>

**Device modes:** Computer, Touch and Pencil presets (bar place, button size, hover tips, shortcut hints); auto switch with Undo; Touch and Pencil never under 44; no jump between modes.

<a id="b15-0686"></a>

**Help and tips:** tips after 450 ms (keyboard only after Tab), an ⓘ on touch; meaning plus an example in 130 characters or fewer; help lines under harder features; "Show help" switch, and the layout does not move when it is off.

<a id="b15-0687"></a>

**Keyboard shortcuts:** Alt+N new page, Alt+Shift+N sub-page, Alt+R review, Alt+T today's journal, Ctrl+K search, Ctrl+Shift+K features, Ctrl+\\ hide menu, Ctrl+Shift+V plain paste, "/" block menu, Esc closes, double-click renames; in review Space or Enter and 1 to 4; ⌘ and ⌥ shown on Apple devices.

<a id="b15-0688"></a>

**Databases and calendar** (one of my three daily tools)

<a id="b15-0689"></a>

- Views: Table, Board, Calendar, Gallery, List and Dashboard. Deleting a view is soft and can be undone; the last view of a database cannot be deleted.

<a id="b15-0690"></a>

- Scrolling inside a database never selects rows; a tap selects; only a hold (300 ms, with grow feedback) starts a drag.

<a id="b15-0691"></a>

- The database header wraps to "⋯ more" on narrow widths and never scrolls sideways; on a phone, a wide table scrolls sideways only inside its own frame, never the page.

<a id="b15-0692"></a>

- Calendar: a finger holds a chip 0.35 s to drag; the Pencil drags at once; multi-day rows use an End date column; the Year view's dot gets stronger with more rows, with no numbers, to stay calm; Pencil users get ◀▶ buttons as well as the swipe.

<a id="b15-0693"></a>

- Dashboards: weeks start on Monday, months on the 1st; deleting a chart never touches the data.

<a id="b15-0694"></a>

- A broken import row is listed for checking, never silently dropped.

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


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › What the products already have</sub>

<a id="b15-0721"></a>

#### What the products already have

<a id="b15-0722"></a>

A redesign only re-skins these; nothing is dropped or invented.

<a id="b15-0723"></a>

- **Vault plugin:** rail (Home, Library, Notebooks, Review, Projects, Assistant, AI, theme toggle, trash); Home dashboards (reviews per day, cards by state, streak, continue reading, projects, notebooks, open tasks, board, maps, recently changed; cockpit with today's tasks, due cards, habits); notebook front page (continue reading, review this notebook, chapters table, progress, maps and drawings, cover picture); study tabs (Dashboard, Summary, Mind map, Notes, Database, Review); review session and stats; calendar month view; Library with PDF highlights; study timer; favourites; clickable sketch maps.

<a id="b15-0724"></a>

- **Learning Notes app:** rail and phone tab bar; side bar (Today, Search, Review, Quick access, notebook tree, Tags, Templates, Saved searches); Home with arrangeable cards (Top 3, task matrix, time blocks, focus timer, routines, briefing, cards due, day record, evening review, daily highlight, streaks, heatmaps); notebook overview; database views (Table, Board, Calendar, Gallery, List); Library and reader; Review (Again, Hard, Good, Easy); search with Ctrl K; Settings v5; Journal; Templates.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › The customisation screen</sub>

<a id="b15-0725"></a>

#### The customisation screen

<a id="b15-0726"></a>

Principle 11 in practice.

<a id="b15-0727"></a>

- **First launch:** one question ("How well do you know this app?": New, Used a little, Experienced) plus 4 starter cards with pictures. Starters only set starting values and never hide anything. The level (Beginner or Professional) is a starter, never a filter.

<a id="b15-0728"></a>

- **Groups:** about 6 short groups, each with a grey value line. Common rows first, then one "Advanced" row with a count.

<a id="b15-0729"></a>

- **Feature switches:** inside their own group, with "Turn on all in this group".

<a id="b15-0730"></a>

- **"Show all settings":** opens every Advanced row without turning anything on.

<a id="b15-0731"></a>

- **Search:** one search finds settings, tools and switches; act on a result in place; when opened, the result gets a short hand-drawn ink outline (like side bar C) that fades after about a second. Glow only on themes where it fits, such as the galaxy graph at night.

<a id="b15-0732"></a>

- **Reset:** by row, group or everything, always with Undo; notes never touched.

<a id="b15-0733"></a>

- **Pictures:** only on rows that change the look; wide screens get a big live preview.

<a id="b15-0734"></a>

- **Per device:** some settings say "This device" and stay there; the rest follow you.

<a id="b15-0735"></a>

- **Rare tools:** test tools stay in Advanced, found by search.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Tabs</sub>

<a id="b15-0736"></a>

#### Tabs

<a id="b15-0737"></a>

Six by default, Summary first; "Edit tabs…" per notebook (hide, reorder, rename).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Screen looks and patterns</sub>

<a id="b15-0738"></a>

#### Screen looks and patterns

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

<a id="b15-0740"></a>

- Views (Board, Week planner) are view types, like Notion's, not separate pages.

<a id="b15-0741"></a>

- Streaks are plain "7 days", never a flame or badge. No money cards for now.

<a id="b15-0742"></a>

- AI label: "Made with your AI · Keep as mine · Remove"; no dotted outline.

<a id="b15-0743"></a>

- No picture, no build: every new screen part is drawn and approved before it is built.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Comments</sub>

<a id="b15-0759"></a>

#### Comments

<a id="b15-0760"></a>

Comments work like Notion and Claude artifact comments.

<a id="b15-0761"></a>

- No hover icon in the margin on lines without a comment; a Comment button sits in our tool bar instead. Lines with a comment show a small bubble with the count.

<a id="b15-0762"></a>

- After tapping Comment, the block nearest the mouse, finger or Pencil is outlined; a tap picks it and the thread lives on that block.

<a id="b15-0763"></a>

- The thread card sits in the right margin with the author picture, name and date; the commented text gets a soft highlight. The "Add a comment…" box has an attachment option and no @mention. Hover actions: Resolve (tick) and "⋯" with Edit, Copy link, Delete, Mark as unread. An attached picture shows as a 200 pt thumbnail, full size on tap.

<a id="b15-0764"></a>

- On a board card the comment count is a tappable chip with a speech-bubble icon.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Boards</sub>

<a id="b15-0765"></a>

#### Boards

<a id="b15-0766"></a>

- Cards snap into slots like a Kanban board, never overlapping; the order inside a lane is the build order.

<a id="b15-0767"></a>

- A drag never opens the card, on any device; a click without a move opens it. On touch, the first tap selects (so dragging works) and a second tap or a small Open button opens. The Open button stays 44 px at any zoom.

<a id="b15-0768"></a>

- A moved card shows a "Moving" chip with Undo. If there is a problem, the card keeps its new place with a "Check this" chip and buttons Use my fix, Keep my move, Let's talk.

<a id="b15-0769"></a>

- View switches (Board, Mind map, Flow) live in the tab bar outside the canvas, so they stay 44 px when the map is zoomed out.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Overview and control pages</sub>

<a id="b15-0770"></a>

#### Overview and control pages

<a id="b15-0771"></a>

- **Look:** Miro look, Jira structure. Views as tabs (overview, graph, mind map, flow, Kanban) plus a Home tab of tiles from which every part opens. Each view has a scope picker (whole project or one part).

<a id="b15-0772"></a>

- **Order on the page:** a summary on top, then fixed sections, like Apple Health. On top: status, what needs me, one number per question. A tracker is a ring, one sentence and its steps, with detail folded. Warnings suggest one step and wait for my tap.

<a id="b15-0773"></a>

- **Depth switch:** One line | Visual (default) | Status | In depth.

<a id="b15-0774"></a>

- **Filters:** one grouped filter control (phone and iPad friendly); a chip beside "Whole project" names the current part and applies its filters in one tap; one tick opens every detail.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Screens in detail</sub>

<a id="b15-0775"></a>

#### Screens in detail

<a id="b15-0776"></a>

- **Home:** a paint-dot house, "Good evening, Priyanshu" and a one-line summary at the top. Top 3 shows "1 of 3"; a tap ticks and the item stays, only ✕ removes it; a fourth is refused, never swapped; yesterday's three show with ✓ or ✕. Home is a dashboard I can build myself (add, remove, drag sections and tabs, such as a "Morning" tab), and learning progress can use my own weights per activity.

<a id="b15-0777"></a>

- **Projects:** view tabs Classic · Ongoing · Kanban · Gantt (greyed, "later") · Archived · + View, then Search, Filter and Sort; no Costs tab. Archived cards show faded covers, the date they were archived and a Bring back button.

<a id="b15-0778"></a>

- **Notebook covers:** pick a print (Mountain road, Wave, Rice terraces, Night garden, Plain paper) or my own file.

<a id="b15-0779"></a>

- **Calendar:** no unlabelled colour dots; on the iPad, wider cells and no time stamps (the PC keeps them).

<a id="b15-0780"></a>

- **Review:** works one-handed on the phone, with the answer bar in the thumb zone; the next 7 days shown as a hand-ruled table with pencil-hatched bars (only on this page).

<a id="b15-0781"></a>

- **Reading:** a progress chip such as "42 % · about 5 min left", resume where I stopped, bookmarks as ribbons in the margin.

<a id="b15-0782"></a>

- **Bin:** Restore and Delete forever are visible buttons, never hover-only; rows say "Deleted 3 days ago".

<a id="b15-0783"></a>

- **Reader lock:** a calm popover, clear icon states and a small shake when a tap is ignored; one mode where nothing responds (a page left on display).

<a id="b15-0784"></a>

- **Vault map pages:** each opens with a cover picture, a hero card with a one-line purpose, a nav row of links, then stat tiles and side-by-side columns. Home starts with "My three doors" and a clickable mind map of the second brain.

<a id="b15-0785"></a>

- **iPhone:** the page tab row gets an arrow and a small scroll bar so every tab can be reached; the old app's tools (lasso, text, pen, eraser and the rest) come to the tool bar. The phone top bar row keeps 44 px buttons and is built for screens 390 px wide or wider; the divider stays; nothing shrinks below 44.

<a id="b15-0786"></a>

- **iPad upright:** the side bar slides over the page. Enter opens the first search result. Starters are Simple, Everything on and Classic look; the gear menu keeps a Starter row.

<a id="b15-0787"></a>

- **Approved Settings and frame pictures:** search window; states sheet with the Arrange window; starters; Changed by me and Reset everything; gear menu; pin chooser, device tag, build line, Undo row; new-features list; iPad upright drawer.

<a id="b15-0788"></a>

- **Editing is restyled, not rebuilt:** Obsidian still edits; its slash menu, \[\[ links and # tags stay untouched.

<a id="b15-0789"></a>

- **Maps one click away:** a notebook's first click is its dashboard with its sub-pages; projects are dashboards fed by their notebooks.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Boxes, notes and small details</sub>

<a id="b15-0790"></a>

#### Boxes, notes and small details

<a id="b15-0791"></a>

- **Text box handles:** a bigger, clearer grab tab (≡) on top of the box, like Notability. Handles are easy with the Pencil: 44 pt hit area or more, grow when grabbed, live resize, never switching to ink mid-drag.

<a id="b15-0792"></a>

- **Moving a text box:** the ≡ grab tab is the only way to drag; hold it about 0.1 s and the box lifts with the same satisfying drop feel as cards (wiggle, glide, small squeeze, wood tap), but a smaller lift of 1.05 so the writing is not disturbed.

<a id="b15-0793"></a>

- **Sticky notes in the reader:** a new one opens for editing; a tap shows a read view like real paper (tilted −0.6°, one rounder corner, only ✕ and ✏️); a long-press of 0.4 s lifts it to move anywhere on the page.

<a id="b15-0794"></a>

- **Reader padlock:** modes Everything works, Reading mode, View only (and Frozen for Professional); hold 1.5 s with a filling ring to unlock; in View only, a tap on a tool gives a small shake and a message; the text says it is a comfort lock, not security.

<a id="b15-0795"></a>

- **Text style extras:** a Title style (the biggest heading, centred), justify and a toggle list.

<a id="b15-0796"></a>

- **Zoom pill:** pinch zoom shows the zoom % in a small pill for 2 seconds.

<a id="b15-0797"></a>

- **Recording chip:** one recording at a time app-wide, shown as a red chip "Recording 0:12 · Stop".

<a id="b15-0798"></a>

- **Pictures from the web** never load by themselves: a "Load picture" card shows the site name; Professional can choose "Always load from this site".

<a id="b15-0799"></a>

- **AI changes waiting for me:** an Inbox shows why each one waits, with Show changes (new words in green, old words struck through), Accept and Reject.

<a id="b15-0800"></a>

- **Settings previews and tours:** settings show visual previews; the guided tour can be replayed from Help, and more tours download on demand.

<a id="b15-0801"></a>

- **Updates:** a full-screen update is forced only when needed (a storage change or data fix), with a 5-second countdown; other updates stay optional with a small pill.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › From my mock-up comments</sub>

<a id="b15-0802"></a>

#### From my mock-up comments

<a id="b15-0803"></a>

**Holding, dragging and spacing**

<a id="b15-0804"></a>

- A hold (with the small movement that happens naturally) opens a thing's options; only a deliberate drag moves it. Moving things like sticky notes needs a longer hold, so nothing moves by mistake.

<a id="b15-0805"></a>

- While dragging, the other items slide away live to show where the drop will land, with both a drop line and a see-through copy of the item; ▲▼ arrows give a second way to move items up and down.

<a id="b15-0806"></a>

- In layout editing, only the boxes move; text inside is never selected.

<a id="b15-0807"></a>

- A grab bar (≡) is only for dragging; a ⋯ right next to it holds the extra options.

<a id="b15-0808"></a>

**Bars and tools**

<a id="b15-0809"></a>

- Every icon must show clearly what its tool does, with even proportions; no two icons may look alike (learn from GoodNotes, Notability, OneNote and Apple Notes); a sticky-note button should look like a sticky note.

<a id="b15-0810"></a>

- The minimise button of a bar must be big and easy to see; a gentle reminder highlight can show where it is.

<a id="b15-0811"></a>

- Link has Unlink beside it; a box can be locked from its bar; box style replaces a row of dotted toggles. On the phone's edit bar: text size, highlight and bold, with the rest in ⋯.

<a id="b15-0812"></a>

**Previews and settings**

<a id="b15-0813"></a>

- A preview must change for every setting, look exactly like the app, never be blurry and never cover what it previews.

<a id="b15-0814"></a>

- One setting page with a picker for which item (for example which notebook) is being changed, instead of a separate page per item.

<a id="b15-0815"></a>

- Names describe the thing, not a code: voices are listed by kind (male or female, high or low pitch), with favourites pinned at the top.

<a id="b15-0816"></a>

- Hover shows a tool's name; holding shows a one-line description; a setting turns this on or off; new users see the hint and the name by default.

<a id="b15-0817"></a>

- AI: a "Claude ▾" picker for the model, Auto by default, an effort level, and the cost always visible.

<a id="b15-0818"></a>

**Panels, reader and pages**

<a id="b15-0819"></a>

- Panels never open by themselves; they open only when I tap.

<a id="b15-0820"></a>

- A notebook's side panel has a Pages tab that works like Acrobat (reorder, add, delete pages), an Outline centred on where I am, and tabs I can add or remove with +.

<a id="b15-0821"></a>

- The reader turns pages by tapping near the left or right edge, with a smooth page animation like Kindle; its side tabs default to Outline, Pages, then Annotations.

<a id="b15-0822"></a>

- A book's info card keeps the shape of a book (squarish), not a wide strip.

<a id="b15-0823"></a>

- On a paper page, if a table or object runs past the page, the app offers to turn it into an endless-scroll page.

<a id="b15-0824"></a>

- Home timeline: a slider sets how long a block is (10 minutes to 10 hours).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › From my chats</sub>

<a id="b15-0825"></a>

#### From my chats

<a id="b15-0826"></a>

Design wishes I only said in chat.

<a id="b15-0827"></a>

**Reading and study pages**

<a id="b15-0828"></a>

- I prefer dark mode, and I read on the iPad in portrait, like a book.

<a id="b15-0829"></a>

- Study notes should be visual and interactive (diagrams, icons, flowcharts, pen drawings, colour) but never hard on the eyes; use a font made for long reading.

<a id="b15-0830"></a>

- Order of study material: mind map first (to come back to again and again), then review cards with the answer hidden until tapped (like GoodNotes tape), then detailed notes, short notes and visual notes. Complete, but not overly detailed.

<a id="b15-0831"></a>

**Search**

<a id="b15-0832"></a>

- One search that opens small as a pop-up and grows into a full screen; on the phone it is full screen.

<a id="b15-0833"></a>

- Shopping-style filters that narrow step by step (type, then notebook, then tag, then details), like Amazon; only the filters that apply are shown, each with a count.

<a id="b15-0834"></a>

- Simple by default, with "More filters" for advanced use; as customisable as possible while staying minimal; views List, Compact and Grouped, remembered.

<a id="b15-0835"></a>

- "Did you mean…?" appears only when a search finds nothing. Pickers are touch-friendly on phones. Tags stay neutral grey unless I pick a colour.

<a id="b15-0836"></a>

- Hidden shortcuts must be findable on screen (for example a dashed "try it" box for # and \[\[).

<a id="b15-0837"></a>

**Settings and checks**

<a id="b15-0838"></a>

- Each control sits below its label, with a "Reset to default" link once changed; a wrong value shows a red message and is never saved.

<a id="b15-0839"></a>

- Every screen is checked in Day and Night and at phone width; things I noticed then: the Night highlight was too faint, the settings were cramped, the jump chips were misaligned.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › Charts and project visuals</sub>

<a id="b15-1135"></a>

#### Charts and project visuals

<a id="b15-1136"></a>

- **Clean bars, exact numbers on request.** Bars stay clean; a toggle under them shows the exact percent. "Show numbers" is closed by default and stays open on that device until I close it (not synced).

<a id="b15-1137"></a>

- **Time shown by length, not clock.** Day plan blocks are sized by how long they take (2 h, 3 h), with no clock times.

<a id="b15-1138"></a>

- **Charts I loved:** the plan-against-actual chart (keep it); a themed done and pending visual with an "at this pace" time; time and cost side by side, totals by default, with a date filter. Keep every purpose chart built before.

<a id="b15-1139"></a>

- **Flow over time.** The Flow view is the journey over time with time and cost: simple on top, depth on tap. A flowchart view shows the whole flow in one easy picture beside the mind map.

<a id="b15-1140"></a>

- **Hill chart and budget bar.** Each part shows a hill chart from "Finding out how" (left) to "Only doing it" (right), and a budget bar written as text, such as ▰▰▰▱▱▱ 1.5 of 3 days · then we cut, not add days. Status colours in plan maps: done green, building orange, to do grey.

<a id="b15-1141"></a>

- **Board cards** have a picture on top; the dashboard sits at the top of the board.

<a id="b15-1142"></a>

- **The graph is the real Obsidian graph,** never a drawn copy: coloured by life area (or by part, for a project), home pages (maps) shown in gold, archives hidden. My own graph settings are never changed.

<a id="b15-1143"></a>

- **Canvas maps:** one colour per part, titled group frames, a readable default zoom and status chips; Excalidraw where it looks better.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › More visual rules</sub>

<a id="b15-1144"></a>

#### More visual rules

<a id="b15-1145"></a>

- **Review stats:** a retention line with the target band shaded, due-forecast bars, a mastery bar per notebook and a heatmap, filtered by notebook and time range.

<a id="b15-1146"></a>

- **Dashboard map:** loved the organisation; remove the "Remembered" review-card ring.

<a id="b15-1147"></a>

- **Section labels (new idea):** a small ribbon label as a section label inside Notes, for sub-headings.

<a id="b15-1148"></a>

- **Highlight meanings:** purple for a section heading, blue for a key term, pink for a limit, green for a rule, yellow for the key lines on a page (about one or two is recommended, not a hard limit: highlight more when the lines need it, but too much yellow stops meaning anything). Purple marks structure and yellow marks importance, so they never clash. Each colour has one job, so a page can be scanned for every limit or every rule at a glance. Soft highlighter tints taken from the final palette (Part 2).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 7. How we work › Same product, new look</sub>

<a id="b15-1311"></a>

#### Same product, new look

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


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 7. How we work › Making and checking pictures</sub>

<a id="b15-1377"></a>

- Self-review before showing (Nielsen's ten, short): visible status; real-world words; undo and escape; consistency with the system; error prevention; recognition over recall; shortcuts for experts; minimal design; clear errors; help where needed. Plus: does it match the approved picture and the rules?


<sub>From V3: Principles › Personal preference › Test steps</sub>

<a id="b16-0036"></a>

#### Test steps

<a id="b16-0037"></a>

When I need to test something, Claude gives at most three short lines, each with a gesture icon, and says where in the app to look. Used in: Verification, Feedback Loop.
