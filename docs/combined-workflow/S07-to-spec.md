# S07 · Turning decisions into a spec

> **Matt's /to-spec:** Turn the current conversation into a spec and publish it to the project issue tracker: no interview, just synthesis of what you've already discussed.  
> Skill file: [.claude/skills/to-spec/SKILL.md](../../.claude/skills/to-spec/SKILL.md) · his guide: [to-spec.md](../tools/matt-pocock-skills/docs/engineering/to-spec.md)


## How our workflow fits here

Fit: V3 specs hold goal, features, tests, reference images; both parties validate before Grill. No code before specs.
Plain: write the recipe and taste-check it before cooking.

<sub>Placed by ticket T1.</sub>

Fit: Spec first; each spec is definitive on what, free on how, and ends with a Do-not-touch line. App behaviour notes feed later specs.
Plain: Write the recipe card before cooking; say what the dish is, not which pan.
Also: `04-0062` is the spec draft step; `13-0084` (S09) is the per-task mini-spec.

<sub>Placed by ticket T2.</sub>

Fit: Write what each screen must do (bars, menus, sheets, database, boards, settings, owner wishes) as testable behaviour lines inside the spec.
Plain: The "what it should do" list for each screen, written so a test can check each line.
Also: `10-0286` (test order) goes to S11; `10-0190`..`10-0280` (shared rules) go to S12.

<sub>Placed by ticket T4.</sub>

## Our workflow, word for word (V3) · 267 blocks


<sub>From V3: Workflow › Workflow › 2. Spec-first preparation</sub>

<!-- 01-0015 -->
#### 2. Spec-first preparation

<!-- 01-0016 -->
Specs are written before any code. Each spec covers:

<!-- 01-0017 -->
- **Goal:** what you want.

<!-- 01-0018 -->
- **Features:** what each one must do.

<!-- 01-0019 -->
- **Tests**, of two kinds:
  - **Technical tests:** written against the goal, plus any others the AI judges necessary. They catch bugs.
  - **User-based tests:** the purpose, the goal and how a real person will use the feature. Passing bug tests is not the same as being useful.
  - Example, a book reader. Purpose: reading and making notes. User test: open a book, read for 20 minutes, highlight a passage, add a note, then find that note again later. If any step feels awkward, the feature fails, even with no bugs.

<!-- 01-0020 -->
- **Reference images:** what the result should look like.

<!-- 01-0024 -->
Skill: /to-spec. Principles: Spec first; Definitive on what, flexible on how; User-based tests; Done when proven; /to-spec tickets; Planning rules.


<sub>From V3: Workflow › Workflow › 3. Validation</sub>

<!-- 01-0025 -->
#### 3. Validation

<!-- 01-0026 -->
- You and the AI both check the reference images and the spec files.

<!-- 01-0027 -->
- Grill starts only once both of you have validated them.

<!-- 01-0028 -->
- Validation settles what to build and what counts as done; Plan mode then works out how to build, organise and execute it.

<!-- 01-0029 -->
Principles: Done when proven; Planning rules.


<sub>From V3: Workflow › Workflow › Rules that apply throughout</sub>

<!-- 01-0087 -->
- **Spec first.** No code is written until the specs and microspecs exist.


<sub>From V3: Principles › Management › Management › Planning rules</sub>

<!-- 04-0062 -->
4. The spec is drafted with a goal line, the expected behaviour, the steps to get there (each with its own test), a "builds on" list of related specs, and a design and quality check at the bottom.


<sub>From V3: Principles › Spec › Spec</sub>

<!-- 05-0001 -->
#### Spec

<!-- 05-0002 -->
How specs are written and when work counts as done.

<!-- 05-0003 -->
**Spec first.** No code is written until the specs and microspecs exist. Used in: Spec-first preparation.

<!-- 05-0004 -->
**Definitive on what, flexible on how.** A microspec is definitive about the behaviour, because it is small and the AI working on it can't see the whole picture. How to build it is left to the AI: if it finds a better approach than the one asked for, it can switch, and says so in its review. Hard "must not" rules in specs held the AI back in practice. Real dangers such as payments are already blocked in Claude's auto permissions, so specs don't need to repeat them. Used in: Spec-first preparation, Execute.

<!-- 05-0012 -->
**Do not touch: limits where, not how.** Each task spec ends with a "Do not touch" line. The line names the files, screens or features that the task must not change. Example: "Do not touch: Home screen, settings file." Reason: one task must not break the work of another. This line limits where Claude works. It does not limit how Claude builds. If Claude cannot finish the task without a change to a listed item, Claude stops and asks the manager. Used in: Spec-first preparation, Execute.


<sub>From V3: Principles › Spec › App behaviour › App behaviour notes</sub>

<!-- 06-0001 -->
#### App behaviour notes

<!-- 06-0002 -->
Not part of the design rulebook. Extras about how the app works, found while building this doc, kept here for when I build the app.

<!-- 06-0003 -->
- **Liked and folders:** "Liked doesn't make sense" as a feature of its own. Liked is just one page property, like tags and the other properties Obsidian and the Learning Notes app already have; it sorts and filters like any other property. A folder is where a page lives: "Move to…" changes its place, like a file manager on a computer.

