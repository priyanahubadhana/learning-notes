# S06 · Handoffs between chats, folders and people

> **Matt's /handoff:** Compact the current conversation into a handoff document for another agent to pick up.  
> Skill file: [.claude/skills/handoff/SKILL.md](../../.claude/skills/handoff/SKILL.md) · his guide: [handoff.md](../tools/matt-pocock-skills/docs/productivity/handoff.md)

> **Matt's /claude-handoff:** Hand the current conversation off to a fresh background agent that picks up the work immediately.  
> Skill file: [.claude/skills/claude-handoff/SKILL.md](../../.claude/skills/claude-handoff/SKILL.md)


## How our workflow fits here

- **Fit:** V3 status updates (hourly check-in, full status, Needs you) are the handoff to the owner.
- **Plain:** short postcards while work runs, a full letter at the end.

<sub>Note from ticket T1.</sub>

- **Fit:** "Nothing lost" is our handoff rule: six-part handoff at chat end, save decisions in batches, check limits first.
- **Plain:** Leave a note for the next shift before you go home.
- **Clash:** [04-0040](S06-handoff.md#b04-0040) V3 says handoffs live in Claude Docs / Matt's /handoff says "Save to the temporary directory ... not the current workspace" → the combined workflow follows V3; owner decides.

<sub>Note from ticket T2.</sub>

- **Fit:** At each stop, Claude writes what is done, what is next, open questions and a start prompt. The next chat reads them.
- **Plain:** Like a note left on the fridge for whoever cooks next.
- **Clash:** [14-0114](S06-handoff.md#b14-0114) V3 keeps the handoff inside the design doc / Matt's /handoff says "Save to the temporary directory of the user's OS" → the combined workflow follows V3; owner decides.

<sub>Note from ticket T5.</sub>

- **Fit:** The V2 handoff block lists what is done, what is next, the working rules for the doc and the start prompt for the next chat. It is the V2 record of a handoff.
- **Plain:** The note that told the next chat where to continue.

<sub>Note from ticket T8.</sub>

## Our workflow, word for word (V3) · 83 blocks


<sub>From V3: Principles › Management › Nothing lost</sub>

<a id="b04-0036"></a>

#### Nothing lost

<a id="b04-0037"></a>

Decisions must outlive the chat they were made in.

<a id="b04-0038"></a>

- **When to save:** decisions go straight into their real home: the workflow doc (Claude Docs) and its Notion copy. They are written in one batch once a whole group is decided and you have approved its changes. If the chat nears its limit before a group is done, Claude asks first and you decide then. The handoff is only a backup.

<a id="b04-0039"></a>

- **Where to look:** to find a past decision or lesson, look in this order: the latest handoff, then the workflow doc, then the Lessons database in Notion. Then say plainly where it was found, or that it was not found. The Notion copy of the workflow doc is not searched separately.

<a id="b04-0040"></a>

- **Handoff at the end of every chat:** six short parts: where things stand, what was decided, what is still open, what comes next, what was tried and failed, and what must not change. Handoffs live in Claude Docs, one doc each, not in Notion.

<a id="b04-0041"></a>

- **Watch the limit:** near the chat limit (150,000 tokens) or the usage limit, Claude checks how much room is left, stops, and asks you before writing the batch and the handoff. If you are not there, Claude decides on its own and saves.

<a id="b04-0042"></a>

**Added 8 Dec, when changes are written:** the design tabs take one small piece at a time, with its picture, after my yes. The other tabs take one batch per group, after my yes. If I do not follow something, I ask, and Claude explains it or slows down to one piece at a time.

<a id="b04-0043"></a>

Used in: every chat, in every phase.


<sub>From V3: Design › 7. History and sources › 7. Sources and audit › Handoff for the next chat</sub>

<a id="b14-0114"></a>

#### Handoff for the next chat

<a id="b14-0115"></a>

Stopped on 8 Dec 2026, with every part of Version 1 built into Version 2: Parts 1 to 8, History (with Version 1's History tab as "Past looks kept for reference") and App behaviour notes. Parts 1 to 3 were audited word by word against Version 1, and the whole doc was checked once for order, leftover dates, file paths and round names (none in the rulebook). Version 2 is built from Design Testing Version 1 (https://claude.ai/artifact/RzXLrZXTDh5EyB2ivXVuSV), which must not be changed any more.

<a id="b14-0116"></a>

9 Dec 2026: crop restored on 3 close-ups in 3. App screens; new fold arrow picture (sideways, bigger) added under Action bar, with a note under the old step 2 picture; Design tab pointer now names the original rulebook as a record only; heading numbers in tabs 5 to 7 now match the tab names.

<a id="b14-0117"></a>

9 Dec 2026, item 2: 9 new ticks in the design checklist (now 26), the reason under the "Day and Night" tick, the "Universal decisions" note and the "Toast rule" under the Clash log, and the Toyota pointer in Brands.

<a id="b14-0131"></a>

**Done (in this doc)**

<a id="b14-0132"></a>

- Part 1, headings 1 to 4: North star and feeling; The core principles (12); Simple, but nothing lost; The Sketchbook way.

<a id="b14-0133"></a>

- Part 1, heading 5: "What to avoid", "Instead", the quality bar and the finish line (touch targets settled as 44 pt). Heading 6: Real, meaningful content, with the project cards picture. Heading 7: Inspiration and references, in full (likes, rejections, style references, artists, vaults, Student Notebook, how references are used, top ten app lessons).

<a id="b14-0134"></a>

- Part 7: Same product, new look; Old ideas, new touch. Goal at the top of the doc. Part 2, Theme, in full with its ten pictures (Sepia settled: removed).

<a id="b14-0135"></a>

- Part 1: "One owner, one design" under Simple, but nothing lost (split by who the build is for).

<a id="b14-0136"></a>

- Part 3, heading 1: The frame (side rail, top bar, side bar and panel, Cupertino side bar look, side bar references A, B and C, final side bar, scrolling), with 9 pictures. Version 1 lines merged in: Undo and Redo setting on the PC, upright iPad side bar, Cupertino side bar. Heading 2: Bars (names, tool bar, editing and layouts, while writing, Action bar, Hold menu, Selection bars, floating bars, GoodNotes references), with 9 pictures; merged in the detailed tool and menu lines and my mock-up comments about bars. Heading 3: More, sheets, dialogs and menus (closing rules, More, More sheet, Page sheet, small dialogs, pop menus, "/" list), with 7 pictures. Heading 4: Toasts and messages, with 1 picture (Undo message settled as 8 s; 6 s is in History). Part 1: principle 13, closing the same way everywhere, gathered from every close rule in Version 1. Small dialogs settled as 420 (Part 2 updated; 480 in History). Bars gained "Moving, docking and pinning a bar" and "Customise bar…", from the Learning Notes app's own specs (drag-and-dock, bar place, bar shell, customiser) and 4 app screenshots. Bars also gained "Folding into a circle (iPhone)" from the Obsidian vault, with 5 pictures, and a table of which bar topics are confirmed for the Obsidian plugin. Settled: the Learning Notes app and the Obsidian plugin share one set of tool bar rules, the circle fold included. Heading 5: Sizes (table, breakpoints, layers), with 3 pictures repeated from earlier headings; small dialog 420 added to the table. Heading 6: Customising, one pattern everywhere, with 3 pictures (2 copied from Version 1). Heading 7: Touch, layers and cards (4 new lines; 3 already under The frame, Bars, Toasts). Heading 8: Devices and Obsidian. Heading 9: Tools and menus (only the lines not already under Bars and More: icons, writing menus, search, device modes, help, shortcuts, databases and calendar, inspiration-app patterns). Headings 10 to 12: Screen feedback; My words by area; What the products already have. Headings 13 to 15: The customisation screen; Tabs; Screen looks and patterns, with 7 screen-reference pictures (6 copied from Version 1). Headings 16 to 23: Comments; Boards; Overview and control pages; Screens in detail; Boxes, notes and small details; From my mock-up comments; From my chats; My own note-making style. Lines already in Version 2 were not repeated. "How design briefs are shown to me" went to Part 7; the Sepia screen check went to History. Headings 24 and 25: Screen pictures (23 pictures) and More screen pictures I loved (33 pictures; the section now holds 32, checked 9 Dec against Version 1); 43 copied from Version 1, 13 reused. Settled: Undo and Redo per device, iPad both on the tool bar, iPhone Undo on the tool row and Redo in ⋯ (can be added), the PC keys only (old rule in History). Settled: "Changed by me" moved to History; Liked is one page property, and folders are where a page lives ("Move to…" like a file manager). "Maps one click away" added under Screens in detail. Part 3 is finished.

<a id="b14-0137"></a>

- History: four entries. Picture audit of Parts 1 to 3: all 95 pictures found, none missing. Word-by-word audit of Part 1: nothing lost; settled line width (about 72 by default), sideways scroll (only when needed), clouds and glow, old app versus Obsidian (case by case, ask me), changed control shows nothing extra, 120 fps; old wording in History.

<a id="b14-0138"></a>

- Motion settled while auditing Part 2: changed controls show nothing extra; the "Satisfying motion" rule under Part 2, Motion (real springs, one feel adjusted for size, soft paper and wood sounds, blue accent landing spots, lists with drop line and see-through copy, card decks, bars and pin). Approved demo: "Satisfying motion demo" (https://claude.ai/artifact/Qhcp7ERoLJ4fbfo9CXzeZd). Principle 8, text boxes, lists and the switch were updated to match; every old version is in History.

<a id="b14-0139"></a>

- Part 3 audit, headings 1 to 4 (The frame; Bars; More, sheets, dialogs and menus; Toasts and messages): nothing lost. Settled: Undo and Redo out of the top bar order; search result gets a fading ink outline, no glow; iPad Undo and Redo first on the tool bar, iPhone Undo on the row and Redo in ⋯ (can be added); the Action bar's pin only keeps it in place and a separate » folds it into the Mini circle bar (tap to open, hold to move); the Mini circle bar is the fifth bar name, shows the active tool's icon, starts with one tool and has the same customising as the tool bar; 3 close-ups cut from reference pictures beside the Action bar rule; small dialogs corner 20. Every old version is in History.

<a id="b14-0140"></a>

- Part 3 audit, heading 5 (Sizes): nothing lost. Filled in the table: floating bar 760 at most, command palette 640, phone screen 390 or wider. Settled: one numbered layer list in Part 2 and Part 3, pop menu above dialog; the page behind a dialog is dimmed and locked, and a tap outside a menu closes only the menu. Added a drawing of a menu inside a dialog and 2 screen pictures beside the layer rule. The two old lists are in History.

<a id="b14-0141"></a>

- Part 3 audit, headings 6 to 8 (Customising: one pattern everywhere; Touch, layers and cards; Devices and Obsidian): nothing lost. Filled in: on the iPhone in Obsidian our tool bar folds into the Mini circle bar while Obsidian's own parts stay, with the fold picture beside the rule.

<a id="b14-0142"></a>

- Part 3 audit, headings 9 to 25: nothing lost; source file names left out on purpose; all 55 screen pictures and their notes are there. Settled: one delete wording everywhere, "Are you sure you want to delete \[name\]?" in danger red (old Small dialogs line in History). Part 3 audit is finished.

<a id="b14-0143"></a>

* Part 4, headings 1 and 2: How the AI picks a diagram; The seven diagram types, with Reference pictures by type (6 pictures copied from Version 1). "Pickers like Round 4" written as "pickers that show options side by side" (no round names in Version 2). Headings 3 to 5: Flowchart: style choices (Version 1's table); Mind map (with My words; 3 pictures, 1 reused); Galaxy graph (with The full direction; 6 pictures). The mind map's app behaviour went to App behaviour notes. Settled: clouds on mind maps are not the default but not forbidden, added whenever they make a map more interactive and appealing (old line in History). Headings 6 and 7: Banners and illustrations (2 pictures, 1 reused); Illustration style: coloured pencil storybook (1 picture). Headings 8 and 9: Summary page; Diagram and page taste, each pick with its gallery picture (10 pictures, 3 reused); Y11's "overall only average" added from the gallery note. Heading 10: My visual principle (with Look per page kind and Drawings). Version 1's "How the drawings are built" was split, nothing lost: the mind map sizes went under Mind map, the hand-made feel and clean-look layout under My visual principle, and the tools, sources and risks to App behaviour notes. Settled: every drawing follows the theme, cream by day and the Night theme's colours at night (Part 2 rule replaced; old wording in History). Headings 11 and 12: Charts and project visuals; More visual rules. Placed by topic: "The galaxy as built" under Galaxy graph, "Moving banners" under Banners; the mood-pictures line waits for Reference pictures, all in one place, to sit beside those pictures. Heading 13: Reference pictures, all in one place, pictures 21 to 43 (22 pictures: 19 copied, 3 reused; Version 1 has no picture 40), with the mood-pictures line on top. File paths left out on purpose. Then My gallery pictures Y1 to Y21 under the same heading, all 21 (11 copied, 10 reused); "Claude's description" written as "it shows". Settled: the picture index folded into one line, "Where pictures live" (old table noted in History). Heading 14: Design notes from my other projects (chat names and dates left out). Settled: highlight meanings approved (purple heading, blue key term, pink limit, green rule), plus yellow for key lines (about one or two per page recommended, more when needed). Settled: the journey path tells a story of growth (done, current, ahead), with my app-building journey as the example; its look is recorded under "How the journey path looks" (smooth inked road, blue wash, gold dashed centre line, gold done stops, thin-line icons), and the turned-down drafts are in History. Part 4 is finished; Version 1's "Version 1: baseline" test diagram goes to Part 5. Next: Part 5 (Versions).

<a id="b14-0144"></a>

* Settled while building Part 4, each written in with old wording in History: drawings follow the theme (cream paper by day, Night colours at night); Night paper is charcoal everywhere (Part 2 palette Night column now #1E1E1E paper, #252525 card, #2A2A2A side bar, #3A3A3A lines); detail text colour #2B3445 by day and #DDD6C8 at night; highlight colours approved, plus yellow for key lines (about one or two per page, not a hard limit); the journey path rule and its full look (smooth inked road, gold dashed centre line, gold done stops, two colours per stop, crisp marker notes, centred heading, large centred icons, text never over the drawing, day and night).

<a id="b14-0145"></a>

* Part 5, first piece: How the version test works; How we got here; Version 1: baseline, no diagram skill (diagram picture copied from Version 1; file name left out); Next versions. "You" written as "me". Working rules: rules 1, 3 and 4 stay in Part 5, marked as only for this version test; rule 2 (explain, show the picture, add after my yes) went to Part 7 as "Adding new work to the doc". The rest of Version 1's Part 5 is written into Part 7 after "Adding new work to the doc": How we decide; Pages made for me; Which rule wins; Clash log (dates left out); Recording; Checklist (as tick boxes); How design work is done; Finding my taste; Making and checking pictures; Building the look into a product; Tools and cost; Research behind the method (with the extra taste research merged in, source path left out). "How to use this in another app" became one line in Part 2, How the theme travels (the never-hard-code line was already there). "Sources added" waits for Part 8. Settled: Recording keeps status only (settled, liked, open, each explained), no dates; old wording in History. Part 5 is finished.

<a id="b14-0146"></a>

* Part 6, Approved mock-ups: the full table of 22 mock-ups and the patterns behind the approvals, with dates and the source file left out. Added one line on top: where a later rule in Parts 1 to 3 differs (Undo and Redo place, glow), the later rule wins most of the time, and Claude asks me first when planning or when I could confirm better (settled). Version 1's "Tool bar settings rows" had lost its "why" (a broken cell); my own reason was written in (Beginner builds up to Professional in apps for others; my own builds start in Professional), and compared with what Version 2 already said (Part 1 principle 2, Beginner and Professional, One owner, one design; Part 3 first launch and Show all settings): it all matched, so only two missing details were added in Part 1: the Beginner tool bar example (3 of 10 tools, "+" and edit) and Professional by default in my own builds. Version 1's note on which approval sections were read waits for Part 8. Part 6 is finished; next are Part 8 (Sources and audit) and the History tab.

<a id="b14-0147"></a>

* Part 8, Sources and audit: the table of every source checked (18 rows) and the picture folders table (10 groups), with the not-covered and left-out-on-purpose lines. Settled: sources named in plain words, no folder paths or dates (the paths, file names and dates are in History). Merged in: the design system and picker files from Version 1's Part 5 "Sources added", and which owner-decision sections were read for Part 6. Version 1's old handoff noted in History (its sweep is this audit). Part 8 is finished; next is the History tab.

<a id="b14-0148"></a>

* History tab: Version 1's History tab written in under History as "Past looks kept for reference": Violet and glass (the decision in my words, colour list, token table, glass and depth, mixing Sketchbook with glass), Other looks tried and set aside, Early sketch palette for drawings, Obsidian base themes I tried, with all 14 pictures copied from Version 1. Dates and file paths left out; "44 px targets" written as 44 pt to match principle 5. The "Obsidian base themes liked at first" line was merged into its own heading. Every part of Version 1 is now in Version 2. Next: suggest the list of skills.

<a id="b14-0149"></a>

* Final organisation audit: Parts 1 to 8, History, Handoff and App behaviour notes are in order; no dates, file paths or round names left in the rulebook (only in History and this Handoff, on purpose). Settled: Part 7's 16 bold topic lines became headings, and the three research groups became sub-headings, so Part 7 matches the other Parts. Same words.

<a id="b14-0150"></a>

**Next, in order**

<a id="b14-0151"></a>

1. Word-by-word audit, one Part at a time: Part 1 is done; Part 2 is checked (nothing lost; line width matched to Part 1; the satisfying spring motion rule written under Motion, with landing spots in the theme's accent colour). Part 2 is finished (spacing: 48 normal top, 64 and 80 only when needed; "plus small tweaks per task" restored). Next: Part 3, heading by heading. Heading 1 (The frame) is checked: nothing lost; Undo and Redo taken out of the top bar order. The search result now gets a fading ink outline instead of a glow. Heading 2 (Bars) is checked: nothing lost; iPhone Undo on the row and Redo in ⋯ (can be added); the Action bar's pin and » fold are separate buttons; hold the circle to move it, tap to open; Undo and Redo first on the tool bar. Headings 3 and 4 (More, sheets, dialogs and menus; Toasts and messages) are checked: nothing lost; small dialogs settled as corner 20. Heading 5 (Sizes) is checked: nothing lost; one layer list. Headings 6 to 8 (Customising; Touch, layers and cards; Devices and Obsidian) are checked: nothing lost. Heading 9 (Tools and menus) is checked: nothing lost; every Version 1 line is under Tools and menus, Bars, More, or Part 2 (Icons, Principles). Headings 10 to 12 (Screen feedback; My words by area; What the products already have) are checked: nothing lost. Headings 13 to 23 are checked: nothing lost (source file names left out on purpose). Settled: one delete wording everywhere, "Are you sure you want to delete \[name\]?" in danger red. Headings 24 and 25 (the screen pictures) are checked: all 55 pictures and their notes are there. Part 3 audit is finished. Next: Part 4 (Visuals), then Parts 5 to 8. Each line of Version 1 is checked against Version 2; every difference is asked about one by one.

<a id="b14-0152"></a>

2. Every part of Version 1 is built into Version 2, the History tab included (see Done). Word-by-word audit of Parts 4 to 8 is done: nothing lost; every Part 4 picture (61) and the Part 5 diagram are there. Filled in: Part 5 heading back to "How the context became the diagram" (Version 1's word); the research note line "(Read from the takeaways of three research notes: AI design tooling, design-system practice, taste elicitation.)" at the end of Research behind the method; Part 7's opening line back to its full list; "with very long lines cut short" in Part 8's owner-decisions row. Two empty "to come" placeholders for Parts 7 and 8 were removed. I confirmed the audit is complete. A full Word copy with every picture at full size is in my Google Drive folder on the PC (My Drive, "Design Rulebook Version 2.docx"), checked part by part against this doc; a copy of the Word file is also saved inside this doc (kept on purpose). Next: plan the skills fresh, one question at a time. Earlier skill planning was dropped.

<a id="b14-0153"></a>

**Open questions for me**

<a id="b14-0154"></a>

None right now.

<a id="b14-0155"></a>

**Prompt to start the next chat**

<a id="b14-0156"></a>

> Continue my Design Rulebook Version 2 (https://claude.ai/artifact/HZhWJg57UkqbGy3bcsh3mo). Read the "Handoff for the next chat" section at the end of it first and follow its rules. Do not change Version 1. The word-by-word audit is complete and approved; only the skills are left. Plan the skills fresh, one question at a time, with options explained and a recommendation.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Handoff for the next chat</sub>

<a id="b15-1525"></a>

#### Handoff for the next chat

<a id="b15-1526"></a>

Stopped on 8 Dec 2026, with every part of Version 1 built into Version 2: Parts 1 to 8, History (with Version 1's History tab as "Past looks kept for reference") and App behaviour notes. Parts 1 to 3 were audited word by word against Version 1, and the whole doc was checked once for order, leftover dates, file paths and round names (none in the rulebook). Version 2 is built from Design Testing Version 1 (https://claude.ai/artifact/RzXLrZXTDh5EyB2ivXVuSV), which must not be changed any more.

<a id="b15-1527"></a>

**How we work on this doc**

<a id="b15-1528"></a>

- Nothing from Version 1 may be lost; it is only reorganised. Every rule, my own words in quotes, and every picture that fits.

<a id="b15-1529"></a>

- No dates, source file names or "decided on" notes in Version 2.

<a id="b15-1530"></a>

- Every picture goes right beside the rule it belongs to, even if a picture appears more than once. Copy pictures from Version 1 into this doc as each piece is written.

<a id="b15-1531"></a>

- Go one small piece at a time: read it to me in full, in simple words, wait for my yes, then write it in.

  Each piece is now written straight into the doc with its pictures, and I review it here. Anything I turn down is taken out and logged in History.

<a id="b15-1533"></a>

- Removed or replaced items go to History, never just deleted.

<a id="b15-1534"></a>

- Process rules (how we decide and work) go to Part 7, not Principles.

<a id="b15-1536"></a>

- Always go part by part, one heading at a time, so nothing gets cluttered.

<a id="b15-1537"></a>

- How the app works (not how it looks) goes to App behaviour notes at the end, not into the rulebook.

<a id="b15-1538"></a>

- A gap that only needs a missing line (the picture or app already shows the answer) is written straight in and reported to me; ask only about real choices.

<a id="b15-1539"></a>

- To show an icon or idea, cut a close-up from a reference picture already in the doc (crop it) and put it beside the rule; the full picture stays where it is.

<a id="b15-1540"></a>

**Done (in this doc)**

<a id="b15-1541"></a>

- Part 1, headings 1 to 4: North star and feeling; The core principles (12); Simple, but nothing lost; The Sketchbook way.

<a id="b15-1542"></a>

- Part 1, heading 5: "What to avoid", "Instead", the quality bar and the finish line (touch targets settled as 44 pt). Heading 6: Real, meaningful content, with the project cards picture. Heading 7: Inspiration and references, in full (likes, rejections, style references, artists, vaults, Student Notebook, how references are used, top ten app lessons).

<a id="b15-1543"></a>

- Part 7: Same product, new look; Old ideas, new touch. Goal at the top of the doc. Part 2, Theme, in full with its ten pictures (Sepia settled: removed).

<a id="b15-1544"></a>

- Part 1: "One owner, one design" under Simple, but nothing lost (split by who the build is for).

<a id="b15-1545"></a>

- Part 3, heading 1: The frame (side rail, top bar, side bar and panel, Cupertino side bar look, side bar references A, B and C, final side bar, scrolling), with 9 pictures. Version 1 lines merged in: Undo and Redo setting on the PC, upright iPad side bar, Cupertino side bar. Heading 2: Bars (names, tool bar, editing and layouts, while writing, Action bar, Hold menu, Selection bars, floating bars, GoodNotes references), with 9 pictures; merged in the detailed tool and menu lines and my mock-up comments about bars. Heading 3: More, sheets, dialogs and menus (closing rules, More, More sheet, Page sheet, small dialogs, pop menus, "/" list), with 7 pictures. Heading 4: Toasts and messages, with 1 picture (Undo message settled as 8 s; 6 s is in History). Part 1: principle 13, closing the same way everywhere, gathered from every close rule in Version 1. Small dialogs settled as 420 (Part 2 updated; 480 in History). Bars gained "Moving, docking and pinning a bar" and "Customise bar…", from the Learning Notes app's own specs (drag-and-dock, bar place, bar shell, customiser) and 4 app screenshots. Bars also gained "Folding into a circle (iPhone)" from the Obsidian vault, with 5 pictures, and a table of which bar topics are confirmed for the Obsidian plugin. Settled: the Learning Notes app and the Obsidian plugin share one set of tool bar rules, the circle fold included. Heading 5: Sizes (table, breakpoints, layers), with 3 pictures repeated from earlier headings; small dialog 420 added to the table. Heading 6: Customising, one pattern everywhere, with 3 pictures (2 copied from Version 1). Heading 7: Touch, layers and cards (4 new lines; 3 already under The frame, Bars, Toasts). Heading 8: Devices and Obsidian. Heading 9: Tools and menus (only the lines not already under Bars and More: icons, writing menus, search, device modes, help, shortcuts, databases and calendar, inspiration-app patterns). Headings 10 to 12: Screen feedback; My words by area; What the products already have. Headings 13 to 15: The customisation screen; Tabs; Screen looks and patterns, with 7 screen-reference pictures (6 copied from Version 1). Headings 16 to 23: Comments; Boards; Overview and control pages; Screens in detail; Boxes, notes and small details; From my mock-up comments; From my chats; My own note-making style. Lines already in Version 2 were not repeated. "How design briefs are shown to me" went to Part 7; the Sepia screen check went to History. Headings 24 and 25: Screen pictures (23 pictures) and More screen pictures I loved (33 pictures); 43 copied from Version 1, 13 reused. Settled: Undo and Redo per device, iPad both on the tool bar, iPhone Undo on the tool row and Redo in ⋯ (can be added), the PC keys only (old rule in History). Settled: "Changed by me" moved to History; Liked is one page property, and folders are where a page lives ("Move to…" like a file manager). "Maps one click away" added under Screens in detail. Part 3 is finished.

<a id="b15-1546"></a>

- History: four entries. Picture audit of Parts 1 to 3: all 95 pictures found, none missing. Word-by-word audit of Part 1: nothing lost; settled line width (about 72 by default), sideways scroll (only when needed), clouds and glow, old app versus Obsidian (case by case, ask me), changed control shows nothing extra, 120 fps; old wording in History.

<a id="b15-1547"></a>

- Motion settled while auditing Part 2: changed controls show nothing extra; the "Satisfying motion" rule under Part 2, Motion (real springs, one feel adjusted for size, soft paper and wood sounds, blue accent landing spots, lists with drop line and see-through copy, card decks, bars and pin). Approved demo: "Satisfying motion demo" (https://claude.ai/artifact/Qhcp7ERoLJ4fbfo9CXzeZd). Principle 8, text boxes, lists and the switch were updated to match; every old version is in History.

<a id="b15-1548"></a>

- Part 3 audit, headings 1 to 4 (The frame; Bars; More, sheets, dialogs and menus; Toasts and messages): nothing lost. Settled: Undo and Redo out of the top bar order; search result gets a fading ink outline, no glow; iPad Undo and Redo first on the tool bar, iPhone Undo on the row and Redo in ⋯ (can be added); the Action bar's pin only keeps it in place and a separate » folds it into the Mini circle bar (tap to open, hold to move); the Mini circle bar is the fifth bar name, shows the active tool's icon, starts with one tool and has the same customising as the tool bar; 3 close-ups cut from reference pictures beside the Action bar rule; small dialogs corner 20. Every old version is in History.

<a id="b15-1549"></a>

- Part 3 audit, heading 5 (Sizes): nothing lost. Filled in the table: floating bar 760 at most, command palette 640, phone screen 390 or wider. Settled: one numbered layer list in Part 2 and Part 3, pop menu above dialog; the page behind a dialog is dimmed and locked, and a tap outside a menu closes only the menu. Added a drawing of a menu inside a dialog and 2 screen pictures beside the layer rule. The two old lists are in History.

<a id="b15-1550"></a>

- Part 3 audit, headings 6 to 8 (Customising: one pattern everywhere; Touch, layers and cards; Devices and Obsidian): nothing lost. Filled in: on the iPhone in Obsidian our tool bar folds into the Mini circle bar while Obsidian's own parts stay, with the fold picture beside the rule.

<a id="b15-1551"></a>

- Part 3 audit, headings 9 to 25: nothing lost; source file names left out on purpose; all 55 screen pictures and their notes are there. Settled: one delete wording everywhere, "Are you sure you want to delete \[name\]?" in danger red (old Small dialogs line in History). Part 3 audit is finished.

<a id="b15-1552"></a>

- Part 4, headings 1 and 2: How the AI picks a diagram; The seven diagram types, with Reference pictures by type (6 pictures copied from Version 1). "Pickers like Round 4" written as "pickers that show options side by side" (no round names in Version 2). Headings 3 to 5: Flowchart: style choices (Version 1's table); Mind map (with My words; 3 pictures, 1 reused); Galaxy graph (with The full direction; 6 pictures). The mind map's app behaviour went to App behaviour notes. Settled: clouds on mind maps are not the default but not forbidden, added whenever they make a map more interactive and appealing (old line in History). Headings 6 and 7: Banners and illustrations (2 pictures, 1 reused); Illustration style: coloured pencil storybook (1 picture). Headings 8 and 9: Summary page; Diagram and page taste, each pick with its gallery picture (10 pictures, 3 reused); Y11's "overall only average" added from the gallery note. Heading 10: My visual principle (with Look per page kind and Drawings). Version 1's "How the drawings are built" was split, nothing lost: the mind map sizes went under Mind map, the hand-made feel and clean-look layout under My visual principle, and the tools, sources and risks to App behaviour notes. Settled: every drawing follows the theme, cream by day and the Night theme's colours at night (Part 2 rule replaced; old wording in History). Headings 11 and 12: Charts and project visuals; More visual rules. Placed by topic: "The galaxy as built" under Galaxy graph, "Moving banners" under Banners; the mood-pictures line waits for Reference pictures, all in one place, to sit beside those pictures. Heading 13: Reference pictures, all in one place, pictures 21 to 43 (22 pictures: 19 copied, 3 reused; Version 1 has no picture 40), with the mood-pictures line on top. File paths left out on purpose. Then My gallery pictures Y1 to Y21 under the same heading, all 21 (11 copied, 10 reused); "Claude's description" written as "it shows". Settled: the picture index folded into one line, "Where pictures live" (old table noted in History). Heading 14: Design notes from my other projects (chat names and dates left out). Settled: highlight meanings approved (purple heading, blue key term, pink limit, green rule), plus yellow for key lines (about one or two per page recommended, more when needed). Settled: the journey path tells a story of growth (done, current, ahead), with my app-building journey as the example; its look is recorded under "How the journey path looks" (smooth inked road, blue wash, gold dashed centre line, gold done stops, thin-line icons), and the turned-down drafts are in History. Part 4 is finished; Version 1's "Version 1: baseline" test diagram goes to Part 5. Next: Part 5 (Versions).

<a id="b15-1553"></a>

- Settled while building Part 4, each written in with old wording in History: drawings follow the theme (cream paper by day, Night colours at night); Night paper is charcoal everywhere (Part 2 palette Night column now #1E1E1E paper, #252525 card, #2A2A2A side bar, #3A3A3A lines); detail text colour #2B3445 by day and #DDD6C8 at night; highlight colours approved, plus yellow for key lines (about one or two per page, not a hard limit); the journey path rule and its full look (smooth inked road, gold dashed centre line, gold done stops, two colours per stop, crisp marker notes, centred heading, large centred icons, text never over the drawing, day and night).

<a id="b15-1554"></a>

- Part 5, first piece: How the version test works; How we got here; Version 1: baseline, no diagram skill (diagram picture copied from Version 1; file name left out); Next versions. "You" written as "me". Working rules: rules 1, 3 and 4 stay in Part 5, marked as only for this version test; rule 2 (explain, show the picture, add after my yes) went to Part 7 as "Adding new work to the doc". The rest of Version 1's Part 5 is written into Part 7 after "Adding new work to the doc": How we decide; Pages made for me; Which rule wins; Clash log (dates left out); Recording; Checklist (as tick boxes); How design work is done; Finding my taste; Making and checking pictures; Building the look into a product; Tools and cost; Research behind the method (with the extra taste research merged in, source path left out). "How to use this in another app" became one line in Part 2, How the theme travels (the never-hard-code line was already there). "Sources added" waits for Part 8. Settled: Recording keeps status only (settled, liked, open, each explained), no dates; old wording in History. Part 5 is finished.

<a id="b15-1555"></a>

- Part 6, Approved mock-ups: the full table of 22 mock-ups and the patterns behind the approvals, with dates and the source file left out. Added one line on top: where a later rule in Parts 1 to 3 differs (Undo and Redo place, glow), the later rule wins most of the time, and Claude asks me first when planning or when I could confirm better (settled). Version 1's "Tool bar settings rows" had lost its "why" (a broken cell); my own reason was written in (Beginner builds up to Professional in apps for others; my own builds start in Professional), and compared with what Version 2 already said (Part 1 principle 2, Beginner and Professional, One owner, one design; Part 3 first launch and Show all settings): it all matched, so only two missing details were added in Part 1: the Beginner tool bar example (3 of 10 tools, "+" and edit) and Professional by default in my own builds. Version 1's note on which approval sections were read waits for Part 8. Part 6 is finished; next are Part 8 (Sources and audit) and the History tab.

<a id="b15-1556"></a>

- Part 8, Sources and audit: the table of every source checked (18 rows) and the picture folders table (10 groups), with the not-covered and left-out-on-purpose lines. Settled: sources named in plain words, no folder paths or dates (the paths, file names and dates are in History). Merged in: the design system and picker files from Version 1's Part 5 "Sources added", and which owner-decision sections were read for Part 6. Version 1's old handoff noted in History (its sweep is this audit). Part 8 is finished; next is the History tab.

<a id="b15-1557"></a>

- History tab: Version 1's History tab written in under History as "Past looks kept for reference": Violet and glass (the decision in my words, colour list, token table, glass and depth, mixing Sketchbook with glass), Other looks tried and set aside, Early sketch palette for drawings, Obsidian base themes I tried, with all 14 pictures copied from Version 1. Dates and file paths left out; "44 px targets" written as 44 pt to match principle 5. The "Obsidian base themes liked at first" line was merged into its own heading. Every part of Version 1 is now in Version 2. Next: suggest the list of skills.

<a id="b15-1558"></a>

- Final organisation audit: Parts 1 to 8, History, Handoff and App behaviour notes are in order; no dates, file paths or round names left in the rulebook (only in History and this Handoff, on purpose). Settled: Part 7's 16 bold topic lines became headings, and the three research groups became sub-headings, so Part 7 matches the other Parts. Same words.

<a id="b15-1559"></a>

**Next, in order**

<a id="b15-1560"></a>

1. Word-by-word audit, one Part at a time: Part 1 is done; Part 2 is checked (nothing lost; line width matched to Part 1; the satisfying spring motion rule written under Motion, with landing spots in the theme's accent colour). Part 2 is finished (spacing: 48 normal top, 64 and 80 only when needed; "plus small tweaks per task" restored). Next: Part 3, heading by heading. Heading 1 (The frame) is checked: nothing lost; Undo and Redo taken out of the top bar order. The search result now gets a fading ink outline instead of a glow. Heading 2 (Bars) is checked: nothing lost; iPhone Undo on the row and Redo in ⋯ (can be added); the Action bar's pin and » fold are separate buttons; hold the circle to move it, tap to open; Undo and Redo first on the tool bar. Headings 3 and 4 (More, sheets, dialogs and menus; Toasts and messages) are checked: nothing lost; small dialogs settled as corner 20. Heading 5 (Sizes) is checked: nothing lost; one layer list. Headings 6 to 8 (Customising; Touch, layers and cards; Devices and Obsidian) are checked: nothing lost. Heading 9 (Tools and menus) is checked: nothing lost; every Version 1 line is under Tools and menus, Bars, More, or Part 2 (Icons, Principles). Headings 10 to 12 (Screen feedback; My words by area; What the products already have) are checked: nothing lost. Headings 13 to 23 are checked: nothing lost (source file names left out on purpose). Settled: one delete wording everywhere, "Are you sure you want to delete \[name\]?" in danger red. Headings 24 and 25 (the screen pictures) are checked: all 55 pictures and their notes are there. Part 3 audit is finished. Next: Part 4 (Visuals), then Parts 5 to 8. Each line of Version 1 is checked against Version 2; every difference is asked about one by one.

<a id="b15-1561"></a>

2. Every part of Version 1 is built into Version 2, the History tab included (see Done). Word-by-word audit of Parts 4 to 8 is done: nothing lost; every Part 4 picture (61) and the Part 5 diagram are there. Filled in: Part 5 heading back to "How the context became the diagram" (Version 1's word); the research note line "(Read from the takeaways of three research notes: AI design tooling, design-system practice, taste elicitation.)" at the end of Research behind the method; Part 7's opening line back to its full list; "with very long lines cut short" in Part 8's owner-decisions row. Two empty "to come" placeholders for Parts 7 and 8 were removed. I confirmed the audit is complete. A full Word copy with every picture at full size is in my Google Drive folder on the PC (My Drive, "Design Rulebook Version 2.docx"), checked part by part against this doc; a copy of the Word file is also saved inside this doc (kept on purpose). Next: plan the skills fresh, one question at a time. Earlier skill planning was dropped.

<a id="b15-1562"></a>

**Open questions for me**

<a id="b15-1563"></a>

None right now.

<a id="b15-1564"></a>

**Prompt to start the next chat**

<a id="b15-1565"></a>

> Continue my Design Rulebook Version 2 (https://claude.ai/artifact/HZhWJg57UkqbGy3bcsh3mo). Read the "Handoff for the next chat" section at the end of it first and follow its rules. Do not change Version 1. The word-by-word audit is complete and approved; only the skills are left. Plan the skills fresh, one question at a time, with options explained and a recommendation.


<sub>From V3: Principles › Personal preference › Status updates</sub>

<a id="b16-0003"></a>

#### Status updates

<a id="b16-0004"></a>

Short check-ins save tokens. The full status comes only when a piece of work ends.

<a id="b16-0005"></a>

- **Check-in:** every hour, a one- or two-line update with a rough time left. Also whenever I ask.

<a id="b16-0006"></a>

- **Needs you:** anything waiting on me is sent right away. It does not wait for the next check-in. It is then repeated in every message until I answer.

<a id="b16-0007"></a>

- **Full status:** when a piece of work ends, such as phase 1a, Claude sends three lines:
  - **Status:** what is done and what comes next.
  - **Time left:** a rough guess.
  - **Needs you:** anything waiting on me, or "Nothing".

<a id="b16-0008"></a>

Used in: Execute, and every phase.
