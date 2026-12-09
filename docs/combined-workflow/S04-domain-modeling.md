# S04 · Shared words (glossary) and decision records (ADRs)

> **Matt's /domain-modeling:** Build and sharpen a project's domain model. Use when discussing codebase terminology, writing or editing a GLOSSARY.md, or recording or editing an ADR.  
> Skill file: [.claude/skills/domain-modeling/SKILL.md](../../.claude/skills/domain-modeling/SKILL.md) · his guide: [domain-modeling.md](../tools/matt-pocock-skills/docs/engineering/domain-modeling.md)


## How our workflow fits here

- **Fit:** Approved mock-ups, the clash log and "which rule wins" are our decision records; log each override with the reason against.
- **Plain:** A notebook of past rulings, so nobody argues the same case twice.
- **Also:** [13-0031](S04-domain-modeling.md#b13-0031), [13-0032](S04-domain-modeling.md#b13-0032) hold the universal decisions of 9 Dec.

<sub>Note from ticket T2.</sub>

- **Fit:** Put shared design words in the glossary: one name per option, the same words at every level. Record the palette picks and their reasons as decision records (ADRs).
- **Plain:** One dictionary for the team, plus a diary of why each colour was chosen.
- **Clash:** [09-0018](S04-domain-modeling.md#b09-0018)..[09-0029](S04-domain-modeling.md#b09-0029) V3 lists many small colour picks as decisions / Matt's /domain-modeling says "Only offer to create an ADR when all three are true" → the combined workflow follows V3 (keep each pick with its reason); owner decides.

<sub>Note from ticket T3.</sub>

- **Fit:** Use the V3 bar names (Tool bar, Action bar, Selection bar, Hold menu, Mini circle bar) as the shared glossary; one name for one thing, everywhere.
- **Plain:** Like a shared dictionary: everyone calls the same part by the same word.
- **Also:** [10-0333](S04-domain-modeling.md#b10-0333)..[10-0336](S04-domain-modeling.md#b10-0336) list the names of what the products already have.

<sub>Note from ticket T4.</sub>

- **Fit:** When a design rule or look is replaced, Claude keeps the old one in History with the reason. It does not delete it.
- **Plain:** Like a diary of changed minds: old pages stay, so nobody asks the same question twice.
- **Clash:** [14-0012](S04-domain-modeling.md#b14-0012) V3 keeps replaced items in History, never deleted / Matt's domain-modeling says "delete the old ADR" → the combined workflow follows V3; owner decides.

<sub>Note from ticket T5.</sub>

- **Fit:** The V2 record holds two kinds of shared words: plain-word naming rules and "Decided" picks with reasons. Treat each pick as a decision record; use one name per thing.
- **Plain:** These are the agreed words and the choices we made, with why.

<sub>Note from ticket T6.</sub>

- **Fit:** The V2 record keeps the approved mock-ups with their reasons, the clash log (which rule wins), decision status words, the History of removed rules, past looks and app domain notes. Use it as the decision record for design.
- **Plain:** Why each look was chosen or dropped, and which rule wins when two disagree.

<sub>Note from ticket T8.</sub>

## Our workflow, word for word (V3) · 343 blocks


<sub>From V3: Principles › Design</sub>

<a id="b07-0008"></a>

**Design lives here, in full.** The Design sub-tabs 1 to 7 and Spec › App behaviour hold the whole Design Rulebook Version 2, word for word with every picture. This doc is the one source for how my apps look and behave, and for how we plan, build and check. The original rulebook tab is kept as a record only: new design rules go into the sub-tabs, never into the record. The Sketchbook Modular Architecture Specification is the plan to turn these Design tabs into design skills. /design-check becomes part of its last skill and checks the full 17-point checklist (in Design › 6. How we work on design). Until the merge is finished, use only these sources: this doc, the Design Rulebook Version 2 (the Claude Doc and its Word copy in Google Drive), and the Sketchbook Modular Architecture Specification, for how the design skills are split up. Once the merge is done and audited, this doc is the only source for design and workflow, and the Sketchbook spec is kept only as the skills plan. Every other design file is for reference only. Used in: Explore, Spec-first preparation, Validation, Final Audit Check (Polish), /design-check.

<a id="b07-0009"></a>

The original Design Rulebook, kept as a record only, is the sub-tab under this one: Design Rulebook Version 2 (original, kept as record)


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › The core principles</sub>

<a id="b08-0054"></a>

**3. One job, one part, one name.**

<a id="b08-0055"></a>

- A thing is built once, used everywhere, and called the same everywhere: in the app, in Settings and in the specs.

<a id="b08-0056"></a>

- One name per option. The same words for beginners and experts.

<a id="b08-0057"></a>

- No duplicates: one way to reach each thing. For example, view-switch boxes that repeated the tab bar were removed, and so was a drawn graph that the real graph already covered.

<a id="b08-0058"></a>

- Labels are names only, with no small type words after them (like "app", "sketch", "clean"): "I like the clean UI".

<a id="b08-0059"></a>

- A new look applies everywhere at once, not in one place only.

<a id="b08-0107"></a>

- Plain words for hard words: a "Words" pop-up explains Database, View, Chart, Formula, Rollup and Block in everyday words.


<sub>From V3: Design › 2. Theme › The Sketchbook look › Colours</sub>

<a id="b09-0018"></a>

**Picks behind the palette** (merged into one final palette)

<a id="b09-0019"></a>

- Night paper: Hokusai indigo's warm dark paper ("I liked only Night paper").

<a id="b09-0020"></a>

- Day paper: Moonlit's light day paper ("I liked only Day paper, not the side bar").

<a id="b09-0021"></a>

- Side bar: Sunset's side bar; by day the side bar is Mist #e3e7eb.

<a id="b09-0022"></a>

- Database tab: Moonlit night and Sunset day both liked; database colours unchanged.

<a id="b09-0023"></a>

- Open-page highlight: hand-drawn ink outline by day; the old night highlight #2d3441 at night.

<a id="b09-0024"></a>

- Accent: not yellow, violet or area-only; derived from my picture references (indigo wave, moonlit blues, sunset teal-peach). The accent (blue) is for main buttons and focus only.

<a id="b09-0025"></a>

- Danger: one wine red with an icon and a word, for Delete, "Again" and problems. The Personal red is never a danger colour.

<a id="b09-0026"></a>

- Selection: quiet ink grey.

<a id="b09-0027"></a>

- Area colours (Personal, Knowledge, Projects) keep their meaning in both themes.

<a id="b09-0028"></a>

- Control edges (line-strong, 3:1 or more): day #7c818a, night #77736c.

<a id="b09-0029"></a>

- First draft of area colours (partly superseded by the final palette): Personal red #e2574c, Knowledge blue #3fa9e0, Projects purple #8a5cc9, Archive yellow #f2b632, Done green #7fb342, Due orange #f08a3c. Ink #1d1b18, paper #fbf8f1, muted #6d665b.


<sub>From V3: Design › 2. Theme › The Sketchbook look › Spacing, corners and layers</sub>

<a id="b09-0082"></a>

Radii. Decided: mixed; menus take B ("this one looks better"), everything else A (cards 20, inputs 8, sheets 24).


<sub>From V3: Design › 2. Theme › The Sketchbook look › Motion</sub>

<a id="b09-0091"></a>

Motion scale. Decided: A, one motion scale.


<sub>From V3: Design › 2. Theme › The Sketchbook look › Density</sub>

<a id="b09-0109"></a>

Compact density. Decided: A, targets stay 44; only spacing tightens.


<sub>From V3: Design › 3. App screens › The frame</sub>

<a id="b10-0017"></a>

&#91;image: Reference: top bar controls, Back and Forward or Undo and Redo\]

<a id="b10-0018"></a>

Top bar controls. Decided: A, Undo and Redo at the top left, no Back and Forward. Later replaced by Undo and Redo per device (above).

<a id="b10-0025"></a>

Side list width. Decided: A, 288 ("a bit bigger, easier to tap").


<sub>From V3: Design › 3. App screens › The frame › Bars</sub>

<a id="b10-0051"></a>

**Five names, used everywhere**

<a id="b10-0052"></a>

- Tool bar, Action bar, Selection bar, Hold menu, Mini circle bar (a bar folded into a small circle). ("Pickers" are now called Selection bar.)

<a id="b10-0053"></a>

- The same tool never appears in two bars; the second bar holds only what the first does not.

<a id="b10-0054"></a>

- "Every change must be applied everywhere the thing is used."

<a id="b10-0055"></a>

&#91;image: Reference: one set of names for bars\]

<a id="b10-0056"></a>

Names. Decided: A, one set of names everywhere.

<a id="b10-0057"></a>

&#91;image: Reference: does a held button show its name\]

<a id="b10-0058"></a>

Names on hold. Decided: A, hover shows the name with a pen or mouse; a held finger shows nothing for now.

<a id="b10-0077"></a>

&#91;image: Reference: tool bar height 64 or 52\]

<a id="b10-0078"></a>

Tool bar height. Decided: A, 64.

<a id="b10-0113"></a>

Circle corner. Decided: A, the right corner (the right thumb reaches it; most iPhone apps put a round button there).


<sub>From V3: Design › 3. App screens › The frame › More, sheets, dialogs and menus</sub>

<a id="b10-0200"></a>

&#91;image: Reference: More first and dots last, or one control\]

<a id="b10-0201"></a>

More and the three dots. Decided: B plus an arrow, one control, last ("cleaner like this").


<sub>From V3: Design › 3. App screens › The frame › Toasts and messages</sub>

<a id="b10-0243"></a>

&#91;image: Reference: toast as a pill at the bottom centre or a box at the bottom right\]

<a id="b10-0244"></a>

Toasts. Decided: a pill, but at the bottom right on every device, with ✕ and Undo.


<sub>From V3: Design › 3. App screens › The frame › What the products already have</sub>

<a id="b10-0333"></a>

#### What the products already have

<a id="b10-0334"></a>

A redesign only re-skins these; nothing is dropped or invented.

<a id="b10-0335"></a>

- **Vault plugin:** rail (Home, Library, Notebooks, Review, Projects, Assistant, AI, theme toggle, trash); Home dashboards (reviews per day, cards by state, streak, continue reading, projects, notebooks, open tasks, board, maps, recently changed; cockpit with today's tasks, due cards, habits); notebook front page (continue reading, review this notebook, chapters table, progress, maps and drawings, cover picture); study tabs (Dashboard, Summary, Mind map, Notes, Database, Review); review session and stats; calendar month view; Library with PDF highlights; study timer; favourites; clickable sketch maps.

<a id="b10-0336"></a>

- **Learning Notes app:** rail and phone tab bar; side bar (Today, Search, Review, Quick access, notebook tree, Tags, Templates, Saved searches); Home with arrangeable cards (Top 3, task matrix, time blocks, focus timer, routines, briefing, cards due, day record, evening review, daily highlight, streaks, heatmaps); notebook overview; database views (Table, Board, Calendar, Gallery, List); Library and reader; Review (Again, Hard, Good, Easy); search with Ctrl K; Settings v5; Journal; Templates.


<sub>From V3: Design › 5. Versions and approved mock-ups › 5b. Approved mock-ups: what was approved and why</sub>

<a id="b12-0044"></a>

#### 5b. Approved mock-ups: what was approved and why

<a id="b12-0045"></a>

Each row: what I approved, the conditions I set, and why I likely approved it: Claude's reading of the reason, written so I can correct it later. Where a "why" is wrong, edit it; the corrected reason becomes a rule. Where a later rule in Parts 1 to 3 differs (for example where Undo and Redo sit, or glow), that later rule wins most of the time; the old approvals stay as a record. When planning, or whenever I could confirm it better, ask me first.

<a id="b12-0046"></a>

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

<a id="b12-0047"></a>

**Patterns behind the approvals (Claude's reading)**

<a id="b12-0048"></a>

- I approve when every old function is kept and something gets simpler.

<a id="b12-0049"></a>

- I approve familiar models (GoodNotes, Kindle, Notion) improved with my own wishes, never copied.

<a id="b12-0050"></a>

- I approve calm: no loud previews, no repeated hints, no surprise moves.

<a id="b12-0051"></a>

- I approve control I can see and undo: live previews, glow, Undo, Reset.

<a id="b12-0052"></a>

- I reject too many changes at once (Settings v4).

<a id="b12-0053"></a>

- I approve with conditions: small fixes go into the build rather than blocking the picture.


<sub>From V3: Design › 6. How we work on design › Same product, new look › Old ideas, new touch</sub>

<a id="b13-0009"></a>

#### Old ideas, new touch

<a id="b13-0010"></a>

"Please do not lose the new feature you added. I loved them. They had a touch of Obsidian that I liked."

<a id="b13-0011"></a>

- The old app gives ideas, not a copy.

<a id="b13-0012"></a>

- When the old app and a newer design differ, which one wins is decided case by case: ask me each time it comes up.

<a id="b13-0013"></a>

- New features I liked are never lost when going back to old ideas.


<sub>From V3: Design › 6. How we work on design › Same product, new look › Which rule wins</sub>

<a id="b13-0025"></a>

#### Which rule wins

<a id="b13-0026"></a>

- The new design (Sketchbook system, its tokens and the approved pictures) wins on a clash.

<a id="b13-0027"></a>

- Where the new design is silent, the old app rules apply (principles, quality standard, UI patterns, owner decisions, the old system table).

<a id="b13-0028"></a>

- My own newer word always wins over an older document.


<sub>From V3: Design › 6. How we work on design › Same product, new look › Clash log (which side won)</sub>

<a id="b13-0029"></a>

#### Clash log (which side won)

<a id="b13-0030"></a>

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

<a id="b13-0031"></a>

**Universal decisions (confirmed 9 Dec 2026):** rows 2 (no glass, solid parts), 16 (icon stroke 1.75), 6 (Delete in wine red with icon and word; brick red only for Personal) and 15 (More last, with ▾) hold for every app built from this rulebook. They are not asked again per app.

<a id="b13-0032"></a>

**Toast rule (row 9, universal, confirmed 9 Dec 2026):** Toasts only for Undo and problems. Things that happen quietly, like saving, show no toast. This keeps the screen calm, so the toasts that matter get noticed. Same rule in every app.


<sub>From V3: Design › 6. How we work on design › Same product, new look › Recording</sub>

<a id="b13-0033"></a>

#### Recording

<a id="b13-0034"></a>

- Every decision goes into the design system with its status: settled (decided and locked; build it this way), liked (I liked it, but it is not locked and may still change) or open (not decided yet; needs my answer). My feedback is kept in my own words. Never lose a pick.


<sub>From V3: Design › 7. History and sources › 7. Sources and audit › History</sub>

<a id="b14-0012"></a>

#### History

<a id="b14-0013"></a>

Looks and rules tried, then removed or replaced.

<a id="b14-0014"></a>

- **"Changed by me" markers** on customised settings: removed from principle 11.

<a id="b14-0015"></a>

- **"You can undo this."** as the big-delete dialog text: replaced by "Are you sure you want to delete this?"

<a id="b14-0016"></a>

- **Pure black in dark mode:** looked at (pure black, black papyrus, black night paper); chose two charcoals instead.

<a id="b14-0017"></a>

* **Every old look kept as a theme automatically:** replaced; an old look becomes a theme only on request, otherwise it goes to History.

<a id="b14-0018"></a>

* **Touch targets "44 px or more on iPad":** replaced by "44 pt or more", one unit everywhere, matching principle 5. On an iPad both are the same size.

<a id="b14-0019"></a>

* **Sepia theme:** removed (my own removal); only Day and Night remain, and a saved "sepia" opens as Day.

<a id="b14-0020"></a>

* **Older type scale** (replaced by the Sketchbook scale): display 40/48 700 (greetings, onboarding); title 32/40 700 (page titles); h1 24/32 650 (in-page headings); h2 20/28 600 (sections); h3 17/24 600 (card titles); body 15/24, 16/26 on the page, 400; small 13/20 500 (meta, labels); micro 11/16 600 (group labels, shortcuts).

<a id="b14-0021"></a>

* **Older radius table** (replaced by the Sketchbook radius line): inputs, menus and menu rows, small buttons 8; chips inside rows, shortcut keys 6; wells inside cards 14; sidebar, command palette 16; cards, selection bars, panels 20; sheets, dialogs, hero cards 24; buttons, chips, segmented controls pill; toast pill on one line, 14 on two.

<a id="b14-0022"></a>

* **Changed control glows once, 700 ms:** replaced by a short ink tick under the control, because Sketchbook has no glow.

<a id="b14-0023"></a>

* **App scroll bar with a 22 px gutter and arrows:** replaced by a thin pill on a track, with no arrows, for the Obsidian look.

<a id="b14-0024"></a>

* **Undo message for 6 s:** replaced by 8 s for every Undo message, with an Undo icon (more time to tap Undo; Google's Material guide allows 4 to 10 s).

<a id="b14-0025"></a>

* **Small dialogs at most 480 wide:** replaced by 420, from the app's own spec; 480 only added empty space on each side.

<a id="b14-0026"></a>

* **Two layer lists:** replaced by one numbered list with the pop menu above the dialog. Old Part 2 list: base 0, sticky 10, rail 20, menu 30, modal 40, status bar 50, pills 55, toast 60 (menu below dialog). Old Part 3 list: tab bar, floating bar, drawers, sheet, dialog, pop menu, toast.

<a id="b14-0027"></a>

* **Small dialogs, "You can undo this.":** the destructive-action line said a delete shows in danger red with "You can undo this." Replaced by the one wording everywhere, "Are you sure you want to delete \[name\]?"

<a id="b14-0028"></a>

- **Sepia in the screen check:** "Every screen is checked in Day, Night and Sepia" became Day and Night, because Sepia was removed from the theme.

<a id="b14-0029"></a>

* **One Undo and Redo pair at the top left, hidden by a setting on the PC:** replaced by Undo and Redo per device (iPhone and iPad the same; the PC uses keys only). The brief "Redo beside Undo on the iPhone" change and the split "Undo on the iPhone tool row, Redo in ⋯" are replaced too.

<a id="b14-0030"></a>

* **Top bar order with Undo and Redo** ("side bar toggle, panel toggle, Undo and Redo (no Back or Forward), breadcrumbs, …"): Undo and Redo taken out of the top bar order, to match Undo and Redo per device.

<a id="b14-0031"></a>

* **Search result "glows when opened":** replaced by a short hand-drawn ink outline that fades after about a second; glow only on themes where it fits. Also offered: no mark at all, and glow everywhere.

<a id="b14-0032"></a>

* **Undo and Redo both on the tool bar on the iPhone:** replaced by Undo on the iPhone tool row and Redo in ⋯, which can be added to the row with Customise bar…. The iPad keeps both on the tool bar.

<a id="b14-0033"></a>

* **Pinned Action bar with nothing selected shows only ⋯ and ✕ (✕ unpins and hides it):** replaced: the pinned bar stays open, and a separate » button folds it into a small circle (a tap opens it again). Also replaced: "Pinned, it folds into a round pin button when nothing is selected", because the pin and the fold are separate buttons.

<a id="b14-0034"></a>

* **Small dialogs with corner radius 24 (from the app spec):** replaced by 20, the same as cards, to match the theme's radius scale (card and dialog 20, sheet 24).

<a id="b14-0035"></a>

* **Folded circle "with the pen icon":** replaced by the Mini circle bar showing the icon of the active tool (the pen at first).

<a id="b14-0036"></a>

- **"Changed by me" on the customisation screen:** a dot on changed rows; tap it for the default and Reset; a page lists every change. Removed, to match principle 11.

<a id="b14-0037"></a>

* Text lines "at most 72 characters wide": replaced by "about 72 characters by default", changing automatically with text size and other reading settings.

<a id="b14-0038"></a>

- Overflow "never a sideways scroll": replaced by "prefer a layout with no sideways scroll; use one only when it is really needed".

<a id="b14-0039"></a>

* Sketchbook rule 8, "No clouds, no glow, no neon, no AI gloss": replaced by "clouds yes; glow, neon and gloss only where the theme fits" (clouds allowed, glow only where the theme fits such as the galaxy graph at night, never neon, no AI gloss anywhere).

<a id="b14-0040"></a>

* Mind map, "Never clouds": replaced by "Clouds are not the default, but there is no rule against them: add them whenever they make a map more interactive and appealing."

<a id="b14-0041"></a>

* Mind map recipe, "Paper background; a dark export for Night": replaced by "Drawings follow the theme" (Part 2, Colours).

<a id="b14-0042"></a>

* Part 2, Colours, "Sketch drawings stay cream at night. In Night, a sketch drawing keeps its cream paper, like a sheet on a dark desk; no separate dark export unless I ask.": replaced by "Drawings follow the theme": cream by day, the Night theme's colours at night, for every drawing.

<a id="b14-0043"></a>

* Part 4, "Where every other picture lives" (a table of picture folders with full paths): folded into one line, "Where pictures live"; the full table stays in Version 1.

<a id="b14-0044"></a>

* Journey path drafts turned down: a thin single line with stops crowding together; stops sitting on top of the road with a filled glow over it; small, off-centre icons; pale grey detail text; a name and note in the same colour; soft, blurry crayon swipes behind notes; a left-leaning heading; notes touching the faded road; a road with broken, hatched edges and pencil ticks; green rings for done stops; rough home-drawn icons; a white strip down the middle of the road; an unneeded cloud at the top.

<a id="b14-0045"></a>

* Part 2, "Drawings follow the theme": "cream paper and dark ink by day" and "Never a cream day sheet on the Night screen" replaced by "a light paper (the AI's choice from the paper references)" and "Never a light day sheet"; the exact paper is now the AI's choice (cool grey, sketchbook cream, Database warm papers all kept as references).

<a id="b14-0046"></a>

* Part 2, Final palette, Night column (warm brown): paper #1f1c19, card #2a2622, side bar #181614, lines #3b352e. Replaced by charcoal, chosen side by side on the night journey drawing: paper #1E1E1E, card #252525, side bar #2A2A2A (a little lighter, as Part 1 says), lines #3A3A3A.

<a id="b14-0047"></a>

* Part 4, More visual rules, "Highlight meanings (sample, not approved yet)": approved; "not approved yet" removed.

<a id="b14-0048"></a>

- "Where the old app and Obsidian differ, the Obsidian touch wins": replaced by "which one wins is decided case by case, when it comes up".

<a id="b14-0049"></a>

* Changed control marked by a short ink tick under it (and before that, a one-time glow): replaced by nothing extra; the control's own change (a switch flipping, a new value) is the proof. Also tried: a "✓ Saved" beside it and a warm paper wash; both turned down as too much.

<a id="b14-0050"></a>

- "Scrolling and drawing stay smooth (60 fps)": replaced by up to 120 frames per second where the screen supports it, otherwise 60.

<a id="b14-0051"></a>

* Switch knob slides in 280 ms: replaced by about 380 ms, Apple-smooth, with a small stretch while pressed and a soft click, because 280 ms felt too instant.

<a id="b14-0052"></a>

- Drop landing "settles calmly, with no snap or jump" (no squeeze), and a bigger squash with a spring-back (about 360 ms): both replaced by a gentle glide plus a small, soft squeeze as it lands (about 300 ms).

<a id="b14-0053"></a>

* Text box lifts slightly (scale 1.02) when grabbed: replaced by the same satisfying drop feel as cards, with a smaller lift of 1.05.

<a id="b14-0054"></a>

- Drops on fixed timings (a glide of about 280 to 460 ms, then a separate squeeze of 300 to 520 ms) and an ink ripple on landing: replaced by real springs that keep the finger's speed, in one continuous motion, with a squeeze that matches the arrival speed and no ripple, because fixed timings never felt fully smooth. Lists with only a drop line: now both a drop line and a see-through copy.

<a id="b14-0055"></a>

* Part 7, Recording, old wording: "Every decision goes into the design system with its date and status (settled, liked or open)." Replaced: status only, with what each status means; no dates, to match Version 2's rule.

<a id="b14-0056"></a>

- Part 8, Sources and audit, old wording: Version 1's audit table named each source by its folder path, and its heading and notes carried dates (audit, chat sweep and picture sort, all 7 Dec 2026; the design system file, 28 to 29 Nov). Replaced: sources named in plain words, no paths or dates, to match Version 2's rule. The old paths, in table order: C:\\claude\\obsidian\\docs\\design; C:\\claude\\obsidian\\docs\\DECISIONS.md; C:\\claude\\obsidian\\docs\\owner; C:\\claude\\obsidian\\docs\\design\\validation; C:\\claude\\obsidian\\docs\\design\\app-audit; C:\\claude\\obsidian\\docs\\design\\research\_notes and theme research; C:\\claude\\obsidian\\docs\\design-refs; Downloads\\Priyanshu Test (the vault); Downloads\\learning-notes\\docs\\design; Downloads\\learning-notes\\docs\\plans; Downloads\\learning-notes\\docs\\features. Old file names: DESIGN-SYSTEM.md, round4.html and the Round 4 pick files, CLAUDE.md, design CSS. Picture folders: learning-notes/screenshots, docs/reviews (live-r1 to r7), \*-build-shots, e2e, docs/design/frames, learning-notes/docs/mockups.

<a id="b14-0057"></a>

- Version 1's old handoff, "Learning Notes design is complete": its list of sources read and not yet read, and its prompt asking the next AI to sweep the vault and my other projects. Done: that sweep is the audit in Part 8, and the sources it listed as not yet read are all in the table.


<sub>From V3: Design › 7. History and sources › 7. Sources and audit › History › Past looks kept for reference</sub>

<a id="b14-0058"></a>

#### Past looks kept for reference

<a id="b14-0059"></a>

Looks I used before and moved out of the rulebook. Kept here so nothing is lost; any of them can come back later as a theme, on request.


<sub>From V3: Design › 7. History and sources › 7. Sources and audit › History › Past looks kept for reference › Violet and glass (View A, Learning Notes app)</sub>

<a id="b14-0060"></a>

#### Violet and glass (View A, Learning Notes app)

<a id="b14-0061"></a>

**Decided:** Sketchbook (View B) is the theme. "View A I used in the past; there are many things I liked in it too. But the purple and glass theme I did not like in comparison to the sketch one." Only the violet and glass parts moved here; View A's other rules (fonts, icons, spacing and corners, motion, component looks, density, 44 pt targets) stay in the rulebook as shared rules.

<a id="b14-0062"></a>

&#91;image: Reference: View A violet and glass next to View B Sketchbook\]

<a id="b14-0063"></a>

The comparison that led to the decision.

<a id="b14-0064"></a>

**Colour (violet)**

<a id="b14-0065"></a>

- **Accent:** violet, only for main buttons, selection and focus. Light #6941E0, dark #A08CFF, sepia #5F37D4.

<a id="b14-0066"></a>

- **Neutrals:** a faint violet tint (hue about 285) so the whole palette reads as one. Written as oklch with hex fallbacks.

<a id="b14-0067"></a>

- **Background wash:** a soft violet-to-blue gradient behind the frame, fixed, never scrolling; plain under reduced transparency.

<a id="b14-0068"></a>

- **Meaning colours:** green for good and saved; amber for "hard" and "due soon"; red for Delete and the Review's "Again"; orange for copy selection. Soft fills = the colour at 10 % (light) or 16 % (dark).

<a id="b14-0069"></a>

- **Themes:** Day, Night and Sepia; Day the default for everyone. Text selection a soft purple fill with round handles.

<a id="b14-0070"></a>

- **Charts:** six colours, chart 1 the accent; heatmaps in five shades of the accent.

<a id="b14-0071"></a>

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

<a id="b14-0072"></a>

&#91;image: Reference: default theme, follow the device or Night\]

<a id="b14-0073"></a>

Default theme. Decided then: Day for everyone, Night set on my own devices.

<a id="b14-0074"></a>

&#91;image: Reference: is Again in Review red, or only Delete\]

<a id="b14-0075"></a>

Red. Decided then: B, red for Delete and for the Review's "Again".

<a id="b14-0076"></a>

**Glass and depth**

<a id="b14-0077"></a>

- **Two glasses:** frame glass (bars, sidebar, menus): 72 % light / 70 % dark fill, blur 16 bars, 20 sidebar, 24 menus. Card glass (cards, selection bars, panels): 88 to 92 % fill, blur 28, with a 1 px top highlight.

<a id="b14-0078"></a>

- **Rules:** at most three blurred things on screen; blur never animates; the page is always solid; a "Reduce glass" switch (Automatic / Solid), switching itself when the device slows down.

<a id="b14-0079"></a>

- **Glass in other rules:** glass only on the frame, never on the content; menus in frame glass; toasts solid, never glass.

<a id="b14-0080"></a>

- **Depth:** level 0 the page; level 1 cards and tiles; level 2 menus and floating sidebar; level 3 dialogs and the command palette.

<a id="b14-0081"></a>

- **Liked style at the time:** glassmorphism (frosted, translucent, layered).

<a id="b14-0082"></a>

&#91;image: Reference: two glasses, frame and card, or one glass\]

<a id="b14-0083"></a>

Glass. Decided then: A, two glasses on purpose.

<a id="b14-0084"></a>

**Mixing Sketchbook with glass (tried, not chosen)**

<a id="b14-0085"></a>

&#91;image: Reference: Mix 1, glass frame and sketchbook page\]

<a id="b14-0086"></a>

Mix 1: glass frame, sketchbook page.

<a id="b14-0087"></a>

&#91;image: Reference: Mix 2, solid paper frame, glass only on floating bars\]

<a id="b14-0088"></a>

Mix 2: solid paper frame, glass only on floating bars. Decision: no glass at all; Sketchbook only.


<sub>From V3: Design › 7. History and sources › 7. Sources and audit › History › Past looks kept for reference › Other looks tried and set aside</sub>

<a id="b14-0089"></a>

#### Other looks tried and set aside

<a id="b14-0090"></a>

- **Three switchable themes (first draft):** A, watercolour sketchbook (cream paper, black ink, watercolour strokes behind titles); B, coloured-pencil workshop (pencil-texture paper, bold marker, clouds and journey roads); C, night studio (dark, glass cards over a faint painted graph). Night studio was rejected; the Sketchbook look carried on.

<a id="b14-0091"></a>

- **Glass dashboards:** a Power BI style look with dark glass tiles and soft gradients for Home and trackers (liked at the time). Replaced by clean, calm dashboards on paper.

<a id="b14-0092"></a>

- **Wasp yellow accent** and the **violet accent** were both dropped for a blue accent taken from my picture references.

<a id="b14-0093"></a>

- **Sepia theme:** removed by me; only Day and Night remain (also listed above).


<sub>From V3: Design › 7. History and sources › 7. Sources and audit › History › Past looks kept for reference › Early sketch palette for drawings (replaced)</sub>

<a id="b14-0094"></a>

#### Early sketch palette for drawings (replaced)

<a id="b14-0095"></a>

The first Excalidraw sketch kit used cream paper #fdf6e3 and ink #1e1e1e, with accents orange #e8590c, green #2f9e44, blue #1971c2 and an amber highlight #f08c00; the app's violet only as an accent, and red kept for danger. Replaced by the final palette. It came from the plugin's UI/UX designer skill.


<sub>From V3: Design › 7. History and sources › 7. Sources and audit › History › Past looks kept for reference › Obsidian base themes I tried (set aside)</sub>

<a id="b14-0096"></a>

#### Obsidian base themes I tried (set aside)

<a id="b14-0097"></a>

Liked at first: Wasp (yellow), AnuPpuccin (picture banners), Oat Latte (warm paper); later none of them as a base.

<a id="b14-0098"></a>

&#91;image: Theme tried: AnuPpuccin, dark, home\]

<a id="b14-0099"></a>

AnuPpuccin, dark, home.

<a id="b14-0100"></a>

&#91;image: Theme tried: AnuPpuccin, dark, page\]

<a id="b14-0101"></a>

AnuPpuccin, dark, page.

<a id="b14-0102"></a>

&#91;image: Theme tried: AnuPpuccin, light, home\]

<a id="b14-0103"></a>

AnuPpuccin, light, home.

<a id="b14-0104"></a>

&#91;image: Theme tried: AnuPpuccin, light, page\]

<a id="b14-0105"></a>

AnuPpuccin, light, page.

<a id="b14-0106"></a>

&#91;image: Theme tried: Oat Latte, light, home\]

<a id="b14-0107"></a>

Oat Latte, light, home.

<a id="b14-0108"></a>

&#91;image: Theme tried: Oat Latte, light, page\]

<a id="b14-0109"></a>

Oat Latte, light, page.

<a id="b14-0110"></a>

&#91;image: Theme tried: Wasp, dark, home\]

<a id="b14-0111"></a>

Wasp, dark, home.

<a id="b14-0112"></a>

&#91;image: Theme tried: Wasp, dark, page\]

<a id="b14-0113"></a>

Wasp, dark, page.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 1. Principles › The core principles</sub>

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

<a id="b15-0107"></a>

- Plain words for hard words: a "Words" pop-up explains Database, View, Chart, Formula, Rollup and Block in everyday words.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 2. Theme › Colours</sub>

<a id="b15-0296"></a>

**Picks behind the palette** (merged into one final palette)

<a id="b15-0297"></a>

- Night paper: Hokusai indigo's warm dark paper ("I liked only Night paper").

<a id="b15-0298"></a>

- Day paper: Moonlit's light day paper ("I liked only Day paper, not the side bar").

<a id="b15-0299"></a>

- Side bar: Sunset's side bar; by day the side bar is Mist #e3e7eb.

<a id="b15-0300"></a>

- Database tab: Moonlit night and Sunset day both liked; database colours unchanged.

<a id="b15-0301"></a>

- Open-page highlight: hand-drawn ink outline by day; the old night highlight #2d3441 at night.

<a id="b15-0302"></a>

- Accent: not yellow, violet or area-only; derived from my picture references (indigo wave, moonlit blues, sunset teal-peach). The accent (blue) is for main buttons and focus only.

<a id="b15-0303"></a>

- Danger: one wine red with an icon and a word, for Delete, "Again" and problems. The Personal red is never a danger colour.

<a id="b15-0304"></a>

- Selection: quiet ink grey.

<a id="b15-0305"></a>

- Area colours (Personal, Knowledge, Projects) keep their meaning in both themes.

<a id="b15-0306"></a>

- Control edges (line-strong, 3:1 or more): day #7c818a, night #77736c.

<a id="b15-0307"></a>

- First draft of area colours (partly superseded by the final palette): Personal red #e2574c, Knowledge blue #3fa9e0, Projects purple #8a5cc9, Archive yellow #f2b632, Done green #7fb342, Due orange #f08a3c. Ink #1d1b18, paper #fbf8f1, muted #6d665b.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 2. Theme › Spacing, corners and layers</sub>

<a id="b15-0360"></a>

Radii. Decided: mixed; menus take B ("this one looks better"), everything else A (cards 20, inputs 8, sheets 24).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 2. Theme › Motion</sub>

<a id="b15-0369"></a>

Motion scale. Decided: A, one motion scale.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 2. Theme › Density</sub>

<a id="b15-0387"></a>

Compact density. Decided: A, targets stay 44; only spacing tightens.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › The frame</sub>

<a id="b15-0408"></a>

&#91;image: Reference: top bar controls, Back and Forward or Undo and Redo\]

<a id="b15-0409"></a>

Top bar controls. Decided: A, Undo and Redo at the top left, no Back and Forward. Later replaced by Undo and Redo per device (above).

<a id="b15-0416"></a>

Side list width. Decided: A, 288 ("a bit bigger, easier to tap").


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Bars</sub>

<a id="b15-0442"></a>

**Five names, used everywhere**

<a id="b15-0443"></a>

- Tool bar, Action bar, Selection bar, Hold menu, Mini circle bar (a bar folded into a small circle). ("Pickers" are now called Selection bar.)

<a id="b15-0444"></a>

- The same tool never appears in two bars; the second bar holds only what the first does not.

<a id="b15-0445"></a>

- "Every change must be applied everywhere the thing is used."

<a id="b15-0446"></a>

&#91;image: Reference: one set of names for bars\]

<a id="b15-0447"></a>

Names. Decided: A, one set of names everywhere.

<a id="b15-0448"></a>

&#91;image: Reference: does a held button show its name\]

<a id="b15-0449"></a>

Names on hold. Decided: A, hover shows the name with a pen or mouse; a held finger shows nothing for now.

<a id="b15-0468"></a>

&#91;image: Reference: tool bar height 64 or 52\]

<a id="b15-0469"></a>

Tool bar height. Decided: A, 64.

<a id="b15-0503"></a>

Circle corner. Decided: A, the right corner (the right thumb reaches it; most iPhone apps put a round button there).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › More, sheets, dialogs and menus</sub>

<a id="b15-0588"></a>

&#91;image: Reference: More first and dots last, or one control\]

<a id="b15-0589"></a>

More and the three dots. Decided: B plus an arrow, one control, last ("cleaner like this").


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Toasts and messages</sub>

<a id="b15-0631"></a>

&#91;image: Reference: toast as a pill at the bottom centre or a box at the bottom right\]

<a id="b15-0632"></a>

Toasts. Decided: a pill, but at the bottom right on every device, with ✕ and Undo.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › Sizes</sub>

<a id="b15-0651"></a>

&#91;image: Reference: tool bar height 64 or 52\]


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › What the products already have</sub>

<a id="b15-0722"></a>

A redesign only re-skins these; nothing is dropped or invented.

<a id="b15-0723"></a>

- **Vault plugin:** rail (Home, Library, Notebooks, Review, Projects, Assistant, AI, theme toggle, trash); Home dashboards (reviews per day, cards by state, streak, continue reading, projects, notebooks, open tasks, board, maps, recently changed; cockpit with today's tasks, due cards, habits); notebook front page (continue reading, review this notebook, chapters table, progress, maps and drawings, cover picture); study tabs (Dashboard, Summary, Mind map, Notes, Database, Review); review session and stats; calendar month view; Library with PDF highlights; study timer; favourites; clickable sketch maps.

<a id="b15-0724"></a>

- **Learning Notes app:** rail and phone tab bar; side bar (Today, Search, Review, Quick access, notebook tree, Tags, Templates, Saved searches); Home with arrangeable cards (Top 3, task matrix, time blocks, focus timer, routines, briefing, cards due, day record, evening review, daily highlight, streaks, heatmaps); notebook overview; database views (Table, Board, Calendar, Gallery, List); Library and reader; Review (Again, Hard, Good, Easy); search with Ctrl K; Settings v5; Journal; Templates.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 6. Approved mock-ups: what was approved and why</sub>

<a id="b15-1299"></a>

#### 6. Approved mock-ups: what was approved and why

<a id="b15-1300"></a>

Each row: what I approved, the conditions I set, and why I likely approved it: Claude's reading of the reason, written so I can correct it later. Where a "why" is wrong, edit it; the corrected reason becomes a rule. Where a later rule in Parts 1 to 3 differs (for example where Undo and Redo sit, or glow), that later rule wins most of the time; the old approvals stay as a record. When planning, or whenever I could confirm it better, ask me first.

<a id="b15-1301"></a>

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

<a id="b15-1302"></a>

**Patterns behind the approvals (Claude's reading)**

<a id="b15-1303"></a>

- I approve when every old function is kept and something gets simpler.

<a id="b15-1304"></a>

- I approve familiar models (GoodNotes, Kindle, Notion) improved with my own wishes, never copied.

<a id="b15-1305"></a>

- I approve calm: no loud previews, no repeated hints, no surprise moves.

<a id="b15-1306"></a>

- I approve control I can see and undo: live previews, glow, Undo, Reset.

<a id="b15-1307"></a>

- I reject too many changes at once (Settings v4).

<a id="b15-1308"></a>

- I approve with conditions: small fixes go into the build rather than blocking the picture.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 7. How we work › Old ideas, new touch</sub>

<a id="b15-1317"></a>

#### Old ideas, new touch

<a id="b15-1318"></a>

"Please do not lose the new feature you added. I loved them. They had a touch of Obsidian that I liked."

<a id="b15-1319"></a>

- The old app gives ideas, not a copy.

<a id="b15-1320"></a>

- When the old app and a newer design differ, which one wins is decided case by case: ask me each time it comes up.

<a id="b15-1321"></a>

- New features I liked are never lost when going back to old ideas.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 7. How we work › Which rule wins</sub>

<a id="b15-1333"></a>

#### Which rule wins

<a id="b15-1334"></a>

- The new design (Sketchbook system, its tokens and the approved pictures) wins on a clash.

<a id="b15-1335"></a>

- Where the new design is silent, the old app rules apply (principles, quality standard, UI patterns, owner decisions, the old system table).

<a id="b15-1336"></a>

- My own newer word always wins over an older document.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 7. How we work › Clash log (which side won)</sub>

<a id="b15-1337"></a>

#### Clash log (which side won)

<a id="b15-1338"></a>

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


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 7. How we work › Recording</sub>

<a id="b15-1339"></a>

#### Recording

<a id="b15-1340"></a>

- Every decision goes into the design system with its status: settled (decided and locked; build it this way), liked (I liked it, but it is not locked and may still change) or open (not decided yet; needs my answer). My feedback is kept in my own words. Never lose a pick.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › History</sub>

<a id="b15-1423"></a>

#### History

<a id="b15-1424"></a>

Looks and rules tried, then removed or replaced.

<a id="b15-1425"></a>

- **"Changed by me" markers** on customised settings: removed from principle 11.

<a id="b15-1426"></a>

- **"You can undo this."** as the big-delete dialog text: replaced by "Are you sure you want to delete this?"

<a id="b15-1427"></a>

- **Pure black in dark mode:** looked at (pure black, black papyrus, black night paper); chose two charcoals instead.

<a id="b15-1428"></a>

* **Every old look kept as a theme automatically:** replaced; an old look becomes a theme only on request, otherwise it goes to History.

<a id="b15-1429"></a>

* **Touch targets "44 px or more on iPad":** replaced by "44 pt or more", one unit everywhere, matching principle 5. On an iPad both are the same size.

<a id="b15-1430"></a>

* **Sepia theme:** removed (my own removal); only Day and Night remain, and a saved "sepia" opens as Day.

<a id="b15-1431"></a>

* **Older type scale** (replaced by the Sketchbook scale): display 40/48 700 (greetings, onboarding); title 32/40 700 (page titles); h1 24/32 650 (in-page headings); h2 20/28 600 (sections); h3 17/24 600 (card titles); body 15/24, 16/26 on the page, 400; small 13/20 500 (meta, labels); micro 11/16 600 (group labels, shortcuts).

<a id="b15-1432"></a>

* **Older radius table** (replaced by the Sketchbook radius line): inputs, menus and menu rows, small buttons 8; chips inside rows, shortcut keys 6; wells inside cards 14; sidebar, command palette 16; cards, selection bars, panels 20; sheets, dialogs, hero cards 24; buttons, chips, segmented controls pill; toast pill on one line, 14 on two.

<a id="b15-1433"></a>

* **Changed control glows once, 700 ms:** replaced by a short ink tick under the control, because Sketchbook has no glow.

<a id="b15-1434"></a>

* **App scroll bar with a 22 px gutter and arrows:** replaced by a thin pill on a track, with no arrows, for the Obsidian look.

<a id="b15-1435"></a>

* **Undo message for 6 s:** replaced by 8 s for every Undo message, with an Undo icon (more time to tap Undo; Google's Material guide allows 4 to 10 s).

<a id="b15-1436"></a>

* **Small dialogs at most 480 wide:** replaced by 420, from the app's own spec; 480 only added empty space on each side.

<a id="b15-1437"></a>

* **Two layer lists:** replaced by one numbered list with the pop menu above the dialog. Old Part 2 list: base 0, sticky 10, rail 20, menu 30, modal 40, status bar 50, pills 55, toast 60 (menu below dialog). Old Part 3 list: tab bar, floating bar, drawers, sheet, dialog, pop menu, toast.

<a id="b15-1438"></a>

* **Small dialogs, "You can undo this.":** the destructive-action line said a delete shows in danger red with "You can undo this." Replaced by the one wording everywhere, "Are you sure you want to delete \[name\]?"

<a id="b15-1439"></a>

- **Sepia in the screen check:** "Every screen is checked in Day, Night and Sepia" became Day and Night, because Sepia was removed from the theme.

<a id="b15-1440"></a>

* **One Undo and Redo pair at the top left, hidden by a setting on the PC:** replaced by Undo and Redo per device (iPhone and iPad the same; the PC uses keys only). The brief "Redo beside Undo on the iPhone" change and the split "Undo on the iPhone tool row, Redo in ⋯" are replaced too.

<a id="b15-1441"></a>

* **Top bar order with Undo and Redo** ("side bar toggle, panel toggle, Undo and Redo (no Back or Forward), breadcrumbs, …"): Undo and Redo taken out of the top bar order, to match Undo and Redo per device.

<a id="b15-1442"></a>

* **Search result "glows when opened":** replaced by a short hand-drawn ink outline that fades after about a second; glow only on themes where it fits. Also offered: no mark at all, and glow everywhere.

<a id="b15-1443"></a>

* **Undo and Redo both on the tool bar on the iPhone:** replaced by Undo on the iPhone tool row and Redo in ⋯, which can be added to the row with Customise bar…. The iPad keeps both on the tool bar.

<a id="b15-1444"></a>

* **Pinned Action bar with nothing selected shows only ⋯ and ✕ (✕ unpins and hides it):** replaced: the pinned bar stays open, and a separate » button folds it into a small circle (a tap opens it again). Also replaced: "Pinned, it folds into a round pin button when nothing is selected", because the pin and the fold are separate buttons.

<a id="b15-1445"></a>

* **Small dialogs with corner radius 24 (from the app spec):** replaced by 20, the same as cards, to match the theme's radius scale (card and dialog 20, sheet 24).

<a id="b15-1446"></a>

* **Folded circle "with the pen icon":** replaced by the Mini circle bar showing the icon of the active tool (the pen at first).

<a id="b15-1447"></a>

- **"Changed by me" on the customisation screen:** a dot on changed rows; tap it for the default and Reset; a page lists every change. Removed, to match principle 11.

<a id="b15-1448"></a>

* Text lines "at most 72 characters wide": replaced by "about 72 characters by default", changing automatically with text size and other reading settings.

<a id="b15-1449"></a>

- Overflow "never a sideways scroll": replaced by "prefer a layout with no sideways scroll; use one only when it is really needed".

<a id="b15-1450"></a>

* Sketchbook rule 8, "No clouds, no glow, no neon, no AI gloss": replaced by "clouds yes; glow, neon and gloss only where the theme fits" (clouds allowed, glow only where the theme fits such as the galaxy graph at night, never neon, no AI gloss anywhere).

<a id="b15-1451"></a>

* Mind map, "Never clouds": replaced by "Clouds are not the default, but there is no rule against them: add them whenever they make a map more interactive and appealing."

<a id="b15-1452"></a>

* Mind map recipe, "Paper background; a dark export for Night": replaced by "Drawings follow the theme" (Part 2, Colours).

<a id="b15-1453"></a>

* Part 2, Colours, "Sketch drawings stay cream at night. In Night, a sketch drawing keeps its cream paper, like a sheet on a dark desk; no separate dark export unless I ask.": replaced by "Drawings follow the theme": cream by day, the Night theme's colours at night, for every drawing.

<a id="b15-1454"></a>

* Part 4, "Where every other picture lives" (a table of picture folders with full paths): folded into one line, "Where pictures live"; the full table stays in Version 1.

<a id="b15-1455"></a>

* Journey path drafts turned down: a thin single line with stops crowding together; stops sitting on top of the road with a filled glow over it; small, off-centre icons; pale grey detail text; a name and note in the same colour; soft, blurry crayon swipes behind notes; a left-leaning heading; notes touching the faded road; a road with broken, hatched edges and pencil ticks; green rings for done stops; rough home-drawn icons; a white strip down the middle of the road; an unneeded cloud at the top.

<a id="b15-1456"></a>

* Part 2, "Drawings follow the theme": "cream paper and dark ink by day" and "Never a cream day sheet on the Night screen" replaced by "a light paper (the AI's choice from the paper references)" and "Never a light day sheet"; the exact paper is now the AI's choice (cool grey, sketchbook cream, Database warm papers all kept as references).

<a id="b15-1457"></a>

* Part 2, Final palette, Night column (warm brown): paper #1f1c19, card #2a2622, side bar #181614, lines #3b352e. Replaced by charcoal, chosen side by side on the night journey drawing: paper #1E1E1E, card #252525, side bar #2A2A2A (a little lighter, as Part 1 says), lines #3A3A3A.

<a id="b15-1458"></a>

* Part 4, More visual rules, "Highlight meanings (sample, not approved yet)": approved; "not approved yet" removed.

<a id="b15-1459"></a>

- "Where the old app and Obsidian differ, the Obsidian touch wins": replaced by "which one wins is decided case by case, when it comes up".

<a id="b15-1460"></a>

* Changed control marked by a short ink tick under it (and before that, a one-time glow): replaced by nothing extra; the control's own change (a switch flipping, a new value) is the proof. Also tried: a "✓ Saved" beside it and a warm paper wash; both turned down as too much.

<a id="b15-1461"></a>

- "Scrolling and drawing stay smooth (60 fps)": replaced by up to 120 frames per second where the screen supports it, otherwise 60.

<a id="b15-1462"></a>

* Switch knob slides in 280 ms: replaced by about 380 ms, Apple-smooth, with a small stretch while pressed and a soft click, because 280 ms felt too instant.

<a id="b15-1463"></a>

- Drop landing "settles calmly, with no snap or jump" (no squeeze), and a bigger squash with a spring-back (about 360 ms): both replaced by a gentle glide plus a small, soft squeeze as it lands (about 300 ms).

<a id="b15-1464"></a>

* Text box lifts slightly (scale 1.02) when grabbed: replaced by the same satisfying drop feel as cards, with a smaller lift of 1.05.

<a id="b15-1465"></a>

- Drops on fixed timings (a glide of about 280 to 460 ms, then a separate squeeze of 300 to 520 ms) and an ink ripple on landing: replaced by real springs that keep the finger's speed, in one continuous motion, with a squeeze that matches the arrival speed and no ripple, because fixed timings never felt fully smooth. Lists with only a drop line: now both a drop line and a see-through copy.

<a id="b15-1466"></a>

* Part 7, Recording, old wording: "Every decision goes into the design system with its date and status (settled, liked or open)." Replaced: status only, with what each status means; no dates, to match Version 2's rule.

<a id="b15-1467"></a>

- Part 8, Sources and audit, old wording: Version 1's audit table named each source by its folder path, and its heading and notes carried dates (audit, chat sweep and picture sort, all 7 Dec 2026; the design system file, 28 to 29 Nov). Replaced: sources named in plain words, no paths or dates, to match Version 2's rule. The old paths, in table order: C:\\claude\\obsidian\\docs\\design; C:\\claude\\obsidian\\docs\\DECISIONS.md; C:\\claude\\obsidian\\docs\\owner; C:\\claude\\obsidian\\docs\\design\\validation; C:\\claude\\obsidian\\docs\\design\\app-audit; C:\\claude\\obsidian\\docs\\design\\research\_notes and theme research; C:\\claude\\obsidian\\docs\\design-refs; Downloads\\Priyanshu Test (the vault); Downloads\\learning-notes\\docs\\design; Downloads\\learning-notes\\docs\\plans; Downloads\\learning-notes\\docs\\features. Old file names: DESIGN-SYSTEM.md, round4.html and the Round 4 pick files, CLAUDE.md, design CSS. Picture folders: learning-notes/screenshots, docs/reviews (live-r1 to r7), \*-build-shots, e2e, docs/design/frames, learning-notes/docs/mockups.

<a id="b15-1468"></a>

- Version 1's old handoff, "Learning Notes design is complete": its list of sources read and not yet read, and its prompt asking the next AI to sweep the vault and my other projects. Done: that sweep is the audit in Part 8, and the sources it listed as not yet read are all in the table.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › History › Past looks kept for reference</sub>

<a id="b15-1469"></a>

#### Past looks kept for reference

<a id="b15-1470"></a>

Looks I used before and moved out of the rulebook. Kept here so nothing is lost; any of them can come back later as a theme, on request.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › History › Past looks kept for reference › Violet and glass (View A, Learning Notes app)</sub>

<a id="b15-1471"></a>

#### Violet and glass (View A, Learning Notes app)

<a id="b15-1472"></a>

**Decided:** Sketchbook (View B) is the theme. "View A I used in the past; there are many things I liked in it too. But the purple and glass theme I did not like in comparison to the sketch one." Only the violet and glass parts moved here; View A's other rules (fonts, icons, spacing and corners, motion, component looks, density, 44 pt targets) stay in the rulebook as shared rules.

<a id="b15-1473"></a>

&#91;image: Reference: View A violet and glass next to View B Sketchbook\]

<a id="b15-1474"></a>

The comparison that led to the decision.

<a id="b15-1475"></a>

**Colour (violet)**

<a id="b15-1476"></a>

- **Accent:** violet, only for main buttons, selection and focus. Light #6941E0, dark #A08CFF, sepia #5F37D4.

<a id="b15-1477"></a>

- **Neutrals:** a faint violet tint (hue about 285) so the whole palette reads as one. Written as oklch with hex fallbacks.

<a id="b15-1478"></a>

- **Background wash:** a soft violet-to-blue gradient behind the frame, fixed, never scrolling; plain under reduced transparency.

<a id="b15-1479"></a>

- **Meaning colours:** green for good and saved; amber for "hard" and "due soon"; red for Delete and the Review's "Again"; orange for copy selection. Soft fills = the colour at 10 % (light) or 16 % (dark).

<a id="b15-1480"></a>

- **Themes:** Day, Night and Sepia; Day the default for everyone. Text selection a soft purple fill with round handles.

<a id="b15-1481"></a>

- **Charts:** six colours, chart 1 the accent; heatmaps in five shades of the accent.

<a id="b15-1482"></a>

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

<a id="b15-1483"></a>

&#91;image: Reference: default theme, follow the device or Night\]

<a id="b15-1484"></a>

Default theme. Decided then: Day for everyone, Night set on my own devices.

<a id="b15-1485"></a>

&#91;image: Reference: is Again in Review red, or only Delete\]

<a id="b15-1486"></a>

Red. Decided then: B, red for Delete and for the Review's "Again".

<a id="b15-1487"></a>

**Glass and depth**

<a id="b15-1488"></a>

- **Two glasses:** frame glass (bars, sidebar, menus): 72 % light / 70 % dark fill, blur 16 bars, 20 sidebar, 24 menus. Card glass (cards, selection bars, panels): 88 to 92 % fill, blur 28, with a 1 px top highlight.

<a id="b15-1489"></a>

- **Rules:** at most three blurred things on screen; blur never animates; the page is always solid; a "Reduce glass" switch (Automatic / Solid), switching itself when the device slows down.

<a id="b15-1490"></a>

- **Glass in other rules:** glass only on the frame, never on the content; menus in frame glass; toasts solid, never glass.

<a id="b15-1491"></a>

- **Depth:** level 0 the page; level 1 cards and tiles; level 2 menus and floating sidebar; level 3 dialogs and the command palette.

<a id="b15-1492"></a>

- **Liked style at the time:** glassmorphism (frosted, translucent, layered).

<a id="b15-1493"></a>

&#91;image: Reference: two glasses, frame and card, or one glass\]

<a id="b15-1494"></a>

Glass. Decided then: A, two glasses on purpose.

<a id="b15-1495"></a>

**Mixing Sketchbook with glass (tried, not chosen)**

<a id="b15-1496"></a>

&#91;image: Reference: Mix 1, glass frame and sketchbook page\]

<a id="b15-1497"></a>

Mix 1: glass frame, sketchbook page.

<a id="b15-1498"></a>

&#91;image: Reference: Mix 2, solid paper frame, glass only on floating bars\]

<a id="b15-1499"></a>

Mix 2: solid paper frame, glass only on floating bars. Decision: no glass at all; Sketchbook only.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › History › Past looks kept for reference › Other looks tried and set aside</sub>

<a id="b15-1500"></a>

#### Other looks tried and set aside

<a id="b15-1501"></a>

- **Three switchable themes (first draft):** A, watercolour sketchbook (cream paper, black ink, watercolour strokes behind titles); B, coloured-pencil workshop (pencil-texture paper, bold marker, clouds and journey roads); C, night studio (dark, glass cards over a faint painted graph). Night studio was rejected; the Sketchbook look carried on.

<a id="b15-1502"></a>

- **Glass dashboards:** a Power BI style look with dark glass tiles and soft gradients for Home and trackers (liked at the time). Replaced by clean, calm dashboards on paper.

<a id="b15-1503"></a>

- **Wasp yellow accent** and the **violet accent** were both dropped for a blue accent taken from my picture references.

<a id="b15-1504"></a>

- **Sepia theme:** removed by me; only Day and Night remain (also listed above).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › History › Past looks kept for reference › Early sketch palette for drawings (replaced)</sub>

<a id="b15-1505"></a>

#### Early sketch palette for drawings (replaced)

<a id="b15-1506"></a>

The first Excalidraw sketch kit used cream paper #fdf6e3 and ink #1e1e1e, with accents orange #e8590c, green #2f9e44, blue #1971c2 and an amber highlight #f08c00; the app's violet only as an accent, and red kept for danger. Replaced by the final palette. It came from the plugin's UI/UX designer skill.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › History › Past looks kept for reference › Obsidian base themes I tried (set aside)</sub>

<a id="b15-1507"></a>

#### Obsidian base themes I tried (set aside)

<a id="b15-1508"></a>

Liked at first: Wasp (yellow), AnuPpuccin (picture banners), Oat Latte (warm paper); later none of them as a base.

<a id="b15-1509"></a>

&#91;image: Theme tried: AnuPpuccin, dark, home\]

<a id="b15-1510"></a>

AnuPpuccin, dark, home.

<a id="b15-1511"></a>

&#91;image: Theme tried: AnuPpuccin, dark, page\]

<a id="b15-1512"></a>

AnuPpuccin, dark, page.

<a id="b15-1513"></a>

&#91;image: Theme tried: AnuPpuccin, light, home\]

<a id="b15-1514"></a>

AnuPpuccin, light, home.

<a id="b15-1515"></a>

&#91;image: Theme tried: AnuPpuccin, light, page\]

<a id="b15-1516"></a>

AnuPpuccin, light, page.

<a id="b15-1517"></a>

&#91;image: Theme tried: Oat Latte, light, home\]

<a id="b15-1518"></a>

Oat Latte, light, home.

<a id="b15-1519"></a>

&#91;image: Theme tried: Oat Latte, light, page\]

<a id="b15-1520"></a>

Oat Latte, light, page.

<a id="b15-1521"></a>

&#91;image: Theme tried: Wasp, dark, home\]

<a id="b15-1522"></a>

Wasp, dark, home.

<a id="b15-1523"></a>

&#91;image: Theme tried: Wasp, dark, page\]

<a id="b15-1524"></a>

Wasp, dark, page.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › App behaviour notes</sub>

<a id="b15-1566"></a>

#### App behaviour notes