<!-- 06-0004 -->
- **Mind maps:** one of my three daily tools. The layout is automatic, left to right; rearranging means dragging a branch onto another (it becomes the last child) or Alt + arrows; Escape keeps the typed text; "Save as picture" adds a picture below while the map stays editable.

<!-- 06-0005 -->
- **How the drawings are built (all free; nothing calls a paid service):**
  - Sketch look: a drawing is a Markdown file (Name.excalidraw.md) holding the scene as JSON; the Obsidian Excalidraw plugin opens and re-saves it. Two ways to make one: a Node script that writes the file (default; best for batches, Obsidian need not be open), or ExcalidrawAutomate scripts run inside Obsidian (for drawings edited in place). A custom font is set in the plugin. Verify the saved file format once with a hand-saved sample before generating in bulk; write minimal elements and let the plugin tidy them.
  - Mind map structure references: Excalidraw's mind-map guide (spider and tree maps), the Excalidraw Mindmap plugin (colour per branch, collapsible), sketchnote guides (borders, doodles, dividers).
  - Doodle sources: Excalidraw libraries (MIT): storytelling figures, stick figures, speech bubbles, post-its, software architecture, technology logos, lo-fi wireframing kit; a script can copy a library item into any drawing, keeping its group so it moves as one. SVG sets: Doodle Icons by Khushmeen (400+, CC0), Open Doodles by Pablo Stanley (people, CC0), Smashing's 100 doodle icons (credit requested). Keep our own doodle library and reuse it everywhere.
  - Clean look: Obsidian Canvas (JSON Canvas): text, file, link and group nodes; preset or hex colours; labelled groups; edges with sides, arrows and labels. Build the JSON properly, never by gluing strings, and check every edge points to a real node. Limits: no per-node fonts or shapes; slows above a few hundred nodes. For big sets, use a Bases table or cards view instead.
  - Dashboards in Obsidian: Dataview JS tiles in a grid, small inline SVG sparklines, bars and donuts, or a Charts plugin; give your own output a class so the styles reach it.
  - Study bases: each study page carries cover, subject, status, due and progress; a Bases cards view shows covers grouped by subject; a table view tracks with summaries. Covers are made locally, never from a paid image service.
  - Risks to remember: file formats can drift between plugin versions; text widths are estimates, so boxes may need padding; the first approved sample becomes the reference, since no ready warm-paper sketch gallery exists.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame</sub>

<!-- 10-0004 -->
**Side rail**

<!-- 10-0005 -->
- Order: logo, then the main spaces, then Day/Night, then the gear.

<!-- 10-0006 -->
- 56 wide, with 44 buttons.

<!-- 10-0007 -->
- The active space gets a soft fill and a 3 px edge bar.

<!-- 10-0008 -->
- Badges show counts ("17 due").

<!-- 10-0009 -->
- Spaces can be hidden, except the main one.

<!-- 10-0010 -->
- The gear opens one menu, the same everywhere.

<!-- 10-0011 -->
- On phones the rail becomes a bottom tab bar, with "More" holding the gear menu.

<!-- 10-0012 -->
**Top bar**

<!-- 10-0013 -->
- 52 high, flat.

<!-- 10-0014 -->
- Left to right: side bar toggle, panel toggle, breadcrumbs, "Saved", Search (Ctrl K), at most 3 screen actions with "Done" last.

<!-- 10-0015 -->
- Undo and Redo per device: on the iPad, Undo and Redo both sit on the tool bar; on the iPhone, Undo sits on the tool row and Redo waits in ⋯ (it can be added to the row with Customise bar…); the PC has no buttons, only the keys (Ctrl+Z Undo; Ctrl+Shift+Z or Ctrl+Y Redo).

<!-- 10-0016 -->
- A screen's own title and tabs sit in the content, never in the top bar.

<!-- 10-0019 -->
**Side bar and left panel**

<!-- 10-0020 -->
- The side bar lists what the space holds; the panel shows what is open, with tabs (for example Pages, Outline, Resources).

<!-- 10-0021 -->
- Docked on wide screens, drawers on phones. On an upright iPad the side bar slides over the page.

<!-- 10-0022 -->
- The current item is highlighted and centred.

<!-- 10-0023 -->
- Hold and drag to reorder, with Undo.

<!-- 10-0048 -->
**Scrolling**

<!-- 10-0049 -->
- The page itself never scrolls; only the inner areas do.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Bars</sub>

<!-- 10-0050 -->
#### Bars

<!-- 10-0059 -->
**Tool bar ("organised like GoodNotes")**

<!-- 10-0060 -->
- Tools: Undo and Redo first, at the far left (on the iPhone, Undo here and Redo in ⋯), then Text, Pen, Eraser, Shapes, Lasso, Insert, then ⋯ (with ▾, ending in "Customise bar…") and Minimise.

<!-- 10-0061 -->
- Backspace and New line sit side by side (hold New line for Heading, Checklist, Divider).

<!-- 10-0062 -->
- Hold and slide picks a tool.

<!-- 10-0063 -->
- Tap a tool: it becomes active (accent tint) and its row appears below. Tap again: its card opens. One card at a time; taps inside a card never reach the page; the text selection is kept.

<!-- 10-0064 -->
- Tool row: 44 px chips on one line, never scrolling sideways; names fold first, then into "⋯ n". Order: options, Favourites, a hairline, "+" and "☰".

