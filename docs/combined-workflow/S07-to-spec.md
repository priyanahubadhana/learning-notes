# S07 · Turning decisions into a spec

> **Matt's /to-spec:** Turn the current conversation into a spec and publish it to the project issue tracker: no interview, just synthesis of what you've already discussed.  
> Skill file: [.claude/skills/to-spec/SKILL.md](../../.claude/skills/to-spec/SKILL.md) · his guide: [to-spec.md](../tools/matt-pocock-skills/docs/engineering/to-spec.md)


## How our workflow fits here

- **Fit:** V3 specs hold goal, features, tests and reference images; both parties validate them before Grill; no code before specs. /to-spec writes the spec from the talk so far, with no new interview; V3 keeps the spec in its docs, not on an issue tracker.
- **Plain:** Write the recipe and taste-check it before cooking.

<sub>Note from ticket T1.</sub>

- **Fit:** Spec first; each spec is definitive on what, free on how, and ends with a Do-not-touch line. App behaviour notes feed later specs.
- **Plain:** Write the recipe card before cooking; say what the dish is, not which pan.
- **Also:** [04-0062](S03-grilling.md#b04-0062) is the spec draft step (S03); [13-0084](S09-implement.md#b13-0084) (S09) is the per-task mini-spec.

<sub>Note from ticket T2.</sub>

- **Fit:** Write what each screen must do (bars, menus, sheets, database, boards, settings, owner wishes) as testable behaviour lines inside the spec.
- **Plain:** The "what it should do" list for each screen, written so a test can check each line.
- **Also:** [10-0286](S11-tdd.md#b10-0286) (test order) is in S11; most of [10-0190](S12-mp-code-review/04-screens-and-review-checklist.md#b10-0190)..[10-0280](S12-mp-code-review/04-screens-and-review-checklist.md#b10-0280) (shared rules) is in S12.

<sub>Note from ticket T4.</sub>

## Our workflow, word for word (V3) · 490 blocks


<sub>From V3: Workflow › 2. Spec-first preparation</sub>

<a id="b01-0015"></a>

#### 2. Spec-first preparation

<a id="b01-0016"></a>

Specs are written before any code. Each spec covers:

<a id="b01-0017"></a>

- **Goal:** what you want.

<a id="b01-0018"></a>

- **Features:** what each one must do.

<a id="b01-0019"></a>

- **Tests**, of two kinds:
  - **Technical tests:** written against the goal, plus any others the AI judges necessary. They catch bugs.
  - **User-based tests:** the purpose, the goal and how a real person will use the feature. Passing bug tests is not the same as being useful.
  - Example, a book reader. Purpose: reading and making notes. User test: open a book, read for 20 minutes, highlight a passage, add a note, then find that note again later. If any step feels awkward, the feature fails, even with no bugs.

<a id="b01-0020"></a>

- **Reference images:** what the result should look like.

<a id="b01-0024"></a>

Skill: /to-spec. Principles: Spec first; Definitive on what, flexible on how; User-based tests; Done when proven; /to-spec tickets; Planning rules.


<sub>From V3: Workflow › 3. Validation</sub>

<a id="b01-0025"></a>

#### 3. Validation

<a id="b01-0026"></a>

- You and the AI both check the reference images and the spec files.

<a id="b01-0027"></a>

- Grill starts only once both of you have validated them.

<a id="b01-0028"></a>

- Validation settles what to build and what counts as done; Plan mode then works out how to build, organise and execute it.

<a id="b01-0029"></a>

Principles: Done when proven; Planning rules.


<sub>From V3: Workflow › Rules that apply throughout</sub>

<a id="b01-0087"></a>

- **Spec first.** No code is written until the specs and microspecs exist.


<sub>From V3: Principles › Spec</sub>

<a id="b05-0001"></a>

#### Spec

<a id="b05-0002"></a>

How specs are written and when work counts as done.

<a id="b05-0003"></a>

**Spec first.** No code is written until the specs and microspecs exist. Used in: Spec-first preparation.

<a id="b05-0004"></a>

**Definitive on what, flexible on how.** A microspec is definitive about the behaviour, because it is small and the AI working on it can't see the whole picture. How to build it is left to the AI: if it finds a better approach than the one asked for, it can switch, and says so in its review. Hard "must not" rules in specs held the AI back in practice. Real dangers such as payments are already blocked in Claude's auto permissions, so specs don't need to repeat them. Used in: Spec-first preparation, Execute.

<a id="b05-0012"></a>

**Do not touch: limits where, not how.** Each task spec ends with a "Do not touch" line. The line names the files, screens or features that the task must not change. Example: "Do not touch: Home screen, settings file." Reason: one task must not break the work of another. This line limits where Claude works. It does not limit how Claude builds. If Claude cannot finish the task without a change to a listed item, Claude stops and asks the manager. Used in: Spec-first preparation, Execute.


<sub>From V3: Principles › Spec › App behaviour › App behaviour notes</sub>

<a id="b06-0001"></a>

#### App behaviour notes

<a id="b06-0002"></a>

Not part of the design rulebook. Extras about how the app works, found while building this doc, kept here for when I build the app.

<a id="b06-0003"></a>

- **Liked and folders:** "Liked doesn't make sense" as a feature of its own. Liked is just one page property, like tags and the other properties Obsidian and the Learning Notes app already have; it sorts and filters like any other property. A folder is where a page lives: "Move to…" changes its place, like a file manager on a computer.

<a id="b06-0004"></a>

- **Mind maps:** one of my three daily tools. The layout is automatic, left to right; rearranging means dragging a branch onto another (it becomes the last child) or Alt + arrows; Escape keeps the typed text; "Save as picture" adds a picture below while the map stays editable.

<a id="b06-0005"></a>

- **How the drawings are built (all free; nothing calls a paid service):**
  - Sketch look: a drawing is a Markdown file (Name.excalidraw.md) holding the scene as JSON; the Obsidian Excalidraw plugin opens and re-saves it. Two ways to make one: a Node script that writes the file (default; best for batches, Obsidian need not be open), or ExcalidrawAutomate scripts run inside Obsidian (for drawings edited in place). A custom font is set in the plugin. Verify the saved file format once with a hand-saved sample before generating in bulk; write minimal elements and let the plugin tidy them.
  - Mind map structure references: Excalidraw's mind-map guide (spider and tree maps), the Excalidraw Mindmap plugin (colour per branch, collapsible), sketchnote guides (borders, doodles, dividers).
  - Doodle sources: Excalidraw libraries (MIT): storytelling figures, stick figures, speech bubbles, post-its, software architecture, technology logos, lo-fi wireframing kit; a script can copy a library item into any drawing, keeping its group so it moves as one. SVG sets: Doodle Icons by Khushmeen (400+, CC0), Open Doodles by Pablo Stanley (people, CC0), Smashing's 100 doodle icons (credit requested). Keep our own doodle library and reuse it everywhere.
  - Clean look: Obsidian Canvas (JSON Canvas): text, file, link and group nodes; preset or hex colours; labelled groups; edges with sides, arrows and labels. Build the JSON properly, never by gluing strings, and check every edge points to a real node. Limits: no per-node fonts or shapes; slows above a few hundred nodes. For big sets, use a Bases table or cards view instead.
  - Dashboards in Obsidian: Dataview JS tiles in a grid, small inline SVG sparklines, bars and donuts, or a Charts plugin; give your own output a class so the styles reach it.
  - Study bases: each study page carries cover, subject, status, due and progress; a Bases cards view shows covers grouped by subject; a table view tracks with summaries. Covers are made locally, never from a paid image service.
  - Risks to remember: file formats can drift between plugin versions; text widths are estimates, so boxes may need padding; the first approved sample becomes the reference, since no ready warm-paper sketch gallery exists.


<sub>From V3: Design › 3. App screens › The frame</sub>

<a id="b10-0004"></a>

**Side rail**

<a id="b10-0005"></a>

- Order: logo, then the main spaces, then Day/Night, then the gear.

<a id="b10-0006"></a>

- 56 wide, with 44 buttons.

<a id="b10-0007"></a>

- The active space gets a soft fill and a 3 px edge bar.

<a id="b10-0008"></a>

- Badges show counts ("17 due").

<a id="b10-0009"></a>

- Spaces can be hidden, except the main one.

<a id="b10-0010"></a>

- The gear opens one menu, the same everywhere.

<a id="b10-0011"></a>

- On phones the rail becomes a bottom tab bar, with "More" holding the gear menu.

<a id="b10-0012"></a>

**Top bar**

<a id="b10-0013"></a>

- 52 high, flat.

<a id="b10-0014"></a>

- Left to right: side bar toggle, panel toggle, breadcrumbs, "Saved", Search (Ctrl K), at most 3 screen actions with "Done" last.

<a id="b10-0015"></a>

- Undo and Redo per device: on the iPad, Undo and Redo both sit on the tool bar; on the iPhone, Undo sits on the tool row and Redo waits in ⋯ (it can be added to the row with Customise bar…); the PC has no buttons, only the keys (Ctrl+Z Undo; Ctrl+Shift+Z or Ctrl+Y Redo).

<a id="b10-0016"></a>

- A screen's own title and tabs sit in the content, never in the top bar.

<a id="b10-0019"></a>

**Side bar and left panel**

<a id="b10-0020"></a>

- The side bar lists what the space holds; the panel shows what is open, with tabs (for example Pages, Outline, Resources).

<a id="b10-0021"></a>

- Docked on wide screens, drawers on phones. On an upright iPad the side bar slides over the page.

<a id="b10-0022"></a>

- The current item is highlighted and centred.

<a id="b10-0023"></a>

- Hold and drag to reorder, with Undo.

<a id="b10-0048"></a>

**Scrolling**

<a id="b10-0049"></a>

- The page itself never scrolls; only the inner areas do.


<sub>From V3: Design › 3. App screens › The frame › Bars</sub>

<a id="b10-0050"></a>

#### Bars

<a id="b10-0059"></a>

**Tool bar ("organised like GoodNotes")**

<a id="b10-0060"></a>

- Tools: Undo and Redo first, at the far left (on the iPhone, Undo here and Redo in ⋯), then Text, Pen, Eraser, Shapes, Lasso, Insert, then ⋯ (with ▾, ending in "Customise bar…") and Minimise.

<a id="b10-0061"></a>

- Backspace and New line sit side by side (hold New line for Heading, Checklist, Divider).

<a id="b10-0062"></a>

- Hold and slide picks a tool.

<a id="b10-0063"></a>

- Tap a tool: it becomes active (accent tint) and its row appears below. Tap again: its card opens. One card at a time; taps inside a card never reach the page; the text selection is kept.

<a id="b10-0064"></a>

- Tool row: 44 px chips on one line, never scrolling sideways; names fold first, then into "⋯ n". Order: options, Favourites, a hairline, "+" and "☰".

<a id="b10-0065"></a>

- Tool options read in this order: type ▾, then size, then colour, then feel. Only 3 or 4 colours show; the rest sit under ▾.

<a id="b10-0066"></a>

- Colour is shown as a dot with no name; size is shown visually, not as a word like "medium".

<a id="b10-0067"></a>

- Pen: Type ▾ (six tiles with a sample stroke: Fountain, Ballpoint, Brush, Pencil, Marker, Highlighter), Size ▾ (three dots), Colour ▾ (six swatches; Pro adds your own), Feel ▾, Favourites.

<a id="b10-0068"></a>

- Text: Box ▾, Format ▾ (tabs Text, Style, Paragraph; active styles show "on"), B, I, Favourites.

<a id="b10-0069"></a>

- Insert card: Picture, Table, Shape, Camera, Callout, Card. Pro adds File, Audio, Write pad, Handwriting, Tape, Magnifier, Ruler, page links, database, mind map, templates.

<a id="b10-0070"></a>

- Favourites on every tab: "+" adds (tool, setup, preview, name); "☰" organises (live preview, drag, move to start or end, remove with Undo, reset). Favourites are capped at about 5 so the row stays calm.

<a id="b10-0071"></a>

- "All tools" is grouped by task and searchable. Icon-only tools get a long-press tooltip and a "What is this?" line.

<a id="b10-0072"></a>

- "Back to (tool)" chip (Professional): shows the last tool's icon; one tap swaps back.

<a id="b10-0073"></a>

- The ⋯ menu pattern: a top row of icon tiles with labels, then folded ▾ groups, all folded when it opens. Items already on the bar are left out.

<a id="b10-0074"></a>

- Every tool icon shows clearly what it does, with even proportions; no two icons look alike (learn from GoodNotes, Notability, OneNote and Apple Notes). A sticky-note button looks like a sticky note.

<a id="b10-0075"></a>

- Controls keep enough distance from the typing cursor and from each other (for example the scroll arrow apart from Backspace), so nothing is pressed by mistake.

<a id="b10-0076"></a>

- Wherever a row has more items than fit, a tiny scroll indicator shows it, the same everywhere: "it takes very little to no space and it's really pretty".

<a id="b10-0079"></a>

**Editing and layouts of the tool bar**

<a id="b10-0080"></a>

- Edit it on the bar itself: touch and hold, drag, Done. Core tools are locked; removed tools wait in a "More tools" tray.

<a id="b10-0081"></a>

- The tool bar has a Customise option to choose and order tools; the old app's tools (lasso, text, pen, eraser and the rest) come to it.

<a id="b10-0082"></a>

- While dragging a bar, faint drop zones show where it will land.

<a id="b10-0083"></a>

- Layouts (Pro): Beginner, Professional, up to 3 of your own, per device, reset.

<a id="b10-0086"></a>

**Tool bar while writing**

<a id="b10-0087"></a>

- Only one of our keyboard bars at a time.

<a id="b10-0088"></a>

- "Hide tool bar while writing": the tool bar can hide itself and leave a small "Show toolbar" pill.

<a id="b10-0089"></a>

- The floating format bar keeps its size and place.

<a id="b10-0090"></a>

- Dark mode draws the default black pen as light ink.

<a id="b10-0091"></a>

- On the iPhone the tool bar starts folded as a small circle in a bottom corner, above Obsidian's own mobile toolbar. A tap opens it; scrolling, a tap on the page or » folds it again. Why: no Pencil on the iPhone, mostly keyboard typing. iPad and PC are unchanged.

<a id="b10-0092"></a>

**Folding into a circle (iPhone)**

<a id="b10-0093"></a>

"Should just scroll away ... into a circle kind of thing" in a corner, and open again when needed. Why: on the iPhone there is no Pencil and most work is typing; the bar is mainly for the iPad.

<a id="b10-0094"></a>

- Folded at the start: the Mini circle bar, a small round button showing the icon of the active tool (the pen at first), in the bottom right corner, just above Obsidian's own mobile bar.

<a id="b10-0095"></a>

- Folded, the page gets the top space back, so more lines show while you type.

<a id="b10-0096"></a>

- The circle moves up and down with the keyboard and never covers the text you type.

<a id="b10-0097"></a>

- Obsidian's own bar above the keyboard, and the keyboard, do not change.

<a id="b10-0098"></a>

- Holding the circle moves it; it needs no grip. A tap on the circle opens the same two-row bar as the approved iPhone look, in its place at the top; the page moves down and the circle hides.

<a id="b10-0099"></a>

- Undo is on the tool row, one tap; Redo waits in ⋯ with the other extra tools, and can be added to the row with Customise bar…

<a id="b10-0100"></a>

- » folds the bar back into the circle. Scrolling the page or tapping the text also folds it; you never need to close it by hand.

<a id="b10-0101"></a>

- Folded or open is saved on each device, not synced.

<a id="b10-0102"></a>

- iPad keeps the full bar (made for the iPad and the Pencil); the PC does not change.

<a id="b10-0114"></a>

**Floating tool bar: one rulebook for both apps**

<a id="b10-0115"></a>

One set of floating tool bar rules for both the Learning Notes app and the Obsidian plugin:

<a id="b10-0116"></a>

| Topic | Where the rules are |
| --- | --- |
| 1. Folding into a circle (iPhone) | Folding into a circle (iPhone), above |
| 2. Pin icon (pinned and unpinned) | Moving, docking and pinning a bar |
| 3. Six-dot grip | Moving, docking and pinning a bar |
| 4. Docking on four sides, and the gaps near the frame borders | Moving, docking and pinning a bar |
| 5. Where a bar rests after drag and drop | Moving, docking and pinning a bar; Action bar |

<a id="b10-0117"></a>

**Action bar (one bar for any selection)**

<a id="b10-0118"></a>

- No fixed place: it floats near the selection and never covers it (tries below, above, right, left). It never goes over the words or past the page.

<a id="b10-0119"></a>

- Starts with ⠿ and the pin (empty = floating, filled = pinned; no ✕). A pin keeps it in place; the grip drags and docks it on four sides, per device. It ends with », which folds it into the Mini circle bar, a small circle (like the iPhone tool bar); a tap on the circle opens it again, and holding the circle moves it (it needs no grip). The pin and the fold are separate: pinned with nothing selected, the bar stays open in its place until you press ».

<a id="b10-0120"></a>

- Caret or words: B/I ▾, Colour, Size, Font, Highlight, Cut, Copy, Paste ▾, Delete, ⋯ (Make card, Add to summary, Revise mark, Customise bar…; words add Link).

<a id="b10-0121"></a>

- Box: Edit text, B/I ▾, Colour, Size, Font, Align ▾, List ▾, Box style, then the same ending. Picture: the ending only.

<a id="b10-0122"></a>

- Paste ▾ remembers the last format per notebook; one press pastes.

<a id="b10-0123"></a>

- Look: Size shows the number + ▾; Font shows "Aa" + ▾; Colour is a filled circle + ▾ ("never a letter with a line"); Box style is a rounded square with a colour drop; every list button has ▾; Paste is one split button; Delete is the only red.

<a id="b10-0124"></a>

- "Keeps Cut, Copy, Paste and Delete where my hand expects them, and stays put when I pin it." Nothing moves.

<a id="b10-0133"></a>

**Moving, docking and pinning a bar**

<a id="b10-0134"></a>

- A bar's room is the page column inside the app frame, less any panel lying over it. It never sits over the rail, the side bar or the top bar.

<a id="b10-0135"></a>

- The page column keeps a small gap near each of its four borders: top, left, right and bottom. These are the dock zones. While you drag, they show as faint labelled strips (TOP, LEFT, RIGHT, BOTTOM).

<a id="b10-0136"></a>

- Drag by the six-dot grip ⠿ (44 px hit area). A tap on the grip (the finger moves under 8 px) moves nothing.

<a id="b10-0137"></a>

- Dropped within 24 px of an edge, the bar docks there. By finger, the left and right zones reach 96 px from the edge and top and bottom 64 px, because the iPad takes the very edge. A touch the system cancels inside a zone still docks.

<a id="b10-0138"></a>

- Docked left or right, the bar stands upright in the gap beside the page; docked top or bottom, it lies flat. It rests in its own gap over the page; the page does not move.

<a id="b10-0139"></a>

- Dragged along a docked edge, it slides along that edge. Dropped half off the screen, it settles back fully inside.

<a id="b10-0140"></a>

- The pin: empty = floating, filled = pinned. Pinned or docked, the bar stays on every page and after a restart, stored on the device. Pinned, it joins the frame: nothing covers it.

<a id="b10-0141"></a>

- Unpinned, it floats at the first free of the five places (below, above, upright right, upright left, under the Tool bar).

<a id="b10-0142"></a>

- When a panel opens over the page, a docked bar re-docks to the new edges at once. A pinned bar with no room left folds (the pin is kept) and comes back when the panel closes.

<a id="b10-0143"></a>

- Pinned with nothing selected, it stays open in its place. » folds it into a small circle; a tap on the circle opens it again.

<a id="b10-0144"></a>

- A press on the bar never reaches the page: no caret move, no typing, no ink behind. While the grip is held, and for 450 ms after, the page takes no touch.

<a id="b10-0145"></a>

- A floating bar is at most 760 px wide, starts centred just above the bottom edge, and keeps its place as a share of the room it has.

<a id="b10-0146"></a>

- Minimised bars become chips on the right edge, starting 64 px below the top bar, stacked 8 px apart.

<a id="b10-0155"></a>

**Customise bar…**

<a id="b10-0156"></a>

- The last row of ⋯, on every bar; it opens on the kind of selection you are in.

<a id="b10-0157"></a>

- Presets (Edit, Study, or your own), one set of buttons for each kind of selection, and a live preview.

<a id="b10-0158"></a>

- Drag ≡ to reorder; − sends a button under ⋯; + brings it back onto the bar; Reset puts the standard back.

<a id="b10-0159"></a>

- ✓ saves and closes; ✕ closes and keeps the old set. Sets are stored on the device.

<a id="b10-0160"></a>

- Nothing can be lost: every button is on the bar or under ⋯. The Mini circle bar has its own tab here too, so it can be customised like every other bar.

<a id="b10-0161"></a>

- Mini circle bar: it shows the icon of the tool that is active right now. Its tab in Customise bar… lets each person add the few tools they always use (for example two or three) to reach them from the circle, or grow it into a complete tool bar. It offers the same customising as the tool bar; only because it is small does it start with one tool by default.

<a id="b10-0162"></a>

**Hold menu (right-click or long-press)**

<a id="b10-0163"></a>

- A small row at the press point.

<a id="b10-0164"></a>

- Beginner: Cut, Copy, Paste ▾, Delete, ⋯.

<a id="b10-0165"></a>

- Full: Paste ▾, Copy, Cut, Duplicate, Turn into ▾, Colour ▾, Add to favourites, Comment, Delete.

<a id="b10-0166"></a>

- ⋯ opens a command list in place.

<a id="b10-0167"></a>

- Works on rows too (pages, notebooks, tasks).

<a id="b10-0168"></a>

- Never covers selection handles.

<a id="b10-0169"></a>

- Right-click always opens it, also on a misspelled word.

<a id="b10-0170"></a>

**Selection bars**

<a id="b10-0171"></a>

- Colour: one click applies and closes; an accent ring marks the chosen one.

<a id="b10-0172"></a>

- Font: three quick fonts, each in its own face, plus "More fonts…"; ✓ on the current one.

<a id="b10-0173"></a>

- Size: slider, −, number, + with a live sample; one Undo per drag.

<a id="b10-0174"></a>

&#91;image: Reference: our approved selection bar with presets\]

<a id="b10-0175"></a>

Our own approved picture: a selection bar with presets.

<a id="b10-0176"></a>

**Floating bars**

<a id="b10-0177"></a>

- Bottom centre, always with a minimise button.

<a id="b10-0178"></a>

- The minimise button is big and easy to see; a gentle reminder highlight can show where it is.

<a id="b10-0179"></a>

- Minimised bars become an accent chip on the right edge, with an icon and a label.

<a id="b10-0180"></a>

- Content keeps 84 px clear at the bottom.


<sub>From V3: Design › 3. App screens › The frame › More, sheets, dialogs and menus</sub>

<a id="b10-0215"></a>

**Page ⋯ sheet**

<a id="b10-0216"></a>

- Beginner: 8 items (Rename, Move, Duplicate, Export, History, Lock, Delete, Reading mode).

<a id="b10-0217"></a>

- Pro: groups Page, View, Share, Protect, Tools; up to 5 pinned tiles on top.

<a id="b10-0231"></a>

**"/" command list (writing menu)**

<a id="b10-0232"></a>

- Beginner: about 12 items (Basic, Study, Insert) plus "Show all" (Basic, Lists, Study, Media, Data, Page).

<a id="b10-0233"></a>

- Filter by name, recent 3, favourites, "Arrange this menu", "My blocks".


<sub>From V3: Design › 3. App screens › The frame › Devices and Obsidian</sub>

<a id="b10-0281"></a>

#### Devices and Obsidian

<a id="b10-0282"></a>

- iPhone keeps Obsidian's own way of working (its toolbar and gestures); the look comes inside that, as close to PC and iPad as it allows.

<a id="b10-0283"></a>

- Inside that, our own tool bar folds into the Mini circle bar on the iPhone; Obsidian's own parts (shown dashed grey in the picture below) do not change.

<a id="b10-0284"></a>

- Never replace Obsidian's file explorer, editor, Sync or plugin behaviour; such a case goes to me first.

<a id="b10-0285"></a>

- In Obsidian there is no Level: it is always the Professional screen.


<sub>From V3: Design › 3. App screens › The frame › Tools and menus</sub>

<a id="b10-0289"></a>

#### Tools and menus

<a id="b10-0290"></a>

The tool bar, Action bar, Hold menu, selection bars, pop-ups, Page ⋯ sheet and "/" list have their rules under Bars and under More, sheets, dialogs and menus. This heading holds the rest.

<a id="b10-0292"></a>

**Writing menus**

<a id="b10-0293"></a>

- Block handle "+" and ⠿ (28 px inside a 44 target): Delete, Duplicate, Turn into ▾, Move up or down; hold 0.3 s to drag with a drop line.

<a id="b10-0294"></a>

- Paste keeps the look of what you copied, with no question; Paste ▾ offers Keep original, Plain text, As text box, As table, As quote, Link or Embed, Clean up with AI.

<a id="b10-0295"></a>

- New-page card: Blank, default template, More templates…, paper style, "Always start with…".

<a id="b10-0296"></a>

**Search everything:** one search (Ctrl K) over pages, tools and settings; each row shows the icon, name, where it lives, shortcut and "Pin to bar"; recent, favourites and recommended when empty; "N results" live. The command palette: 640 wide, a 56 px input, 44 px rows, shortcut hints in the footer, a dimmed backdrop. "Nothing is hard to find."

<a id="b10-0297"></a>

**Device modes:** Computer, Touch and Pencil presets (bar place, button size, hover tips, shortcut hints); auto switch with Undo; Touch and Pencil never under 44; no jump between modes.

<a id="b10-0298"></a>

**Help and tips:** tips after 450 ms (keyboard only after Tab), an ⓘ on touch; meaning plus an example in 130 characters or fewer; help lines under harder features; "Show help" switch, and the layout does not move when it is off.

<a id="b10-0299"></a>

**Keyboard shortcuts:** Alt+N new page, Alt+Shift+N sub-page, Alt+R review, Alt+T today's journal, Ctrl+K search, Ctrl+Shift+K features, Ctrl+\\ hide menu, Ctrl+Shift+V plain paste, "/" block menu, Esc closes, double-click renames; in review Space or Enter and 1 to 4; ⌘ and ⌥ shown on Apple devices.

<a id="b10-0300"></a>

**Databases and calendar** (one of my three daily tools)

<a id="b10-0301"></a>

- Views: Table, Board, Calendar, Gallery, List and Dashboard. Deleting a view is soft and can be undone; the last view of a database cannot be deleted.

<a id="b10-0302"></a>

- Scrolling inside a database never selects rows; a tap selects; only a hold (300 ms, with grow feedback) starts a drag.

<a id="b10-0303"></a>

- The database header wraps to "⋯ more" on narrow widths and never scrolls sideways; on a phone, a wide table scrolls sideways only inside its own frame, never the page.

<a id="b10-0304"></a>

- Calendar: a finger holds a chip 0.35 s to drag; the Pencil drags at once; multi-day rows use an End date column; the Year view's dot gets stronger with more rows, with no numbers, to stay calm; Pencil users get ◀▶ buttons as well as the swipe.

<a id="b10-0305"></a>

- Dashboards: weeks start on Monday, months on the 1st; deleting a chart never touches the data.

<a id="b10-0306"></a>

- A broken import row is listed for checking, never silently dropped.


<sub>From V3: Design › 3. App screens › The frame › My words by area</sub>

<a id="b10-0324"></a>

#### My words by area

<a id="b10-0325"></a>

- **Summary:** "a visual diagram, a flow chart with text blocks, different colours, different sizes of text by importance"; "too many words are noise". Reference: the GoodNotes "Bacterial cell" page.

<a id="b10-0326"></a>

- **Mind map:** "see in a glimpse and get a complete idea"; zoom, drag, the whole diagram available; "too many restrictions" disliked.

<a id="b10-0327"></a>

- **Notes:** "more of a text document" with coloured boxes and diagrams between parts; sources at the end.

<a id="b10-0328"></a>

- **Database:** the front page works like a Notion database; pages and sub-pages like heading 1, 2, 3; not a dense table.

<a id="b10-0329"></a>

- **Dashboard:** "the main view of everything, opens first"; Home "purpose-first: fewer things at once, more useful"; the Home templates mock-up was loved.

<a id="b10-0330"></a>

- **Review:** readable on the phone on the way to the office.


<sub>From V3: Design › 3. App screens › The frame › The customisation screen</sub>

<a id="b10-0337"></a>

#### The customisation screen

<a id="b10-0338"></a>

Principle 11 in practice.

<a id="b10-0339"></a>

- **First launch:** one question ("How well do you know this app?": New, Used a little, Experienced) plus 4 starter cards with pictures. Starters only set starting values and never hide anything. The level (Beginner or Professional) is a starter, never a filter.

<a id="b10-0340"></a>

- **Groups:** about 6 short groups, each with a grey value line. Common rows first, then one "Advanced" row with a count.

<a id="b10-0341"></a>

- **Feature switches:** inside their own group, with "Turn on all in this group".

<a id="b10-0342"></a>

- **"Show all settings":** opens every Advanced row without turning anything on.

<a id="b10-0343"></a>

- **Search:** one search finds settings, tools and switches; act on a result in place; when opened, the result gets a short hand-drawn ink outline (like side bar C) that fades after about a second. Glow only on themes where it fits, such as the galaxy graph at night.

<a id="b10-0344"></a>

- **Reset:** by row, group or everything, always with Undo; notes never touched.

<a id="b10-0345"></a>

- **Pictures:** only on rows that change the look; wide screens get a big live preview.

<a id="b10-0346"></a>

- **Per device:** some settings say "This device" and stay there; the rest follow you.

<a id="b10-0347"></a>

- **Rare tools:** test tools stay in Advanced, found by search.


<sub>From V3: Design › 3. App screens › The frame › Tabs</sub>

<a id="b10-0348"></a>

#### Tabs

<a id="b10-0349"></a>

Six by default, Summary first; "Edit tabs…" per notebook (hide, reorder, rename).


<sub>From V3: Design › 3. App screens › The frame › Screen looks and patterns</sub>

<a id="b10-0352"></a>

- Views (Board, Week planner) are view types, like Notion's, not separate pages.

<a id="b10-0353"></a>

- Streaks are plain "7 days", never a flame or badge. No money cards for now.

<a id="b10-0354"></a>

- AI label: "Made with your AI · Keep as mine · Remove"; no dotted outline.


<sub>From V3: Design › 3. App screens › The frame › Comments</sub>

<a id="b10-0371"></a>

#### Comments

<a id="b10-0372"></a>

Comments work like Notion and Claude artifact comments.

<a id="b10-0373"></a>

- No hover icon in the margin on lines without a comment; a Comment button sits in our tool bar instead. Lines with a comment show a small bubble with the count.

<a id="b10-0374"></a>

- After tapping Comment, the block nearest the mouse, finger or Pencil is outlined; a tap picks it and the thread lives on that block.

<a id="b10-0375"></a>

- The thread card sits in the right margin with the author picture, name and date; the commented text gets a soft highlight. The "Add a comment…" box has an attachment option and no @mention. Hover actions: Resolve (tick) and "⋯" with Edit, Copy link, Delete, Mark as unread. An attached picture shows as a 200 pt thumbnail, full size on tap.

<a id="b10-0376"></a>

- On a board card the comment count is a tappable chip with a speech-bubble icon.


<sub>From V3: Design › 3. App screens › The frame › Boards</sub>

<a id="b10-0377"></a>

#### Boards

<a id="b10-0378"></a>

- Cards snap into slots like a Kanban board, never overlapping; the order inside a lane is the build order.

<a id="b10-0379"></a>

- A drag never opens the card, on any device; a click without a move opens it. On touch, the first tap selects (so dragging works) and a second tap or a small Open button opens. The Open button stays 44 px at any zoom.

<a id="b10-0380"></a>

- A moved card shows a "Moving" chip with Undo. If there is a problem, the card keeps its new place with a "Check this" chip and buttons Use my fix, Keep my move, Let's talk.

<a id="b10-0381"></a>

- View switches (Board, Mind map, Flow) live in the tab bar outside the canvas, so they stay 44 px when the map is zoomed out.


<sub>From V3: Design › 3. App screens › The frame › Overview and control pages</sub>

<a id="b10-0382"></a>

#### Overview and control pages

<a id="b10-0383"></a>

- **Look:** Miro look, Jira structure. Views as tabs (overview, graph, mind map, flow, Kanban) plus a Home tab of tiles from which every part opens. Each view has a scope picker (whole project or one part).

<a id="b10-0384"></a>

- **Order on the page:** a summary on top, then fixed sections, like Apple Health. On top: status, what needs me, one number per question. A tracker is a ring, one sentence and its steps, with detail folded. Warnings suggest one step and wait for my tap.

<a id="b10-0385"></a>

- **Depth switch:** One line | Visual (default) | Status | In depth.

<a id="b10-0386"></a>

- **Filters:** one grouped filter control (phone and iPad friendly); a chip beside "Whole project" names the current part and applies its filters in one tap; one tick opens every detail.


<sub>From V3: Design › 3. App screens › The frame › Screens in detail</sub>

<a id="b10-0387"></a>

#### Screens in detail

<a id="b10-0388"></a>

- **Home:** a paint-dot house, "Good evening, Priyanshu" and a one-line summary at the top. Top 3 shows "1 of 3"; a tap ticks and the item stays, only ✕ removes it; a fourth is refused, never swapped; yesterday's three show with ✓ or ✕. Home is a dashboard I can build myself (add, remove, drag sections and tabs, such as a "Morning" tab), and learning progress can use my own weights per activity.

<a id="b10-0389"></a>

- **Projects:** view tabs Classic · Ongoing · Kanban · Gantt (greyed, "later") · Archived · + View, then Search, Filter and Sort; no Costs tab. Archived cards show faded covers, the date they were archived and a Bring back button.

<a id="b10-0390"></a>

- **Notebook covers:** pick a print (Mountain road, Wave, Rice terraces, Night garden, Plain paper) or my own file.

<a id="b10-0391"></a>

- **Calendar:** no unlabelled colour dots; on the iPad, wider cells and no time stamps (the PC keeps them).

<a id="b10-0392"></a>

- **Review:** works one-handed on the phone, with the answer bar in the thumb zone; the next 7 days shown as a hand-ruled table with pencil-hatched bars (only on this page).

<a id="b10-0393"></a>

- **Reading:** a progress chip such as "42 % · about 5 min left", resume where I stopped, bookmarks as ribbons in the margin.

<a id="b10-0394"></a>

- **Bin:** Restore and Delete forever are visible buttons, never hover-only; rows say "Deleted 3 days ago".

<a id="b10-0395"></a>

- **Reader lock:** a calm popover, clear icon states and a small shake when a tap is ignored; one mode where nothing responds (a page left on display).

<a id="b10-0396"></a>

- **Vault map pages:** each opens with a cover picture, a hero card with a one-line purpose, a nav row of links, then stat tiles and side-by-side columns. Home starts with "My three doors" and a clickable mind map of the second brain.

<a id="b10-0397"></a>

- **iPhone:** the page tab row gets an arrow and a small scroll bar so every tab can be reached; the old app's tools (lasso, text, pen, eraser and the rest) come to the tool bar. The phone top bar row keeps 44 px buttons and is built for screens 390 px wide or wider; the divider stays; nothing shrinks below 44.

<a id="b10-0398"></a>

- **iPad upright:** the side bar slides over the page. Enter opens the first search result. Starters are Simple, Everything on and Classic look; the gear menu keeps a Starter row.

<a id="b10-0399"></a>

- **Approved Settings and frame pictures:** search window; states sheet with the Arrange window; starters; Changed by me and Reset everything; gear menu; pin chooser, device tag, build line, Undo row; new-features list; iPad upright drawer.

<a id="b10-0400"></a>

- **Editing is restyled, not rebuilt:** Obsidian still edits; its slash menu, \[\[ links and # tags stay untouched.

<a id="b10-0401"></a>

- **Maps one click away:** a notebook's first click is its dashboard with its sub-pages; projects are dashboards fed by their notebooks.


<sub>From V3: Design › 3. App screens › The frame › Boxes, notes and small details</sub>

<a id="b10-0402"></a>

#### Boxes, notes and small details

<a id="b10-0403"></a>

- **Text box handles:** a bigger, clearer grab tab (≡) on top of the box, like Notability. Handles are easy with the Pencil: 44 pt hit area or more, grow when grabbed, live resize, never switching to ink mid-drag.

<a id="b10-0404"></a>

- **Moving a text box:** the ≡ grab tab is the only way to drag; hold it about 0.1 s and the box lifts with the same satisfying drop feel as cards (wiggle, glide, small squeeze, wood tap), but a smaller lift of 1.05 so the writing is not disturbed.

<a id="b10-0405"></a>

- **Sticky notes in the reader:** a new one opens for editing; a tap shows a read view like real paper (tilted −0.6°, one rounder corner, only ✕ and ✏️); a long-press of 0.4 s lifts it to move anywhere on the page.

<a id="b10-0406"></a>

- **Reader padlock:** modes Everything works, Reading mode, View only (and Frozen for Professional); hold 1.5 s with a filling ring to unlock; in View only, a tap on a tool gives a small shake and a message; the text says it is a comfort lock, not security.

<a id="b10-0407"></a>

- **Text style extras:** a Title style (the biggest heading, centred), justify and a toggle list.

<a id="b10-0408"></a>

- **Zoom pill:** pinch zoom shows the zoom % in a small pill for 2 seconds.

<a id="b10-0409"></a>

- **Recording chip:** one recording at a time app-wide, shown as a red chip "Recording 0:12 · Stop".

<a id="b10-0410"></a>

- **Pictures from the web** never load by themselves: a "Load picture" card shows the site name; Professional can choose "Always load from this site".

<a id="b10-0411"></a>

- **AI changes waiting for me:** an Inbox shows why each one waits, with Show changes (new words in green, old words struck through), Accept and Reject.

<a id="b10-0412"></a>

- **Settings previews and tours:** settings show visual previews; the guided tour can be replayed from Help, and more tours download on demand.

<a id="b10-0413"></a>

- **Updates:** a full-screen update is forced only when needed (a storage change or data fix), with a 5-second countdown; other updates stay optional with a small pill.


<sub>From V3: Design › 3. App screens › The frame › From my mock-up comments</sub>

<a id="b10-0414"></a>

#### From my mock-up comments

<a id="b10-0415"></a>

**Holding, dragging and spacing**

<a id="b10-0416"></a>

- A hold (with the small movement that happens naturally) opens a thing's options; only a deliberate drag moves it. Moving things like sticky notes needs a longer hold, so nothing moves by mistake.

<a id="b10-0417"></a>

- While dragging, the other items slide away live to show where the drop will land, with both a drop line and a see-through copy of the item; ▲▼ arrows give a second way to move items up and down.

<a id="b10-0418"></a>

- In layout editing, only the boxes move; text inside is never selected.

<a id="b10-0419"></a>

- A grab bar (≡) is only for dragging; a ⋯ right next to it holds the extra options.

<a id="b10-0420"></a>

**Bars and tools**

<a id="b10-0421"></a>

- Every icon must show clearly what its tool does, with even proportions; no two icons may look alike (learn from GoodNotes, Notability, OneNote and Apple Notes); a sticky-note button should look like a sticky note.

<a id="b10-0422"></a>

- The minimise button of a bar must be big and easy to see; a gentle reminder highlight can show where it is.

<a id="b10-0423"></a>

- Link has Unlink beside it; a box can be locked from its bar; box style replaces a row of dotted toggles. On the phone's edit bar: text size, highlight and bold, with the rest in ⋯.

<a id="b10-0424"></a>

**Previews and settings**

<a id="b10-0425"></a>

- A preview must change for every setting, look exactly like the app, never be blurry and never cover what it previews.

<a id="b10-0426"></a>

- One setting page with a picker for which item (for example which notebook) is being changed, instead of a separate page per item.

<a id="b10-0427"></a>

- Names describe the thing, not a code: voices are listed by kind (male or female, high or low pitch), with favourites pinned at the top.

<a id="b10-0428"></a>

- Hover shows a tool's name; holding shows a one-line description; a setting turns this on or off; new users see the hint and the name by default.

<a id="b10-0429"></a>

- AI: a "Claude ▾" picker for the model, Auto by default, an effort level, and the cost always visible.

<a id="b10-0430"></a>

**Panels, reader and pages**

<a id="b10-0431"></a>

- Panels never open by themselves; they open only when I tap.

<a id="b10-0432"></a>

- A notebook's side panel has a Pages tab that works like Acrobat (reorder, add, delete pages), an Outline centred on where I am, and tabs I can add or remove with +.

<a id="b10-0433"></a>

- The reader turns pages by tapping near the left or right edge, with a smooth page animation like Kindle; its side tabs default to Outline, Pages, then Annotations.

<a id="b10-0434"></a>

- A book's info card keeps the shape of a book (squarish), not a wide strip.

<a id="b10-0435"></a>

- On a paper page, if a table or object runs past the page, the app offers to turn it into an endless-scroll page.

<a id="b10-0436"></a>

- Home timeline: a slider sets how long a block is (10 minutes to 10 hours).


<sub>From V3: Design › 3. App screens › The frame › From my chats</sub>

<a id="b10-0437"></a>

#### From my chats

<a id="b10-0438"></a>

Design wishes I only said in chat.

<a id="b10-0439"></a>

**Reading and study pages**

<a id="b10-0440"></a>

- I prefer dark mode, and I read on the iPad in portrait, like a book.

<a id="b10-0441"></a>

- Study notes should be visual and interactive (diagrams, icons, flowcharts, pen drawings, colour) but never hard on the eyes; use a font made for long reading.

<a id="b10-0442"></a>

- Order of study material: mind map first (to come back to again and again), then review cards with the answer hidden until tapped (like GoodNotes tape), then detailed notes, short notes and visual notes. Complete, but not overly detailed.

<a id="b10-0443"></a>

**Search**

<a id="b10-0444"></a>

- One search that opens small as a pop-up and grows into a full screen; on the phone it is full screen.

<a id="b10-0445"></a>

- Shopping-style filters that narrow step by step (type, then notebook, then tag, then details), like Amazon; only the filters that apply are shown, each with a count.

<a id="b10-0446"></a>

- Simple by default, with "More filters" for advanced use; as customisable as possible while staying minimal; views List, Compact and Grouped, remembered.

<a id="b10-0447"></a>

- "Did you mean…?" appears only when a search finds nothing. Pickers are touch-friendly on phones. Tags stay neutral grey unless I pick a colour.

<a id="b10-0448"></a>

- Hidden shortcuts must be findable on screen (for example a dashed "try it" box for # and \[\[).

<a id="b10-0449"></a>

**Settings and checks**

<a id="b10-0450"></a>

- Each control sits below its label, with a "Reset to default" link once changed; a wrong value shows a red message and is never saved.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › The frame</sub>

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

<a id="b15-0440"></a>

- The page itself never scrolls; only the inner areas do.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Bars</sub>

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

<a id="b15-0565"></a>

- Bottom centre, always with a minimise button.

<a id="b15-0566"></a>

- The minimise button is big and easy to see; a gentle reminder highlight can show where it is.

<a id="b15-0567"></a>

- Minimised bars become an accent chip on the right edge, with an icon and a label.

<a id="b15-0568"></a>

- Content keeps 84 px clear at the bottom.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › More, sheets, dialogs and menus</sub>

<a id="b15-0604"></a>

- Beginner: 8 items (Rename, Move, Duplicate, Export, History, Lock, Delete, Reading mode).

<a id="b15-0605"></a>

- Pro: groups Page, View, Share, Protect, Tools; up to 5 pinned tiles on top.

<a id="b15-0619"></a>

**"/" command list (writing menu)**

<a id="b15-0620"></a>

- Beginner: about 12 items (Basic, Study, Insert) plus "Show all" (Basic, Lists, Study, Media, Data, Page).

<a id="b15-0621"></a>

- Filter by name, recent 3, favourites, "Arrange this menu", "My blocks".


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Customising: one pattern everywhere</sub>

<a id="b15-0657"></a>

&#91;image: Reference: our approved selection bar with presets\]

<a id="b15-0658"></a>

Our own approved picture: a selection bar with presets.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Devices and Obsidian</sub>

<a id="b15-0670"></a>

- iPhone keeps Obsidian's own way of working (its toolbar and gestures); the look comes inside that, as close to PC and iPad as it allows.

<a id="b15-0671"></a>

- Inside that, our own tool bar folds into the Mini circle bar on the iPhone; Obsidian's own parts (shown dashed grey in the picture below) do not change.

<a id="b15-0672"></a>

- Never replace Obsidian's file explorer, editor, Sync or plugin behaviour; such a case goes to me first.

<a id="b15-0673"></a>

- In Obsidian there is no Level: it is always the Professional screen.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Tools and menus</sub>

<a id="b15-0678"></a>

The tool bar, Action bar, Hold menu, selection bars, pop-ups, Page ⋯ sheet and "/" list have their rules under Bars and under More, sheets, dialogs and menus. This heading holds the rest.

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


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › My words by area</sub>

<a id="b15-0713"></a>

- **Summary:** "a visual diagram, a flow chart with text blocks, different colours, different sizes of text by importance"; "too many words are noise". Reference: the GoodNotes "Bacterial cell" page.

<a id="b15-0714"></a>

- **Mind map:** "see in a glimpse and get a complete idea"; zoom, drag, the whole diagram available; "too many restrictions" disliked.

<a id="b15-0715"></a>

- **Notes:** "more of a text document" with coloured boxes and diagrams between parts; sources at the end.

<a id="b15-0716"></a>

- **Database:** the front page works like a Notion database; pages and sub-pages like heading 1, 2, 3; not a dense table.

<a id="b15-0717"></a>

- **Dashboard:** "the main view of everything, opens first"; Home "purpose-first: fewer things at once, more useful"; the Home templates mock-up was loved.

<a id="b15-0718"></a>

- **Review:** readable on the phone on the way to the office.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › The customisation screen</sub>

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

<a id="b15-0737"></a>

Six by default, Summary first; "Edit tabs…" per notebook (hide, reorder, rename).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Screen looks and patterns</sub>

<a id="b15-0740"></a>

- Views (Board, Week planner) are view types, like Notion's, not separate pages.

<a id="b15-0741"></a>

- Streaks are plain "7 days", never a flame or badge. No money cards for now.

<a id="b15-0742"></a>

- AI label: "Made with your AI · Keep as mine · Remove"; no dotted outline.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Comments</sub>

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

<a id="b15-0766"></a>

- Cards snap into slots like a Kanban board, never overlapping; the order inside a lane is the build order.

<a id="b15-0767"></a>

- A drag never opens the card, on any device; a click without a move opens it. On touch, the first tap selects (so dragging works) and a second tap or a small Open button opens. The Open button stays 44 px at any zoom.

<a id="b15-0768"></a>

- A moved card shows a "Moving" chip with Undo. If there is a problem, the card keeps its new place with a "Check this" chip and buttons Use my fix, Keep my move, Let's talk.

<a id="b15-0769"></a>

- View switches (Board, Mind map, Flow) live in the tab bar outside the canvas, so they stay 44 px when the map is zoomed out.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Overview and control pages</sub>

<a id="b15-0771"></a>

- **Look:** Miro look, Jira structure. Views as tabs (overview, graph, mind map, flow, Kanban) plus a Home tab of tiles from which every part opens. Each view has a scope picker (whole project or one part).

<a id="b15-0772"></a>

- **Order on the page:** a summary on top, then fixed sections, like Apple Health. On top: status, what needs me, one number per question. A tracker is a ring, one sentence and its steps, with detail folded. Warnings suggest one step and wait for my tap.

<a id="b15-0773"></a>

- **Depth switch:** One line | Visual (default) | Status | In depth.

<a id="b15-0774"></a>

- **Filters:** one grouped filter control (phone and iPad friendly); a chip beside "Whole project" names the current part and applies its filters in one tap; one tick opens every detail.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Screens in detail</sub>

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

<a id="b15-0838"></a>

- Each control sits below its label, with a "Reset to default" link once changed; a wrong value shows a red message and is never saved.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › App behaviour notes</sub>

<a id="b15-1567"></a>

Not part of the design rulebook. Extras about how the app works, found while building this doc, kept here for when I build the app.

<a id="b15-1568"></a>

- **Liked and folders:** "Liked doesn't make sense" as a feature of its own. Liked is just one page property, like tags and the other properties Obsidian and the Learning Notes app already have; it sorts and filters like any other property. A folder is where a page lives: "Move to…" changes its place, like a file manager on a computer.

<a id="b15-1569"></a>

- **Mind maps:** one of my three daily tools. The layout is automatic, left to right; rearranging means dragging a branch onto another (it becomes the last child) or Alt + arrows; Escape keeps the typed text; "Save as picture" adds a picture below while the map stays editable.

<a id="b15-1570"></a>

- **How the drawings are built (all free; nothing calls a paid service):**
  - Sketch look: a drawing is a Markdown file (Name.excalidraw.md) holding the scene as JSON; the Obsidian Excalidraw plugin opens and re-saves it. Two ways to make one: a Node script that writes the file (default; best for batches, Obsidian need not be open), or ExcalidrawAutomate scripts run inside Obsidian (for drawings edited in place). A custom font is set in the plugin. Verify the saved file format once with a hand-saved sample before generating in bulk; write minimal elements and let the plugin tidy them.
  - Mind map structure references: Excalidraw's mind-map guide (spider and tree maps), the Excalidraw Mindmap plugin (colour per branch, collapsible), sketchnote guides (borders, doodles, dividers).
  - Doodle sources: Excalidraw libraries (MIT): storytelling figures, stick figures, speech bubbles, post-its, software architecture, technology logos, lo-fi wireframing kit; a script can copy a library item into any drawing, keeping its group so it moves as one. SVG sets: Doodle Icons by Khushmeen (400+, CC0), Open Doodles by Pablo Stanley (people, CC0), Smashing's 100 doodle icons (credit requested). Keep our own doodle library and reuse it everywhere.
  - Clean look: Obsidian Canvas (JSON Canvas): text, file, link and group nodes; preset or hex colours; labelled groups; edges with sides, arrows and labels. Build the JSON properly, never by gluing strings, and check every edge points to a real node. Limits: no per-node fonts or shapes; slows above a few hundred nodes. For big sets, use a Bases table or cards view instead.
  - Dashboards in Obsidian: Dataview JS tiles in a grid, small inline SVG sparklines, bars and donuts, or a Charts plugin; give your own output a class so the styles reach it.
  - Study bases: each study page carries cover, subject, status, due and progress; a Bases cards view shows covers grouped by subject; a table view tracks with summaries. Covers are made locally, never from a paid image service.
  - Risks to remember: file formats can drift between plugin versions; text widths are estimates, so boxes may need padding; the first approved sample becomes the reference, since no ready warm-paper sketch gallery exists.
