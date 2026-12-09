[[10-0001]]
## 3. App screens

[[10-0002]]
The whole UI: layouts, components, wireframes and mock-ups.

[[10-0003]]
### The frame

[[10-0004]]
**Side rail**

[[10-0005]]
- Order: logo, then the main spaces, then Day/Night, then the gear.

[[10-0006]]
- 56 wide, with 44 buttons.

[[10-0007]]
- The active space gets a soft fill and a 3 px edge bar.

[[10-0008]]
- Badges show counts ("17 due").

[[10-0009]]
- Spaces can be hidden, except the main one.

[[10-0010]]
- The gear opens one menu, the same everywhere.

[[10-0011]]
- On phones the rail becomes a bottom tab bar, with "More" holding the gear menu.

[[10-0012]]
**Top bar**

[[10-0013]]
- 52 high, flat.

[[10-0014]]
- Left to right: side bar toggle, panel toggle, breadcrumbs, "Saved", Search (Ctrl K), at most 3 screen actions with "Done" last.

[[10-0015]]
- Undo and Redo per device: on the iPad, Undo and Redo both sit on the tool bar; on the iPhone, Undo sits on the tool row and Redo waits in ⋯ (it can be added to the row with Customise bar…); the PC has no buttons, only the keys (Ctrl+Z Undo; Ctrl+Shift+Z or Ctrl+Y Redo).

[[10-0016]]
- A screen's own title and tabs sit in the content, never in the top bar.

[[10-0017]]
&#91;image: Reference: top bar controls, Back and Forward or Undo and Redo\]

[[10-0018]]
Top bar controls. Decided: A, Undo and Redo at the top left, no Back and Forward. Later replaced by Undo and Redo per device (above).

[[10-0019]]
**Side bar and left panel**

[[10-0020]]
- The side bar lists what the space holds; the panel shows what is open, with tabs (for example Pages, Outline, Resources).

[[10-0021]]
- Docked on wide screens, drawers on phones. On an upright iPad the side bar slides over the page.

[[10-0022]]
- The current item is highlighted and centred.

[[10-0023]]
- Hold and drag to reorder, with Undo.

[[10-0024]]
&#91;image: Reference: side list width 288 or 264\]

[[10-0025]]
Side list width. Decided: A, 288 ("a bit bigger, easier to tap").

[[10-0026]]
**The side bar look, learned from Cupertino**

[[10-0027]]
- Top-level folders are bold headers with a chevron; children are lighter and indented.

[[10-0028]]
- No file icons on note rows. Type icons only on things that are not notes, such as a .base table or a .canvas board.

[[10-0029]]
- Almost no colour (Cupertino tints the frame by only 2 %).

[[10-0030]]
- Archive rows are quiet.

[[10-0031]]
- Page tabs are a floating pill, centred.

[[10-0032]]
**Side bar references: what each one gives**

[[10-0033]]
&#91;image: Reference: side bar A, quiet list\]

[[10-0034]]
A, Quiet list (closest to Cupertino): the base, "the best one".

[[10-0035]]
&#91;image: Reference: side bar B, grouped cards\]

[[10-0036]]
B, Grouped cards: take its groups and the Today and Due now tiles ("loved here").

[[10-0037]]
&#91;image: Reference: side bar C, paper index\]

[[10-0038]]
C, Paper index: take the hand-drawn ink outline on the open item, and the bigger area text and images. The night iPad version is liked.

[[10-0039]]
**The final side bar (loved)**

[[10-0040]]
&#91;image: Screen: Side bar, final\]

[[10-0041]]
Final side bar: loved.

[[10-0042]]
&#91;image: Screen: Side bar, groups at the bottom and gear menu\]

[[10-0043]]
Groups at the bottom and the gear menu: loved.

[[10-0044]]
&#91;image: Screen: Side bar, Projects open\]

[[10-0045]]
Projects open: loved.

[[10-0046]]
&#91;image: Screen: Side bar, areas\]

[[10-0047]]
Side bar, areas.

[[10-0048]]
**Scrolling**

[[10-0049]]
- The page itself never scrolls; only the inner areas do.

[[10-0050]]
### Bars

[[10-0051]]
**Five names, used everywhere**

[[10-0052]]
- Tool bar, Action bar, Selection bar, Hold menu, Mini circle bar (a bar folded into a small circle). ("Pickers" are now called Selection bar.)

[[10-0053]]
- The same tool never appears in two bars; the second bar holds only what the first does not.

[[10-0054]]
- "Every change must be applied everywhere the thing is used."

[[10-0055]]
&#91;image: Reference: one set of names for bars\]

[[10-0056]]
Names. Decided: A, one set of names everywhere.

[[10-0057]]
&#91;image: Reference: does a held button show its name\]

[[10-0058]]
Names on hold. Decided: A, hover shows the name with a pen or mouse; a held finger shows nothing for now.

[[10-0059]]
**Tool bar ("organised like GoodNotes")**

[[10-0060]]
- Tools: Undo and Redo first, at the far left (on the iPhone, Undo here and Redo in ⋯), then Text, Pen, Eraser, Shapes, Lasso, Insert, then ⋯ (with ▾, ending in "Customise bar…") and Minimise.

[[10-0061]]
- Backspace and New line sit side by side (hold New line for Heading, Checklist, Divider).

[[10-0062]]
- Hold and slide picks a tool.

[[10-0063]]
- Tap a tool: it becomes active (accent tint) and its row appears below. Tap again: its card opens. One card at a time; taps inside a card never reach the page; the text selection is kept.

[[10-0064]]
- Tool row: 44 px chips on one line, never scrolling sideways; names fold first, then into "⋯ n". Order: options, Favourites, a hairline, "+" and "☰".

[[10-0065]]
- Tool options read in this order: type ▾, then size, then colour, then feel. Only 3 or 4 colours show; the rest sit under ▾.

[[10-0066]]
- Colour is shown as a dot with no name; size is shown visually, not as a word like "medium".

[[10-0067]]
- Pen: Type ▾ (six tiles with a sample stroke: Fountain, Ballpoint, Brush, Pencil, Marker, Highlighter), Size ▾ (three dots), Colour ▾ (six swatches; Pro adds your own), Feel ▾, Favourites.

[[10-0068]]
- Text: Box ▾, Format ▾ (tabs Text, Style, Paragraph; active styles show "on"), B, I, Favourites.

[[10-0069]]
- Insert card: Picture, Table, Shape, Camera, Callout, Card. Pro adds File, Audio, Write pad, Handwriting, Tape, Magnifier, Ruler, page links, database, mind map, templates.

[[10-0070]]
- Favourites on every tab: "+" adds (tool, setup, preview, name); "☰" organises (live preview, drag, move to start or end, remove with Undo, reset). Favourites are capped at about 5 so the row stays calm.

[[10-0071]]
- "All tools" is grouped by task and searchable. Icon-only tools get a long-press tooltip and a "What is this?" line.

[[10-0072]]
- "Back to (tool)" chip (Professional): shows the last tool's icon; one tap swaps back.

[[10-0073]]
- The ⋯ menu pattern: a top row of icon tiles with labels, then folded ▾ groups, all folded when it opens. Items already on the bar are left out.

[[10-0074]]
- Every tool icon shows clearly what it does, with even proportions; no two icons look alike (learn from GoodNotes, Notability, OneNote and Apple Notes). A sticky-note button looks like a sticky note.

[[10-0075]]
- Controls keep enough distance from the typing cursor and from each other (for example the scroll arrow apart from Backspace), so nothing is pressed by mistake.

[[10-0076]]
- Wherever a row has more items than fit, a tiny scroll indicator shows it, the same everywhere: "it takes very little to no space and it's really pretty".

[[10-0077]]
&#91;image: Reference: tool bar height 64 or 52\]