<!-- 10-0065 -->
- Tool options read in this order: type ▾, then size, then colour, then feel. Only 3 or 4 colours show; the rest sit under ▾.

<!-- 10-0066 -->
- Colour is shown as a dot with no name; size is shown visually, not as a word like "medium".

<!-- 10-0067 -->
- Pen: Type ▾ (six tiles with a sample stroke: Fountain, Ballpoint, Brush, Pencil, Marker, Highlighter), Size ▾ (three dots), Colour ▾ (six swatches; Pro adds your own), Feel ▾, Favourites.

<!-- 10-0068 -->
- Text: Box ▾, Format ▾ (tabs Text, Style, Paragraph; active styles show "on"), B, I, Favourites.

<!-- 10-0069 -->
- Insert card: Picture, Table, Shape, Camera, Callout, Card. Pro adds File, Audio, Write pad, Handwriting, Tape, Magnifier, Ruler, page links, database, mind map, templates.

<!-- 10-0070 -->
- Favourites on every tab: "+" adds (tool, setup, preview, name); "☰" organises (live preview, drag, move to start or end, remove with Undo, reset). Favourites are capped at about 5 so the row stays calm.

<!-- 10-0071 -->
- "All tools" is grouped by task and searchable. Icon-only tools get a long-press tooltip and a "What is this?" line.

<!-- 10-0072 -->
- "Back to (tool)" chip (Professional): shows the last tool's icon; one tap swaps back.

<!-- 10-0073 -->
- The ⋯ menu pattern: a top row of icon tiles with labels, then folded ▾ groups, all folded when it opens. Items already on the bar are left out.

<!-- 10-0074 -->
- Every tool icon shows clearly what it does, with even proportions; no two icons look alike (learn from GoodNotes, Notability, OneNote and Apple Notes). A sticky-note button looks like a sticky note.

<!-- 10-0075 -->
- Controls keep enough distance from the typing cursor and from each other (for example the scroll arrow apart from Backspace), so nothing is pressed by mistake.

<!-- 10-0076 -->
- Wherever a row has more items than fit, a tiny scroll indicator shows it, the same everywhere: "it takes very little to no space and it's really pretty".

<!-- 10-0079 -->
**Editing and layouts of the tool bar**

<!-- 10-0080 -->
- Edit it on the bar itself: touch and hold, drag, Done. Core tools are locked; removed tools wait in a "More tools" tray.

<!-- 10-0081 -->
- The tool bar has a Customise option to choose and order tools; the old app's tools (lasso, text, pen, eraser and the rest) come to it.

<!-- 10-0082 -->
- While dragging a bar, faint drop zones show where it will land.

<!-- 10-0083 -->
- Layouts (Pro): Beginner, Professional, up to 3 of your own, per device, reset.

<!-- 10-0086 -->
**Tool bar while writing**

<!-- 10-0087 -->
- Only one of our keyboard bars at a time.

<!-- 10-0088 -->
- "Hide tool bar while writing": the tool bar can hide itself and leave a small "Show toolbar" pill.

<!-- 10-0089 -->
- The floating format bar keeps its size and place.

<!-- 10-0090 -->
- Dark mode draws the default black pen as light ink.

<!-- 10-0091 -->
- On the iPhone the tool bar starts folded as a small circle in a bottom corner, above Obsidian's own mobile toolbar. A tap opens it; scrolling, a tap on the page or » folds it again. Why: no Pencil on the iPhone, mostly keyboard typing. iPad and PC are unchanged.

<!-- 10-0092 -->
**Folding into a circle (iPhone)**

<!-- 10-0093 -->
"Should just scroll away ... into a circle kind of thing" in a corner, and open again when needed. Why: on the iPhone there is no Pencil and most work is typing; the bar is mainly for the iPad.

<!-- 10-0094 -->
- Folded at the start: the Mini circle bar, a small round button showing the icon of the active tool (the pen at first), in the bottom right corner, just above Obsidian's own mobile bar.

<!-- 10-0095 -->
- Folded, the page gets the top space back, so more lines show while you type.

<!-- 10-0096 -->
- The circle moves up and down with the keyboard and never covers the text you type.

<!-- 10-0097 -->
- Obsidian's own bar above the keyboard, and the keyboard, do not change.

<!-- 10-0098 -->
- Holding the circle moves it; it needs no grip. A tap on the circle opens the same two-row bar as the approved iPhone look, in its place at the top; the page moves down and the circle hides.

<!-- 10-0099 -->
- Undo is on the tool row, one tap; Redo waits in ⋯ with the other extra tools, and can be added to the row with Customise bar…

<!-- 10-0100 -->
- » folds the bar back into the circle. Scrolling the page or tapping the text also folds it; you never need to close it by hand.

<!-- 10-0101 -->
- Folded or open is saved on each device, not synced.

<!-- 10-0102 -->
- iPad keeps the full bar (made for the iPad and the Pencil); the PC does not change.

<!-- 10-0114 -->
**Floating tool bar: one rulebook for both apps**

<!-- 10-0115 -->
One set of floating tool bar rules for both the Learning Notes app and the Obsidian plugin:

<!-- 10-0116 -->
| Topic | Where the rules are |
| --- | --- |
| 1. Folding into a circle (iPhone) | Folding into a circle (iPhone), above |
| 2. Pin icon (pinned and unpinned) | Moving, docking and pinning a bar |
| 3. Six-dot grip | Moving, docking and pinning a bar |
| 4. Docking on four sides, and the gaps near the frame borders | Moving, docking and pinning a bar |
| 5. Where a bar rests after drag and drop | Moving, docking and pinning a bar; Action bar |

