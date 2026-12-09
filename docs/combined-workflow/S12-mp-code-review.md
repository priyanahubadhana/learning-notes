# S12 · Two-axis review: standards and spec

> **Matt's /mp-code-review:** Review the changes since a fixed point (commit, branch, tag, or merge-base) along two axes: Standards (does the code follow this repo's documented coding standards?) and Spec (does the code match what the originating issue/spec asked for?). Runs both reviews in parallel sub-agents and reports them side by side. Use when the user wants to review a branch, a PR, work-in-progress changes, or asks to \"review since X\".  
> Skill file: [.claude/skills/mp-code-review/SKILL.md](../../.claude/skills/mp-code-review/SKILL.md)


## How our workflow fits here

Fit: V3 Verification and the 10-check Final Audit are the review in a fresh chat; Built is set by program, Passes by owner.
Plain: a fresh inspector checks the whole house, not the builder.
Also: 01-0023 (done when proven), 16-0037 (test steps for owner).

<sub>Placed by ticket T1.</sub>

Fit: The design checklist (tokens, 44 pt, Undo, contrast, i18n) is the Standards axis for any review of screens.
Plain: A pilot's pre-flight list, run on every screen.
Also: `04-0019` (S01) says the manager reviews once and checks design against the approved picture.

<sub>Placed by ticket T2.</sub>

Fit: Treat the design rulebook and theme as the repo's documented design standards. The Standards axis checks each changed screen against them. The Spec axis checks the "old features ticked off" list.
Plain: A checklist the inspector holds up against every new screen, like a building code.
Clash: `08-0143..08-0162` V3 says every redesigned screen keeps all old functions, and a change is wrong otherwise / Matt's /mp-code-review says "Speculative Generality: ... delete it" and flags code beyond the spec → the combined workflow follows V3; owner decides.
Also: `09-0030` palette table (S99); `08-0054` one name per thing (S04); `09-0112` feelings become numbers (S24).

<sub>Placed by ticket T3.</sub>

Fit: A reviewer checks every screen against these shared rules: same close button, one toast style, fixed sizes and layers, Day, Night and phone-width check.
Plain: A checklist an inspector walks through on every screen.
Also: `10-0451` Day, Night and phone-width check; `10-0291` distinct icons.

<sub>Placed by ticket T4.</sub>

Fit: The V2 record lists design standards. Check each screen against them: 44 pt targets, one Undo, no lost feature, tokens, motion, bars. This is the V2 record; it feeds the Standards axis.
Plain: These are the design rules a reviewer holds every screen up against.

<sub>Placed by ticket T6.</sub>

Fit: Check each screen against these V2 record standards: bars, sheets, dialogs, toasts, fixed sizes, layers, touch and device rules, settings and tab rules. Treat each rule as a review check for the Standards axis. Report any dropped feature as a Spec fault. These are the V2 record; V3 holds the current rules.
Plain: A reviewer uses this list to check that every screen follows the same look and behaviour rules.

<sub>Placed by ticket T7.</sub>

Fit: The V2 record gives the standards a reviewer checks screens against: the design checklist, chart rules, "same product, new look keeps every feature", and Nielsen's ten for self-review. Check the Spec axis with these.
Plain: The list used to check that a screen looks right and loses nothing.

<sub>Placed by ticket T8.</sub>

## Our workflow, word for word (V3) · 1042 blocks


<sub>From V3: Workflow › Workflow › 2. Spec-first preparation</sub>

<!-- 01-0023 -->
**Done when proven.** A feature counts as done only when it is proven: it passes the AI's own technical tests, and the AI has used it the way a real person would. For the book reader, the AI opens a PDF or EPUB, reads through it and confirms reading is smooth. The proof is planned here, alongside the tests.


<sub>From V3: Workflow › Workflow › 7. Verification</sub>

<!-- 01-0048 -->
#### 7. Verification

<!-- 01-0049 -->
A separate loop right after Execute. Nothing is called done without proof.

<!-- 01-0050 -->
- **Spec checks:** each spec feature works as the spec says.

<!-- 01-0051 -->
- **The AI's own tests:** the technical tests the AI decides on all pass.

<!-- 01-0052 -->
- **User testing:** the AI uses the build the way a real person would, such as opening a book and reading through it.

<!-- 01-0053 -->
- Anything that fails goes back to Execute.

<!-- 01-0054 -->
- Skill: /verify, which makes the AI run the checks and show proof before saying "done".

<!-- 01-0057 -->
- **Two labels.** "Built" is set by a program, once the work is merged and every check passes. "Passes" is set only by you, after your own test.

<!-- 01-0058 -->
- **Your test at the end of each phase.** One big-picture test on the real device per phase, not per task. The user-based tests in each spec cover most of it before you get there.

<!-- 01-0059 -->
Skill: /verify. Principles: User-based tests; Done when proven.


<sub>From V3: Workflow › Workflow › 9. Final Audit Check</sub>

<!-- 01-0067 -->
#### 9. Final Audit Check

<!-- 01-0068 -->
The last check once the feedback loops are finished. It checks the finished build as a whole, in a fresh chat that didn't build it, so the AI isn't marking its own homework. Ten checks, run by the AI in one fresh chat. It ends with a short report, pass or fail for each check with proof, and you decide whether to install.

<!-- 01-0069 -->
1. **Every test together.** Re-run all spec, technical and user tests on the finished build, to catch anything a later ticket broke.

<!-- 01-0070 -->
2. **Against the goal.** Compare the result with the original goal and reference images, not only the specs.

<!-- 01-0071 -->
3. **Security.** Look for hardcoded passwords and API keys, scan outside packages for known problems, and confirm every screen or action that needs a login checks for one.