[[10-0078]]
Tool bar height. Decided: A, 64.

[[10-0079]]
**Editing and layouts of the tool bar**

[[10-0080]]
- Edit it on the bar itself: touch and hold, drag, Done. Core tools are locked; removed tools wait in a "More tools" tray.

[[10-0081]]
- The tool bar has a Customise option to choose and order tools; the old app's tools (lasso, text, pen, eraser and the rest) come to it.

[[10-0082]]
- While dragging a bar, faint drop zones show where it will land.

[[10-0083]]
- Layouts (Pro): Beginner, Professional, up to 3 of your own, per device, reset.

[[10-0084]]
&#91;image: Feature picture: Tool bar you can edit\]

[[10-0085]]
Tool bar you can edit.

[[10-0086]]
**Tool bar while writing**

[[10-0087]]
- Only one of our keyboard bars at a time.

[[10-0088]]
- "Hide tool bar while writing": the tool bar can hide itself and leave a small "Show toolbar" pill.

[[10-0089]]
- The floating format bar keeps its size and place.

[[10-0090]]
- Dark mode draws the default black pen as light ink.

[[10-0091]]
- On the iPhone the tool bar starts folded as a small circle in a bottom corner, above Obsidian's own mobile toolbar. A tap opens it; scrolling, a tap on the page or » folds it again. Why: no Pencil on the iPhone, mostly keyboard typing. iPad and PC are unchanged.

[[10-0092]]
**Folding into a circle (iPhone)**

[[10-0093]]
"Should just scroll away ... into a circle kind of thing" in a corner, and open again when needed. Why: on the iPhone there is no Pencil and most work is typing; the bar is mainly for the iPad.

[[10-0094]]
- Folded at the start: the Mini circle bar, a small round button showing the icon of the active tool (the pen at first), in the bottom right corner, just above Obsidian's own mobile bar.

[[10-0095]]
- Folded, the page gets the top space back, so more lines show while you type.

[[10-0096]]
- The circle moves up and down with the keyboard and never covers the text you type.

[[10-0097]]
- Obsidian's own bar above the keyboard, and the keyboard, do not change.

[[10-0098]]
- Holding the circle moves it; it needs no grip. A tap on the circle opens the same two-row bar as the approved iPhone look, in its place at the top; the page moves down and the circle hides.

[[10-0099]]
- Undo is on the tool row, one tap; Redo waits in ⋯ with the other extra tools, and can be added to the row with Customise bar…

[[10-0100]]
- » folds the bar back into the circle. Scrolling the page or tapping the text also folds it; you never need to close it by hand.

[[10-0101]]
- Folded or open is saved on each device, not synced.

[[10-0102]]
- iPad keeps the full bar (made for the iPad and the Pencil); the PC does not change.

[[10-0103]]
&#91;image: Picture: the fold in three steps, folded, bar open, folded again\]

[[10-0104]]
The whole flow: folded, tap the circle, bar open; scroll, tap the page or », folded again.

[[10-0105]]
&#91;image: Picture: step 1, folded, the circle in the bottom right corner, Day and Night\]

[[10-0106]]
Step 1, folded: the start state, Day and Night.

[[10-0107]]
&#91;image: Picture: step 2, tap the circle and the two-row bar opens\]

[[10-0108]]
Step 2, the bar open.