<!-- 10-0117 -->
**Action bar (one bar for any selection)**

<!-- 10-0118 -->
- No fixed place: it floats near the selection and never covers it (tries below, above, right, left). It never goes over the words or past the page.

<!-- 10-0119 -->
- Starts with ⠿ and the pin (empty = floating, filled = pinned; no ✕). A pin keeps it in place; the grip drags and docks it on four sides, per device. It ends with », which folds it into the Mini circle bar, a small circle (like the iPhone tool bar); a tap on the circle opens it again, and holding the circle moves it (it needs no grip). The pin and the fold are separate: pinned with nothing selected, the bar stays open in its place until you press ».

<!-- 10-0120 -->
- Caret or words: B/I ▾, Colour, Size, Font, Highlight, Cut, Copy, Paste ▾, Delete, ⋯ (Make card, Add to summary, Revise mark, Customise bar…; words add Link).

<!-- 10-0121 -->
- Box: Edit text, B/I ▾, Colour, Size, Font, Align ▾, List ▾, Box style, then the same ending. Picture: the ending only.

<!-- 10-0122 -->
- Paste ▾ remembers the last format per notebook; one press pastes.

<!-- 10-0123 -->
- Look: Size shows the number + ▾; Font shows "Aa" + ▾; Colour is a filled circle + ▾ ("never a letter with a line"); Box style is a rounded square with a colour drop; every list button has ▾; Paste is one split button; Delete is the only red.

<!-- 10-0124 -->
- "Keeps Cut, Copy, Paste and Delete where my hand expects them, and stays put when I pin it." Nothing moves.

<!-- 10-0133 -->
**Moving, docking and pinning a bar**

<!-- 10-0134 -->
- A bar's room is the page column inside the app frame, less any panel lying over it. It never sits over the rail, the side bar or the top bar.

<!-- 10-0135 -->
- The page column keeps a small gap near each of its four borders: top, left, right and bottom. These are the dock zones. While you drag, they show as faint labelled strips (TOP, LEFT, RIGHT, BOTTOM).

<!-- 10-0136 -->
- Drag by the six-dot grip ⠿ (44 px hit area). A tap on the grip (the finger moves under 8 px) moves nothing.

<!-- 10-0137 -->
- Dropped within 24 px of an edge, the bar docks there. By finger, the left and right zones reach 96 px from the edge and top and bottom 64 px, because the iPad takes the very edge. A touch the system cancels inside a zone still docks.

<!-- 10-0138 -->
- Docked left or right, the bar stands upright in the gap beside the page; docked top or bottom, it lies flat. It rests in its own gap over the page; the page does not move.

<!-- 10-0139 -->
- Dragged along a docked edge, it slides along that edge. Dropped half off the screen, it settles back fully inside.

<!-- 10-0140 -->
- The pin: empty = floating, filled = pinned. Pinned or docked, the bar stays on every page and after a restart, stored on the device. Pinned, it joins the frame: nothing covers it.

<!-- 10-0141 -->
- Unpinned, it floats at the first free of the five places (below, above, upright right, upright left, under the Tool bar).

<!-- 10-0142 -->
- When a panel opens over the page, a docked bar re-docks to the new edges at once. A pinned bar with no room left folds (the pin is kept) and comes back when the panel closes.

<!-- 10-0143 -->
- Pinned with nothing selected, it stays open in its place. » folds it into a small circle; a tap on the circle opens it again.

<!-- 10-0144 -->
- A press on the bar never reaches the page: no caret move, no typing, no ink behind. While the grip is held, and for 450 ms after, the page takes no touch.

<!-- 10-0145 -->
- A floating bar is at most 760 px wide, starts centred just above the bottom edge, and keeps its place as a share of the room it has.

<!-- 10-0146 -->
- Minimised bars become chips on the right edge, starting 64 px below the top bar, stacked 8 px apart.

<!-- 10-0155 -->
**Customise bar…**

<!-- 10-0156 -->
- The last row of ⋯, on every bar; it opens on the kind of selection you are in.

<!-- 10-0157 -->
- Presets (Edit, Study, or your own), one set of buttons for each kind of selection, and a live preview.

<!-- 10-0158 -->
- Drag ≡ to reorder; − sends a button under ⋯; + brings it back onto the bar; Reset puts the standard back.

<!-- 10-0159 -->
- ✓ saves and closes; ✕ closes and keeps the old set. Sets are stored on the device.

<!-- 10-0160 -->
- Nothing can be lost: every button is on the bar or under ⋯. The Mini circle bar has its own tab here too, so it can be customised like every other bar.

<!-- 10-0161 -->
- Mini circle bar: it shows the icon of the tool that is active right now. Its tab in Customise bar… lets each person add the few tools they always use (for example two or three) to reach them from the circle, or grow it into a complete tool bar. It offers the same customising as the tool bar; only because it is small does it start with one tool by default.

<!-- 10-0162 -->
**Hold menu (right-click or long-press)**

<!-- 10-0163 -->
- A small row at the press point.

<!-- 10-0164 -->
- Beginner: Cut, Copy, Paste ▾, Delete, ⋯.