<!-- 01-0072 -->
4. **Privacy.** List what data the app stores and which permissions it asks for. For mobile apps, use the OWASP MASVS checklist. Privacy by default, secure inputs (from the notes app's quality standard, added 9 Dec 2026).

<!-- 01-0073 -->
5. **Speed and stability.** Check speed, memory over a long session and crashes, with no slowdown against the last version. Book reader example: leave the app for five minutes, come back and check it kept your page.

<!-- 01-0074 -->
6. **Accessibility.** Screen readers, larger text and good contrast.

<!-- 01-0075 -->
7. **Polish.** The UI lessons are applied everywhere.

<!-- 01-0076 -->
8. **A way back.** Know exactly how to return to the last working version before installing.

<!-- 01-0077 -->
9. **Fresh eyes.** Run the audit in a new chat that didn't build the app.

<!-- 01-0078 -->
10. **Lessons.** Add anything new to this workflow doc.

<!-- 01-0079 -->
Skills: /code-review, /security-review, /design-check (checks screens against a DESIGN.md holding the UI lessons; the existing /design makes new designs and doesn't do this). Each tool adds its own checks: for the video tool, export quality and file formats replace app store rules. The Polish check covers every Design principle.


<sub>From V3: Workflow › Workflow › UI lessons for the app</sub>

<!-- 01-0092 -->
#### UI lessons for the app

<!-- 01-0093 -->
Empty states tell the user what to do next; labels are short and in sentence case; don't rely on browser pop-ups for confirmations. These are the Design principles (full text below).


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2</sub>

<!-- 08-0001 -->
#### Design Rulebook Version 2

<!-- 08-0002 -->
Dec 7, 2026 · @PRIYANSHU

<!-- 08-0003 -->
Everything learned and liked in Design Testing Version 1, organised as one clean rulebook to turn into design skills. Each rule appears once, with its picture beside it.

<!-- 08-0004 -->
**Goal.** This rulebook is the one source of truth for how my apps look and behave, so any AI can design screens I would approve without asking again. It is a clean, reorganised copy of Design Testing Version 1: every rule, every quote in my own words and every fitting picture, with nothing lost. Each picture sits right beside the rule it shows. Replaced or removed rules live in History. The end goal is to turn this rulebook into design skills.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles</sub>

<!-- 08-0005 -->
#### 1. Principles

<!-- 08-0006 -->
Shared by everything.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › North star and feeling</sub>

<!-- 08-0007 -->
#### North star and feeling

<!-- 08-0008 -->
**North star**

<!-- 08-0009 -->
Deep capability that feels effortless, like Apple: a simple surface with complex features underneath.

<!-- 08-0010 -->
- Smart defaults; nothing to set up before you start.

<!-- 08-0011 -->
- Essentials first; more one tap deeper (progressive disclosure).

<!-- 08-0012 -->
- The same patterns on every device.

<!-- 08-0013 -->
- Pages are purpose driven, simple and uniform.

<!-- 08-0014 -->
- Calm visuals.

<!-- 08-0015 -->
**The main design rule: clean, tidy, elegant**

<!-- 08-0016 -->
Every screen feels calm, sorted into clear boxes, nothing crowded.

<!-- 08-0017 -->
&#91;image: Reference: a calm home page with a soft banner, thin dividers, three equal columns and one soft colour\]

<!-- 08-0018 -->
What makes it work:

<!-- 08-0019 -->
- A soft banner at the top, with a big icon and the page name.

<!-- 08-0020 -->
- Thin divider bars separate the page into sections.

<!-- 08-0021 -->
- Three equal columns: links on the left, a quote and a picture in the middle, lists on the right.

<!-- 08-0022 -->
- Small spaced-out capital headings on a pale strip.

<!-- 08-0023 -->
- Little pictures between sections make it feel warm, not empty.

<!-- 08-0024 -->
- Bottom part: Reminders and Quick notes side by side, each with "+ Add new".

<!-- 08-0025 -->
- One soft colour used everywhere, so it looks calm and elegant.

<!-- 08-0026 -->
The picture gives ideas only; colours and style come from the theme.

<!-- 08-0027 -->
**Brands we borrow from**

<!-- 08-0028 -->
- **Apple:** see North star.

<!-- 08-0029 -->
- **Toyota:** reliable, never stuck. Its five habits: see the Principles tab, "Toyota habits".

<!-- 08-0030 -->
- **Dieter Rams / Braun:** as little design as possible. Useful, understandable, unobtrusive, honest, thorough to the last detail.

<!-- 08-0031 -->
- **Muji:** quiet, no clutter. The content is the hero, not the frame around it.

<!-- 08-0032 -->
- **Leica / premium craft:** every control feels precise; motion is smooth; nothing jitters, flickers or jumps.

<!-- 08-0033 -->
- **Linear / Things 3:** speed is a feature. Instant response, keyboard and pen shortcuts, no spinners for local actions.

<!-- 08-0034 -->
- **Stripe docs / Notion onboarding:** plain words. Every setting says what it does in one line, with a preview where it helps.

<!-- 08-0035 -->
- **Samsung One UI and Apple:** the calm, even finish.

<!-- 08-0036 -->
**Feeling words**

<!-- 08-0037 -->
Premium, clear, inspiring; never AI-made.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › The core principles</sub>

<!-- 08-0038 -->
#### The core principles

<!-- 08-0039 -->
**1. The content is the hero.**

<!-- 08-0040 -->
- The page is the loudest thing on screen; bars, menus and cards are quiet and step aside.

<!-- 08-0041 -->
- Dark mode never uses pure black. Night uses two charcoals, like the Mac: the main area about #1E1E1E, the side bar a little lighter; the warm Sketchbook ink stays on top.

<!-- 08-0042 -->
- Both themes, Day and Night, designed with equal care.

<!-- 08-0043 -->
- Text lines are about 72 characters wide by default; text size and other reading settings change this automatically.

<!-- 08-0044 -->
**2. Simple by default, everything within reach.**

<!-- 08-0045 -->
- Essentials visible; everything else one tap away.

<!-- 08-0046 -->
- No feature is ever dropped to make a screen simpler.

<!-- 08-0047 -->
- Prefer a layout that needs no sideways scroll (overflow goes into "more"); use a sideways scroll only when it is really needed.

<!-- 08-0048 -->
- Only one card open at a time, and no card opens from a card.

<!-- 08-0049 -->
- Pick on top, manage below.

<!-- 08-0050 -->
- Quick pickers close themselves after a pick.

<!-- 08-0051 -->
- Starter presets only set starting values and never hide a setting; "Show all settings" reveals every advanced option.

<!-- 08-0052 -->
- Depth is folded, one tap away: a page keeps its clean look; the full story (what you get, why, how it works, plan, decisions, history) sits one tap away, folded, and must not spoil the look.

<!-- 08-0053 -->
- A card keeps its size and gets no extra line: its title itself says its true purpose.

<!-- 08-0060 -->
**4. Calm, precise motion.**

<!-- 08-0061 -->
- Things glide, never jump; nothing jitters or flickers.

<!-- 08-0062 -->
- Nothing animates while typing or drawing.

<!-- 08-0063 -->
- Reduced motion turns movement into fades or instant changes.

<!-- 08-0064 -->
- A changed control shows nothing extra: the control's own change (a switch flipping, a new value) is the proof.

<!-- 08-0065 -->
**5. Every tap has a target.**

<!-- 08-0066 -->
- Every control is at least 44 points, big enough to tap with a finger.

<!-- 08-0067 -->
- Controls that look small get a bigger, invisible tap area around them.

<!-- 08-0068 -->
- Content keeps clear space so nothing hides under a bar.

<!-- 08-0069 -->
- Everything works by click, keyboard, finger or pen.

<!-- 08-0070 -->
- Hover names are an extra, never the only way to find something.

<!-- 08-0071 -->
- Every icon-only button has a hidden name that screen readers say aloud (for example "Delete" on a trash icon).

<!-- 08-0072 -->
**6. Shape it as you like.**

<!-- 08-0073 -->
- Items go anywhere: columns, sticky notes, pictures beside their text, layouts you can save.

<!-- 08-0074 -->
- Bars can be arranged, pinned, docked on any side, or shrunk to a small chip.

<!-- 08-0075 -->
- Bars can be dragged, and they snap to the edges.

<!-- 08-0076 -->
- A bar never covers the selection.

<!-- 08-0077 -->
- While you drag, the page rearranges live so you see the result.

<!-- 08-0078 -->
**7. Honest feedback, one Undo.**

<!-- 08-0079 -->
- Every change shows at once: the changed part shows its new state, new items slide or fade in, a message offers Undo, rows show tiny live previews.

<!-- 08-0080 -->
- One Undo reverses any change.

<!-- 08-0081 -->
- Delete sits last in menus, in red, the only red button on a bar.

<!-- 08-0082 -->
- Before a big delete, a dialog asks: "Are you sure you want to delete this?", with the item's name (for example "Are you sure you want to delete the notebook Physics?").

<!-- 08-0083 -->
- Messages appear only for errors, for Undo, or for results not visible on screen.

<!-- 08-0084 -->
- AI changes are shown for approval first, with one-tap undo.

<!-- 08-0085 -->
- One problem message at a time: when several things go wrong, only the most important one shows; a bright banner for things that need me now, a calm banner for the rest.

<!-- 08-0086 -->
- Honest labels, no surprise costs: a free AI says "Free; Google may use data to improve products"; AI spends money only with my consent and within limits.

<!-- 08-0087 -->
- Anything the AI makes can be changed with the normal tools: a pen mark or highlight erased, a picture moved and resized, each shape, its text and each arrow changed, any text, card or mind map edited.

<!-- 08-0088 -->
**8. Fast is a feature.**

<!-- 08-0089 -->
- Local actions respond at once, with no spinners for things on the device.

<!-- 08-0090 -->
- New screens load only when opened, so the app starts fast.

<!-- 08-0091 -->
- While things move, up to 120 frames per second where the screen supports it, otherwise 60.

<!-- 08-0092 -->
- When nothing moves, the screen drops to a lower rate to save battery.

<!-- 08-0093 -->
- Movement uses spring animations: things keep their speed, then slow down and settle naturally.

<!-- 08-0094 -->
- When you drop a dragged item, a spring carries it into its place with the speed of your finger, and as it arrives it gives a light squeeze (bigger after a fast flick, barely visible after a slow drop): one smooth motion, never a snap or jump.

<!-- 08-0095 -->
- Anything can be grabbed mid-motion and follows the finger at once.

<!-- 08-0096 -->
- Each feature states its speed limit: the most time it may take.

<!-- 08-0097 -->
**9. Reliable, never stuck.**

<!-- 08-0100 -->
- Nothing waits without a message and a way out (like Cancel or Back).

<!-- 08-0101 -->
- Mistake-proof design: the wrong action is made impossible (poka-yoke), for example a Save button that cannot be pressed twice.

<!-- 08-0108 -->
**11. Customisation you can see.**

<!-- 08-0109 -->
- Everything is customisable, and customising has its own proper screen, not a hidden list of switches.

<!-- 08-0110 -->
- That screen shows pictures of each choice, live previews that change as you adjust, and starter presets that set many options in one tap.

<!-- 08-0111 -->
- A setting is never just a word and a switch when a picture can show what it does.

<!-- 08-0112 -->
**12. The frame stays intact.**

<!-- 08-0113 -->
- The main bars and the side panel are solid and fixed.

<!-- 08-0114 -->
- Nothing floats over them or hides them, because the tools on them are what the work needs.

<!-- 08-0115 -->
- Pop-ups, selection bars and messages live inside the content area, never across the frame.

<!-- 08-0116 -->
- A floating bar joins the frame only once pinned.

<!-- 08-0117 -->
**13. Everything that opens can be closed, the same way everywhere.**

<!-- 08-0118 -->
- Every menu, pop-up, sheet and dialog has a ✕ to close it.

<!-- 08-0119 -->
- The ✕ has a 44 px tap area, so it is easy to hit even when the icon looks small.

<!-- 08-0120 -->
- Where it sits: on sheets, ✕ top left and ✓ top right; on small dialogs, ✕ top right.

<!-- 08-0121 -->
- Other ways to close: choosing an item, a tap outside, Esc, or scrolling the page. Quick pickers close themselves after a pick.

<!-- 08-0122 -->
- The first tap outside only closes; it never also presses what is underneath. Taps inside never reach the page.

<!-- 08-0123 -->
- One pop-up open at a time.

<!-- 08-0124 -->
- Closing never loses work by surprise: on a sheet nothing changes until ✓, and ✕ cancels. An edit or layout mode has ✓ to keep, ✕ to cancel and a Reset.

<!-- 08-0125 -->
- Dialogs: Enter confirms, Esc cancels; the footer has Cancel plus one action on the right.

<!-- 08-0126 -->
- Typing fields in the app (search and the like) get a ✕ to clear them, because Pencil typos are common.

<!-- 08-0127 -->
- Toasts carry ✕ and Undo. A reminder box's ✕ offers "Remind me later" and "Don't remind me", both undoable.

<!-- 08-0128 -->
- A card closes faster than it opens: 130 ms out, 200 ms in.

<!-- 08-0129 -->
- Two exceptions: the Action bar has no ✕ (its pin folds it instead), and the recording pill can never be dismissed, because it is the proof the microphone is on.

<!-- 08-0130 -->
- Full details: Part 3, More, sheets, dialogs and menus.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › Simple, but nothing lost</sub>

<!-- 08-0131 -->
#### Simple, but nothing lost

<!-- 08-0132 -->
**Beginner and Professional**

<!-- 08-0133 -->
- Beginners see calm essentials.

<!-- 08-0134 -->
- Professionals get everything, grouped by task, most-used first, with rare options one tap deeper.

<!-- 08-0135 -->
- Both levels customise the same way: anyone can add a feature with one click, or remove one they do not need. A beginner can build up towards Professional; a professional can trim down to only what they use. For example, the Beginner tool bar shows 3 of 10 tools, with "+" and edit to add the rest.

<!-- 08-0136 -->
- Customising works in two places: right where the feature sits (one click) and in Settings. Users shape anything to their own needs: whatever they want, however they want.

<!-- 08-0137 -->
- No feature is lost at either level; a removed feature can always be added back.

<!-- 08-0138 -->
- The words are the same at both levels.

<!-- 08-0139 -->
**One owner, one design**

<!-- 08-0140 -->
- First ask who the build is for.

<!-- 08-0141 -->
- A personal build (like the vault): the defaults are my picks: it starts in Professional, with every tool there. No first-run guides, no general-user tuning, no extra languages.

<!-- 08-0142 -->
- An app for other people: Beginner and Professional levels apply, and a guided tour runs on first launch, matched to experience (New, Used a little, Experienced). It can be replayed from Help.

<!-- 08-0143 -->
**New look, old features: all of them**

<!-- 08-0144 -->
"The theme and the colours I loved the new ones, but the functionality and the features I loved the old one. We did not utilize all the features. They were there for a purpose."

<!-- 08-0145 -->
- Every redesigned screen keeps every function of the old one.

<!-- 08-0146 -->
- A picture that drops a button, count, view, filter, menu or panel is wrong, however nice it looks.

<!-- 08-0147 -->
- Before a new screen is shown, it gets a checklist of the old features, each ticked off in the new picture.

<!-- 08-0148 -->
- We make a plan first, then build, so losing a feature is unlikely; the checklist is the safety check.

<!-- 08-0149 -->
**Never delete a look**

<!-- 08-0150 -->
"Don't delete the old stuff. If there is something new, just add a theme out of it, maybe a theme view, so that we don't lose features."

<!-- 08-0151 -->
- When a screen gets a new design, its old look is never thrown away.

<!-- 08-0152 -->
- The old look becomes a theme you can pick only when I say so.

<!-- 08-0153 -->
- Otherwise it is saved in History, with its picture, as a record.

<!-- 08-0154 -->
- Either way, no feature is lost.

<!-- 08-0155 -->
**Keep, but don't crowd**

<!-- 08-0156 -->
"Many features have been lost in the name of simplicity." "Nothing should be left untouched. At the same time, nothing important should be ruined just for the sake of keeping everything."

<!-- 08-0157 -->
*When simplifying:*

<!-- 08-0158 -->
- Every feature must still have a place afterwards.

<!-- 08-0159 -->
- Each leftover item is kept, changed or dropped, with a reason.

<!-- 08-0160 -->
*When it gets crowded:*

<!-- 08-0161 -->
- A crowded screen is flagged.

<!-- 08-0162 -->
- What is important is never ruined just to keep everything.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › Not AI-made</sub>

<!-- 08-0223 -->
**Quality bar**

<!-- 08-0224 -->
- Text contrast 4.5:1 or more; large text 3:1 or more; icons and controls 3:1 or more.

<!-- 08-0225 -->
- Touch targets 44 pt or more.

<!-- 08-0226 -->
- No overlap, no cut-off text.

<!-- 08-0227 -->
- Paint covers whole words.

<!-- 08-0228 -->
- Light and dark (night paper) both done.

<!-- 08-0229 -->
- iPad first; the PC uses the same design.

<!-- 08-0230 -->
**The finish line**

<!-- 08-0231 -->
No bugs, looks like the approved pictures, works properly, reliable, and refined in the small things (hover, selected and drag states in natural tones): "a finished product".


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › Real, meaningful content</sub>

<!-- 08-0232 -->
#### Real, meaningful content

<!-- 08-0233 -->
- **Tell the story, not just the count.** A view shows what went in, what came out, how long it took, how many rounds, the flow and what was learned. "Not I made a lot of pizzas, but this much flour was needed, this much is done, cooked this long, this many cycles."

<!-- 08-0234 -->
- **Real data, never generic.** Every chart, ring, board and flow shows our own real flow, read from our records. Visual quality now, no compromise.

<!-- 08-0235 -->
- **Stories must give an idea.** A summary story that tells nothing is a fault: "What do I get an idea from this story? It is meaningless."

<!-- 08-0236 -->
- **New parts look new and feel alive.** Cards that look like "the oldest kind of way" are rejected; every new part follows the new design rules and is visually interactive (tappable counts, live bars). A page format that is less interactive than earlier pages is sent back, even if its content passes.

<!-- 08-0237 -->
&#91;image: Reference: project cards with cover photos\]

<!-- 08-0238 -->
Project cards: cover photos make the page feel alive; clear order on each card (name, dates and category, progress, tasks left, days to deadline).


<sub>From V3: Design › 2. Theme › 2. Theme</sub>

<!-- 09-0001 -->
#### 2. Theme

<!-- 09-0002 -->
The theme is Sketchbook: one base theme shared by everything, plus small tweaks per task, with two looks only, Day and Night. No violet, no glass. Where an older shared rule differs from Sketchbook, Sketchbook wins.


<sub>From V3: Design › 2. Theme › 2. Theme › The Sketchbook look › Colours</sub>

<!-- 09-0012 -->
#### Colours

<!-- 09-0013 -->
**Day and Night**

<!-- 09-0014 -->
- Two themes only: Day and Night. Sepia is removed (my own removal); a saved "sepia" opens as Day. Day is the default.

<!-- 09-0015 -->
- Day and Night follow Obsidian. The theme follows Obsidian's own light or dark setting. Picking dark in Obsidian shows Night; tapping the Day card in the plugin's Settings switches Obsidian to light.

<!-- 09-0016 -->
- Drawings follow the theme. Every drawing (mind maps, summary boards, sketches, diagrams) uses a light paper (the AI's choice from the paper references) and dark ink by day, and the Night theme's own colours at night. Never a light day sheet on the Night screen.

<!-- 09-0017 -->
- Plain paper behind boards. No dotted background on canvas boards: a simple clean background in the theme's paper colour while the new look is on. With the new look off, Obsidian's default stays.

<!-- 09-0032 -->
- Card-type pills (concept, example, question, problem, fix, source, my take) each have a soft tint and an ink; a type pill always shows icon + word, never colour alone.

<!-- 09-0033 -->
- Graph phase colours 0 to 8 are never a status, accent or danger colour.

<!-- 09-0034 -->
- Never type a colour by hand; change the palette and rebuild the tokens.

<!-- 09-0035 -->
- Faded text uses the muted colour, never opacity, so it still passes 4.5:1 by day and night (for example past days in a calendar).

<!-- 09-0036 -->
- Bar colours match the theme. Progress bars that are too dark or too bright for the theme are wrong.

<!-- 09-0037 -->
- One named contrast exception: the Day muted text at 4.49:1 is accepted as a named exception to the 4.5:1 rule; buttons under 44 pt are fixed in the polish round.

<!-- 09-0038 -->
- Open check: the "Again" wine red next to the Personal brick red must be checked on the real iPad screen at night.

<!-- 09-0039 -->
- Detail text (Day): #2B3445, a darker ink than muted for small detail lines in drawings, so they are never pale or blurry. Night: #DDD6C8, a slightly dimmer cream than the main ink.

<!-- 09-0040 -->
- **Paper is the AI's choice.** The exact paper colour is not fixed: the AI picks the paper that suits each page or drawing, from these references, all kept: cool light grey (#eceff1, the palette's Day paper), sketchbook cream, and the Database tab's warm papers (#fffaf3 by day; #1f1c19 / #2a2622 at night). The Night theme itself stays charcoal.

<!-- 09-0047 -->
**Progress style**

<!-- 09-0048 -->
Bars for progress; a ring only for the Pomodoro clock; a donut only for parts of a whole; plain numbers for counts; the streak as plain text.


<sub>From V3: Design › 2. Theme › 2. Theme › The Sketchbook look › Letters and fonts</sub>

<!-- 09-0049 -->
#### Letters and fonts

<!-- 09-0050 -->
- **Reading font:** Atkinson Hyperlegible ("easy to read"; picked over Nunito).

<!-- 09-0051 -->
- **UI font:** the system font first (SF on Apple devices), then Inter. Numbers in stats line up (tabular numbers); steady digits for timers.

<!-- 09-0052 -->
- **Headings** clean; handwriting only as small accents. Handwriting faces: Patrick Hand (titles), Kalam Bold (marker titles), Caveat (tiny notes and tags).

<!-- 09-0053 -->
- **Type scale:** display 40, h1 30, h2 24, h3 18, body 16, small 13, micro 11. Page text 15 px or more; text lines about 72 characters wide by default, changing automatically with text size and other reading settings.

<!-- 09-0054 -->
- **Frame sizes:** the frame uses only four sizes (h3, body, small, micro). Card and group labels are 12.5 px semibold, sentence case, no capitals or letter-spacing.

<!-- 09-0055 -->
- **No slashed zero.** Atkinson Hyperlegible's slashed zero ("Ø4") is turned off through font settings, or numbers use Nunito.

<!-- 09-0056 -->
&#91;image: Reference: Nunito against Atkinson Hyperlegible, side by side\]

<!-- 09-0057 -->
Reading letters: Nunito (left) against Atkinson Hyperlegible (right). Picked: Atkinson, "easy to read".

<!-- 09-0058 -->
**Quick fonts:** Easy to read (Atkinson Hyperlegible, the default), Classic (Literata), Handwritten (Patrick Hand).

<!-- 09-0059 -->
&#91;image: Reference: which three quick fonts are offered first\]

<!-- 09-0060 -->
Quick fonts. Decided: A, Easy to read, Classic, Handwritten.

<!-- 09-0061 -->
**More fonts:** Inter, Lexend, JetBrains Mono, Caveat, OpenDyslexic. A Bookerly-style reading face (Literata) is opt-in.

<!-- 09-0062 -->
**Fonts in more detail** (free, open licence, self-hosted): for long reading, Literata, Source Serif 4, Atkinson Hyperlegible and Lexend; for handwriting, Caveat, Kalam (also Devanagari, good for Hindi), Patrick Hand and Shantell Sans. Label the easy font "Easier reading", not "for dyslexia", and keep spacing sliders. Show each font in a live preview tile with my own sentence; cap the list. Fonts are self-hosted and load only when chosen or previewed.


<sub>From V3: Design › 2. Theme › 2. Theme › The Sketchbook look › Icons</sub>

<!-- 09-0063 -->
#### Icons

<!-- 09-0064 -->
- **Style:** Lucide only, 1.75 stroke on a 24 grid, rounded ends, no fills, current text colour.

<!-- 09-0065 -->
- **Sizes:** 20 in the app, 16 in dense rows, 24 in the side rail.

<!-- 09-0066 -->
- **Icon tiles:** a 32 px square, radius 8, soft accent or grey fill.

<!-- 09-0067 -->
- **Levels:** Beginners see icons only; Professionals see icon and name.

<!-- 09-0068 -->
- **Labels:** every icon-only button has a screen-reader label and a tooltip.

<!-- 09-0069 -->
- **Picks:** Library = books on a shelf; Notebooks = ruled notebook; Review = repeat arrows around a card. Pen, pencil, marker and highlighter each get their own icon.

<!-- 09-0070 -->
- **Never:** arrow characters used as icons; a sparkle icon; old icons in a new picture.

<!-- 09-0071 -->
&#91;image: Reference: icon stroke 1.6 or 1.75\]

<!-- 09-0072 -->
Icon stroke. Decided: B, 1.75 (the picture won over the newer document).

<!-- 09-0073 -->
&#91;image: Reference: rail icons for Notebooks and Review\]

<!-- 09-0074 -->
Rail icons. Decided: A, ruled notebook and repeat arrows around a card.


<sub>From V3: Design › 2. Theme › 2. Theme › The Sketchbook look › Spacing, corners and layers</sub>

<!-- 09-0075 -->
#### Spacing, corners and layers

<!-- 09-0076 -->
- **Spacing:** 4-point grid only: 2, 4, 8, 12, 16, 20, 24, 32, 40, 48 (48 is the normal top; 64 and 80 only when needed, for rare big page-level gaps such as around a large banner). Inside a control 8 to 12; related items 8; groups 16 to 24; sections 32 to 48. Page margins: 16 phone, 24 tablet, 32 desktop.

<!-- 09-0077 -->
- **Radius:** input 8, menu and well 14, card and dialog 20, sheet 24, chips pill, toast 14 (pill on one line). Buttons, chips and segmented controls are pills; chips inside rows and shortcut keys 6; sidebar and command palette 16.

<!-- 09-0078 -->
- **Nested corners:** inner radius = outer radius minus padding.

<!-- 09-0079 -->
- **Layers, low to high:** base 0, sticky 10, rail and tab bar 20, floating bar 25, drawers 30, sheet 35, dialog 40, pop menu 45, status bar 50, pills 55, toast 60. A menu opened inside a dialog shows on top of it, so every choice can be seen.

<!-- 09-0080 -->
- **Elevation:** resting card, menu, dialog; day shadows light and blue-ink tinted, night shadows black and deeper.

<!-- 09-0081 -->
&#91;image: Reference: how round are menus, cards, panels and toasts\]

<!-- 09-0082 -->
Radii. Decided: mixed; menus take B ("this one looks better"), everything else A (cards 20, inputs 8, sheets 24).


<sub>From V3: Design › 2. Theme › 2. Theme › The Sketchbook look › Motion</sub>

<!-- 09-0083 -->
#### Motion

<!-- 09-0084 -->
| Name | Value | Used for |
| --- | --- | --- |
| fast | 120 ms | hover, press, colour |
| medium | 180 ms | menus, tooltips, chips |
| slow | 240 ms | dialogs, sidebar, card flip |
| card open / close | 200 ms / 130 ms | fade, scale .96 to 1, rise 6 px |
| new pick | .93 to 1 in 280 ms | a chosen option pops |
| changed control | nothing extra | the control's own change shows it |
| press | scale .97 | buttons |

<!-- 09-0085 -->
- Curve: cubic-bezier(0.22, 1, 0.36, 1), ease-out, no bounce (except the satisfying motion below). Exit takes about two thirds of the enter time (80 / 120 / 160). A gentle spring with no visible bounce for toggles and drops. A switch's knob (thumb) slides across in about 380 ms (see the satisfying motion below).

<!-- 09-0086 -->
- Satisfying motion: real springs, like Apple, with a little game feel, like dropping a troop in Clash Royale. Used for drag and drop, the main button presses and card decks; everything else stays calm. Everything that moves here uses a spring, not a fixed time: it keeps the finger's speed when let go, moves in one continuous motion (no stop and start), and can be grabbed again mid-motion. Spring: stiffness about 170, damping about 26 (no visible bounce). One feel, adjusted for size and distance so it feels the same: things that travel far, like a tool bar docking to a side, use a softer spring (about 110 and 21), carry only about half of the flick speed, and change shape smoothly (about 420 ms) when they turn upright; bigger things lift less (cards 1.1×, bars and decks about 1.06×, text boxes 1.05×, list rows 1.04×). The same feel everywhere something is dragged: cards, list rows, text boxes, bars (docking too) and card decks; text boxes lift a little less (1.05). Pick up: a quick wiggle (about 300 ms), a lift to 1.1× with a deeper shadow, a soft paper tap and a tiny vibration. Drag: the item sticks to the finger with no lag; a see-through copy shows where it will land (lists also show a drop line). The landing spot pops in the theme's own accent colour, so it is clear where the item will dock without breaking the calm: a soft accent fill with a dashed accent border, and the drop line and dock zones in the same accent. In any theme, take its accent; in Sketchbook that is blue (Day: fill #dae7f3, border and line #1d65a0; Night: fill #2d3441, border and line #9cbbe3), and the other items spring aside to make room. Drop: the spring carries the item into place; as it arrives it gives a light squeeze, bigger after a fast flick and barely visible after a slow drop, with a quiet wood tap and a tiny vibration. Let go without moving: it springs back into the same spot with the same gentle settle and squeeze. Tapping the pin gives the same light squeeze and a soft click. New items spring in. Sounds: short (30 to 150 ms), soft, low and warm, never sharp; paper and wood only; they can be turned off in Settings. Switches: the knob slides in about 380 ms, stretches a little while pressed, and makes a soft click. Main buttons: press in to about 0.93× in 60 ms with a paper tap, then spring back in about 300 ms; ordinary buttons keep the calm press (0.97×, about 120 ms). Card decks: flick the top card sideways to send it to the back; a small drag springs it back; the cards behind sit slightly smaller and lower. The wiggle plays the moment an item is picked up, after any hold that item needs. Sounds start only after the first tap, because phones block sound until then. Reduced motion: no wiggle, squeeze or spring; the item simply moves into place. The approved demo of all of this is the "Satisfying motion demo" page (https://claude.ai/artifact/Qhcp7ERoLJ4fbfo9CXzeZd): build it the same way in every app.

<!-- 09-0087 -->
- Nothing extra on a changed control: the control's own change is the proof, with no glow and no ink tick; each change is still one Undo.

<!-- 09-0088 -->
- Reduced motion: every movement becomes a 120 ms fade; lifting, gliding, sliding and card motion become instant, but the states still change.

<!-- 09-0089 -->
- Nothing animates while typing or drawing.

<!-- 09-0090 -->
&#91;image: Reference: one set of motion times or a loose 150 ms\]

<!-- 09-0091 -->
Motion scale. Decided: A, one motion scale.


<sub>From V3: Design › 2. Theme › 2. Theme › The Sketchbook look › Component looks</sub>

<!-- 09-0092 -->
#### Component looks

<!-- 09-0093 -->
- **Buttons:** main (accent fill, pill), secondary (light fill, border), soft (soft accent fill), ghost (no fill), danger (wine red). Each has normal, hover, pressed (scale .97), focus ring, disabled (40 %), and loading (spinner replaces the icon, width stays).

<!-- 09-0094 -->
- **Inputs:** 44 high, radius 8, label above, hint below. Errors show a red border plus an icon and a message, never colour alone.

<!-- 09-0095 -->
- **Cards:** light surface, radius 20, padding 16; hover lifts; selected shows a 1.5 px accent ring; pressed scale .99; while dragged, a card lifts and tilts 2°, with the tilt off under reduced motion.

<!-- 09-0096 -->
- **Menus:** solid paper, rows radius 8, group labels small, shortcuts on the right, danger items last after a divider.

<!-- 09-0097 -->
- **Tabs and segmented controls:** a pill track; the selected pill slides. Tabs inside pages may use an underline.

<!-- 09-0098 -->
- **Active tool:** shows by more than colour: a short ink underline sits under the chosen tool, not only a colour tint.

<!-- 09-0099 -->
- **Chips:** pill, 28 high, optional × with a full-size tap area.

<!-- 09-0100 -->
- **Toasts:** solid; pause on hover.

<!-- 09-0101 -->
- **Dialogs:** at most 420 wide, main action last, Esc closes.

<!-- 09-0102 -->
- **Loading:** skeleton blocks at the content's real size, shown after 300 ms; no shimmer under reduced motion.

<!-- 09-0103 -->
- **Focus:** a 2 px accent ring with a 2 px gap on every control.

<!-- 09-0104 -->
- **Scroll bars:** one shared scroll bar for every list, never two side by side, with at least 3:1 contrast: a thin pill on a track, with no arrows.


<sub>From V3: Design › 2. Theme › 2. Theme › The Sketchbook look › Density</sub>

<!-- 09-0105 -->
#### Density

<!-- 09-0106 -->
- **Comfortable** (default): 44 pt controls and rows.

<!-- 09-0107 -->
- **Compact:** tightens spacing only, one step down in lists. Targets stay 44 and text never shrinks.

<!-- 09-0108 -->
&#91;image: Reference: can Compact mode shrink targets\]

<!-- 09-0109 -->
Compact density. Decided: A, targets stay 44; only spacing tightens.


<sub>From V3: Design › 2. Theme › 2. Theme › The Sketchbook look › How the theme works</sub>

<!-- 09-0110 -->
#### How the theme works

<!-- 09-0111 -->
- Everything uses named values (tokens): colours, spacing, radius, type, shadow and motion. No typed-in hex codes or arbitrary pixel values.

<!-- 09-0112 -->
- Feelings become numbers: an answer like "too heavy" or "too round" is turned into a number by the AI and written back into the theme, so nothing is guessed.

<!-- 09-0113 -->
- To use the look in another app: copy the tokens file and the fonts folder (free OFL fonts), use the variables for colours, paper, fonts, radii and spacing, build screens from the parts and follow the rules.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › More, sheets, dialogs and menus</sub>

<!-- 10-0190 -->
#### More, sheets, dialogs and menus

<!-- 10-0191 -->
**Closing, the same everywhere**

<!-- 10-0192 -->
- Every menu, pop-up and dialog has a ✕ to close it.

<!-- 10-0193 -->
- Pop-ups: one open at a time; the ✕ is 44 px; they close on choosing, on a tap outside, on Esc or on scroll.

<!-- 10-0194 -->
- Cards and sheets are a layer: taps inside never reach the page; the first tap outside only closes.

<!-- 10-0195 -->
- An edit or layout mode has ✓ to keep, ✕ to cancel and a Reset. Done and Delete must be easy to see; a Done with no purpose is removed.

<!-- 10-0196 -->
- Every typing field inside the app (search and the like, not the page itself) gets a ✕ to clear it, because Pencil typos are common.

<!-- 10-0197 -->
- Reminder boxes have a ✕ that offers "Remind me later" and "Don't remind me", both undoable.

<!-- 10-0198 -->
**More**

<!-- 10-0199 -->
- One control per screen, last, with ▾, ending in "Customise bar…".

<!-- 10-0202 -->
**More sheet**

<!-- 10-0203 -->
- A fixed box, 376 wide, whose size never depends on content.

<!-- 10-0204 -->
- ✕ top left, ✓ top right.

<!-- 10-0205 -->
- Pick on top, edit below. Nothing changes until ✓.

<!-- 10-0206 -->
- The page stays visible beside it for live previews.

<!-- 10-0218 -->
**Small dialogs**

<!-- 10-0219 -->
- Centred, at most 420 wide, corner radius 20 (the same as cards).

<!-- 10-0220 -->
- ✕ top right; title 17 px.

<!-- 10-0221 -->
- Footer: Cancel plus one action on the right.

<!-- 10-0222 -->
- A destructive action is in danger red and asks "Are you sure you want to delete \[name\]?", as in principle 7.

<!-- 10-0223 -->
- Enter confirms, Esc cancels.

<!-- 10-0224 -->
**Pop menus and pop-ups**

<!-- 10-0225 -->
- 44 px rows, icon and words; danger items last, after a divider.

<!-- 10-0226 -->
- An explanation (like "Built from") opens as a pop-up over the page, never by replacing the page, so I don't lose where I was.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Toasts and messages</sub>

<!-- 10-0234 -->
#### Toasts and messages

<!-- 10-0235 -->
**Toasts**

<!-- 10-0236 -->
- A pill at the bottom right, on every device, with ✕ and Undo. One at a time.

<!-- 10-0237 -->
- Only for Undo and problems, never a plain "done".

<!-- 10-0238 -->
- A plain message stays 2.6 s. A message with Undo stays 8 s, and every Undo message carries an Undo icon.

<!-- 10-0239 -->
- Map and graph-like views keep their side Undo and Redo buttons; everything else uses the 8-second Undo message.

<!-- 10-0240 -->
- A full pill on one line; corner 14 on two lines.

<!-- 10-0241 -->
- A toast never replaces an Undo toast, and never covers a title or a sheet footer.

<!-- 10-0242 -->
- Bottom-right stack, from low to high: status bar, then pills, then toast.

<!-- 10-0245 -->
**Calm problem messages**

<!-- 10-0246 -->
- A refused paste says "Couldn't paste. Try again." and nothing changes.

<!-- 10-0247 -->
- A refused camera shows one plain line, "Allow the camera in Settings", with how to do it.

<!-- 10-0248 -->
**The recording pill**

<!-- 10-0249 -->
- It can never be folded away or dismissed, because it is the proof the microphone is on.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Sizes</sub>

<!-- 10-0250 -->
#### Sizes

<!-- 10-0251 -->
The frame uses one small set of fixed sizes, all in px.

<!-- 10-0252 -->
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

<!-- 10-0253 -->
**Breakpoints:** two only, 640 (phone) and 1180 (wide).

<!-- 10-0254 -->
**Layers, low to high:** base 0, sticky 10, rail and tab bar 20, floating bar 25, drawers 30, sheet 35, dialog 40, pop menu 45, status bar 50, pills 55, toast 60. A menu opened inside a dialog shows on top of it. While a dialog is open, the page behind it is dimmed and locked, so a stray tap selects nothing there; a tap outside an open menu closes only the menu.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Customising: one pattern everywhere</sub>

<!-- 10-0267 -->
#### Customising: one pattern everywhere

<!-- 10-0268 -->
Tap the thing, a ✎ or ⋯ appears, a 376 px card opens beside it, the card changes only that thing, one Undo. Used by boxes, pages, dashboard blocks, bars, views and Home.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Touch, layers and cards</sub>

<!-- 10-0275 -->
#### Touch, layers and cards

<!-- 10-0276 -->
- Every Pencil feature works with Scribble on; turning Scribble off is never the fix.

<!-- 10-0277 -->
- Resize handles sit outside the box; their hit area never covers the text.

<!-- 10-0278 -->
- Cards and sheets are a layer: taps inside never reach the page; the first outside tap only closes.

<!-- 10-0279 -->
- An overflow arrow gets its own slot, never over a control.

<!-- 10-0280 -->
Undo and Redo, the Action bar and the bottom-right stack have their rules under The frame, Bars, and Toasts and messages.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Tools and menus</sub>

<!-- 10-0291 -->
- Distinct icons for Pen, Pencil, Marker and Highlighter.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › From my chats</sub>

<!-- 10-0451 -->
- Every screen is checked in Day and Night and at phone width; things I noticed then: the Night highlight was too faint, the settings were cramped, the jump chips were misaligned.


<sub>From V3: Design › 6. How we work on design › 6. How we work › Same product, new look › Checklist for every design and review</sub>

<!-- 13-0035 -->
#### Checklist for every design and review

<!-- 13-0036 -->
- [ ] Every colour, size, radius, layer and motion value comes from the tokens; nothing typed by hand.

<!-- 13-0037 -->
- [ ] Every old function of this area has a place; none is dropped.

<!-- 13-0038 -->
- [ ] The picture for this screen is approved before the build.

<!-- 13-0039 -->
- [ ] The look matches the approved picture; where the picture is silent, the rules decide.

<!-- 13-0040 -->
- [ ] Nothing hover-only.

<!-- 13-0041 -->
- [ ] Every control is 44 pt or more and works by click, key, finger and Pencil (Scribble on).

<!-- 13-0042 -->
- [ ] Danger uses the wine red with an icon and a word; the Personal red is not danger.

<!-- 13-0043 -->
- [ ] Colour is never the only signal; every text pair passes WCAG AA.

<!-- 13-0044 -->
- [ ] Control edges use the strong line colour.

<!-- 13-0045 -->
- [ ] Motion uses the tokens; nothing animates while typing or drawing; reduced motion works.

<!-- 13-0046 -->
- [ ] Each change has one Undo; toasts only for Undo and problems.

<!-- 13-0047 -->
- [ ] Customising follows the one pattern: tap, ✎ or ⋯, a card beside it; one card at a time.

<!-- 13-0048 -->
- [ ] Nothing covers the words or the fixed frame.

<!-- 13-0049 -->
- [ ] Day and Night both checked; no glass, no pure black. Why: in the notes app's 80 tasks, the first review most often failed on the look, not the code; the repeat fault was dark-mode pictures that came out light. In plain words: the food was fine, but the plate went back to the kitchen. (Lesson added 9 Dec 2026.)

<!-- 13-0050 -->
- [ ] Edge cases tested: fast taps, Pencil versus finger, offline, reload, small screen.

<!-- 13-0051 -->
- [ ] Plain words, sentence case, one name per option.

<!-- 13-0052 -->
- [ ] No glow, no neon, no sparkle icon, no "AI gloss".

<!-- 13-0053 -->
- [ ] Accessible: keyboard path, labels, contrast, reduced motion. (Same rule as the Workflow tab's "Accessibility. Screen readers, larger text and good contrast.": one rule, not two.) (Contrast and reduced motion are also checked in the WCAG AA and Motion ticks above, on purpose: not a duplicate to fix.)

<!-- 13-0054 -->
- [ ] Every text through i18n keys, in every language.

<!-- 13-0055 -->
- [ ] Speed budget stated and tested. (Same rule as Principles › 8: "Each feature states its speed limit": one rule, not two.)

<!-- 13-0056 -->
- [ ] Flexible: what is customisable, and where in Settings (simple default, advanced ▾).

<!-- 13-0057 -->
- [ ] Also tested: app switch, a big notebook. No data loss. (From the notes app's quality standard, added 9 Dec 2026.)

<!-- 13-0058 -->
- [ ] Switches for on/off. Segmented controls for choices, sliders for amounts, swatches for colours. (From the notes app's owner UI patterns, added 9 Dec 2026.)

<!-- 13-0059 -->
- [ ] Live previews. Style, border, size and layout changes show immediately on the object. In plain words: like tasting a milkshake while you add sugar, you see each change at once, not after pressing Apply. (From the notes app's owner UI patterns, added 9 Dec 2026.)

<!-- 13-0060 -->
- [ ] Long-hold (with feedback) for moves. Hold-to-unlock rings for locks. In plain words: to move something, press and hold until it looks picked up, like lifting a cup before you carry it; to unlock, hold while a ring fills, like holding a gas-stove knob in before it lights, so a quick tap never does it by accident. (From the notes app's owner UI patterns, added 9 Dec 2026.)

<!-- 13-0061 -->
The checks from Accessible to Flexible come word for word from the learning-notes app's Design and quality check (spec template v2, owner, 22 Nov 2026). Added 9 Dec 2026.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2</sub>

<!-- 15-0001 -->
#### Design Rulebook Version 2

<!-- 15-0002 -->
Dec 7, 2026 · @PRIYANSHU

<!-- 15-0003 -->
Everything learned and liked in Design Testing Version 1, organised as one clean rulebook to turn into design skills. Each rule appears once, with its picture beside it.

<!-- 15-0004 -->
**Goal.** This rulebook is the one source of truth for how my apps look and behave, so any AI can design screens I would approve without asking again. It is a clean, reorganised copy of Design Testing Version 1: every rule, every quote in my own words and every fitting picture, with nothing lost. Each picture sits right beside the rule it shows. Replaced or removed rules live in History. The end goal is to turn this rulebook into design skills.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 1. Principles</sub>

<!-- 15-0005 -->
#### 1. Principles

<!-- 15-0006 -->
Shared by everything.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 1. Principles › North star and feeling</sub>

<!-- 15-0007 -->
#### North star and feeling

<!-- 15-0008 -->
**North star**

<!-- 15-0009 -->
Deep capability that feels effortless, like Apple: a simple surface with complex features underneath.

<!-- 15-0010 -->
- Smart defaults; nothing to set up before you start.

<!-- 15-0011 -->
- Essentials first; more one tap deeper (progressive disclosure).

<!-- 15-0012 -->
- The same patterns on every device.

<!-- 15-0013 -->
- Pages are purpose driven, simple and uniform.

<!-- 15-0014 -->
- Calm visuals.

<!-- 15-0036 -->
**Feeling words**

<!-- 15-0037 -->
Premium, clear, inspiring; never AI-made.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 1. Principles › The core principles</sub>

<!-- 15-0038 -->
#### The core principles

<!-- 15-0039 -->
**1. The content is the hero.**

<!-- 15-0040 -->
- The page is the loudest thing on screen; bars, menus and cards are quiet and step aside.

<!-- 15-0041 -->
- Dark mode never uses pure black. Night uses two charcoals, like the Mac: the main area about #1E1E1E, the side bar a little lighter; the warm Sketchbook ink stays on top.

<!-- 15-0042 -->
- Both themes, Day and Night, designed with equal care.

<!-- 15-0043 -->
- Text lines are about 72 characters wide by default; text size and other reading settings change this automatically.

<!-- 15-0044 -->
**2. Simple by default, everything within reach.**

<!-- 15-0045 -->
- Essentials visible; everything else one tap away.

<!-- 15-0046 -->
- No feature is ever dropped to make a screen simpler.

<!-- 15-0047 -->
- Prefer a layout that needs no sideways scroll (overflow goes into "more"); use a sideways scroll only when it is really needed.

<!-- 15-0048 -->
- Only one card open at a time, and no card opens from a card.

<!-- 15-0049 -->
- Pick on top, manage below.

<!-- 15-0050 -->
- Quick pickers close themselves after a pick.

<!-- 15-0051 -->
- Starter presets only set starting values and never hide a setting; "Show all settings" reveals every advanced option.

<!-- 15-0052 -->
- Depth is folded, one tap away: a page keeps its clean look; the full story (what you get, why, how it works, plan, decisions, history) sits one tap away, folded, and must not spoil the look.

<!-- 15-0053 -->
- A card keeps its size and gets no extra line: its title itself says its true purpose.

<!-- 15-0054 -->
**3. One job, one part, one name.**

<!-- 15-0055 -->
- A thing is built once, used everywhere, and called the same everywhere: in the app, in Settings and in the specs.

<!-- 15-0056 -->
- One name per option. The same words for beginners and experts.

<!-- 15-0057 -->
- No duplicates: one way to reach each thing. For example, view-switch boxes that repeated the tab bar were removed, and so was a drawn graph that the real graph already covered.

<!-- 15-0058 -->
- Labels are names only, with no small type words after them (like "app", "sketch", "clean"): "I like the clean UI".

<!-- 15-0059 -->
- A new look applies everywhere at once, not in one place only.

<!-- 15-0060 -->
**4. Calm, precise motion.**

<!-- 15-0061 -->
- Things glide, never jump; nothing jitters or flickers.

<!-- 15-0062 -->
- Nothing animates while typing or drawing.

<!-- 15-0063 -->
- Reduced motion turns movement into fades or instant changes.

<!-- 15-0064 -->
- A changed control shows nothing extra: the control's own change (a switch flipping, a new value) is the proof.

<!-- 15-0065 -->
**5. Every tap has a target.**

<!-- 15-0066 -->
- Every control is at least 44 points, big enough to tap with a finger.

<!-- 15-0067 -->
- Controls that look small get a bigger, invisible tap area around them.

<!-- 15-0068 -->
- Content keeps clear space so nothing hides under a bar.

<!-- 15-0069 -->
- Everything works by click, keyboard, finger or pen.

<!-- 15-0070 -->
- Hover names are an extra, never the only way to find something.

<!-- 15-0071 -->
- Every icon-only button has a hidden name that screen readers say aloud (for example "Delete" on a trash icon).

<!-- 15-0072 -->
**6. Shape it as you like.**

<!-- 15-0073 -->
- Items go anywhere: columns, sticky notes, pictures beside their text, layouts you can save.

<!-- 15-0074 -->
- Bars can be arranged, pinned, docked on any side, or shrunk to a small chip.

<!-- 15-0075 -->
- Bars can be dragged, and they snap to the edges.

<!-- 15-0076 -->
- A bar never covers the selection.

<!-- 15-0077 -->
- While you drag, the page rearranges live so you see the result.

<!-- 15-0078 -->
**7. Honest feedback, one Undo.**

<!-- 15-0079 -->
- Every change shows at once: the changed part shows its new state, new items slide or fade in, a message offers Undo, rows show tiny live previews.

<!-- 15-0080 -->
- One Undo reverses any change.

<!-- 15-0081 -->
- Delete sits last in menus, in red, the only red button on a bar.

<!-- 15-0082 -->
- Before a big delete, a dialog asks: "Are you sure you want to delete this?", with the item's name (for example "Are you sure you want to delete the notebook Physics?").

<!-- 15-0083 -->
- Messages appear only for errors, for Undo, or for results not visible on screen.

<!-- 15-0084 -->
- AI changes are shown for approval first, with one-tap undo.

<!-- 15-0085 -->
- One problem message at a time: when several things go wrong, only the most important one shows; a bright banner for things that need me now, a calm banner for the rest.

<!-- 15-0086 -->
- Honest labels, no surprise costs: a free AI says "Free; Google may use data to improve products"; AI spends money only with my consent and within limits.

<!-- 15-0087 -->
- Anything the AI makes can be changed with the normal tools: a pen mark or highlight erased, a picture moved and resized, each shape, its text and each arrow changed, any text, card or mind map edited.

<!-- 15-0088 -->
**8. Fast is a feature.**

<!-- 15-0089 -->
- Local actions respond at once, with no spinners for things on the device.

<!-- 15-0090 -->
- New screens load only when opened, so the app starts fast.

<!-- 15-0091 -->
- While things move, up to 120 frames per second where the screen supports it, otherwise 60.

<!-- 15-0092 -->
- When nothing moves, the screen drops to a lower rate to save battery.

<!-- 15-0093 -->
- Movement uses spring animations: things keep their speed, then slow down and settle naturally.

<!-- 15-0094 -->
- When you drop a dragged item, a spring carries it into its place with the speed of your finger, and as it arrives it gives a light squeeze (bigger after a fast flick, barely visible after a slow drop): one smooth motion, never a snap or jump.

<!-- 15-0095 -->
- Anything can be grabbed mid-motion and follows the finger at once.

<!-- 15-0096 -->
- Each feature states its speed limit: the most time it may take.

<!-- 15-0108 -->
**11. Customisation you can see.**

<!-- 15-0109 -->
- Everything is customisable, and customising has its own proper screen, not a hidden list of switches.

<!-- 15-0110 -->
- That screen shows pictures of each choice, live previews that change as you adjust, and starter presets that set many options in one tap.

<!-- 15-0111 -->
- A setting is never just a word and a switch when a picture can show what it does.

<!-- 15-0112 -->
**12. The frame stays intact.**

<!-- 15-0113 -->
- The main bars and the side panel are solid and fixed.

<!-- 15-0114 -->
- Nothing floats over them or hides them, because the tools on them are what the work needs.

<!-- 15-0115 -->
- Pop-ups, selection bars and messages live inside the content area, never across the frame.

<!-- 15-0116 -->
- A floating bar joins the frame only once pinned.

<!-- 15-0117 -->
**13. Everything that opens can be closed, the same way everywhere.**

<!-- 15-0118 -->
- Every menu, pop-up, sheet and dialog has a ✕ to close it.

<!-- 15-0119 -->
- The ✕ has a 44 px tap area, so it is easy to hit even when the icon looks small.

<!-- 15-0120 -->
- Where it sits: on sheets, ✕ top left and ✓ top right; on small dialogs, ✕ top right.

<!-- 15-0121 -->
- Other ways to close: choosing an item, a tap outside, Esc, or scrolling the page. Quick pickers close themselves after a pick.

<!-- 15-0122 -->
- The first tap outside only closes; it never also presses what is underneath. Taps inside never reach the page.

<!-- 15-0123 -->
- One pop-up open at a time.

<!-- 15-0124 -->
- Closing never loses work by surprise: on a sheet nothing changes until ✓, and ✕ cancels. An edit or layout mode has ✓ to keep, ✕ to cancel and a Reset.

<!-- 15-0125 -->
- Dialogs: Enter confirms, Esc cancels; the footer has Cancel plus one action on the right.

<!-- 15-0126 -->
- Typing fields in the app (search and the like) get a ✕ to clear them, because Pencil typos are common.

<!-- 15-0127 -->
- Toasts carry ✕ and Undo. A reminder box's ✕ offers "Remind me later" and "Don't remind me", both undoable.

<!-- 15-0128 -->
- A card closes faster than it opens: 130 ms out, 200 ms in.

<!-- 15-0129 -->
- Two exceptions: the Action bar has no ✕ (its pin folds it instead), and the recording pill can never be dismissed, because it is the proof the microphone is on.

<!-- 15-0130 -->
- Full details: Part 3, More, sheets, dialogs and menus.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 1. Principles › Simple, but nothing lost</sub>

<!-- 15-0131 -->
#### Simple, but nothing lost

<!-- 15-0132 -->
**Beginner and Professional**

<!-- 15-0133 -->
- Beginners see calm essentials.

<!-- 15-0134 -->
- Professionals get everything, grouped by task, most-used first, with rare options one tap deeper.

<!-- 15-0135 -->
- Both levels customise the same way: anyone can add a feature with one click, or remove one they do not need. A beginner can build up towards Professional; a professional can trim down to only what they use. For example, the Beginner tool bar shows 3 of 10 tools, with "+" and edit to add the rest.

<!-- 15-0136 -->
- Customising works in two places: right where the feature sits (one click) and in Settings. Users shape anything to their own needs: whatever they want, however they want.

<!-- 15-0137 -->
- No feature is lost at either level; a removed feature can always be added back.

<!-- 15-0138 -->
- The words are the same at both levels.

<!-- 15-0139 -->
**One owner, one design**

<!-- 15-0140 -->
- First ask who the build is for.

<!-- 15-0141 -->
- A personal build (like the vault): the defaults are my picks: it starts in Professional, with every tool there. No first-run guides, no general-user tuning, no extra languages.

<!-- 15-0142 -->
- An app for other people: Beginner and Professional levels apply, and a guided tour runs on first launch, matched to experience (New, Used a little, Experienced). It can be replayed from Help.

<!-- 15-0143 -->
**New look, old features: all of them**

<!-- 15-0144 -->
"The theme and the colours I loved the new ones, but the functionality and the features I loved the old one. We did not utilize all the features. They were there for a purpose."

<!-- 15-0145 -->
- Every redesigned screen keeps every function of the old one.

<!-- 15-0146 -->
- A picture that drops a button, count, view, filter, menu or panel is wrong, however nice it looks.

<!-- 15-0147 -->
- Before a new screen is shown, it gets a checklist of the old features, each ticked off in the new picture.

<!-- 15-0148 -->
- We make a plan first, then build, so losing a feature is unlikely; the checklist is the safety check.

<!-- 15-0149 -->
**Never delete a look**

<!-- 15-0150 -->
"Don't delete the old stuff. If there is something new, just add a theme out of it, maybe a theme view, so that we don't lose features."

<!-- 15-0151 -->
- When a screen gets a new design, its old look is never thrown away.

<!-- 15-0152 -->
- The old look becomes a theme you can pick only when I say so.

<!-- 15-0153 -->
- Otherwise it is saved in History, with its picture, as a record.

<!-- 15-0154 -->
- Either way, no feature is lost.

<!-- 15-0155 -->
**Keep, but don't crowd**

<!-- 15-0156 -->
"Many features have been lost in the name of simplicity." "Nothing should be left untouched. At the same time, nothing important should be ruined just for the sake of keeping everything."

<!-- 15-0157 -->
*When simplifying:*

<!-- 15-0158 -->
- Every feature must still have a place afterwards.

<!-- 15-0159 -->
- Each leftover item is kept, changed or dropped, with a reason.

<!-- 15-0160 -->
*When it gets crowded:*

<!-- 15-0161 -->
- A crowded screen is flagged.

<!-- 15-0162 -->
- What is important is never ruined just to keep everything.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 1. Principles › The Sketchbook way</sub>

<!-- 15-0163 -->
#### The Sketchbook way

<!-- 15-0164 -->
**The eight Sketchbook rules**

<!-- 15-0165 -->
1. **Picture first, words label.** The drawing carries the idea; words only name things.

<!-- 15-0166 -->
2. **Clean bones, hand-made skin.** Strict spacing and alignment; loose pen, letters and paint. Pages look hand-made but are never cluttered: even spacing, clear blocks, balance.

<!-- 15-0167 -->
3. **One big idea per block.** Size shows importance: one big idea, smaller related things around it.

<!-- 15-0168 -->
4. **Every page is a path.** Numbers, arrows or a road guide the eye, so a page reads like a journey or a story: a road, a process, a storyboard.

<!-- 15-0169 -->
5. **Colour means something, the same everywhere.** Uniform in every theme: area colours, tab order, where things sit on each page kind, icon meanings, a heading with a bar under it.

<!-- 15-0170 -->
6. **Dashboards are clean maps, not drawings.** They read at a glance: percentages, cards, small charts, a heading with a bar under it. The hand-made style does not suit them; paint only as small accents.

   &#91;image: Reference: coloured number boxes with an icon, a big number and the change\]

   Picture: coloured number boxes with an icon, a big number and the change.

   &#91;image: Reference: a full analytics page built from calm modular blocks\]

   Picture: a full analytics page built from calm modular blocks: lots of information, nothing messy.

<!-- 15-0171 -->
7. **One drawing kit everywhere.** Boxes, dividers, numbers, bullets, task and idea icons, boxes joined by arrows, clouds and shapes that group ideas. Every theme draws the same set in its own way.

<!-- 15-0172 -->
8. **Clouds yes; glow, neon and gloss only where the theme fits.**
   - Clouds are allowed: cloud shapes that group ideas, and hand-drawn decorative clouds in small doses.
   - Sketchbook theme (warm paper and ink): no gloss, no neon. No glow either.
   - Galaxy graph and night visuals: glow fits ("bigger waves of light, more like a nebula"). Neon stays out, even there.
   - No generic "AI gloss" look anywhere.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 1. Principles › Not AI-made</sub>

<!-- 15-0206 -->
#### Not AI-made

<!-- 15-0207 -->
**What to avoid**

<!-- 15-0208 -->
- Inter or Roboto everywhere.

<!-- 15-0209 -->
- Purple-on-white gradients.

<!-- 15-0210 -->
- Glow and neon, except where the theme fits (see Sketchbook rule 8).

<!-- 15-0211 -->
- Glassy gloss on content.

<!-- 15-0212 -->
- Three identical feature cards.

<!-- 15-0213 -->
- Cookie-cutter layouts.

<!-- 15-0214 -->
- Flat empty backgrounds.

<!-- 15-0215 -->
- Placeholder text.

<!-- 15-0216 -->
**Instead**

<!-- 15-0217 -->
- Commit to one look.

<!-- 15-0218 -->
- Strong size and weight contrast.

<!-- 15-0219 -->
- Real content.

<!-- 15-0220 -->
- Many kinds of element, few of each.

<!-- 15-0221 -->
- "Fewer things at once, more useful."

<!-- 15-0222 -->
- Depth one tap away.

<!-- 15-0223 -->
**Quality bar**

<!-- 15-0224 -->
- Text contrast 4.5:1 or more; large text 3:1 or more; icons and controls 3:1 or more.

<!-- 15-0225 -->
- Touch targets 44 pt or more.

<!-- 15-0226 -->
- No overlap, no cut-off text.

<!-- 15-0227 -->
- Paint covers whole words.

<!-- 15-0228 -->
- Light and dark (night paper) both done.

<!-- 15-0229 -->
- iPad first; the PC uses the same design.

<!-- 15-0230 -->
**The finish line**

<!-- 15-0231 -->
No bugs, looks like the approved pictures, works properly, reliable, and refined in the small things (hover, selected and drag states in natural tones): "a finished product".


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 1. Principles › Real, meaningful content</sub>

<!-- 15-0232 -->
#### Real, meaningful content

<!-- 15-0233 -->
- **Tell the story, not just the count.** A view shows what went in, what came out, how long it took, how many rounds, the flow and what was learned. "Not I made a lot of pizzas, but this much flour was needed, this much is done, cooked this long, this many cycles."

<!-- 15-0234 -->
- **Real data, never generic.** Every chart, ring, board and flow shows our own real flow, read from our records. Visual quality now, no compromise.

<!-- 15-0235 -->
- **Stories must give an idea.** A summary story that tells nothing is a fault: "What do I get an idea from this story? It is meaningless."

<!-- 15-0236 -->
- **New parts look new and feel alive.** Cards that look like "the oldest kind of way" are rejected; every new part follows the new design rules and is visually interactive (tappable counts, live bars). A page format that is less interactive than earlier pages is sent back, even if its content passes.

<!-- 15-0237 -->
&#91;image: Reference: project cards with cover photos\]

<!-- 15-0238 -->
Project cards: cover photos make the page feel alive; clear order on each card (name, dates and category, progress, tasks left, days to deadline).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 2. Theme</sub>

<!-- 15-0279 -->
#### 2. Theme

<!-- 15-0280 -->
The theme is Sketchbook: one base theme shared by everything, plus small tweaks per task, with two looks only, Day and Night. No violet, no glass. Where an older shared rule differs from Sketchbook, Sketchbook wins.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 2. Theme › The Sketchbook look</sub>

<!-- 15-0281 -->
#### The Sketchbook look

<!-- 15-0282 -->
Final values live in the palette and token files; copy those, never retype colours.

<!-- 15-0283 -->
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

<!-- 15-0284 -->
**Lines, paint and paper**

<!-- 15-0285 -->
- Lines: ink (slightly wobbly) and clean only. No pencil line.

<!-- 15-0286 -->
- Paint: watercolour with few white specks; paint always covers the whole word or shape, never a thin line or a small dot behind it. Pencil colour may cover a whole note like a sticky note.

<!-- 15-0287 -->
- Paper: sketchbook cream; pencil paper is textured with fine grain.

<!-- 15-0288 -->
**Parts (drawing kit)**

<!-- 15-0289 -->
| Part | Chosen or liked |
| --- | --- |
| Title | icon on a big paint dot beside the title (loved); full paint behind the title; no thin one-line highlight |
| Boxes | ink box, pencil box (loved), colour outline (dashboards), container with a tab, pencil sticky note |
| Icons | Lucide, one meaning each; on a watercolour dot, pencil dot, or clean outline tile (dashboards); big drawn icon with paint; no pen or hand in pictures |
| Dividers, numbers | paint kit and pencil kit |
| Tags | handwritten; the database uses clear labels: icon + "Study page", coloured dot + "Active" |


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 2. Theme › Colours</sub>

<!-- 15-0290 -->
#### Colours

<!-- 15-0291 -->
**Day and Night**

<!-- 15-0292 -->
- Two themes only: Day and Night. Sepia is removed (my own removal); a saved "sepia" opens as Day. Day is the default.

<!-- 15-0293 -->
- Day and Night follow Obsidian. The theme follows Obsidian's own light or dark setting. Picking dark in Obsidian shows Night; tapping the Day card in the plugin's Settings switches Obsidian to light.

<!-- 15-0294 -->
- Drawings follow the theme. Every drawing (mind maps, summary boards, sketches, diagrams) uses a light paper (the AI's choice from the paper references) and dark ink by day, and the Night theme's own colours at night. Never a light day sheet on the Night screen.

<!-- 15-0295 -->
- Plain paper behind boards. No dotted background on canvas boards: a simple clean background in the theme's paper colour while the new look is on. With the new look off, Obsidian's default stays.

<!-- 15-0308 -->
**Final palette** (every text pair checked at 4.5:1 or more)

<!-- 15-0309 -->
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

<!-- 15-0310 -->
- Card-type pills (concept, example, question, problem, fix, source, my take) each have a soft tint and an ink; a type pill always shows icon + word, never colour alone.

<!-- 15-0311 -->
- Graph phase colours 0 to 8 are never a status, accent or danger colour.

<!-- 15-0312 -->
- Never type a colour by hand; change the palette and rebuild the tokens.

<!-- 15-0313 -->
- Faded text uses the muted colour, never opacity, so it still passes 4.5:1 by day and night (for example past days in a calendar).

<!-- 15-0314 -->
- Bar colours match the theme. Progress bars that are too dark or too bright for the theme are wrong.

<!-- 15-0315 -->
- One named contrast exception: the Day muted text at 4.49:1 is accepted as a named exception to the 4.5:1 rule; buttons under 44 pt are fixed in the polish round.

<!-- 15-0316 -->
- Open check: the "Again" wine red next to the Personal brick red must be checked on the real iPad screen at night.

<!-- 15-0317 -->
- Detail text (Day): #2B3445, a darker ink than muted for small detail lines in drawings, so they are never pale or blurry. Night: #DDD6C8, a slightly dimmer cream than the main ink.

<!-- 15-0318 -->
- **Paper is the AI's choice.** The exact paper colour is not fixed: the AI picks the paper that suits each page or drawing, from these references, all kept: cool light grey (#eceff1, the palette's Day paper), sketchbook cream, and the Database tab's warm papers (#fffaf3 by day; #1f1c19 / #2a2622 at night). The Night theme itself stays charcoal.

<!-- 15-0319 -->
&#91;image: Reference: final colours by day on the PC\]

<!-- 15-0320 -->
Final colours by day: Moonlit day paper, Mist side bar, ink outline on the open page.

<!-- 15-0321 -->
&#91;image: Reference: final colours by night on the PC\]

<!-- 15-0322 -->
Final colours by night: Hokusai warm dark paper, the old night highlight on the open page.

<!-- 15-0323 -->
&#91;image: Reference: the Database tab in the final colours\]

<!-- 15-0324 -->
Database tab, day and night.

<!-- 15-0325 -->
**Progress style**

<!-- 15-0326 -->
Bars for progress; a ring only for the Pomodoro clock; a donut only for parts of a whole; plain numbers for counts; the streak as plain text.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 2. Theme › Letters and fonts</sub>

<!-- 15-0327 -->
#### Letters and fonts

<!-- 15-0328 -->
- **Reading font:** Atkinson Hyperlegible ("easy to read"; picked over Nunito).

<!-- 15-0329 -->
- **UI font:** the system font first (SF on Apple devices), then Inter. Numbers in stats line up (tabular numbers); steady digits for timers.

<!-- 15-0330 -->
- **Headings** clean; handwriting only as small accents. Handwriting faces: Patrick Hand (titles), Kalam Bold (marker titles), Caveat (tiny notes and tags).

<!-- 15-0331 -->
- **Type scale:** display 40, h1 30, h2 24, h3 18, body 16, small 13, micro 11. Page text 15 px or more; text lines about 72 characters wide by default, changing automatically with text size and other reading settings.

<!-- 15-0332 -->
- **Frame sizes:** the frame uses only four sizes (h3, body, small, micro). Card and group labels are 12.5 px semibold, sentence case, no capitals or letter-spacing.

<!-- 15-0333 -->
- **No slashed zero.** Atkinson Hyperlegible's slashed zero ("Ø4") is turned off through font settings, or numbers use Nunito.

<!-- 15-0336 -->
**Quick fonts:** Easy to read (Atkinson Hyperlegible, the default), Classic (Literata), Handwritten (Patrick Hand).

<!-- 15-0339 -->
**More fonts:** Inter, Lexend, JetBrains Mono, Caveat, OpenDyslexic. A Bookerly-style reading face (Literata) is opt-in.

<!-- 15-0340 -->
**Fonts in more detail** (free, open licence, self-hosted): for long reading, Literata, Source Serif 4, Atkinson Hyperlegible and Lexend; for handwriting, Caveat, Kalam (also Devanagari, good for Hindi), Patrick Hand and Shantell Sans. Label the easy font "Easier reading", not "for dyslexia", and keep spacing sliders. Show each font in a live preview tile with my own sentence; cap the list. Fonts are self-hosted and load only when chosen or previewed.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 2. Theme › Icons</sub>

<!-- 15-0341 -->
#### Icons

<!-- 15-0342 -->
- **Style:** Lucide only, 1.75 stroke on a 24 grid, rounded ends, no fills, current text colour.

<!-- 15-0343 -->
- **Sizes:** 20 in the app, 16 in dense rows, 24 in the side rail.

<!-- 15-0344 -->
- **Icon tiles:** a 32 px square, radius 8, soft accent or grey fill.

<!-- 15-0345 -->
- **Levels:** Beginners see icons only; Professionals see icon and name.

<!-- 15-0346 -->
- **Labels:** every icon-only button has a screen-reader label and a tooltip.

<!-- 15-0347 -->
- **Picks:** Library = books on a shelf; Notebooks = ruled notebook; Review = repeat arrows around a card. Pen, pencil, marker and highlighter each get their own icon.

<!-- 15-0348 -->
- **Never:** arrow characters used as icons; a sparkle icon; old icons in a new picture.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 2. Theme › Spacing, corners and layers</sub>

<!-- 15-0353 -->
#### Spacing, corners and layers

<!-- 15-0354 -->
- **Spacing:** 4-point grid only: 2, 4, 8, 12, 16, 20, 24, 32, 40, 48 (48 is the normal top; 64 and 80 only when needed, for rare big page-level gaps such as around a large banner). Inside a control 8 to 12; related items 8; groups 16 to 24; sections 32 to 48. Page margins: 16 phone, 24 tablet, 32 desktop.

<!-- 15-0355 -->
- **Radius:** input 8, menu and well 14, card and dialog 20, sheet 24, chips pill, toast 14 (pill on one line). Buttons, chips and segmented controls are pills; chips inside rows and shortcut keys 6; sidebar and command palette 16.

<!-- 15-0356 -->
- **Nested corners:** inner radius = outer radius minus padding.

<!-- 15-0357 -->
- **Layers, low to high:** base 0, sticky 10, rail and tab bar 20, floating bar 25, drawers 30, sheet 35, dialog 40, pop menu 45, status bar 50, pills 55, toast 60. A menu opened inside a dialog shows on top of it, so every choice can be seen.

<!-- 15-0358 -->
- **Elevation:** resting card, menu, dialog; day shadows light and blue-ink tinted, night shadows black and deeper.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 2. Theme › Motion</sub>

<!-- 15-0361 -->
#### Motion

<!-- 15-0362 -->
| Name | Value | Used for |
| --- | --- | --- |
| fast | 120 ms | hover, press, colour |
| medium | 180 ms | menus, tooltips, chips |
| slow | 240 ms | dialogs, sidebar, card flip |
| card open / close | 200 ms / 130 ms | fade, scale .96 to 1, rise 6 px |
| new pick | .93 to 1 in 280 ms | a chosen option pops |
| changed control | nothing extra | the control's own change shows it |
| press | scale .97 | buttons |

<!-- 15-0363 -->
- Curve: cubic-bezier(0.22, 1, 0.36, 1), ease-out, no bounce (except the satisfying motion below). Exit takes about two thirds of the enter time (80 / 120 / 160). A gentle spring with no visible bounce for toggles and drops. A switch's knob (thumb) slides across in about 380 ms (see the satisfying motion below).

<!-- 15-0364 -->
- Satisfying motion: real springs, like Apple, with a little game feel, like dropping a troop in Clash Royale. Used for drag and drop, the main button presses and card decks; everything else stays calm. Everything that moves here uses a spring, not a fixed time: it keeps the finger's speed when let go, moves in one continuous motion (no stop and start), and can be grabbed again mid-motion. Spring: stiffness about 170, damping about 26 (no visible bounce). One feel, adjusted for size and distance so it feels the same: things that travel far, like a tool bar docking to a side, use a softer spring (about 110 and 21), carry only about half of the flick speed, and change shape smoothly (about 420 ms) when they turn upright; bigger things lift less (cards 1.1×, bars and decks about 1.06×, text boxes 1.05×, list rows 1.04×). The same feel everywhere something is dragged: cards, list rows, text boxes, bars (docking too) and card decks; text boxes lift a little less (1.05). Pick up: a quick wiggle (about 300 ms), a lift to 1.1× with a deeper shadow, a soft paper tap and a tiny vibration. Drag: the item sticks to the finger with no lag; a see-through copy shows where it will land (lists also show a drop line). The landing spot pops in the theme's own accent colour, so it is clear where the item will dock without breaking the calm: a soft accent fill with a dashed accent border, and the drop line and dock zones in the same accent. In any theme, take its accent; in Sketchbook that is blue (Day: fill #dae7f3, border and line #1d65a0; Night: fill #2d3441, border and line #9cbbe3), and the other items spring aside to make room. Drop: the spring carries the item into place; as it arrives it gives a light squeeze, bigger after a fast flick and barely visible after a slow drop, with a quiet wood tap and a tiny vibration. Let go without moving: it springs back into the same spot with the same gentle settle and squeeze. Tapping the pin gives the same light squeeze and a soft click. New items spring in. Sounds: short (30 to 150 ms), soft, low and warm, never sharp; paper and wood only; they can be turned off in Settings. Switches: the knob slides in about 380 ms, stretches a little while pressed, and makes a soft click. Main buttons: press in to about 0.93× in 60 ms with a paper tap, then spring back in about 300 ms; ordinary buttons keep the calm press (0.97×, about 120 ms). Card decks: flick the top card sideways to send it to the back; a small drag springs it back; the cards behind sit slightly smaller and lower. The wiggle plays the moment an item is picked up, after any hold that item needs. Sounds start only after the first tap, because phones block sound until then. Reduced motion: no wiggle, squeeze or spring; the item simply moves into place. The approved demo of all of this is the "Satisfying motion demo" page (https://claude.ai/artifact/Qhcp7ERoLJ4fbfo9CXzeZd): build it the same way in every app.

<!-- 15-0365 -->
- Nothing extra on a changed control: the control's own change is the proof, with no glow and no ink tick; each change is still one Undo.

<!-- 15-0366 -->
- Reduced motion: every movement becomes a 120 ms fade; lifting, gliding, sliding and card motion become instant, but the states still change.

<!-- 15-0367 -->
- Nothing animates while typing or drawing.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 2. Theme › Component looks</sub>

<!-- 15-0370 -->
#### Component looks

<!-- 15-0371 -->
- **Buttons:** main (accent fill, pill), secondary (light fill, border), soft (soft accent fill), ghost (no fill), danger (wine red). Each has normal, hover, pressed (scale .97), focus ring, disabled (40 %), and loading (spinner replaces the icon, width stays).

<!-- 15-0372 -->
- **Inputs:** 44 high, radius 8, label above, hint below. Errors show a red border plus an icon and a message, never colour alone.

<!-- 15-0373 -->
- **Cards:** light surface, radius 20, padding 16; hover lifts; selected shows a 1.5 px accent ring; pressed scale .99; while dragged, a card lifts and tilts 2°, with the tilt off under reduced motion.

<!-- 15-0374 -->
- **Menus:** solid paper, rows radius 8, group labels small, shortcuts on the right, danger items last after a divider.

<!-- 15-0375 -->
- **Tabs and segmented controls:** a pill track; the selected pill slides. Tabs inside pages may use an underline.

<!-- 15-0376 -->
- **Active tool:** shows by more than colour: a short ink underline sits under the chosen tool, not only a colour tint.

<!-- 15-0377 -->
- **Chips:** pill, 28 high, optional × with a full-size tap area.

<!-- 15-0378 -->
- **Toasts:** solid; pause on hover.

<!-- 15-0379 -->
- **Dialogs:** at most 420 wide, main action last, Esc closes.

<!-- 15-0380 -->
- **Loading:** skeleton blocks at the content's real size, shown after 300 ms; no shimmer under reduced motion.

<!-- 15-0381 -->
- **Focus:** a 2 px accent ring with a 2 px gap on every control.

<!-- 15-0382 -->
- **Scroll bars:** one shared scroll bar for every list, never two side by side, with at least 3:1 contrast: a thin pill on a track, with no arrows.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 2. Theme › Density</sub>

<!-- 15-0383 -->
#### Density

<!-- 15-0384 -->
- **Comfortable** (default): 44 pt controls and rows.

<!-- 15-0385 -->
- **Compact:** tightens spacing only, one step down in lists. Targets stay 44 and text never shrinks.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 2. Theme › How the theme works</sub>

<!-- 15-0388 -->
#### How the theme works

<!-- 15-0389 -->
- Everything uses named values (tokens): colours, spacing, radius, type, shadow and motion. No typed-in hex codes or arbitrary pixel values.

<!-- 15-0390 -->
- Feelings become numbers: an answer like "too heavy" or "too round" is turned into a number by the AI and written back into the theme, so nothing is guessed.

<!-- 15-0391 -->
- To use the look in another app: copy the tokens file and the fonts folder (free OFL fonts), use the variables for colours, paper, fonts, radii and spacing, build screens from the parts and follow the rules.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens</sub>

<!-- 15-0392 -->
#### 3. App screens

<!-- 15-0393 -->
The whole UI: layouts, components, wireframes and mock-ups.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › The frame</sub>

<!-- 15-0394 -->
#### The frame

<!-- 15-0395 -->
**Side rail**

<!-- 15-0396 -->
- Order: logo, then the main spaces, then Day/Night, then the gear.

<!-- 15-0397 -->
- 56 wide, with 44 buttons.

<!-- 15-0398 -->
- The active space gets a soft fill and a 3 px edge bar.

<!-- 15-0399 -->
- Badges show counts ("17 due").

<!-- 15-0400 -->
- Spaces can be hidden, except the main one.

<!-- 15-0401 -->
- The gear opens one menu, the same everywhere.

<!-- 15-0402 -->
- On phones the rail becomes a bottom tab bar, with "More" holding the gear menu.

<!-- 15-0403 -->
**Top bar**

<!-- 15-0404 -->
- 52 high, flat.

<!-- 15-0405 -->
- Left to right: side bar toggle, panel toggle, breadcrumbs, "Saved", Search (Ctrl K), at most 3 screen actions with "Done" last.

<!-- 15-0406 -->
- Undo and Redo per device: on the iPad, Undo and Redo both sit on the tool bar; on the iPhone, Undo sits on the tool row and Redo waits in ⋯ (it can be added to the row with Customise bar…); the PC has no buttons, only the keys (Ctrl+Z Undo; Ctrl+Shift+Z or Ctrl+Y Redo).

<!-- 15-0407 -->
- A screen's own title and tabs sit in the content, never in the top bar.

<!-- 15-0410 -->
**Side bar and left panel**

<!-- 15-0411 -->
- The side bar lists what the space holds; the panel shows what is open, with tabs (for example Pages, Outline, Resources).

<!-- 15-0412 -->
- Docked on wide screens, drawers on phones. On an upright iPad the side bar slides over the page.

<!-- 15-0413 -->
- The current item is highlighted and centred.

<!-- 15-0414 -->
- Hold and drag to reorder, with Undo.

<!-- 15-0417 -->
**The side bar look, learned from Cupertino**

<!-- 15-0418 -->
- Top-level folders are bold headers with a chevron; children are lighter and indented.

<!-- 15-0419 -->
- No file icons on note rows. Type icons only on things that are not notes, such as a .base table or a .canvas board.

<!-- 15-0420 -->
- Almost no colour (Cupertino tints the frame by only 2 %).

<!-- 15-0421 -->
- Archive rows are quiet.

<!-- 15-0422 -->
- Page tabs are a floating pill, centred.

<!-- 15-0430 -->
**The final side bar (loved)**

<!-- 15-0431 -->
&#91;image: Screen: Side bar, final\]

<!-- 15-0432 -->
Final side bar: loved.

<!-- 15-0433 -->
&#91;image: Screen: Side bar, groups at the bottom and gear menu\]

<!-- 15-0434 -->
Groups at the bottom and the gear menu: loved.

<!-- 15-0435 -->
&#91;image: Screen: Side bar, Projects open\]

<!-- 15-0436 -->
Projects open: loved.

<!-- 15-0437 -->
&#91;image: Screen: Side bar, areas\]

<!-- 15-0438 -->
Side bar, areas.

<!-- 15-0439 -->
**Scrolling**

<!-- 15-0440 -->
- The page itself never scrolls; only the inner areas do.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Bars</sub>

<!-- 15-0441 -->
#### Bars

<!-- 15-0442 -->
**Five names, used everywhere**

<!-- 15-0443 -->
- Tool bar, Action bar, Selection bar, Hold menu, Mini circle bar (a bar folded into a small circle). ("Pickers" are now called Selection bar.)

<!-- 15-0444 -->
- The same tool never appears in two bars; the second bar holds only what the first does not.

<!-- 15-0445 -->
- "Every change must be applied everywhere the thing is used."

<!-- 15-0450 -->
**Tool bar ("organised like GoodNotes")**

<!-- 15-0451 -->
- Tools: Undo and Redo first, at the far left (on the iPhone, Undo here and Redo in ⋯), then Text, Pen, Eraser, Shapes, Lasso, Insert, then ⋯ (with ▾, ending in "Customise bar…") and Minimise.

<!-- 15-0452 -->
- Backspace and New line sit side by side (hold New line for Heading, Checklist, Divider).

<!-- 15-0453 -->
- Hold and slide picks a tool.

<!-- 15-0454 -->
- Tap a tool: it becomes active (accent tint) and its row appears below. Tap again: its card opens. One card at a time; taps inside a card never reach the page; the text selection is kept.

<!-- 15-0455 -->
- Tool row: 44 px chips on one line, never scrolling sideways; names fold first, then into "⋯ n". Order: options, Favourites, a hairline, "+" and "☰".

<!-- 15-0456 -->
- Tool options read in this order: type ▾, then size, then colour, then feel. Only 3 or 4 colours show; the rest sit under ▾.

<!-- 15-0457 -->
- Colour is shown as a dot with no name; size is shown visually, not as a word like "medium".

<!-- 15-0458 -->
- Pen: Type ▾ (six tiles with a sample stroke: Fountain, Ballpoint, Brush, Pencil, Marker, Highlighter), Size ▾ (three dots), Colour ▾ (six swatches; Pro adds your own), Feel ▾, Favourites.

<!-- 15-0459 -->
- Text: Box ▾, Format ▾ (tabs Text, Style, Paragraph; active styles show "on"), B, I, Favourites.

<!-- 15-0460 -->
- Insert card: Picture, Table, Shape, Camera, Callout, Card. Pro adds File, Audio, Write pad, Handwriting, Tape, Magnifier, Ruler, page links, database, mind map, templates.

<!-- 15-0461 -->
- Favourites on every tab: "+" adds (tool, setup, preview, name); "☰" organises (live preview, drag, move to start or end, remove with Undo, reset). Favourites are capped at about 5 so the row stays calm.

<!-- 15-0462 -->
- "All tools" is grouped by task and searchable. Icon-only tools get a long-press tooltip and a "What is this?" line.

<!-- 15-0463 -->
- "Back to (tool)" chip (Professional): shows the last tool's icon; one tap swaps back.

<!-- 15-0464 -->
- The ⋯ menu pattern: a top row of icon tiles with labels, then folded ▾ groups, all folded when it opens. Items already on the bar are left out.

<!-- 15-0465 -->
- Every tool icon shows clearly what it does, with even proportions; no two icons look alike (learn from GoodNotes, Notability, OneNote and Apple Notes). A sticky-note button looks like a sticky note.

<!-- 15-0466 -->
- Controls keep enough distance from the typing cursor and from each other (for example the scroll arrow apart from Backspace), so nothing is pressed by mistake.

<!-- 15-0467 -->
- Wherever a row has more items than fit, a tiny scroll indicator shows it, the same everywhere: "it takes very little to no space and it's really pretty".

<!-- 15-0470 -->
**Editing and layouts of the tool bar**

<!-- 15-0471 -->
- Edit it on the bar itself: touch and hold, drag, Done. Core tools are locked; removed tools wait in a "More tools" tray.

<!-- 15-0472 -->
- The tool bar has a Customise option to choose and order tools; the old app's tools (lasso, text, pen, eraser and the rest) come to it.

<!-- 15-0473 -->
- While dragging a bar, faint drop zones show where it will land.

<!-- 15-0474 -->
- Layouts (Pro): Beginner, Professional, up to 3 of your own, per device, reset.

<!-- 15-0475 -->
&#91;image: Feature picture: Tool bar you can edit\]

<!-- 15-0476 -->
Tool bar you can edit.

<!-- 15-0477 -->
**Tool bar while writing**

<!-- 15-0478 -->
- Only one of our keyboard bars at a time.

<!-- 15-0479 -->
- "Hide tool bar while writing": the tool bar can hide itself and leave a small "Show toolbar" pill.

<!-- 15-0480 -->
- The floating format bar keeps its size and place.

<!-- 15-0481 -->
- Dark mode draws the default black pen as light ink.

<!-- 15-0482 -->
- On the iPhone the tool bar starts folded as a small circle in a bottom corner, above Obsidian's own mobile toolbar. A tap opens it; scrolling, a tap on the page or » folds it again. Why: no Pencil on the iPhone, mostly keyboard typing. iPad and PC are unchanged.

<!-- 15-0483 -->
**Folding into a circle (iPhone)**

<!-- 15-0484 -->
"Should just scroll away ... into a circle kind of thing" in a corner, and open again when needed. Why: on the iPhone there is no Pencil and most work is typing; the bar is mainly for the iPad.

<!-- 15-0485 -->
- Folded at the start: the Mini circle bar, a small round button showing the icon of the active tool (the pen at first), in the bottom right corner, just above Obsidian's own mobile bar.

<!-- 15-0486 -->
- Folded, the page gets the top space back, so more lines show while you type.

<!-- 15-0487 -->
- The circle moves up and down with the keyboard and never covers the text you type.

<!-- 15-0488 -->
- Obsidian's own bar above the keyboard, and the keyboard, do not change.

<!-- 15-0489 -->
- Holding the circle moves it; it needs no grip. A tap on the circle opens the same two-row bar as the approved iPhone look, in its place at the top; the page moves down and the circle hides.

<!-- 15-0490 -->
- Undo is on the tool row, one tap; Redo waits in ⋯ with the other extra tools, and can be added to the row with Customise bar…

<!-- 15-0491 -->
- » folds the bar back into the circle. Scrolling the page or tapping the text also folds it; you never need to close it by hand.

<!-- 15-0492 -->
- Folded or open is saved on each device, not synced.

<!-- 15-0493 -->
- iPad keeps the full bar (made for the iPad and the Pencil); the PC does not change.

<!-- 15-0494 -->
&#91;image: Picture: the fold in three steps, folded, bar open, folded again\]

<!-- 15-0495 -->
The whole flow: folded, tap the circle, bar open; scroll, tap the page or », folded again.

<!-- 15-0496 -->
&#91;image: Picture: step 1, folded, the circle in the bottom right corner, Day and Night\]

<!-- 15-0497 -->
Step 1, folded: the start state, Day and Night.

<!-- 15-0498 -->
&#91;image: Picture: step 2, tap the circle and the two-row bar opens\]

<!-- 15-0499 -->
Step 2, the bar open.

<!-- 15-0500 -->
&#91;image: Picture: step 3, scroll or tap the page and the bar folds\]

<!-- 15-0501 -->
Step 3, the bar folds by itself.

<!-- 15-0504 -->
**Floating tool bar: one rulebook for both apps**

<!-- 15-0505 -->
One set of floating tool bar rules for both the Learning Notes app and the Obsidian plugin:

<!-- 15-0506 -->
| Topic | Where the rules are |
| --- | --- |
| 1. Folding into a circle (iPhone) | Folding into a circle (iPhone), above |
| 2. Pin icon (pinned and unpinned) | Moving, docking and pinning a bar |
| 3. Six-dot grip | Moving, docking and pinning a bar |
| 4. Docking on four sides, and the gaps near the frame borders | Moving, docking and pinning a bar |
| 5. Where a bar rests after drag and drop | Moving, docking and pinning a bar; Action bar |

<!-- 15-0507 -->
**Action bar (one bar for any selection)**

<!-- 15-0508 -->
- No fixed place: it floats near the selection and never covers it (tries below, above, right, left). It never goes over the words or past the page.

<!-- 15-0509 -->
- Starts with ⠿ and the pin (empty = floating, filled = pinned; no ✕). A pin keeps it in place; the grip drags and docks it on four sides, per device. It ends with », which folds it into the Mini circle bar, a small circle (like the iPhone tool bar); a tap on the circle opens it again, and holding the circle moves it (it needs no grip). The pin and the fold are separate: pinned with nothing selected, the bar stays open in its place until you press ».

<!-- 15-0510 -->
- Caret or words: B/I ▾, Colour, Size, Font, Highlight, Cut, Copy, Paste ▾, Delete, ⋯ (Make card, Add to summary, Revise mark, Customise bar…; words add Link).

<!-- 15-0511 -->
- Box: Edit text, B/I ▾, Colour, Size, Font, Align ▾, List ▾, Box style, then the same ending. Picture: the ending only.

<!-- 15-0512 -->
- Paste ▾ remembers the last format per notebook; one press pastes.

<!-- 15-0513 -->
- Look: Size shows the number + ▾; Font shows "Aa" + ▾; Colour is a filled circle + ▾ ("never a letter with a line"); Box style is a rounded square with a colour drop; every list button has ▾; Paste is one split button; Delete is the only red.

<!-- 15-0514 -->
- "Keeps Cut, Copy, Paste and Delete where my hand expects them, and stays put when I pin it." Nothing moves.

<!-- 15-0515 -->
&#91;image: Close-up: the six-dot grip and the pin at the top of the Action bar\]

<!-- 15-0516 -->
Close-up: the six-dot grip (drag) and the pin (keeps the bar in one place).

<!-- 15-0517 -->
&#91;image: Close-up: Undo, ⋯ and the » fold arrow on the bar\]

<!-- 15-0518 -->
Close-up: » (callout 6, drawn here as a double up-arrow) folds the bar into a circle.

<!-- 15-0519 -->
&#91;image: Close-up: the bar folded into a small circle\]

<!-- 15-0520 -->
Close-up: the folded circle; a tap opens the bar again, and holding it moves it.

<!-- 15-0521 -->
**Moving, docking and pinning a bar**

<!-- 15-0522 -->
- A bar's room is the page column inside the app frame, less any panel lying over it. It never sits over the rail, the side bar or the top bar.

<!-- 15-0523 -->
- The page column keeps a small gap near each of its four borders: top, left, right and bottom. These are the dock zones. While you drag, they show as faint labelled strips (TOP, LEFT, RIGHT, BOTTOM).

<!-- 15-0524 -->
- Drag by the six-dot grip ⠿ (44 px hit area). A tap on the grip (the finger moves under 8 px) moves nothing.

<!-- 15-0525 -->
- Dropped within 24 px of an edge, the bar docks there. By finger, the left and right zones reach 96 px from the edge and top and bottom 64 px, because the iPad takes the very edge. A touch the system cancels inside a zone still docks.

<!-- 15-0526 -->
- Docked left or right, the bar stands upright in the gap beside the page; docked top or bottom, it lies flat. It rests in its own gap over the page; the page does not move.

<!-- 15-0527 -->
- Dragged along a docked edge, it slides along that edge. Dropped half off the screen, it settles back fully inside.

<!-- 15-0528 -->
- The pin: empty = floating, filled = pinned. Pinned or docked, the bar stays on every page and after a restart, stored on the device. Pinned, it joins the frame: nothing covers it.

<!-- 15-0529 -->
- Unpinned, it floats at the first free of the five places (below, above, upright right, upright left, under the Tool bar).

<!-- 15-0530 -->
- When a panel opens over the page, a docked bar re-docks to the new edges at once. A pinned bar with no room left folds (the pin is kept) and comes back when the panel closes.

<!-- 15-0531 -->
- Pinned with nothing selected, it stays open in its place. » folds it into a small circle; a tap on the circle opens it again.

<!-- 15-0532 -->
- A press on the bar never reaches the page: no caret move, no typing, no ink behind. While the grip is held, and for 450 ms after, the page takes no touch.

<!-- 15-0533 -->
- A floating bar is at most 760 px wide, starts centred just above the bottom edge, and keeps its place as a share of the room it has.

<!-- 15-0534 -->
- Minimised bars become chips on the right edge, starting 64 px below the top bar, stacked 8 px apart.

<!-- 15-0535 -->
&#91;image: Screenshot: the four dock zones while dragging the bar\]

<!-- 15-0536 -->
The four dock zones inside the page column, shown while dragging.

<!-- 15-0537 -->
&#91;image: Screenshot: bar docked on the right, upright, with the grip and the pin\]

<!-- 15-0538 -->
Docked on the right: the bar stands upright in the gap beside the page, with the six-dot grip and the pin at the top.

<!-- 15-0539 -->
&#91;image: Screenshot: bar docked at the bottom\]

<!-- 15-0540 -->
Docked at the bottom.

<!-- 15-0541 -->
&#91;image: Screenshot: pinned bar with nothing selected\]

<!-- 15-0542 -->
Pinned, with nothing selected (older look with ⋯ and ✕; now the pinned bar stays open, and » folds it into a circle).

<!-- 15-0543 -->
**Customise bar…**

<!-- 15-0544 -->
- The last row of ⋯, on every bar; it opens on the kind of selection you are in.

<!-- 15-0545 -->
- Presets (Edit, Study, or your own), one set of buttons for each kind of selection, and a live preview.

<!-- 15-0546 -->
- Drag ≡ to reorder; − sends a button under ⋯; + brings it back onto the bar; Reset puts the standard back.

<!-- 15-0547 -->
- ✓ saves and closes; ✕ closes and keeps the old set. Sets are stored on the device.

<!-- 15-0548 -->
- Nothing can be lost: every button is on the bar or under ⋯. The Mini circle bar has its own tab here too, so it can be customised like every other bar.

<!-- 15-0549 -->
- Mini circle bar: it shows the icon of the tool that is active right now. Its tab in Customise bar… lets each person add the few tools they always use (for example two or three) to reach them from the circle, or grow it into a complete tool bar. It offers the same customising as the tool bar; only because it is small does it start with one tool by default.

<!-- 15-0550 -->
**Hold menu (right-click or long-press)**

<!-- 15-0551 -->
- A small row at the press point.

<!-- 15-0552 -->
- Beginner: Cut, Copy, Paste ▾, Delete, ⋯.

<!-- 15-0553 -->
- Full: Paste ▾, Copy, Cut, Duplicate, Turn into ▾, Colour ▾, Add to favourites, Comment, Delete.

<!-- 15-0554 -->
- ⋯ opens a command list in place.

<!-- 15-0555 -->
- Works on rows too (pages, notebooks, tasks).

<!-- 15-0556 -->
- Never covers selection handles.

<!-- 15-0557 -->
- Right-click always opens it, also on a misspelled word.

<!-- 15-0558 -->
**Selection bars**

<!-- 15-0559 -->
- Colour: one click applies and closes; an accent ring marks the chosen one.

<!-- 15-0560 -->
- Font: three quick fonts, each in its own face, plus "More fonts…"; ✓ on the current one.

<!-- 15-0561 -->
- Size: slider, −, number, + with a live sample; one Undo per drag.

<!-- 15-0562 -->
&#91;image: Reference: our approved selection bar with presets\]

<!-- 15-0563 -->
Our own approved picture: a selection bar with presets.

<!-- 15-0564 -->
**Floating bars**

<!-- 15-0565 -->
- Bottom centre, always with a minimise button.

<!-- 15-0566 -->
- The minimise button is big and easy to see; a gentle reminder highlight can show where it is.

<!-- 15-0567 -->
- Minimised bars become an accent chip on the right edge, with an icon and a label.

<!-- 15-0568 -->
- Content keeps 84 px clear at the bottom.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › More, sheets, dialogs and menus</sub>

<!-- 15-0578 -->
#### More, sheets, dialogs and menus

<!-- 15-0579 -->
**Closing, the same everywhere**

<!-- 15-0580 -->
- Every menu, pop-up and dialog has a ✕ to close it.

<!-- 15-0581 -->
- Pop-ups: one open at a time; the ✕ is 44 px; they close on choosing, on a tap outside, on Esc or on scroll.

<!-- 15-0582 -->
- Cards and sheets are a layer: taps inside never reach the page; the first tap outside only closes.

<!-- 15-0583 -->
- An edit or layout mode has ✓ to keep, ✕ to cancel and a Reset. Done and Delete must be easy to see; a Done with no purpose is removed.

<!-- 15-0584 -->
- Every typing field inside the app (search and the like, not the page itself) gets a ✕ to clear it, because Pencil typos are common.

<!-- 15-0585 -->
- Reminder boxes have a ✕ that offers "Remind me later" and "Don't remind me", both undoable.

<!-- 15-0586 -->
**More**

<!-- 15-0587 -->
- One control per screen, last, with ▾, ending in "Customise bar…".

<!-- 15-0588 -->
&#91;image: Reference: More first and dots last, or one control\]

<!-- 15-0589 -->
More and the three dots. Decided: B plus an arrow, one control, last ("cleaner like this").

<!-- 15-0590 -->
**More sheet**

<!-- 15-0591 -->
- A fixed box, 376 wide, whose size never depends on content.

<!-- 15-0592 -->
- ✕ top left, ✓ top right.

<!-- 15-0593 -->
- Pick on top, edit below. Nothing changes until ✓.

<!-- 15-0594 -->
- The page stays visible beside it for live previews.

<!-- 15-0595 -->
&#91;image: Reference: where the check and cross sit on sheets\]

<!-- 15-0596 -->
Check and cross on sheets. Decided: A, ✕ top left, ✓ top right.

<!-- 15-0597 -->
&#91;image: Reference: More sheet width 440 or 376\]

<!-- 15-0598 -->
Sheet width. Decided: B, 376 ("the smaller the better here").

<!-- 15-0599 -->
&#91;image: Screen: Home, + View sheet\]

<!-- 15-0600 -->
The "+ View" sheet: loved.

<!-- 15-0601 -->
&#91;image: Screen: Calendar, add session sheet\]

<!-- 15-0602 -->
The "+ Add session" sheet: loved.

<!-- 15-0603 -->
**Page ⋯ sheet**

<!-- 15-0604 -->
- Beginner: 8 items (Rename, Move, Duplicate, Export, History, Lock, Delete, Reading mode).

<!-- 15-0605 -->
- Pro: groups Page, View, Share, Protect, Tools; up to 5 pinned tiles on top.

<!-- 15-0606 -->
**Small dialogs**

<!-- 15-0607 -->
- Centred, at most 420 wide, corner radius 20 (the same as cards).

<!-- 15-0608 -->
- ✕ top right; title 17 px.

<!-- 15-0609 -->
- Footer: Cancel plus one action on the right.

<!-- 15-0610 -->
- A destructive action is in danger red and asks "Are you sure you want to delete \[name\]?", as in principle 7.

<!-- 15-0611 -->
- Enter confirms, Esc cancels.

<!-- 15-0612 -->
**Pop menus and pop-ups**

<!-- 15-0613 -->
- 44 px rows, icon and words; danger items last, after a divider.

<!-- 15-0614 -->
- An explanation (like "Built from") opens as a pop-up over the page, never by replacing the page, so I don't lose where I was.

<!-- 15-0615 -->
&#91;image: Screen: Home, where this comes from pop-up\]

<!-- 15-0616 -->
The "Where this comes from" pop-up: loved.

<!-- 15-0617 -->
&#91;image: Screen: Database, columns pop-over\]

<!-- 15-0618 -->
Study columns and the Columns switches: loved.

<!-- 15-0619 -->
**"/" command list (writing menu)**

<!-- 15-0620 -->
- Beginner: about 12 items (Basic, Study, Insert) plus "Show all" (Basic, Lists, Study, Media, Data, Page).

<!-- 15-0621 -->
- Filter by name, recent 3, favourites, "Arrange this menu", "My blocks".


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Toasts and messages</sub>

<!-- 15-0622 -->
#### Toasts and messages

<!-- 15-0623 -->
**Toasts**

<!-- 15-0624 -->
- A pill at the bottom right, on every device, with ✕ and Undo. One at a time.

<!-- 15-0625 -->
- Only for Undo and problems, never a plain "done".

<!-- 15-0626 -->
- A plain message stays 2.6 s. A message with Undo stays 8 s, and every Undo message carries an Undo icon.

<!-- 15-0627 -->
- Map and graph-like views keep their side Undo and Redo buttons; everything else uses the 8-second Undo message.

<!-- 15-0628 -->
- A full pill on one line; corner 14 on two lines.

<!-- 15-0629 -->
- A toast never replaces an Undo toast, and never covers a title or a sheet footer.

<!-- 15-0630 -->
- Bottom-right stack, from low to high: status bar, then pills, then toast.

<!-- 15-0631 -->
&#91;image: Reference: toast as a pill at the bottom centre or a box at the bottom right\]

<!-- 15-0632 -->
Toasts. Decided: a pill, but at the bottom right on every device, with ✕ and Undo.

<!-- 15-0633 -->
**Calm problem messages**

<!-- 15-0634 -->
- A refused paste says "Couldn't paste. Try again." and nothing changes.

<!-- 15-0635 -->
- A refused camera shows one plain line, "Allow the camera in Settings", with how to do it.

<!-- 15-0636 -->
**The recording pill**

<!-- 15-0637 -->
- It can never be folded away or dismissed, because it is the proof the microphone is on.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Sizes</sub>

<!-- 15-0638 -->
#### Sizes

<!-- 15-0639 -->
The frame uses one small set of fixed sizes, all in px.

<!-- 15-0640 -->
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

<!-- 15-0641 -->
**Breakpoints:** two only, 640 (phone) and 1180 (wide).

<!-- 15-0642 -->
**Layers, low to high:** base 0, sticky 10, rail and tab bar 20, floating bar 25, drawers 30, sheet 35, dialog 40, pop menu 45, status bar 50, pills 55, toast 60. A menu opened inside a dialog shows on top of it. While a dialog is open, the page behind it is dimmed and locked, so a stray tap selects nothing there; a tap outside an open menu closes only the menu.

<!-- 15-0643 -->
&#91;embedded content: Layers · a menu inside a dialog\]

<!-- 15-0644 -->
Layers: a menu opened inside a dialog sits on top, so every choice can be seen.

<!-- 15-0645 -->
&#91;image: Screen: Home, where this comes from pop-up\]

<!-- 15-0646 -->
Layers: the "Where this comes from" pop-up sits above the page, and the page behind it stays still.

<!-- 15-0647 -->
&#91;image: Screen: Database, columns pop-over\]

<!-- 15-0648 -->
Layers: the Columns pop-over sits above the table it changes.

<!-- 15-0649 -->
&#91;image: Reference: side list width 288 or 264\]

<!-- 15-0650 -->
Side bar width: 288 ("a bit bigger, easier to tap").

<!-- 15-0651 -->
&#91;image: Reference: tool bar height 64 or 52\]

<!-- 15-0652 -->
Tool bar height: 64.

<!-- 15-0653 -->
&#91;image: Reference: More sheet width 440 or 376\]

<!-- 15-0654 -->
Sheet width: 376 ("the smaller the better here").


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Customising: one pattern everywhere</sub>

<!-- 15-0655 -->
#### Customising: one pattern everywhere

<!-- 15-0656 -->
Tap the thing, a ✎ or ⋯ appears, a 376 px card opens beside it, the card changes only that thing, one Undo. Used by boxes, pages, dashboard blocks, bars, views and Home.

<!-- 15-0657 -->
&#91;image: Reference: our approved selection bar with presets\]

<!-- 15-0658 -->
Our own approved picture: a selection bar with presets.

<!-- 15-0659 -->
&#91;image: Reference: GoodNotes style presets\]

<!-- 15-0660 -->
GoodNotes style presets: the calm Beginner model.

<!-- 15-0661 -->
&#91;image: Reference: GoodNotes advanced style options\]

<!-- 15-0662 -->
GoodNotes advanced style: everything one tap deeper.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Touch, layers and cards</sub>

<!-- 15-0663 -->
#### Touch, layers and cards

<!-- 15-0664 -->
- Every Pencil feature works with Scribble on; turning Scribble off is never the fix.

<!-- 15-0665 -->
- Resize handles sit outside the box; their hit area never covers the text.

<!-- 15-0666 -->
- Cards and sheets are a layer: taps inside never reach the page; the first outside tap only closes.

<!-- 15-0667 -->
- An overflow arrow gets its own slot, never over a control.

<!-- 15-0668 -->
Undo and Redo, the Action bar and the bottom-right stack have their rules under The frame, Bars, and Toasts and messages.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Devices and Obsidian</sub>

<!-- 15-0669 -->
#### Devices and Obsidian

<!-- 15-0670 -->
- iPhone keeps Obsidian's own way of working (its toolbar and gestures); the look comes inside that, as close to PC and iPad as it allows.

<!-- 15-0671 -->
- Inside that, our own tool bar folds into the Mini circle bar on the iPhone; Obsidian's own parts (shown dashed grey in the picture below) do not change.

<!-- 15-0672 -->
- Never replace Obsidian's file explorer, editor, Sync or plugin behaviour; such a case goes to me first.

<!-- 15-0673 -->
- In Obsidian there is no Level: it is always the Professional screen.

<!-- 15-0674 -->
- Test order: PC, then iPad, then iPhone. Edge cases: fast taps, Pencil versus finger, offline, reload, app switch, small screen, big notebook.

<!-- 15-0675 -->
&#91;image: Picture: the fold in three steps, folded, bar open, folded again\]

<!-- 15-0676 -->
iPhone in Obsidian: our bar folds and opens; dashed grey marks Obsidian's own parts, which stay as they are.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Tools and menus</sub>

<!-- 15-0677 -->
#### Tools and menus

<!-- 15-0678 -->
The tool bar, Action bar, Hold menu, selection bars, pop-ups, Page ⋯ sheet and "/" list have their rules under Bars and under More, sheets, dialogs and menus. This heading holds the rest.

<!-- 15-0679 -->
- Distinct icons for Pen, Pencil, Marker and Highlighter.

<!-- 15-0680 -->
**Writing menus**

<!-- 15-0681 -->
- Block handle "+" and ⠿ (28 px inside a 44 target): Delete, Duplicate, Turn into ▾, Move up or down; hold 0.3 s to drag with a drop line.

<!-- 15-0682 -->
- Paste keeps the look of what you copied, with no question; Paste ▾ offers Keep original, Plain text, As text box, As table, As quote, Link or Embed, Clean up with AI.

<!-- 15-0683 -->
- New-page card: Blank, default template, More templates…, paper style, "Always start with…".

<!-- 15-0684 -->
**Search everything:** one search (Ctrl K) over pages, tools and settings; each row shows the icon, name, where it lives, shortcut and "Pin to bar"; recent, favourites and recommended when empty; "N results" live. The command palette: 640 wide, a 56 px input, 44 px rows, shortcut hints in the footer, a dimmed backdrop. "Nothing is hard to find."

<!-- 15-0685 -->
**Device modes:** Computer, Touch and Pencil presets (bar place, button size, hover tips, shortcut hints); auto switch with Undo; Touch and Pencil never under 44; no jump between modes.

<!-- 15-0686 -->
**Help and tips:** tips after 450 ms (keyboard only after Tab), an ⓘ on touch; meaning plus an example in 130 characters or fewer; help lines under harder features; "Show help" switch, and the layout does not move when it is off.

<!-- 15-0687 -->
**Keyboard shortcuts:** Alt+N new page, Alt+Shift+N sub-page, Alt+R review, Alt+T today's journal, Ctrl+K search, Ctrl+Shift+K features, Ctrl+\\ hide menu, Ctrl+Shift+V plain paste, "/" block menu, Esc closes, double-click renames; in review Space or Enter and 1 to 4; ⌘ and ⌥ shown on Apple devices.

<!-- 15-0688 -->
**Databases and calendar** (one of my three daily tools)

<!-- 15-0689 -->
- Views: Table, Board, Calendar, Gallery, List and Dashboard. Deleting a view is soft and can be undone; the last view of a database cannot be deleted.

<!-- 15-0690 -->
- Scrolling inside a database never selects rows; a tap selects; only a hold (300 ms, with grow feedback) starts a drag.

<!-- 15-0691 -->
- The database header wraps to "⋯ more" on narrow widths and never scrolls sideways; on a phone, a wide table scrolls sideways only inside its own frame, never the page.

<!-- 15-0692 -->
- Calendar: a finger holds a chip 0.35 s to drag; the Pencil drags at once; multi-day rows use an End date column; the Year view's dot gets stronger with more rows, with no numbers, to stay calm; Pencil users get ◀▶ buttons as well as the swipe.

<!-- 15-0693 -->
- Dashboards: weeks start on Monday, months on the 1st; deleting a chart never touches the data.

<!-- 15-0694 -->
- A broken import row is listed for checking, never silently dropped.

<!-- 15-0695 -->
**Patterns taken from inspiration apps** (the tool bar patterns are under Bars)

<!-- 15-0696 -->
- **Ink:** separate scale and rotate handles (not combined); hold at the end of a stroke to snap to a perfect shape; layers with eye, lock and rename, shown as a small stack icon with a count; the eraser shows a circle at the chosen size.

<!-- 15-0697 -->
- **Spaces and search:** fixed tabs with one search always at the top; names get two lines, not an ellipsis; always show a breadcrumb; search results grouped by space with a snippet; a "Linked from" list.

<!-- 15-0698 -->
- **Library and reader:** a cover gallery with a progress bar and a "Continue" button; one "Aa" sheet (Font, Layout, Themes, More) inside the reader only; Page Flip (peek ahead with a slider and "back to where I was"); time left in chapter and book; a highlight pop-up with colours first, then Note, Copy, Look up, Pin; "Original page / Reflowed" switch for PDFs.

<!-- 15-0699 -->
- **Review:** a deck is a saved filter; every deck card shows three small numbers (New, Learning, Due); one plain "Pause" instead of suspend and bury; four answer buttons with the next interval printed on each; a "N cards match" preview; a "Review 10 now" button; streaks without nagging notifications.

<!-- 15-0700 -->
- **Home:** an optional morning "plan the day" and evening "shut down", one screen each; Top 3 as big tickable lines with "2 of 3"; quick add with plain-word dates; a manual drag-in Eisenhower matrix; a running-timer chip visible everywhere; habits as a 7-day strip, no heavy chart; overdue carried over calmly with "Plan again", never a red shame list; one scroll, big cards, empty sections hidden.

<!-- 15-0701 -->
- **Read aloud:** a mini player pill (title, play/pause, stop) above the tab bar in every space; speed chips; a sleep timer (minutes or end of chapter); "Read from here"; the sentence being read is highlighted.

<!-- 15-0702 -->
- **Views:** a small segmented view switcher, remembered per tab; "Duplicate view" and "Reset to default"; start with 3 starter templates, the rest behind "More".


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › What the products already have</sub>

<!-- 15-0721 -->
#### What the products already have

<!-- 15-0722 -->
A redesign only re-skins these; nothing is dropped or invented.

<!-- 15-0723 -->
- **Vault plugin:** rail (Home, Library, Notebooks, Review, Projects, Assistant, AI, theme toggle, trash); Home dashboards (reviews per day, cards by state, streak, continue reading, projects, notebooks, open tasks, board, maps, recently changed; cockpit with today's tasks, due cards, habits); notebook front page (continue reading, review this notebook, chapters table, progress, maps and drawings, cover picture); study tabs (Dashboard, Summary, Mind map, Notes, Database, Review); review session and stats; calendar month view; Library with PDF highlights; study timer; favourites; clickable sketch maps.

<!-- 15-0724 -->
- **Learning Notes app:** rail and phone tab bar; side bar (Today, Search, Review, Quick access, notebook tree, Tags, Templates, Saved searches); Home with arrangeable cards (Top 3, task matrix, time blocks, focus timer, routines, briefing, cards due, day record, evening review, daily highlight, streaks, heatmaps); notebook overview; database views (Table, Board, Calendar, Gallery, List); Library and reader; Review (Again, Hard, Good, Easy); search with Ctrl K; Settings v5; Journal; Templates.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › The customisation screen</sub>

<!-- 15-0725 -->
#### The customisation screen

<!-- 15-0726 -->
Principle 11 in practice.

<!-- 15-0727 -->
- **First launch:** one question ("How well do you know this app?": New, Used a little, Experienced) plus 4 starter cards with pictures. Starters only set starting values and never hide anything. The level (Beginner or Professional) is a starter, never a filter.

<!-- 15-0728 -->
- **Groups:** about 6 short groups, each with a grey value line. Common rows first, then one "Advanced" row with a count.

<!-- 15-0729 -->
- **Feature switches:** inside their own group, with "Turn on all in this group".

<!-- 15-0730 -->
- **"Show all settings":** opens every Advanced row without turning anything on.

<!-- 15-0731 -->
- **Search:** one search finds settings, tools and switches; act on a result in place; when opened, the result gets a short hand-drawn ink outline (like side bar C) that fades after about a second. Glow only on themes where it fits, such as the galaxy graph at night.

<!-- 15-0732 -->
- **Reset:** by row, group or everything, always with Undo; notes never touched.

<!-- 15-0733 -->
- **Pictures:** only on rows that change the look; wide screens get a big live preview.

<!-- 15-0734 -->
- **Per device:** some settings say "This device" and stay there; the rest follow you.

<!-- 15-0735 -->
- **Rare tools:** test tools stay in Advanced, found by search.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Tabs</sub>

<!-- 15-0736 -->
#### Tabs

<!-- 15-0737 -->
Six by default, Summary first; "Edit tabs…" per notebook (hide, reorder, rename).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Screen looks and patterns</sub>

<!-- 15-0738 -->
#### Screen looks and patterns

<!-- 15-0739 -->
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

<!-- 15-0740 -->
- Views (Board, Week planner) are view types, like Notion's, not separate pages.

<!-- 15-0741 -->
- Streaks are plain "7 days", never a flame or badge. No money cards for now.

<!-- 15-0742 -->
- AI label: "Made with your AI · Keep as mine · Remove"; no dotted outline.

<!-- 15-0743 -->
- No picture, no build: every new screen part is drawn and approved before it is built.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Comments</sub>

<!-- 15-0759 -->
#### Comments

<!-- 15-0760 -->
Comments work like Notion and Claude artifact comments.

<!-- 15-0761 -->
- No hover icon in the margin on lines without a comment; a Comment button sits in our tool bar instead. Lines with a comment show a small bubble with the count.

<!-- 15-0762 -->
- After tapping Comment, the block nearest the mouse, finger or Pencil is outlined; a tap picks it and the thread lives on that block.

<!-- 15-0763 -->
- The thread card sits in the right margin with the author picture, name and date; the commented text gets a soft highlight. The "Add a comment…" box has an attachment option and no @mention. Hover actions: Resolve (tick) and "⋯" with Edit, Copy link, Delete, Mark as unread. An attached picture shows as a 200 pt thumbnail, full size on tap.

<!-- 15-0764 -->
- On a board card the comment count is a tappable chip with a speech-bubble icon.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Boards</sub>

<!-- 15-0765 -->
#### Boards

<!-- 15-0766 -->
- Cards snap into slots like a Kanban board, never overlapping; the order inside a lane is the build order.

<!-- 15-0767 -->
- A drag never opens the card, on any device; a click without a move opens it. On touch, the first tap selects (so dragging works) and a second tap or a small Open button opens. The Open button stays 44 px at any zoom.

<!-- 15-0768 -->
- A moved card shows a "Moving" chip with Undo. If there is a problem, the card keeps its new place with a "Check this" chip and buttons Use my fix, Keep my move, Let's talk.

<!-- 15-0769 -->
- View switches (Board, Mind map, Flow) live in the tab bar outside the canvas, so they stay 44 px when the map is zoomed out.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Overview and control pages</sub>

<!-- 15-0770 -->
#### Overview and control pages

<!-- 15-0771 -->
- **Look:** Miro look, Jira structure. Views as tabs (overview, graph, mind map, flow, Kanban) plus a Home tab of tiles from which every part opens. Each view has a scope picker (whole project or one part).

<!-- 15-0772 -->
- **Order on the page:** a summary on top, then fixed sections, like Apple Health. On top: status, what needs me, one number per question. A tracker is a ring, one sentence and its steps, with detail folded. Warnings suggest one step and wait for my tap.

<!-- 15-0773 -->
- **Depth switch:** One line | Visual (default) | Status | In depth.

<!-- 15-0774 -->
- **Filters:** one grouped filter control (phone and iPad friendly); a chip beside "Whole project" names the current part and applies its filters in one tap; one tick opens every detail.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Screens in detail</sub>

<!-- 15-0775 -->
#### Screens in detail

<!-- 15-0776 -->
- **Home:** a paint-dot house, "Good evening, Priyanshu" and a one-line summary at the top. Top 3 shows "1 of 3"; a tap ticks and the item stays, only ✕ removes it; a fourth is refused, never swapped; yesterday's three show with ✓ or ✕. Home is a dashboard I can build myself (add, remove, drag sections and tabs, such as a "Morning" tab), and learning progress can use my own weights per activity.

<!-- 15-0777 -->
- **Projects:** view tabs Classic · Ongoing · Kanban · Gantt (greyed, "later") · Archived · + View, then Search, Filter and Sort; no Costs tab. Archived cards show faded covers, the date they were archived and a Bring back button.

<!-- 15-0778 -->
- **Notebook covers:** pick a print (Mountain road, Wave, Rice terraces, Night garden, Plain paper) or my own file.

<!-- 15-0779 -->
- **Calendar:** no unlabelled colour dots; on the iPad, wider cells and no time stamps (the PC keeps them).

<!-- 15-0780 -->
- **Review:** works one-handed on the phone, with the answer bar in the thumb zone; the next 7 days shown as a hand-ruled table with pencil-hatched bars (only on this page).

<!-- 15-0781 -->
- **Reading:** a progress chip such as "42 % · about 5 min left", resume where I stopped, bookmarks as ribbons in the margin.

<!-- 15-0782 -->
- **Bin:** Restore and Delete forever are visible buttons, never hover-only; rows say "Deleted 3 days ago".

<!-- 15-0783 -->
- **Reader lock:** a calm popover, clear icon states and a small shake when a tap is ignored; one mode where nothing responds (a page left on display).

<!-- 15-0784 -->
- **Vault map pages:** each opens with a cover picture, a hero card with a one-line purpose, a nav row of links, then stat tiles and side-by-side columns. Home starts with "My three doors" and a clickable mind map of the second brain.

<!-- 15-0785 -->
- **iPhone:** the page tab row gets an arrow and a small scroll bar so every tab can be reached; the old app's tools (lasso, text, pen, eraser and the rest) come to the tool bar. The phone top bar row keeps 44 px buttons and is built for screens 390 px wide or wider; the divider stays; nothing shrinks below 44.

<!-- 15-0786 -->
- **iPad upright:** the side bar slides over the page. Enter opens the first search result. Starters are Simple, Everything on and Classic look; the gear menu keeps a Starter row.

<!-- 15-0787 -->
- **Approved Settings and frame pictures:** search window; states sheet with the Arrange window; starters; Changed by me and Reset everything; gear menu; pin chooser, device tag, build line, Undo row; new-features list; iPad upright drawer.

<!-- 15-0788 -->
- **Editing is restyled, not rebuilt:** Obsidian still edits; its slash menu, \[\[ links and # tags stay untouched.

<!-- 15-0789 -->
- **Maps one click away:** a notebook's first click is its dashboard with its sub-pages; projects are dashboards fed by their notebooks.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Boxes, notes and small details</sub>

<!-- 15-0790 -->
#### Boxes, notes and small details

<!-- 15-0791 -->
- **Text box handles:** a bigger, clearer grab tab (≡) on top of the box, like Notability. Handles are easy with the Pencil: 44 pt hit area or more, grow when grabbed, live resize, never switching to ink mid-drag.

<!-- 15-0792 -->
- **Moving a text box:** the ≡ grab tab is the only way to drag; hold it about 0.1 s and the box lifts with the same satisfying drop feel as cards (wiggle, glide, small squeeze, wood tap), but a smaller lift of 1.05 so the writing is not disturbed.

<!-- 15-0793 -->
- **Sticky notes in the reader:** a new one opens for editing; a tap shows a read view like real paper (tilted −0.6°, one rounder corner, only ✕ and ✏️); a long-press of 0.4 s lifts it to move anywhere on the page.

<!-- 15-0794 -->
- **Reader padlock:** modes Everything works, Reading mode, View only (and Frozen for Professional); hold 1.5 s with a filling ring to unlock; in View only, a tap on a tool gives a small shake and a message; the text says it is a comfort lock, not security.

<!-- 15-0795 -->
- **Text style extras:** a Title style (the biggest heading, centred), justify and a toggle list.

<!-- 15-0796 -->
- **Zoom pill:** pinch zoom shows the zoom % in a small pill for 2 seconds.

<!-- 15-0797 -->
- **Recording chip:** one recording at a time app-wide, shown as a red chip "Recording 0:12 · Stop".

<!-- 15-0798 -->
- **Pictures from the web** never load by themselves: a "Load picture" card shows the site name; Professional can choose "Always load from this site".

<!-- 15-0799 -->
- **AI changes waiting for me:** an Inbox shows why each one waits, with Show changes (new words in green, old words struck through), Accept and Reject.

<!-- 15-0800 -->
- **Settings previews and tours:** settings show visual previews; the guided tour can be replayed from Help, and more tours download on demand.

<!-- 15-0801 -->
- **Updates:** a full-screen update is forced only when needed (a storage change or data fix), with a 5-second countdown; other updates stay optional with a small pill.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › From my mock-up comments</sub>

<!-- 15-0802 -->
#### From my mock-up comments

<!-- 15-0803 -->
**Holding, dragging and spacing**

<!-- 15-0804 -->
- A hold (with the small movement that happens naturally) opens a thing's options; only a deliberate drag moves it. Moving things like sticky notes needs a longer hold, so nothing moves by mistake.

<!-- 15-0805 -->
- While dragging, the other items slide away live to show where the drop will land, with both a drop line and a see-through copy of the item; ▲▼ arrows give a second way to move items up and down.

<!-- 15-0806 -->
- In layout editing, only the boxes move; text inside is never selected.

<!-- 15-0807 -->
- A grab bar (≡) is only for dragging; a ⋯ right next to it holds the extra options.

<!-- 15-0808 -->
**Bars and tools**

<!-- 15-0809 -->
- Every icon must show clearly what its tool does, with even proportions; no two icons may look alike (learn from GoodNotes, Notability, OneNote and Apple Notes); a sticky-note button should look like a sticky note.

<!-- 15-0810 -->
- The minimise button of a bar must be big and easy to see; a gentle reminder highlight can show where it is.

<!-- 15-0811 -->
- Link has Unlink beside it; a box can be locked from its bar; box style replaces a row of dotted toggles. On the phone's edit bar: text size, highlight and bold, with the rest in ⋯.

<!-- 15-0812 -->
**Previews and settings**

<!-- 15-0813 -->
- A preview must change for every setting, look exactly like the app, never be blurry and never cover what it previews.

<!-- 15-0814 -->
- One setting page with a picker for which item (for example which notebook) is being changed, instead of a separate page per item.

<!-- 15-0815 -->
- Names describe the thing, not a code: voices are listed by kind (male or female, high or low pitch), with favourites pinned at the top.

<!-- 15-0816 -->
- Hover shows a tool's name; holding shows a one-line description; a setting turns this on or off; new users see the hint and the name by default.

<!-- 15-0817 -->
- AI: a "Claude ▾" picker for the model, Auto by default, an effort level, and the cost always visible.

<!-- 15-0818 -->
**Panels, reader and pages**

<!-- 15-0819 -->
- Panels never open by themselves; they open only when I tap.

<!-- 15-0820 -->
- A notebook's side panel has a Pages tab that works like Acrobat (reorder, add, delete pages), an Outline centred on where I am, and tabs I can add or remove with +.

<!-- 15-0821 -->
- The reader turns pages by tapping near the left or right edge, with a smooth page animation like Kindle; its side tabs default to Outline, Pages, then Annotations.

<!-- 15-0822 -->
- A book's info card keeps the shape of a book (squarish), not a wide strip.

<!-- 15-0823 -->
- On a paper page, if a table or object runs past the page, the app offers to turn it into an endless-scroll page.

<!-- 15-0824 -->
- Home timeline: a slider sets how long a block is (10 minutes to 10 hours).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › From my chats</sub>

<!-- 15-0825 -->
#### From my chats

<!-- 15-0826 -->
Design wishes I only said in chat.

<!-- 15-0827 -->
**Reading and study pages**

<!-- 15-0828 -->
- I prefer dark mode, and I read on the iPad in portrait, like a book.

<!-- 15-0829 -->
- Study notes should be visual and interactive (diagrams, icons, flowcharts, pen drawings, colour) but never hard on the eyes; use a font made for long reading.

<!-- 15-0830 -->
- Order of study material: mind map first (to come back to again and again), then review cards with the answer hidden until tapped (like GoodNotes tape), then detailed notes, short notes and visual notes. Complete, but not overly detailed.

<!-- 15-0831 -->
**Search**

<!-- 15-0832 -->
- One search that opens small as a pop-up and grows into a full screen; on the phone it is full screen.

<!-- 15-0833 -->
- Shopping-style filters that narrow step by step (type, then notebook, then tag, then details), like Amazon; only the filters that apply are shown, each with a count.

<!-- 15-0834 -->
- Simple by default, with "More filters" for advanced use; as customisable as possible while staying minimal; views List, Compact and Grouped, remembered.

<!-- 15-0835 -->
- "Did you mean…?" appears only when a search finds nothing. Pickers are touch-friendly on phones. Tags stay neutral grey unless I pick a colour.

<!-- 15-0836 -->
- Hidden shortcuts must be findable on screen (for example a dashed "try it" box for # and \[\[).

<!-- 15-0837 -->
**Settings and checks**

<!-- 15-0838 -->
- Each control sits below its label, with a "Reset to default" link once changed; a wrong value shows a red message and is never saved.

<!-- 15-0839 -->
- Every screen is checked in Day and Night and at phone width; things I noticed then: the Night highlight was too faint, the settings were cramped, the jump chips were misaligned.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 4. Visuals › Charts and project visuals</sub>

<!-- 15-1135 -->
#### Charts and project visuals

<!-- 15-1136 -->
- **Clean bars, exact numbers on request.** Bars stay clean; a toggle under them shows the exact percent. "Show numbers" is closed by default and stays open on that device until I close it (not synced).

<!-- 15-1137 -->
- **Time shown by length, not clock.** Day plan blocks are sized by how long they take (2 h, 3 h), with no clock times.

<!-- 15-1138 -->
- **Charts I loved:** the plan-against-actual chart (keep it); a themed done and pending visual with an "at this pace" time; time and cost side by side, totals by default, with a date filter. Keep every purpose chart built before.

<!-- 15-1139 -->
- **Flow over time.** The Flow view is the journey over time with time and cost: simple on top, depth on tap. A flowchart view shows the whole flow in one easy picture beside the mind map.

<!-- 15-1140 -->
- **Hill chart and budget bar.** Each part shows a hill chart from "Finding out how" (left) to "Only doing it" (right), and a budget bar written as text, such as ▰▰▰▱▱▱ 1.5 of 3 days · then we cut, not add days. Status colours in plan maps: done green, building orange, to do grey.

<!-- 15-1141 -->
- **Board cards** have a picture on top; the dashboard sits at the top of the board.

<!-- 15-1142 -->
- **The graph is the real Obsidian graph,** never a drawn copy: coloured by life area (or by part, for a project), home pages (maps) shown in gold, archives hidden. My own graph settings are never changed.

<!-- 15-1143 -->
- **Canvas maps:** one colour per part, titled group frames, a readable default zoom and status chips; Excalidraw where it looks better.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 4. Visuals › More visual rules</sub>

<!-- 15-1144 -->
#### More visual rules

<!-- 15-1145 -->
- **Review stats:** a retention line with the target band shaded, due-forecast bars, a mastery bar per notebook and a heatmap, filtered by notebook and time range.

<!-- 15-1146 -->
- **Dashboard map:** loved the organisation; remove the "Remembered" review-card ring.

<!-- 15-1147 -->
- **Section labels (new idea):** a small ribbon label as a section label inside Notes, for sub-headings.

<!-- 15-1148 -->
- **Highlight meanings:** purple for a section heading, blue for a key term, pink for a limit, green for a rule, yellow for the key lines on a page (about one or two is recommended, not a hard limit: highlight more when the lines need it, but too much yellow stops meaning anything). Purple marks structure and yellow marks importance, so they never clash. Each colour has one job, so a page can be scanned for every limit or every rule at a glance. Soft highlighter tints taken from the final palette (Part 2).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 7. How we work › Same product, new look</sub>

<!-- 15-1311 -->
#### Same product, new look

<!-- 15-1312 -->
- A new look changes only the style; every feature stays.

<!-- 15-1313 -->
- New screens show only what the app really has or plans to have.

<!-- 15-1314 -->
- No invented tabs, areas, buttons or panels. A new idea is written down as a suggestion and waits for my yes.

<!-- 15-1315 -->
- Before drawing a screen, take a picture of the real one and keep every part in the same spot.

<!-- 15-1316 -->
- Inside that, the designer can still make it look nicer, and can show a better idea next to the faithful version, marked "new idea".


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 7. How we work › Checklist for every design and review</sub>

<!-- 15-1341 -->
#### Checklist for every design and review

<!-- 15-1342 -->
- [ ] Every colour, size, radius, layer and motion value comes from the tokens; nothing typed by hand.

<!-- 15-1343 -->
- [ ] Every old function of this area has a place; none is dropped.

<!-- 15-1344 -->
- [ ] The picture for this screen is approved before the build.

<!-- 15-1345 -->
- [ ] The look matches the approved picture; where the picture is silent, the rules decide.

<!-- 15-1346 -->
- [ ] Nothing hover-only.

<!-- 15-1347 -->
- [ ] Every control is 44 pt or more and works by click, key, finger and Pencil (Scribble on).

<!-- 15-1348 -->
- [ ] Danger uses the wine red with an icon and a word; the Personal red is not danger.

<!-- 15-1349 -->
- [ ] Colour is never the only signal; every text pair passes WCAG AA.

<!-- 15-1350 -->
- [ ] Control edges use the strong line colour.

<!-- 15-1351 -->
- [ ] Motion uses the tokens; nothing animates while typing or drawing; reduced motion works.

<!-- 15-1352 -->
- [ ] Each change has one Undo; toasts only for Undo and problems.

<!-- 15-1353 -->
- [ ] Customising follows the one pattern: tap, ✎ or ⋯, a card beside it; one card at a time.

<!-- 15-1354 -->
- [ ] Nothing covers the words or the fixed frame.

<!-- 15-1355 -->
- [ ] Day and Night both checked; no glass, no pure black.

<!-- 15-1356 -->
- [ ] Edge cases tested: fast taps, Pencil versus finger, offline, reload, small screen.

<!-- 15-1357 -->
- [ ] Plain words, sentence case, one name per option.

<!-- 15-1358 -->
- [ ] No glow, no neon, no sparkle icon, no "AI gloss".


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 7. How we work › Making and checking pictures</sub>

<!-- 15-1377 -->
- Self-review before showing (Nielsen's ten, short): visible status; real-world words; undo and escape; consistency with the system; error prevention; recognition over recall; shortcuts for experts; minimal design; clear errors; help where needed. Plus: does it match the approved picture and the rules?


<sub>From V3: Principles › Personal preference › Personal preference › Test steps</sub>

<!-- 16-0036 -->
#### Test steps

<!-- 16-0037 -->
When I need to test something, Claude gives at most three short lines, each with a gesture icon, and says where in the app to look. Used in: Verification, Feedback Loop.