[[10-0109]]
Note: this picture shows the old up-arrow for ». The approved look is the [new fold arrow, under Action bar](#mwxbhhqr6gr.46619).

[[10-0110]]
&#91;image: Picture: step 3, scroll or tap the page and the bar folds\]

[[10-0111]]
Step 3, the bar folds by itself.

[[10-0112]]
&#91;image: Picture: which bottom corner holds the circle, right or left\]

[[10-0113]]
Circle corner. Decided: A, the right corner (the right thumb reaches it; most iPhone apps put a round button there).

[[10-0114]]
**Floating tool bar: one rulebook for both apps**

[[10-0115]]
One set of floating tool bar rules for both the Learning Notes app and the Obsidian plugin:

[[10-0116]]
| Topic | Where the rules are |
| --- | --- |
| 1. Folding into a circle (iPhone) | Folding into a circle (iPhone), above |
| 2. Pin icon (pinned and unpinned) | Moving, docking and pinning a bar |
| 3. Six-dot grip | Moving, docking and pinning a bar |
| 4. Docking on four sides, and the gaps near the frame borders | Moving, docking and pinning a bar |
| 5. Where a bar rests after drag and drop | Moving, docking and pinning a bar; Action bar |

[[10-0117]]
**Action bar (one bar for any selection)**

[[10-0118]]
- No fixed place: it floats near the selection and never covers it (tries below, above, right, left). It never goes over the words or past the page.

[[10-0119]]
- Starts with ⠿ and the pin (empty = floating, filled = pinned; no ✕). A pin keeps it in place; the grip drags and docks it on four sides, per device. It ends with », which folds it into the Mini circle bar, a small circle (like the iPhone tool bar); a tap on the circle opens it again, and holding the circle moves it (it needs no grip). The pin and the fold are separate: pinned with nothing selected, the bar stays open in its place until you press ».

[[10-0120]]
- Caret or words: B/I ▾, Colour, Size, Font, Highlight, Cut, Copy, Paste ▾, Delete, ⋯ (Make card, Add to summary, Revise mark, Customise bar…; words add Link).

[[10-0121]]
- Box: Edit text, B/I ▾, Colour, Size, Font, Align ▾, List ▾, Box style, then the same ending. Picture: the ending only.

[[10-0122]]
- Paste ▾ remembers the last format per notebook; one press pastes.

[[10-0123]]
- Look: Size shows the number + ▾; Font shows "Aa" + ▾; Colour is a filled circle + ▾ ("never a letter with a line"); Box style is a rounded square with a colour drop; every list button has ▾; Paste is one split button; Delete is the only red.

[[10-0124]]
- "Keeps Cut, Copy, Paste and Delete where my hand expects them, and stays put when I pin it." Nothing moves.

[[10-0125]]
&#91;image: Close-up: the six-dot grip and the pin at the top of the Action bar\]

[[10-0126]]
Close-up: the six-dot grip (drag) and the pin (keeps the bar in one place).

[[10-0127]]
&#91;image: Close-up: Undo, ⋯ and the » fold arrow on the bar\]

[[10-0128]]
Close-up: » (callout 6, drawn here as a double up-arrow) folds the bar into a circle.

[[10-0129]]
&#91;image: The fold arrow: sideways and bigger, Day and Night\]

[[10-0130]]
Update: the » fold arrow points sideways and is drawn bigger, so people understand it better. Older pictures still show it as a small up-arrow.

[[10-0131]]
&#91;image: Close-up: the bar folded into a small circle\]

[[10-0132]]
Close-up: the folded circle; a tap opens the bar again, and holding it moves it.

[[10-0133]]
**Moving, docking and pinning a bar**

[[10-0134]]
- A bar's room is the page column inside the app frame, less any panel lying over it. It never sits over the rail, the side bar or the top bar.

[[10-0135]]
- The page column keeps a small gap near each of its four borders: top, left, right and bottom. These are the dock zones. While you drag, they show as faint labelled strips (TOP, LEFT, RIGHT, BOTTOM).

[[10-0136]]
- Drag by the six-dot grip ⠿ (44 px hit area). A tap on the grip (the finger moves under 8 px) moves nothing.

[[10-0137]]
- Dropped within 24 px of an edge, the bar docks there. By finger, the left and right zones reach 96 px from the edge and top and bottom 64 px, because the iPad takes the very edge. A touch the system cancels inside a zone still docks.

[[10-0138]]
- Docked left or right, the bar stands upright in the gap beside the page; docked top or bottom, it lies flat. It rests in its own gap over the page; the page does not move.

[[10-0139]]
- Dragged along a docked edge, it slides along that edge. Dropped half off the screen, it settles back fully inside.

[[10-0140]]
- The pin: empty = floating, filled = pinned. Pinned or docked, the bar stays on every page and after a restart, stored on the device. Pinned, it joins the frame: nothing covers it.

[[10-0141]]
- Unpinned, it floats at the first free of the five places (below, above, upright right, upright left, under the Tool bar).

[[10-0142]]
- When a panel opens over the page, a docked bar re-docks to the new edges at once. A pinned bar with no room left folds (the pin is kept) and comes back when the panel closes.

[[10-0143]]
- Pinned with nothing selected, it stays open in its place. » folds it into a small circle; a tap on the circle opens it again.

[[10-0144]]
- A press on the bar never reaches the page: no caret move, no typing, no ink behind. While the grip is held, and for 450 ms after, the page takes no touch.

[[10-0145]]
- A floating bar is at most 760 px wide, starts centred just above the bottom edge, and keeps its place as a share of the room it has.

[[10-0146]]
- Minimised bars become chips on the right edge, starting 64 px below the top bar, stacked 8 px apart.

[[10-0147]]
&#91;image: Screenshot: the four dock zones while dragging the bar\]

[[10-0148]]
The four dock zones inside the page column, shown while dragging.

[[10-0149]]
&#91;image: Screenshot: bar docked on the right, upright, with the grip and the pin\]

[[10-0150]]
Docked on the right: the bar stands upright in the gap beside the page, with the six-dot grip and the pin at the top.

[[10-0151]]
&#91;image: Screenshot: bar docked at the bottom\]

[[10-0152]]
Docked at the bottom.

[[10-0153]]
&#91;image: Screenshot: pinned bar with nothing selected\]

[[10-0154]]
Pinned, with nothing selected (older look with ⋯ and ✕; now the pinned bar stays open, and » folds it into a circle).

[[10-0155]]
**Customise bar…**

[[10-0156]]
- The last row of ⋯, on every bar; it opens on the kind of selection you are in.

[[10-0157]]
- Presets (Edit, Study, or your own), one set of buttons for each kind of selection, and a live preview.

[[10-0158]]
- Drag ≡ to reorder; − sends a button under ⋯; + brings it back onto the bar; Reset puts the standard back.

[[10-0159]]
- ✓ saves and closes; ✕ closes and keeps the old set. Sets are stored on the device.

[[10-0160]]
- Nothing can be lost: every button is on the bar or under ⋯. The Mini circle bar has its own tab here too, so it can be customised like every other bar.

[[10-0161]]
- Mini circle bar: it shows the icon of the tool that is active right now. Its tab in Customise bar… lets each person add the few tools they always use (for example two or three) to reach them from the circle, or grow it into a complete tool bar. It offers the same customising as the tool bar; only because it is small does it start with one tool by default.

[[10-0162]]
**Hold menu (right-click or long-press)**

[[10-0163]]
- A small row at the press point.

[[10-0164]]
- Beginner: Cut, Copy, Paste ▾, Delete, ⋯.

[[10-0165]]
- Full: Paste ▾, Copy, Cut, Duplicate, Turn into ▾, Colour ▾, Add to favourites, Comment, Delete.

[[10-0166]]
- ⋯ opens a command list in place.

[[10-0167]]
- Works on rows too (pages, notebooks, tasks).

[[10-0168]]
- Never covers selection handles.

[[10-0169]]
- Right-click always opens it, also on a misspelled word.

[[10-0170]]
**Selection bars**

[[10-0171]]
- Colour: one click applies and closes; an accent ring marks the chosen one.

[[10-0172]]
- Font: three quick fonts, each in its own face, plus "More fonts…"; ✓ on the current one.

[[10-0173]]
- Size: slider, −, number, + with a live sample; one Undo per drag.

[[10-0174]]
&#91;image: Reference: our approved selection bar with presets\]

[[10-0175]]
Our own approved picture: a selection bar with presets.

[[10-0176]]
**Floating bars**

[[10-0177]]
- Bottom centre, always with a minimise button.

[[10-0178]]
- The minimise button is big and easy to see; a gentle reminder highlight can show where it is.

[[10-0179]]
- Minimised bars become an accent chip on the right edge, with an icon and a label.

[[10-0180]]
- Content keeps 84 px clear at the bottom.

[[10-0181]]
**GoodNotes references (a loved app: learn, never copy)**

[[10-0182]]
&#91;image: Reference: GoodNotes bar, default state\]

[[10-0183]]
The bar in its default state.

[[10-0184]]
&#91;image: Reference: GoodNotes More menu open\]

[[10-0185]]
The More menu opening from the bar.

[[10-0186]]
&#91;image: Reference: GoodNotes lasso selection of text\]

[[10-0187]]
Lasso selection of text and the bar that follows it.

[[10-0188]]
&#91;image: Reference: GoodNotes bar with a mixed selection\]

[[10-0189]]
The bar for a mixed selection. GoodNotes has a pin on its bar and no Edit button; ours has both.

[[10-0190]]
### More, sheets, dialogs and menus

[[10-0191]]
**Closing, the same everywhere**

[[10-0192]]
- Every menu, pop-up and dialog has a ✕ to close it.

[[10-0193]]
- Pop-ups: one open at a time; the ✕ is 44 px; they close on choosing, on a tap outside, on Esc or on scroll.

[[10-0194]]
- Cards and sheets are a layer: taps inside never reach the page; the first tap outside only closes.

[[10-0195]]
- An edit or layout mode has ✓ to keep, ✕ to cancel and a Reset. Done and Delete must be easy to see; a Done with no purpose is removed.

[[10-0196]]
- Every typing field inside the app (search and the like, not the page itself) gets a ✕ to clear it, because Pencil typos are common.

[[10-0197]]
- Reminder boxes have a ✕ that offers "Remind me later" and "Don't remind me", both undoable.

[[10-0198]]
**More**

[[10-0199]]
- One control per screen, last, with ▾, ending in "Customise bar…".

[[10-0200]]
&#91;image: Reference: More first and dots last, or one control\]

[[10-0201]]
More and the three dots. Decided: B plus an arrow, one control, last ("cleaner like this").

[[10-0202]]
**More sheet**

[[10-0203]]
- A fixed box, 376 wide, whose size never depends on content.

[[10-0204]]
- ✕ top left, ✓ top right.

[[10-0205]]
- Pick on top, edit below. Nothing changes until ✓.

[[10-0206]]
- The page stays visible beside it for live previews.

[[10-0207]]
&#91;image: Reference: where the check and cross sit on sheets\]

[[10-0208]]
Check and cross on sheets. Decided: A, ✕ top left, ✓ top right.

[[10-0209]]
&#91;image: Reference: More sheet width 440 or 376\]

[[10-0210]]
Sheet width. Decided: B, 376 ("the smaller the better here").

[[10-0211]]
&#91;image: Screen: Home, + View sheet\]

[[10-0212]]
The "+ View" sheet: loved.

[[10-0213]]
&#91;image: Screen: Calendar, add session sheet\]

[[10-0214]]
The "+ Add session" sheet: loved.

[[10-0215]]
**Page ⋯ sheet**

[[10-0216]]
- Beginner: 8 items (Rename, Move, Duplicate, Export, History, Lock, Delete, Reading mode).

[[10-0217]]
- Pro: groups Page, View, Share, Protect, Tools; up to 5 pinned tiles on top.

[[10-0218]]
**Small dialogs**

[[10-0219]]
- Centred, at most 420 wide, corner radius 20 (the same as cards).

[[10-0220]]
- ✕ top right; title 17 px.

[[10-0221]]
- Footer: Cancel plus one action on the right.

[[10-0222]]
- A destructive action is in danger red and asks "Are you sure you want to delete \[name\]?", as in principle 7.

[[10-0223]]
- Enter confirms, Esc cancels.

[[10-0224]]
**Pop menus and pop-ups**

[[10-0225]]
- 44 px rows, icon and words; danger items last, after a divider.

[[10-0226]]
- An explanation (like "Built from") opens as a pop-up over the page, never by replacing the page, so I don't lose where I was.

[[10-0227]]
&#91;image: Screen: Home, where this comes from pop-up\]

[[10-0228]]
The "Where this comes from" pop-up: loved.

[[10-0229]]
&#91;image: Screen: Database, columns pop-over\]

[[10-0230]]
Study columns and the Columns switches: loved.

[[10-0231]]
**"/" command list (writing menu)**

[[10-0232]]
- Beginner: about 12 items (Basic, Study, Insert) plus "Show all" (Basic, Lists, Study, Media, Data, Page).

[[10-0233]]
- Filter by name, recent 3, favourites, "Arrange this menu", "My blocks".

[[10-0234]]
### Toasts and messages

[[10-0235]]
**Toasts**

[[10-0236]]
- A pill at the bottom right, on every device, with ✕ and Undo. One at a time.

[[10-0237]]
- Only for Undo and problems, never a plain "done".

[[10-0238]]
- A plain message stays 2.6 s. A message with Undo stays 8 s, and every Undo message carries an Undo icon.

[[10-0239]]
- Map and graph-like views keep their side Undo and Redo buttons; everything else uses the 8-second Undo message.

[[10-0240]]
- A full pill on one line; corner 14 on two lines.

[[10-0241]]
- A toast never replaces an Undo toast, and never covers a title or a sheet footer.

[[10-0242]]
- Bottom-right stack, from low to high: status bar, then pills, then toast.

[[10-0243]]
&#91;image: Reference: toast as a pill at the bottom centre or a box at the bottom right\]

[[10-0244]]
Toasts. Decided: a pill, but at the bottom right on every device, with ✕ and Undo.

[[10-0245]]
**Calm problem messages**

[[10-0246]]
- A refused paste says "Couldn't paste. Try again." and nothing changes.

[[10-0247]]
- A refused camera shows one plain line, "Allow the camera in Settings", with how to do it.

[[10-0248]]
**The recording pill**

[[10-0249]]
- It can never be folded away or dismissed, because it is the proof the microphone is on.

[[10-0250]]
### Sizes

[[10-0251]]
The frame uses one small set of fixed sizes, all in px.

[[10-0252]]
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

[[10-0253]]
**Breakpoints:** two only, 640 (phone) and 1180 (wide).

[[10-0254]]
**Layers, low to high:** base 0, sticky 10, rail and tab bar 20, floating bar 25, drawers 30, sheet 35, dialog 40, pop menu 45, status bar 50, pills 55, toast 60. A menu opened inside a dialog shows on top of it. While a dialog is open, the page behind it is dimmed and locked, so a stray tap selects nothing there; a tap outside an open menu closes only the menu.

[[10-0255]]
&#91;embedded content: Layers · a menu inside a dialog\]

[[10-0256]]
Layers: a menu opened inside a dialog sits on top, so every choice can be seen.

[[10-0257]]
&#91;image: Screen: Home, where this comes from pop-up\]

[[10-0258]]
Layers: the "Where this comes from" pop-up sits above the page, and the page behind it stays still.

[[10-0259]]
&#91;image: Screen: Database, columns pop-over\]

[[10-0260]]
Layers: the Columns pop-over sits above the table it changes.

[[10-0261]]
&#91;image: Reference: side list width 288 or 264\]

[[10-0262]]
Side bar width: 288 ("a bit bigger, easier to tap").

[[10-0263]]
&#91;image: Reference: tool bar height 64 or 52\]

[[10-0264]]
Tool bar height: 64.

[[10-0265]]
&#91;image: Reference: More sheet width 440 or 376\]

[[10-0266]]
Sheet width: 376 ("the smaller the better here").

[[10-0267]]
### Customising: one pattern everywhere

[[10-0268]]
Tap the thing, a ✎ or ⋯ appears, a 376 px card opens beside it, the card changes only that thing, one Undo. Used by boxes, pages, dashboard blocks, bars, views and Home.

[[10-0269]]
&#91;image: Reference: our approved selection bar with presets\]

[[10-0270]]
Our own approved picture: a selection bar with presets.

[[10-0271]]
&#91;image: Reference: GoodNotes style presets\]

[[10-0272]]
GoodNotes style presets: the calm Beginner model.

[[10-0273]]
&#91;image: Reference: GoodNotes advanced style options\]

[[10-0274]]
GoodNotes advanced style: everything one tap deeper.

[[10-0275]]
### Touch, layers and cards

[[10-0276]]
- Every Pencil feature works with Scribble on; turning Scribble off is never the fix.

[[10-0277]]
- Resize handles sit outside the box; their hit area never covers the text.

[[10-0278]]
- Cards and sheets are a layer: taps inside never reach the page; the first outside tap only closes.

[[10-0279]]
- An overflow arrow gets its own slot, never over a control.

[[10-0280]]
Undo and Redo, the Action bar and the bottom-right stack have their rules under The frame, Bars, and Toasts and messages.

[[10-0281]]
### Devices and Obsidian

[[10-0282]]
- iPhone keeps Obsidian's own way of working (its toolbar and gestures); the look comes inside that, as close to PC and iPad as it allows.

[[10-0283]]
- Inside that, our own tool bar folds into the Mini circle bar on the iPhone; Obsidian's own parts (shown dashed grey in the picture below) do not change.

[[10-0284]]
- Never replace Obsidian's file explorer, editor, Sync or plugin behaviour; such a case goes to me first.

[[10-0285]]
- In Obsidian there is no Level: it is always the Professional screen.

[[10-0286]]
- Test order: PC, then iPad, then iPhone. Edge cases: fast taps, Pencil versus finger, offline, reload, app switch, small screen, big notebook.

[[10-0287]]
&#91;image: Picture: the fold in three steps, folded, bar open, folded again\]

[[10-0288]]
iPhone in Obsidian: our bar folds and opens; dashed grey marks Obsidian's own parts, which stay as they are.

[[10-0289]]
### Tools and menus

[[10-0290]]
The tool bar, Action bar, Hold menu, selection bars, pop-ups, Page ⋯ sheet and "/" list have their rules under Bars and under More, sheets, dialogs and menus. This heading holds the rest.

[[10-0291]]
- Distinct icons for Pen, Pencil, Marker and Highlighter.

[[10-0292]]
**Writing menus**

[[10-0293]]
- Block handle "+" and ⠿ (28 px inside a 44 target): Delete, Duplicate, Turn into ▾, Move up or down; hold 0.3 s to drag with a drop line.

[[10-0294]]
- Paste keeps the look of what you copied, with no question; Paste ▾ offers Keep original, Plain text, As text box, As table, As quote, Link or Embed, Clean up with AI.

[[10-0295]]
- New-page card: Blank, default template, More templates…, paper style, "Always start with…".

[[10-0296]]
**Search everything:** one search (Ctrl K) over pages, tools and settings; each row shows the icon, name, where it lives, shortcut and "Pin to bar"; recent, favourites and recommended when empty; "N results" live. The command palette: 640 wide, a 56 px input, 44 px rows, shortcut hints in the footer, a dimmed backdrop. "Nothing is hard to find."

[[10-0297]]
**Device modes:** Computer, Touch and Pencil presets (bar place, button size, hover tips, shortcut hints); auto switch with Undo; Touch and Pencil never under 44; no jump between modes.

[[10-0298]]
**Help and tips:** tips after 450 ms (keyboard only after Tab), an ⓘ on touch; meaning plus an example in 130 characters or fewer; help lines under harder features; "Show help" switch, and the layout does not move when it is off.

[[10-0299]]
**Keyboard shortcuts:** Alt+N new page, Alt+Shift+N sub-page, Alt+R review, Alt+T today's journal, Ctrl+K search, Ctrl+Shift+K features, Ctrl+\\ hide menu, Ctrl+Shift+V plain paste, "/" block menu, Esc closes, double-click renames; in review Space or Enter and 1 to 4; ⌘ and ⌥ shown on Apple devices.

[[10-0300]]
**Databases and calendar** (one of my three daily tools)

[[10-0301]]
- Views: Table, Board, Calendar, Gallery, List and Dashboard. Deleting a view is soft and can be undone; the last view of a database cannot be deleted.

[[10-0302]]
- Scrolling inside a database never selects rows; a tap selects; only a hold (300 ms, with grow feedback) starts a drag.

[[10-0303]]
- The database header wraps to "⋯ more" on narrow widths and never scrolls sideways; on a phone, a wide table scrolls sideways only inside its own frame, never the page.

[[10-0304]]
- Calendar: a finger holds a chip 0.35 s to drag; the Pencil drags at once; multi-day rows use an End date column; the Year view's dot gets stronger with more rows, with no numbers, to stay calm; Pencil users get ◀▶ buttons as well as the swipe.

[[10-0305]]
- Dashboards: weeks start on Monday, months on the 1st; deleting a chart never touches the data.

[[10-0306]]
- A broken import row is listed for checking, never silently dropped.

[[10-0307]]
**Patterns taken from inspiration apps** (the tool bar patterns are under Bars)

[[10-0308]]
- **Ink:** separate scale and rotate handles (not combined); hold at the end of a stroke to snap to a perfect shape; layers with eye, lock and rename, shown as a small stack icon with a count; the eraser shows a circle at the chosen size.

[[10-0309]]
- **Spaces and search:** fixed tabs with one search always at the top; names get two lines, not an ellipsis; always show a breadcrumb; search results grouped by space with a snippet; a "Linked from" list.

[[10-0310]]
- **Library and reader:** a cover gallery with a progress bar and a "Continue" button; one "Aa" sheet (Font, Layout, Themes, More) inside the reader only; Page Flip (peek ahead with a slider and "back to where I was"); time left in chapter and book; a highlight pop-up with colours first, then Note, Copy, Look up, Pin; "Original page / Reflowed" switch for PDFs.

[[10-0311]]
- **Review:** a deck is a saved filter; every deck card shows three small numbers (New, Learning, Due); one plain "Pause" instead of suspend and bury; four answer buttons with the next interval printed on each; a "N cards match" preview; a "Review 10 now" button; streaks without nagging notifications.

[[10-0312]]
- **Home:** an optional morning "plan the day" and evening "shut down", one screen each; Top 3 as big tickable lines with "2 of 3"; quick add with plain-word dates; a manual drag-in Eisenhower matrix; a running-timer chip visible everywhere; habits as a 7-day strip, no heavy chart; overdue carried over calmly with "Plan again", never a red shame list; one scroll, big cards, empty sections hidden.

[[10-0313]]
- **Read aloud:** a mini player pill (title, play/pause, stop) above the tab bar in every space; speed chips; a sleep timer (minutes or end of chapter); "Read from here"; the sentence being read is highlighted.

[[10-0314]]
- **Views:** a small segmented view switcher, remembered per tab; "Duplicate view" and "Reset to default"; start with 3 starter templates, the rest behind "More".

[[10-0315]]
### Screen feedback

[[10-0316]]
My verdict on the first screens: "more than what I could expect".

[[10-0317]]
- **Different dashboards for different things:** the review, the notebook, the library and the study page each need their own dashboard and their own database. "Learn from our Learning Notes app, we discussed a lot there."

[[10-0318]]
- **Study-page dashboard:** the blocks layout is loved. History covers all time with a Day / Week / Month / Year filter (default: all), not just the next 7 days. Confidence becomes a "how much did I like it" star rating, to pick favourites later.

[[10-0319]]
- **Classic views:** keep the idea, but make it universal through the view feature: anyone who wants something different adds their own view.

[[10-0320]]
- **Notes:** the notebook look loved "very, very much"; card types loved. Editing must follow the design principle and the tool bar we designed (old frames, tools, purpose). Reading mode must keep every discussed function (notes, pages, links).

[[10-0321]]
- **Database:** everything loved (classic, ledger, index, grouped, columns, views, kanban, peek, group progress). PC proportions match the iPad.

[[10-0322]]
- **Review:** the index card and the whole session loved. The classic tab is a simpler database-like view so questions and answers are easy to sort and see; blurred answers and the partition liked. Stats should be more informative, more information shown more simply.

[[10-0323]]
- **Review side bar:** I hide it with a toggle if I want; never hidden automatically.

[[10-0324]]
### My words by area

[[10-0325]]
- **Summary:** "a visual diagram, a flow chart with text blocks, different colours, different sizes of text by importance"; "too many words are noise". Reference: the GoodNotes "Bacterial cell" page.

[[10-0326]]
- **Mind map:** "see in a glimpse and get a complete idea"; zoom, drag, the whole diagram available; "too many restrictions" disliked.

[[10-0327]]
- **Notes:** "more of a text document" with coloured boxes and diagrams between parts; sources at the end.

[[10-0328]]
- **Database:** the front page works like a Notion database; pages and sub-pages like heading 1, 2, 3; not a dense table.

[[10-0329]]
- **Dashboard:** "the main view of everything, opens first"; Home "purpose-first: fewer things at once, more useful"; the Home templates mock-up was loved.

[[10-0330]]
- **Review:** readable on the phone on the way to the office.

[[10-0331]]
- **Paper look:** "B Calm edge".

[[10-0332]]
- **Disliked:** too computerised samples; cluttered; not made with the app's own tools; blurry bars; buttons that hide their purpose; previews covering the result; invisible small changes; dull rows; too many changes at once; grey paper shadows.

[[10-0333]]
### What the products already have

[[10-0334]]
A redesign only re-skins these; nothing is dropped or invented.

[[10-0335]]
- **Vault plugin:** rail (Home, Library, Notebooks, Review, Projects, Assistant, AI, theme toggle, trash); Home dashboards (reviews per day, cards by state, streak, continue reading, projects, notebooks, open tasks, board, maps, recently changed; cockpit with today's tasks, due cards, habits); notebook front page (continue reading, review this notebook, chapters table, progress, maps and drawings, cover picture); study tabs (Dashboard, Summary, Mind map, Notes, Database, Review); review session and stats; calendar month view; Library with PDF highlights; study timer; favourites; clickable sketch maps.

[[10-0336]]
- **Learning Notes app:** rail and phone tab bar; side bar (Today, Search, Review, Quick access, notebook tree, Tags, Templates, Saved searches); Home with arrangeable cards (Top 3, task matrix, time blocks, focus timer, routines, briefing, cards due, day record, evening review, daily highlight, streaks, heatmaps); notebook overview; database views (Table, Board, Calendar, Gallery, List); Library and reader; Review (Again, Hard, Good, Easy); search with Ctrl K; Settings v5; Journal; Templates.

[[10-0337]]
### The customisation screen

[[10-0338]]
Principle 11 in practice.

[[10-0339]]
- **First launch:** one question ("How well do you know this app?": New, Used a little, Experienced) plus 4 starter cards with pictures. Starters only set starting values and never hide anything. The level (Beginner or Professional) is a starter, never a filter.

[[10-0340]]
- **Groups:** about 6 short groups, each with a grey value line. Common rows first, then one "Advanced" row with a count.

[[10-0341]]
- **Feature switches:** inside their own group, with "Turn on all in this group".

[[10-0342]]
- **"Show all settings":** opens every Advanced row without turning anything on.

[[10-0343]]
- **Search:** one search finds settings, tools and switches; act on a result in place; when opened, the result gets a short hand-drawn ink outline (like side bar C) that fades after about a second. Glow only on themes where it fits, such as the galaxy graph at night.

[[10-0344]]
- **Reset:** by row, group or everything, always with Undo; notes never touched.

[[10-0345]]
- **Pictures:** only on rows that change the look; wide screens get a big live preview.

[[10-0346]]
- **Per device:** some settings say "This device" and stay there; the rest follow you.

[[10-0347]]
- **Rare tools:** test tools stay in Advanced, found by search.

[[10-0348]]
### Tabs

[[10-0349]]
Six by default, Summary first; "Edit tabs…" per notebook (hide, reorder, rename).

[[10-0350]]
### Screen looks and patterns

[[10-0351]]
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

[[10-0352]]
- Views (Board, Week planner) are view types, like Notion's, not separate pages.

[[10-0353]]
- Streaks are plain "7 days", never a flame or badge. No money cards for now.

[[10-0354]]
- AI label: "Made with your AI · Keep as mine · Remove"; no dotted outline.

[[10-0355]]
- No picture, no build: every new screen part is drawn and approved before it is built.

[[10-0356]]
**Screen references** (ideas only; colours come from the theme)

[[10-0357]]
&#91;image: Reference: tile dashboard with equal boxes and a search line\]

[[10-0358]]
Tile dashboard: equal boxes in neat rows, each with a title; a search line "Ask a question about your notes"; my graph instead of maps. (Home itself is not this grid; only the galaxy graph idea is taken.)

[[10-0359]]
&#91;image: Reference: table grouped by status\]

[[10-0360]]
Database grouped by status: very well sorted; Priority and Category as coloured labels; photos small in the row; long notes cut short with "…".

[[10-0361]]
&#91;image: Reference: view tabs and hours worked\]

[[10-0362]]
One table, many views switched with tabs; Hours worked and Hours worked total; a "Lateness" column with a red dot.

[[10-0363]]
&#91;image: Reference: Pomodoro timer with boxes around it\]

[[10-0364]]
Pomodoro: everything except the tree. Timer in the middle, boxes on both sides; big numbers with short labels; the mode bar shows the round.

[[10-0365]]
&#91;image: Reference: Pomodoro statistics boxes and chart\]

[[10-0366]]
Pomodoro stats: 4 boxes in a row (total focus time, sessions, average session, streak) and the Pomodoros-per-day chart.

[[10-0367]]
&#91;image: Reference: project summary with big numbers and small charts\]

[[10-0368]]
Projects summary: 4 boxes with an icon, a big number and a label; 3 small charts under them.

[[10-0369]]
&#91;image: Reference: project cards with cover photos\]

[[10-0370]]
Project cards: cover photos make the page feel alive; clear order on each card (name, dates and category, progress, tasks left, days to deadline).

[[10-0371]]
### Comments

[[10-0372]]
Comments work like Notion and Claude artifact comments.

[[10-0373]]
- No hover icon in the margin on lines without a comment; a Comment button sits in our tool bar instead. Lines with a comment show a small bubble with the count.

[[10-0374]]
- After tapping Comment, the block nearest the mouse, finger or Pencil is outlined; a tap picks it and the thread lives on that block.

[[10-0375]]
- The thread card sits in the right margin with the author picture, name and date; the commented text gets a soft highlight. The "Add a comment…" box has an attachment option and no @mention. Hover actions: Resolve (tick) and "⋯" with Edit, Copy link, Delete, Mark as unread. An attached picture shows as a 200 pt thumbnail, full size on tap.

[[10-0376]]
- On a board card the comment count is a tappable chip with a speech-bubble icon.

[[10-0377]]
### Boards

[[10-0378]]
- Cards snap into slots like a Kanban board, never overlapping; the order inside a lane is the build order.

[[10-0379]]
- A drag never opens the card, on any device; a click without a move opens it. On touch, the first tap selects (so dragging works) and a second tap or a small Open button opens. The Open button stays 44 px at any zoom.

[[10-0380]]
- A moved card shows a "Moving" chip with Undo. If there is a problem, the card keeps its new place with a "Check this" chip and buttons Use my fix, Keep my move, Let's talk.

[[10-0381]]
- View switches (Board, Mind map, Flow) live in the tab bar outside the canvas, so they stay 44 px when the map is zoomed out.

[[10-0382]]
### Overview and control pages

[[10-0383]]
- **Look:** Miro look, Jira structure. Views as tabs (overview, graph, mind map, flow, Kanban) plus a Home tab of tiles from which every part opens. Each view has a scope picker (whole project or one part).

[[10-0384]]
- **Order on the page:** a summary on top, then fixed sections, like Apple Health. On top: status, what needs me, one number per question. A tracker is a ring, one sentence and its steps, with detail folded. Warnings suggest one step and wait for my tap.

[[10-0385]]
- **Depth switch:** One line | Visual (default) | Status | In depth.

[[10-0386]]
- **Filters:** one grouped filter control (phone and iPad friendly); a chip beside "Whole project" names the current part and applies its filters in one tap; one tick opens every detail.

[[10-0387]]
### Screens in detail

[[10-0388]]
- **Home:** a paint-dot house, "Good evening, Priyanshu" and a one-line summary at the top. Top 3 shows "1 of 3"; a tap ticks and the item stays, only ✕ removes it; a fourth is refused, never swapped; yesterday's three show with ✓ or ✕. Home is a dashboard I can build myself (add, remove, drag sections and tabs, such as a "Morning" tab), and learning progress can use my own weights per activity.

[[10-0389]]
- **Projects:** view tabs Classic · Ongoing · Kanban · Gantt (greyed, "later") · Archived · + View, then Search, Filter and Sort; no Costs tab. Archived cards show faded covers, the date they were archived and a Bring back button.

[[10-0390]]
- **Notebook covers:** pick a print (Mountain road, Wave, Rice terraces, Night garden, Plain paper) or my own file.

[[10-0391]]
- **Calendar:** no unlabelled colour dots; on the iPad, wider cells and no time stamps (the PC keeps them).

[[10-0392]]
- **Review:** works one-handed on the phone, with the answer bar in the thumb zone; the next 7 days shown as a hand-ruled table with pencil-hatched bars (only on this page).

[[10-0393]]
- **Reading:** a progress chip such as "42 % · about 5 min left", resume where I stopped, bookmarks as ribbons in the margin.

[[10-0394]]
- **Bin:** Restore and Delete forever are visible buttons, never hover-only; rows say "Deleted 3 days ago".

[[10-0395]]
- **Reader lock:** a calm popover, clear icon states and a small shake when a tap is ignored; one mode where nothing responds (a page left on display).

[[10-0396]]
- **Vault map pages:** each opens with a cover picture, a hero card with a one-line purpose, a nav row of links, then stat tiles and side-by-side columns. Home starts with "My three doors" and a clickable mind map of the second brain.

[[10-0397]]
- **iPhone:** the page tab row gets an arrow and a small scroll bar so every tab can be reached; the old app's tools (lasso, text, pen, eraser and the rest) come to the tool bar. The phone top bar row keeps 44 px buttons and is built for screens 390 px wide or wider; the divider stays; nothing shrinks below 44.

[[10-0398]]
- **iPad upright:** the side bar slides over the page. Enter opens the first search result. Starters are Simple, Everything on and Classic look; the gear menu keeps a Starter row.

[[10-0399]]
- **Approved Settings and frame pictures:** search window; states sheet with the Arrange window; starters; Changed by me and Reset everything; gear menu; pin chooser, device tag, build line, Undo row; new-features list; iPad upright drawer.

[[10-0400]]
- **Editing is restyled, not rebuilt:** Obsidian still edits; its slash menu, \[\[ links and # tags stay untouched.

[[10-0401]]
- **Maps one click away:** a notebook's first click is its dashboard with its sub-pages; projects are dashboards fed by their notebooks.

[[10-0402]]
### Boxes, notes and small details

[[10-0403]]
- **Text box handles:** a bigger, clearer grab tab (≡) on top of the box, like Notability. Handles are easy with the Pencil: 44 pt hit area or more, grow when grabbed, live resize, never switching to ink mid-drag.

[[10-0404]]
- **Moving a text box:** the ≡ grab tab is the only way to drag; hold it about 0.1 s and the box lifts with the same satisfying drop feel as cards (wiggle, glide, small squeeze, wood tap), but a smaller lift of 1.05 so the writing is not disturbed.

[[10-0405]]
- **Sticky notes in the reader:** a new one opens for editing; a tap shows a read view like real paper (tilted −0.6°, one rounder corner, only ✕ and ✏️); a long-press of 0.4 s lifts it to move anywhere on the page.

[[10-0406]]
- **Reader padlock:** modes Everything works, Reading mode, View only (and Frozen for Professional); hold 1.5 s with a filling ring to unlock; in View only, a tap on a tool gives a small shake and a message; the text says it is a comfort lock, not security.

[[10-0407]]
- **Text style extras:** a Title style (the biggest heading, centred), justify and a toggle list.

[[10-0408]]
- **Zoom pill:** pinch zoom shows the zoom % in a small pill for 2 seconds.

[[10-0409]]
- **Recording chip:** one recording at a time app-wide, shown as a red chip "Recording 0:12 · Stop".

[[10-0410]]
- **Pictures from the web** never load by themselves: a "Load picture" card shows the site name; Professional can choose "Always load from this site".

[[10-0411]]
- **AI changes waiting for me:** an Inbox shows why each one waits, with Show changes (new words in green, old words struck through), Accept and Reject.

[[10-0412]]
- **Settings previews and tours:** settings show visual previews; the guided tour can be replayed from Help, and more tours download on demand.

[[10-0413]]
- **Updates:** a full-screen update is forced only when needed (a storage change or data fix), with a 5-second countdown; other updates stay optional with a small pill.

[[10-0414]]
### From my mock-up comments

[[10-0415]]
**Holding, dragging and spacing**

[[10-0416]]
- A hold (with the small movement that happens naturally) opens a thing's options; only a deliberate drag moves it. Moving things like sticky notes needs a longer hold, so nothing moves by mistake.

[[10-0417]]
- While dragging, the other items slide away live to show where the drop will land, with both a drop line and a see-through copy of the item; ▲▼ arrows give a second way to move items up and down.

[[10-0418]]
- In layout editing, only the boxes move; text inside is never selected.

[[10-0419]]
- A grab bar (≡) is only for dragging; a ⋯ right next to it holds the extra options.

[[10-0420]]
**Bars and tools**

[[10-0421]]
- Every icon must show clearly what its tool does, with even proportions; no two icons may look alike (learn from GoodNotes, Notability, OneNote and Apple Notes); a sticky-note button should look like a sticky note.

[[10-0422]]
- The minimise button of a bar must be big and easy to see; a gentle reminder highlight can show where it is.

[[10-0423]]
- Link has Unlink beside it; a box can be locked from its bar; box style replaces a row of dotted toggles. On the phone's edit bar: text size, highlight and bold, with the rest in ⋯.

[[10-0424]]
**Previews and settings**

[[10-0425]]
- A preview must change for every setting, look exactly like the app, never be blurry and never cover what it previews.

[[10-0426]]
- One setting page with a picker for which item (for example which notebook) is being changed, instead of a separate page per item.

[[10-0427]]
- Names describe the thing, not a code: voices are listed by kind (male or female, high or low pitch), with favourites pinned at the top.

[[10-0428]]
- Hover shows a tool's name; holding shows a one-line description; a setting turns this on or off; new users see the hint and the name by default.

[[10-0429]]
- AI: a "Claude ▾" picker for the model, Auto by default, an effort level, and the cost always visible.

[[10-0430]]
**Panels, reader and pages**

[[10-0431]]
- Panels never open by themselves; they open only when I tap.

[[10-0432]]
- A notebook's side panel has a Pages tab that works like Acrobat (reorder, add, delete pages), an Outline centred on where I am, and tabs I can add or remove with +.

[[10-0433]]
- The reader turns pages by tapping near the left or right edge, with a smooth page animation like Kindle; its side tabs default to Outline, Pages, then Annotations.

[[10-0434]]
- A book's info card keeps the shape of a book (squarish), not a wide strip.

[[10-0435]]
- On a paper page, if a table or object runs past the page, the app offers to turn it into an endless-scroll page.

[[10-0436]]
- Home timeline: a slider sets how long a block is (10 minutes to 10 hours).

[[10-0437]]
### From my chats

[[10-0438]]
Design wishes I only said in chat.

[[10-0439]]
**Reading and study pages**

[[10-0440]]
- I prefer dark mode, and I read on the iPad in portrait, like a book.

[[10-0441]]
- Study notes should be visual and interactive (diagrams, icons, flowcharts, pen drawings, colour) but never hard on the eyes; use a font made for long reading.

[[10-0442]]
- Order of study material: mind map first (to come back to again and again), then review cards with the answer hidden until tapped (like GoodNotes tape), then detailed notes, short notes and visual notes. Complete, but not overly detailed.

[[10-0443]]
**Search**

[[10-0444]]
- One search that opens small as a pop-up and grows into a full screen; on the phone it is full screen.

[[10-0445]]
- Shopping-style filters that narrow step by step (type, then notebook, then tag, then details), like Amazon; only the filters that apply are shown, each with a count.

[[10-0446]]
- Simple by default, with "More filters" for advanced use; as customisable as possible while staying minimal; views List, Compact and Grouped, remembered.

[[10-0447]]
- "Did you mean…?" appears only when a search finds nothing. Pickers are touch-friendly on phones. Tags stay neutral grey unless I pick a colour.

[[10-0448]]
- Hidden shortcuts must be findable on screen (for example a dashed "try it" box for # and \[\[).

[[10-0449]]
**Settings and checks**

[[10-0450]]
- Each control sits below its label, with a "Reset to default" link once changed; a wrong value shows a red message and is never saved.

[[10-0451]]
- Every screen is checked in Day and Night and at phone width; things I noticed then: the Night highlight was too faint, the settings were cramped, the jump chips were misaligned.

[[10-0452]]
### My own note-making style

[[10-0453]]
- I don't type or write full sentences. A big page holds only 10 to 20 big lines.

[[10-0454]]
- **Keyword notes:** only the key words. Example from learning spec-driven development: a bullet "Done when proven".

[[10-0455]]
- **Flow notes:** a big down arrow links one idea to the next. Example: "Done when proven" ↓ "proven to me" ↓ "when it's done, share proof".

[[10-0456]]
- **Cycle diagrams:** a process drawn in a circle with arrows, so it reads as a loop, not a straight line. Example: build → test → review → fix → review by me → install → final review → repeat.

[[10-0457]]
- I always make my notes this way, and "these always work for me".

[[10-0458]]
- The name for it: visual note-taking (keyword notes, flow notes and cycle diagrams); with small drawings or icons added, it is called sketchnoting.

[[10-0459]]
### Screen pictures

[[10-0460]]
Screens drawn in the Sketchbook look, PC by day; my feedback on them is under Screen feedback. Each screen also has iPad and Night versions.

[[10-0461]]
&#91;image: Screen: Calendar, month view\]

[[10-0462]]
Calendar, month view.

[[10-0463]]
&#91;image: Screen: Page dashboard, path layout\]

[[10-0464]]
Page dashboard, path layout.

[[10-0465]]
&#91;image: Screen: Database, ledger view\]

[[10-0466]]
Database, ledger view (Ongoing).

[[10-0467]]
&#91;image: Screen: Home, grouped cards\]

[[10-0468]]
Home, grouped cards.

[[10-0469]]
&#91;image: Screen: Library, shelf\]

[[10-0470]]
Library, shelf. Liked: "I liked all of them. They look beautiful."

[[10-0471]]
&#91;image: Screen: Notebook front page, book\]

[[10-0472]]
Notebook front page, book look. Liked.

[[10-0473]]
&#91;image: Screen: Notes, notebook look\]

[[10-0474]]
Notes, notebook look.

[[10-0475]]
&#91;image: Screen: Pomodoro, focus\]

[[10-0476]]
Pomodoro, focus.

[[10-0477]]
&#91;image: Screen: Projects, Ongoing\]

[[10-0478]]
Projects, Ongoing. Liked.

[[10-0479]]
&#91;image: Screen: Review session\]

[[10-0480]]
Review session.

[[10-0481]]
&#91;image: Screen: Settings, Appearance\]

[[10-0482]]
Settings, Appearance. Liked.

[[10-0483]]
&#91;image: Screen: Side bar, areas\]

[[10-0484]]
Side bar, areas.

[[10-0485]]
**Feature pictures from the Obsidian build** (approved)

[[10-0486]]
&#91;image: Feature picture: iPhone look\]

[[10-0487]]
iPhone look (approved with changes).

[[10-0488]]
&#91;image: Feature picture: iPhone look: the choices\]

[[10-0489]]
iPhone look: the choices.

[[10-0490]]
&#91;image: Feature picture: iPhone look: the drawer\]

[[10-0491]]
iPhone look: the drawer.

[[10-0492]]
&#91;image: Feature picture: iPhone look: what was learned from the old app\]

[[10-0493]]
iPhone look: what was learned from the old app.

[[10-0494]]
&#91;image: Feature picture: Old app's phone edit bar (reference)\]

[[10-0495]]
Old app's phone edit bar (reference).

[[10-0496]]
&#91;image: Feature picture: iPhone look: what stays Obsidian's\]

[[10-0497]]
iPhone look: what stays Obsidian's.

[[10-0498]]
&#91;image: Feature picture: Bin keeps deleted items 30 days\]

[[10-0499]]
Bin keeps deleted items 30 days.

[[10-0500]]
&#91;image: Feature picture: See a backup before you restore\]

[[10-0501]]
See a backup before you restore.

[[10-0502]]
&#91;image: Feature picture: Search filters and tag list\]

[[10-0503]]
Search filters and tag list.

[[10-0504]]
&#91;image: Feature picture: Space check before a backup\]

[[10-0505]]
Space check before a backup.

[[10-0506]]
&#91;image: Feature picture: Tool bar you can edit\]

[[10-0507]]
Tool bar you can edit.

[[10-0508]]
### More screen pictures I loved

[[10-0509]]
Only Sketchbook screens I gave a heart to, with my note where I wrote one. Rejected looks and test screenshots are left out.

[[10-0510]]
**Calendar**

[[10-0511]]
&#91;image: Screen: Calendar, week planner\]

[[10-0512]]
Week planner: loved.

[[10-0513]]
&#91;image: Screen: Calendar, year heat grid\]

[[10-0514]]
Year heat grid: loved.

[[10-0515]]
&#91;image: Screen: Calendar, day view\]

[[10-0516]]
Day view: hearted, but "too cluttered; redesign it to suit the purpose, not too cluttered, following our design principles".

[[10-0517]]
&#91;image: Screen: Calendar, add session sheet\]

[[10-0518]]
The "+ Add session" sheet: loved.

[[10-0519]]
**Page dashboard**

[[10-0520]]
&#91;image: Screen: Review dashboard, blocks\]

[[10-0521]]
Review dashboard in the Blocks look: loved ("I loved each and every one in the whole tab").

[[10-0522]]
&#91;image: Screen: Page dashboard, classic as a fact sheet\]

[[10-0523]]
Classic as a fact sheet: loved; keep it, but make it universally usable through views.

[[10-0524]]
**Database**

[[10-0525]]
&#91;image: Screen: Database, index look\]

[[10-0526]]
Index look: loved ("I loved every other theme here").

[[10-0527]]
&#91;image: Screen: Database, kanban\]

[[10-0528]]
Kanban view: loved.

[[10-0529]]
&#91;image: Screen: Database, side peek at night\]

[[10-0530]]
Side peek (new idea): loved.

[[10-0531]]
&#91;image: Screen: Database, columns pop-over\]

[[10-0532]]
Study columns and the Columns switches: loved.

[[10-0533]]
&#91;image: Screen: Database switcher\]

[[10-0534]]
View tabs and the database switcher: loved.

[[10-0535]]
**Home**

[[10-0536]]
&#91;image: Screen: Home, week\]

[[10-0537]]
Home on Week: loved.

[[10-0538]]
&#91;image: Screen: Home, where this comes from pop-up\]

[[10-0539]]
"Where this comes from" pop-up: loved.

[[10-0540]]
&#91;image: Screen: Home, + View sheet\]

[[10-0541]]
The "+ View" sheet: loved.

[[10-0542]]
&#91;image: Screen: Home, grouped, night\]

[[10-0543]]
Grouped Home by night (wave banner, one time-range bar, Today group, learning donut, vault map with 3 doors, galaxy at the bottom): all loved.

[[10-0544]]
**Notes**

[[10-0545]]
&#91;image: Screen: Notes, card types\]

[[10-0546]]
Card types, one icon and one soft colour each: "Loved everything!"

[[10-0547]]
&#91;image: Screen: Notes, empty new page\]

[[10-0548]]
Empty new page: loved.

[[10-0549]]
&#91;image: Screen: Notes while editing\]

[[10-0550]]
Notes while editing: hearted, but "not following the design principle": it misses the tool bar we spent so long perfecting; look at the old frames for the tools, purpose and functions.

[[10-0551]]
**Focus (Pomodoro)**

[[10-0552]]
&#91;image: Screen: Focus, running\]

[[10-0553]]
Running state: loved.

[[10-0554]]
&#91;image: Screen: Focus, mini floating timer\]

[[10-0555]]
Mini floating timer on another screen: loved.

[[10-0556]]
&#91;image: Screen: Focus card on Home\]

[[10-0557]]
Home Focus card: loved.

[[10-0558]]
&#91;image: Screen: Focus stats, month\]

[[10-0559]]
Stat tiles, bars, progress grid and "where the time went": loved.

[[10-0560]]
**Review**

[[10-0561]]
&#91;image: Screen: Review tab, index card view\]

[[10-0562]]
Index card view of the Review tab (new): loved.

[[10-0563]]
&#91;image: Screen: Review session, question side\]

[[10-0564]]
Session, question side: loved.

[[10-0565]]
&#91;image: Screen: Review session, answer side and ratings\]

[[10-0566]]
Session, answer side and ratings: loved.

[[10-0567]]
&#91;image: Screen: Review decks\]

[[10-0568]]
Decks: loved.

[[10-0569]]
&#91;image: Screen: Review browse and card editor\]

[[10-0570]]
Browse and card editor: loved.

[[10-0571]]
&#91;image: Screen: Review study log\]

[[10-0572]]
Study log (new stats): loved.

[[10-0573]]
&#91;image: Screen: Review card faces and types\]

[[10-0574]]
Card faces and card types: loved.

[[10-0575]]
**Side bar (final)**

[[10-0576]]
&#91;image: Screen: Side bar, final\]

[[10-0577]]
Final side bar: loved.

[[10-0578]]
&#91;image: Screen: Side bar, groups at the bottom and gear menu\]

[[10-0579]]
Groups at the bottom and the gear menu: loved.

[[10-0580]]
&#91;image: Screen: Side bar, Projects open\]

[[10-0581]]
Projects open: loved.