<!-- 10-0165 -->
- Full: Paste ▾, Copy, Cut, Duplicate, Turn into ▾, Colour ▾, Add to favourites, Comment, Delete.

<!-- 10-0166 -->
- ⋯ opens a command list in place.

<!-- 10-0167 -->
- Works on rows too (pages, notebooks, tasks).

<!-- 10-0168 -->
- Never covers selection handles.

<!-- 10-0169 -->
- Right-click always opens it, also on a misspelled word.

<!-- 10-0170 -->
**Selection bars**

<!-- 10-0171 -->
- Colour: one click applies and closes; an accent ring marks the chosen one.

<!-- 10-0172 -->
- Font: three quick fonts, each in its own face, plus "More fonts…"; ✓ on the current one.

<!-- 10-0173 -->
- Size: slider, −, number, + with a live sample; one Undo per drag.

<!-- 10-0174 -->
&#91;image: Reference: our approved selection bar with presets\]

<!-- 10-0175 -->
Our own approved picture: a selection bar with presets.

<!-- 10-0176 -->
**Floating bars**

<!-- 10-0177 -->
- Bottom centre, always with a minimise button.

<!-- 10-0178 -->
- The minimise button is big and easy to see; a gentle reminder highlight can show where it is.

<!-- 10-0179 -->
- Minimised bars become an accent chip on the right edge, with an icon and a label.

<!-- 10-0180 -->
- Content keeps 84 px clear at the bottom.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › More, sheets, dialogs and menus</sub>

<!-- 10-0215 -->
**Page ⋯ sheet**

<!-- 10-0216 -->
- Beginner: 8 items (Rename, Move, Duplicate, Export, History, Lock, Delete, Reading mode).

<!-- 10-0217 -->
- Pro: groups Page, View, Share, Protect, Tools; up to 5 pinned tiles on top.

<!-- 10-0231 -->
**"/" command list (writing menu)**

<!-- 10-0232 -->
- Beginner: about 12 items (Basic, Study, Insert) plus "Show all" (Basic, Lists, Study, Media, Data, Page).

<!-- 10-0233 -->
- Filter by name, recent 3, favourites, "Arrange this menu", "My blocks".


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Devices and Obsidian</sub>

<!-- 10-0281 -->
#### Devices and Obsidian

<!-- 10-0282 -->
- iPhone keeps Obsidian's own way of working (its toolbar and gestures); the look comes inside that, as close to PC and iPad as it allows.

<!-- 10-0283 -->
- Inside that, our own tool bar folds into the Mini circle bar on the iPhone; Obsidian's own parts (shown dashed grey in the picture below) do not change.

<!-- 10-0284 -->
- Never replace Obsidian's file explorer, editor, Sync or plugin behaviour; such a case goes to me first.

<!-- 10-0285 -->
- In Obsidian there is no Level: it is always the Professional screen.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Tools and menus</sub>

<!-- 10-0289 -->
#### Tools and menus

<!-- 10-0290 -->
The tool bar, Action bar, Hold menu, selection bars, pop-ups, Page ⋯ sheet and "/" list have their rules under Bars and under More, sheets, dialogs and menus. This heading holds the rest.

<!-- 10-0292 -->
**Writing menus**

<!-- 10-0293 -->
- Block handle "+" and ⠿ (28 px inside a 44 target): Delete, Duplicate, Turn into ▾, Move up or down; hold 0.3 s to drag with a drop line.

<!-- 10-0294 -->
- Paste keeps the look of what you copied, with no question; Paste ▾ offers Keep original, Plain text, As text box, As table, As quote, Link or Embed, Clean up with AI.

<!-- 10-0295 -->
- New-page card: Blank, default template, More templates…, paper style, "Always start with…".

<!-- 10-0296 -->
**Search everything:** one search (Ctrl K) over pages, tools and settings; each row shows the icon, name, where it lives, shortcut and "Pin to bar"; recent, favourites and recommended when empty; "N results" live. The command palette: 640 wide, a 56 px input, 44 px rows, shortcut hints in the footer, a dimmed backdrop. "Nothing is hard to find."

<!-- 10-0297 -->
**Device modes:** Computer, Touch and Pencil presets (bar place, button size, hover tips, shortcut hints); auto switch with Undo; Touch and Pencil never under 44; no jump between modes.

<!-- 10-0298 -->
**Help and tips:** tips after 450 ms (keyboard only after Tab), an ⓘ on touch; meaning plus an example in 130 characters or fewer; help lines under harder features; "Show help" switch, and the layout does not move when it is off.

<!-- 10-0299 -->
**Keyboard shortcuts:** Alt+N new page, Alt+Shift+N sub-page, Alt+R review, Alt+T today's journal, Ctrl+K search, Ctrl+Shift+K features, Ctrl+\\ hide menu, Ctrl+Shift+V plain paste, "/" block menu, Esc closes, double-click renames; in review Space or Enter and 1 to 4; ⌘ and ⌥ shown on Apple devices.

<!-- 10-0300 -->
**Databases and calendar** (one of my three daily tools)

<!-- 10-0301 -->
- Views: Table, Board, Calendar, Gallery, List and Dashboard. Deleting a view is soft and can be undone; the last view of a database cannot be deleted.

<!-- 10-0302 -->
- Scrolling inside a database never selects rows; a tap selects; only a hold (300 ms, with grow feedback) starts a drag.

<!-- 10-0303 -->
- The database header wraps to "⋯ more" on narrow widths and never scrolls sideways; on a phone, a wide table scrolls sideways only inside its own frame, never the page.

<!-- 10-0304 -->
- Calendar: a finger holds a chip 0.35 s to drag; the Pencil drags at once; multi-day rows use an End date column; the Year view's dot gets stronger with more rows, with no numbers, to stay calm; Pencil users get ◀▶ buttons as well as the swipe.

<!-- 10-0305 -->
- Dashboards: weeks start on Monday, months on the 1st; deleting a chart never touches the data.

<!-- 10-0306 -->
- A broken import row is listed for checking, never silently dropped.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › My words by area</sub>

<!-- 10-0324 -->
#### My words by area

<!-- 10-0325 -->
- **Summary:** "a visual diagram, a flow chart with text blocks, different colours, different sizes of text by importance"; "too many words are noise". Reference: the GoodNotes "Bacterial cell" page.

<!-- 10-0326 -->
- **Mind map:** "see in a glimpse and get a complete idea"; zoom, drag, the whole diagram available; "too many restrictions" disliked.

<!-- 10-0327 -->
- **Notes:** "more of a text document" with coloured boxes and diagrams between parts; sources at the end.

<!-- 10-0328 -->
- **Database:** the front page works like a Notion database; pages and sub-pages like heading 1, 2, 3; not a dense table.

<!-- 10-0329 -->
- **Dashboard:** "the main view of everything, opens first"; Home "purpose-first: fewer things at once, more useful"; the Home templates mock-up was loved.

<!-- 10-0330 -->
- **Review:** readable on the phone on the way to the office.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › The customisation screen</sub>

<!-- 10-0337 -->
#### The customisation screen

<!-- 10-0338 -->
Principle 11 in practice.

<!-- 10-0339 -->
- **First launch:** one question ("How well do you know this app?": New, Used a little, Experienced) plus 4 starter cards with pictures. Starters only set starting values and never hide anything. The level (Beginner or Professional) is a starter, never a filter.

<!-- 10-0340 -->
- **Groups:** about 6 short groups, each with a grey value line. Common rows first, then one "Advanced" row with a count.

<!-- 10-0341 -->
- **Feature switches:** inside their own group, with "Turn on all in this group".

<!-- 10-0342 -->
- **"Show all settings":** opens every Advanced row without turning anything on.

<!-- 10-0343 -->
- **Search:** one search finds settings, tools and switches; act on a result in place; when opened, the result gets a short hand-drawn ink outline (like side bar C) that fades after about a second. Glow only on themes where it fits, such as the galaxy graph at night.

<!-- 10-0344 -->
- **Reset:** by row, group or everything, always with Undo; notes never touched.

<!-- 10-0345 -->
- **Pictures:** only on rows that change the look; wide screens get a big live preview.

<!-- 10-0346 -->
- **Per device:** some settings say "This device" and stay there; the rest follow you.

<!-- 10-0347 -->
- **Rare tools:** test tools stay in Advanced, found by search.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Tabs</sub>

<!-- 10-0348 -->
#### Tabs

<!-- 10-0349 -->
Six by default, Summary first; "Edit tabs…" per notebook (hide, reorder, rename).


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Screen looks and patterns</sub>

<!-- 10-0352 -->
- Views (Board, Week planner) are view types, like Notion's, not separate pages.

<!-- 10-0353 -->
- Streaks are plain "7 days", never a flame or badge. No money cards for now.

<!-- 10-0354 -->
- AI label: "Made with your AI · Keep as mine · Remove"; no dotted outline.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Comments</sub>

<!-- 10-0371 -->
#### Comments

<!-- 10-0372 -->
Comments work like Notion and Claude artifact comments.

<!-- 10-0373 -->
- No hover icon in the margin on lines without a comment; a Comment button sits in our tool bar instead. Lines with a comment show a small bubble with the count.

<!-- 10-0374 -->
- After tapping Comment, the block nearest the mouse, finger or Pencil is outlined; a tap picks it and the thread lives on that block.

<!-- 10-0375 -->
- The thread card sits in the right margin with the author picture, name and date; the commented text gets a soft highlight. The "Add a comment…" box has an attachment option and no @mention. Hover actions: Resolve (tick) and "⋯" with Edit, Copy link, Delete, Mark as unread. An attached picture shows as a 200 pt thumbnail, full size on tap.

<!-- 10-0376 -->
- On a board card the comment count is a tappable chip with a speech-bubble icon.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Boards</sub>

<!-- 10-0377 -->
#### Boards

<!-- 10-0378 -->
- Cards snap into slots like a Kanban board, never overlapping; the order inside a lane is the build order.

<!-- 10-0379 -->
- A drag never opens the card, on any device; a click without a move opens it. On touch, the first tap selects (so dragging works) and a second tap or a small Open button opens. The Open button stays 44 px at any zoom.

<!-- 10-0380 -->
- A moved card shows a "Moving" chip with Undo. If there is a problem, the card keeps its new place with a "Check this" chip and buttons Use my fix, Keep my move, Let's talk.

<!-- 10-0381 -->
- View switches (Board, Mind map, Flow) live in the tab bar outside the canvas, so they stay 44 px when the map is zoomed out.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Overview and control pages</sub>

<!-- 10-0382 -->
#### Overview and control pages

<!-- 10-0383 -->
- **Look:** Miro look, Jira structure. Views as tabs (overview, graph, mind map, flow, Kanban) plus a Home tab of tiles from which every part opens. Each view has a scope picker (whole project or one part).

<!-- 10-0384 -->
- **Order on the page:** a summary on top, then fixed sections, like Apple Health. On top: status, what needs me, one number per question. A tracker is a ring, one sentence and its steps, with detail folded. Warnings suggest one step and wait for my tap.

<!-- 10-0385 -->
- **Depth switch:** One line | Visual (default) | Status | In depth.

<!-- 10-0386 -->
- **Filters:** one grouped filter control (phone and iPad friendly); a chip beside "Whole project" names the current part and applies its filters in one tap; one tick opens every detail.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Screens in detail</sub>

<!-- 10-0387 -->
#### Screens in detail

<!-- 10-0388 -->
- **Home:** a paint-dot house, "Good evening, Priyanshu" and a one-line summary at the top. Top 3 shows "1 of 3"; a tap ticks and the item stays, only ✕ removes it; a fourth is refused, never swapped; yesterday's three show with ✓ or ✕. Home is a dashboard I can build myself (add, remove, drag sections and tabs, such as a "Morning" tab), and learning progress can use my own weights per activity.

<!-- 10-0389 -->
- **Projects:** view tabs Classic · Ongoing · Kanban · Gantt (greyed, "later") · Archived · + View, then Search, Filter and Sort; no Costs tab. Archived cards show faded covers, the date they were archived and a Bring back button.

<!-- 10-0390 -->
- **Notebook covers:** pick a print (Mountain road, Wave, Rice terraces, Night garden, Plain paper) or my own file.

<!-- 10-0391 -->
- **Calendar:** no unlabelled colour dots; on the iPad, wider cells and no time stamps (the PC keeps them).

<!-- 10-0392 -->
- **Review:** works one-handed on the phone, with the answer bar in the thumb zone; the next 7 days shown as a hand-ruled table with pencil-hatched bars (only on this page).

<!-- 10-0393 -->
- **Reading:** a progress chip such as "42 % · about 5 min left", resume where I stopped, bookmarks as ribbons in the margin.

<!-- 10-0394 -->
- **Bin:** Restore and Delete forever are visible buttons, never hover-only; rows say "Deleted 3 days ago".

<!-- 10-0395 -->
- **Reader lock:** a calm popover, clear icon states and a small shake when a tap is ignored; one mode where nothing responds (a page left on display).

<!-- 10-0396 -->
- **Vault map pages:** each opens with a cover picture, a hero card with a one-line purpose, a nav row of links, then stat tiles and side-by-side columns. Home starts with "My three doors" and a clickable mind map of the second brain.

<!-- 10-0397 -->
- **iPhone:** the page tab row gets an arrow and a small scroll bar so every tab can be reached; the old app's tools (lasso, text, pen, eraser and the rest) come to the tool bar. The phone top bar row keeps 44 px buttons and is built for screens 390 px wide or wider; the divider stays; nothing shrinks below 44.

<!-- 10-0398 -->
- **iPad upright:** the side bar slides over the page. Enter opens the first search result. Starters are Simple, Everything on and Classic look; the gear menu keeps a Starter row.

<!-- 10-0399 -->
- **Approved Settings and frame pictures:** search window; states sheet with the Arrange window; starters; Changed by me and Reset everything; gear menu; pin chooser, device tag, build line, Undo row; new-features list; iPad upright drawer.

<!-- 10-0400 -->
- **Editing is restyled, not rebuilt:** Obsidian still edits; its slash menu, \[\[ links and # tags stay untouched.

<!-- 10-0401 -->
- **Maps one click away:** a notebook's first click is its dashboard with its sub-pages; projects are dashboards fed by their notebooks.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Boxes, notes and small details</sub>

<!-- 10-0402 -->
#### Boxes, notes and small details

<!-- 10-0403 -->
- **Text box handles:** a bigger, clearer grab tab (≡) on top of the box, like Notability. Handles are easy with the Pencil: 44 pt hit area or more, grow when grabbed, live resize, never switching to ink mid-drag.

<!-- 10-0404 -->
- **Moving a text box:** the ≡ grab tab is the only way to drag; hold it about 0.1 s and the box lifts with the same satisfying drop feel as cards (wiggle, glide, small squeeze, wood tap), but a smaller lift of 1.05 so the writing is not disturbed.

<!-- 10-0405 -->
- **Sticky notes in the reader:** a new one opens for editing; a tap shows a read view like real paper (tilted −0.6°, one rounder corner, only ✕ and ✏️); a long-press of 0.4 s lifts it to move anywhere on the page.

<!-- 10-0406 -->
- **Reader padlock:** modes Everything works, Reading mode, View only (and Frozen for Professional); hold 1.5 s with a filling ring to unlock; in View only, a tap on a tool gives a small shake and a message; the text says it is a comfort lock, not security.

<!-- 10-0407 -->
- **Text style extras:** a Title style (the biggest heading, centred), justify and a toggle list.

<!-- 10-0408 -->
- **Zoom pill:** pinch zoom shows the zoom % in a small pill for 2 seconds.

<!-- 10-0409 -->
- **Recording chip:** one recording at a time app-wide, shown as a red chip "Recording 0:12 · Stop".

<!-- 10-0410 -->
- **Pictures from the web** never load by themselves: a "Load picture" card shows the site name; Professional can choose "Always load from this site".

<!-- 10-0411 -->
- **AI changes waiting for me:** an Inbox shows why each one waits, with Show changes (new words in green, old words struck through), Accept and Reject.

<!-- 10-0412 -->
- **Settings previews and tours:** settings show visual previews; the guided tour can be replayed from Help, and more tours download on demand.

<!-- 10-0413 -->
- **Updates:** a full-screen update is forced only when needed (a storage change or data fix), with a 5-second countdown; other updates stay optional with a small pill.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › From my mock-up comments</sub>

<!-- 10-0414 -->
#### From my mock-up comments

<!-- 10-0415 -->
**Holding, dragging and spacing**

<!-- 10-0416 -->
- A hold (with the small movement that happens naturally) opens a thing's options; only a deliberate drag moves it. Moving things like sticky notes needs a longer hold, so nothing moves by mistake.

<!-- 10-0417 -->
- While dragging, the other items slide away live to show where the drop will land, with both a drop line and a see-through copy of the item; ▲▼ arrows give a second way to move items up and down.

<!-- 10-0418 -->
- In layout editing, only the boxes move; text inside is never selected.

<!-- 10-0419 -->
- A grab bar (≡) is only for dragging; a ⋯ right next to it holds the extra options.

<!-- 10-0420 -->
**Bars and tools**

<!-- 10-0421 -->
- Every icon must show clearly what its tool does, with even proportions; no two icons may look alike (learn from GoodNotes, Notability, OneNote and Apple Notes); a sticky-note button should look like a sticky note.

<!-- 10-0422 -->
- The minimise button of a bar must be big and easy to see; a gentle reminder highlight can show where it is.

<!-- 10-0423 -->
- Link has Unlink beside it; a box can be locked from its bar; box style replaces a row of dotted toggles. On the phone's edit bar: text size, highlight and bold, with the rest in ⋯.

<!-- 10-0424 -->
**Previews and settings**

<!-- 10-0425 -->
- A preview must change for every setting, look exactly like the app, never be blurry and never cover what it previews.

<!-- 10-0426 -->
- One setting page with a picker for which item (for example which notebook) is being changed, instead of a separate page per item.

<!-- 10-0427 -->
- Names describe the thing, not a code: voices are listed by kind (male or female, high or low pitch), with favourites pinned at the top.

<!-- 10-0428 -->
- Hover shows a tool's name; holding shows a one-line description; a setting turns this on or off; new users see the hint and the name by default.

<!-- 10-0429 -->
- AI: a "Claude ▾" picker for the model, Auto by default, an effort level, and the cost always visible.

<!-- 10-0430 -->
**Panels, reader and pages**

<!-- 10-0431 -->
- Panels never open by themselves; they open only when I tap.

<!-- 10-0432 -->
- A notebook's side panel has a Pages tab that works like Acrobat (reorder, add, delete pages), an Outline centred on where I am, and tabs I can add or remove with +.

<!-- 10-0433 -->
- The reader turns pages by tapping near the left or right edge, with a smooth page animation like Kindle; its side tabs default to Outline, Pages, then Annotations.

<!-- 10-0434 -->
- A book's info card keeps the shape of a book (squarish), not a wide strip.

<!-- 10-0435 -->
- On a paper page, if a table or object runs past the page, the app offers to turn it into an endless-scroll page.

<!-- 10-0436 -->
- Home timeline: a slider sets how long a block is (10 minutes to 10 hours).


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › From my chats</sub>

<!-- 10-0437 -->
#### From my chats

<!-- 10-0438 -->
Design wishes I only said in chat.

<!-- 10-0439 -->
**Reading and study pages**

<!-- 10-0440 -->
- I prefer dark mode, and I read on the iPad in portrait, like a book.

<!-- 10-0441 -->
- Study notes should be visual and interactive (diagrams, icons, flowcharts, pen drawings, colour) but never hard on the eyes; use a font made for long reading.

<!-- 10-0442 -->
- Order of study material: mind map first (to come back to again and again), then review cards with the answer hidden until tapped (like GoodNotes tape), then detailed notes, short notes and visual notes. Complete, but not overly detailed.

<!-- 10-0443 -->
**Search**

<!-- 10-0444 -->
- One search that opens small as a pop-up and grows into a full screen; on the phone it is full screen.

<!-- 10-0445 -->
- Shopping-style filters that narrow step by step (type, then notebook, then tag, then details), like Amazon; only the filters that apply are shown, each with a count.

<!-- 10-0446 -->
- Simple by default, with "More filters" for advanced use; as customisable as possible while staying minimal; views List, Compact and Grouped, remembered.

<!-- 10-0447 -->
- "Did you mean…?" appears only when a search finds nothing. Pickers are touch-friendly on phones. Tags stay neutral grey unless I pick a colour.

<!-- 10-0448 -->
- Hidden shortcuts must be findable on screen (for example a dashed "try it" box for # and \[\[).

<!-- 10-0449 -->
**Settings and checks**

<!-- 10-0450 -->
- Each control sits below its label, with a "Reset to default" link once changed; a wrong value shows a red message and is never saved.
