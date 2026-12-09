[[14-0001]]
## 7. Sources and audit

[[14-0002]]
Where every rule came from, and how carefully each source was checked. Version 2 is built from Design Testing Version 1, part by part, with nothing lost; Version 1 was built from the sources below.

[[14-0003]]
### Every source checked

[[14-0004]]
"Read in full" = every line read; "line check" = every line compared with the doc, and the lines not yet in it were read; "searched" = only lines with my own words or look rules were pulled out and checked.

[[14-0005]]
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

[[14-0006]]
The 12 chat searches: look, colour, fonts, tool bar, mock-up feedback, dark mode, galaxy and mind map, plant website, Instagram, settings, study notes, search.

[[14-0007]]
Not covered: picture pages saved as HTML in my folders (their pictures are in the folder index), and any design talk in chats that never reached a file or a mock-up comment.

[[14-0008]]
### What the picture folders hold

[[14-0009]]
About 18,000 picture files across my three folders. Only a small part is about design; the rest are copies and proof shots.

[[14-0010]]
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

[[14-0011]]
Left out on purpose: rejected looks (Classic Notes, Classic Review tab, the Reading mode frame, the galaxy references I did not heart, the sakura banner apart from its one "rejected" picture), old violet-and-glass screens (in History), and every test or proof screenshot.

[[14-0012]]
## History

[[14-0013]]
Looks and rules tried, then removed or replaced.

[[14-0014]]
- **"Changed by me" markers** on customised settings: removed from principle 11.

[[14-0015]]
- **"You can undo this."** as the big-delete dialog text: replaced by "Are you sure you want to delete this?"

[[14-0016]]
- **Pure black in dark mode:** looked at (pure black, black papyrus, black night paper); chose two charcoals instead.

[[14-0017]]
* **Every old look kept as a theme automatically:** replaced; an old look becomes a theme only on request, otherwise it goes to History.

[[14-0018]]
* **Touch targets "44 px or more on iPad":** replaced by "44 pt or more", one unit everywhere, matching principle 5. On an iPad both are the same size.

[[14-0019]]
* **Sepia theme:** removed (my own removal); only Day and Night remain, and a saved "sepia" opens as Day.

[[14-0020]]
* **Older type scale** (replaced by the Sketchbook scale): display 40/48 700 (greetings, onboarding); title 32/40 700 (page titles); h1 24/32 650 (in-page headings); h2 20/28 600 (sections); h3 17/24 600 (card titles); body 15/24, 16/26 on the page, 400; small 13/20 500 (meta, labels); micro 11/16 600 (group labels, shortcuts).

[[14-0021]]
* **Older radius table** (replaced by the Sketchbook radius line): inputs, menus and menu rows, small buttons 8; chips inside rows, shortcut keys 6; wells inside cards 14; sidebar, command palette 16; cards, selection bars, panels 20; sheets, dialogs, hero cards 24; buttons, chips, segmented controls pill; toast pill on one line, 14 on two.

[[14-0022]]
* **Changed control glows once, 700 ms:** replaced by a short ink tick under the control, because Sketchbook has no glow.

[[14-0023]]
* **App scroll bar with a 22 px gutter and arrows:** replaced by a thin pill on a track, with no arrows, for the Obsidian look.

[[14-0024]]
* **Undo message for 6 s:** replaced by 8 s for every Undo message, with an Undo icon (more time to tap Undo; Google's Material guide allows 4 to 10 s).

[[14-0025]]
* **Small dialogs at most 480 wide:** replaced by 420, from the app's own spec; 480 only added empty space on each side.

[[14-0026]]
* **Two layer lists:** replaced by one numbered list with the pop menu above the dialog. Old Part 2 list: base 0, sticky 10, rail 20, menu 30, modal 40, status bar 50, pills 55, toast 60 (menu below dialog). Old Part 3 list: tab bar, floating bar, drawers, sheet, dialog, pop menu, toast.

[[14-0027]]
* **Small dialogs, "You can undo this.":** the destructive-action line said a delete shows in danger red with "You can undo this." Replaced by the one wording everywhere, "Are you sure you want to delete \[name\]?"

[[14-0028]]
- **Sepia in the screen check:** "Every screen is checked in Day, Night and Sepia" became Day and Night, because Sepia was removed from the theme.

[[14-0029]]
* **One Undo and Redo pair at the top left, hidden by a setting on the PC:** replaced by Undo and Redo per device (iPhone and iPad the same; the PC uses keys only). The brief "Redo beside Undo on the iPhone" change and the split "Undo on the iPhone tool row, Redo in ⋯" are replaced too.

[[14-0030]]
* **Top bar order with Undo and Redo** ("side bar toggle, panel toggle, Undo and Redo (no Back or Forward), breadcrumbs, …"): Undo and Redo taken out of the top bar order, to match Undo and Redo per device.

[[14-0031]]
* **Search result "glows when opened":** replaced by a short hand-drawn ink outline that fades after about a second; glow only on themes where it fits. Also offered: no mark at all, and glow everywhere.

[[14-0032]]
* **Undo and Redo both on the tool bar on the iPhone:** replaced by Undo on the iPhone tool row and Redo in ⋯, which can be added to the row with Customise bar…. The iPad keeps both on the tool bar.

[[14-0033]]
* **Pinned Action bar with nothing selected shows only ⋯ and ✕ (✕ unpins and hides it):** replaced: the pinned bar stays open, and a separate » button folds it into a small circle (a tap opens it again). Also replaced: "Pinned, it folds into a round pin button when nothing is selected", because the pin and the fold are separate buttons.

[[14-0034]]
* **Small dialogs with corner radius 24 (from the app spec):** replaced by 20, the same as cards, to match the theme's radius scale (card and dialog 20, sheet 24).

[[14-0035]]
* **Folded circle "with the pen icon":** replaced by the Mini circle bar showing the icon of the active tool (the pen at first).

[[14-0036]]
- **"Changed by me" on the customisation screen:** a dot on changed rows; tap it for the default and Reset; a page lists every change. Removed, to match principle 11.

[[14-0037]]
* Text lines "at most 72 characters wide": replaced by "about 72 characters by default", changing automatically with text size and other reading settings.

[[14-0038]]
- Overflow "never a sideways scroll": replaced by "prefer a layout with no sideways scroll; use one only when it is really needed".

[[14-0039]]
* Sketchbook rule 8, "No clouds, no glow, no neon, no AI gloss": replaced by "clouds yes; glow, neon and gloss only where the theme fits" (clouds allowed, glow only where the theme fits such as the galaxy graph at night, never neon, no AI gloss anywhere).

[[14-0040]]
* Mind map, "Never clouds": replaced by "Clouds are not the default, but there is no rule against them: add them whenever they make a map more interactive and appealing."

[[14-0041]]
* Mind map recipe, "Paper background; a dark export for Night": replaced by "Drawings follow the theme" (Part 2, Colours).

[[14-0042]]
* Part 2, Colours, "Sketch drawings stay cream at night. In Night, a sketch drawing keeps its cream paper, like a sheet on a dark desk; no separate dark export unless I ask.": replaced by "Drawings follow the theme": cream by day, the Night theme's colours at night, for every drawing.

[[14-0043]]
* Part 4, "Where every other picture lives" (a table of picture folders with full paths): folded into one line, "Where pictures live"; the full table stays in Version 1.

[[14-0044]]
* Journey path drafts turned down: a thin single line with stops crowding together; stops sitting on top of the road with a filled glow over it; small, off-centre icons; pale grey detail text; a name and note in the same colour; soft, blurry crayon swipes behind notes; a left-leaning heading; notes touching the faded road; a road with broken, hatched edges and pencil ticks; green rings for done stops; rough home-drawn icons; a white strip down the middle of the road; an unneeded cloud at the top.

[[14-0045]]
* Part 2, "Drawings follow the theme": "cream paper and dark ink by day" and "Never a cream day sheet on the Night screen" replaced by "a light paper (the AI's choice from the paper references)" and "Never a light day sheet"; the exact paper is now the AI's choice (cool grey, sketchbook cream, Database warm papers all kept as references).

[[14-0046]]
* Part 2, Final palette, Night column (warm brown): paper #1f1c19, card #2a2622, side bar #181614, lines #3b352e. Replaced by charcoal, chosen side by side on the night journey drawing: paper #1E1E1E, card #252525, side bar #2A2A2A (a little lighter, as Part 1 says), lines #3A3A3A.

[[14-0047]]
* Part 4, More visual rules, "Highlight meanings (sample, not approved yet)": approved; "not approved yet" removed.

[[14-0048]]
- "Where the old app and Obsidian differ, the Obsidian touch wins": replaced by "which one wins is decided case by case, when it comes up".

[[14-0049]]
* Changed control marked by a short ink tick under it (and before that, a one-time glow): replaced by nothing extra; the control's own change (a switch flipping, a new value) is the proof. Also tried: a "✓ Saved" beside it and a warm paper wash; both turned down as too much.

[[14-0050]]
- "Scrolling and drawing stay smooth (60 fps)": replaced by up to 120 frames per second where the screen supports it, otherwise 60.

[[14-0051]]
* Switch knob slides in 280 ms: replaced by about 380 ms, Apple-smooth, with a small stretch while pressed and a soft click, because 280 ms felt too instant.

[[14-0052]]
- Drop landing "settles calmly, with no snap or jump" (no squeeze), and a bigger squash with a spring-back (about 360 ms): both replaced by a gentle glide plus a small, soft squeeze as it lands (about 300 ms).

[[14-0053]]
* Text box lifts slightly (scale 1.02) when grabbed: replaced by the same satisfying drop feel as cards, with a smaller lift of 1.05.

[[14-0054]]
- Drops on fixed timings (a glide of about 280 to 460 ms, then a separate squeeze of 300 to 520 ms) and an ink ripple on landing: replaced by real springs that keep the finger's speed, in one continuous motion, with a squeeze that matches the arrival speed and no ripple, because fixed timings never felt fully smooth. Lists with only a drop line: now both a drop line and a see-through copy.

[[14-0055]]
* Part 7, Recording, old wording: "Every decision goes into the design system with its date and status (settled, liked or open)." Replaced: status only, with what each status means; no dates, to match Version 2's rule.

[[14-0056]]
- Part 8, Sources and audit, old wording: Version 1's audit table named each source by its folder path, and its heading and notes carried dates (audit, chat sweep and picture sort, all 7 Dec 2026; the design system file, 28 to 29 Nov). Replaced: sources named in plain words, no paths or dates, to match Version 2's rule. The old paths, in table order: C:\\claude\\obsidian\\docs\\design; C:\\claude\\obsidian\\docs\\DECISIONS.md; C:\\claude\\obsidian\\docs\\owner; C:\\claude\\obsidian\\docs\\design\\validation; C:\\claude\\obsidian\\docs\\design\\app-audit; C:\\claude\\obsidian\\docs\\design\\research\_notes and theme research; C:\\claude\\obsidian\\docs\\design-refs; Downloads\\Priyanshu Test (the vault); Downloads\\learning-notes\\docs\\design; Downloads\\learning-notes\\docs\\plans; Downloads\\learning-notes\\docs\\features. Old file names: DESIGN-SYSTEM.md, round4.html and the Round 4 pick files, CLAUDE.md, design CSS. Picture folders: learning-notes/screenshots, docs/reviews (live-r1 to r7), \*-build-shots, e2e, docs/design/frames, learning-notes/docs/mockups.

[[14-0057]]
- Version 1's old handoff, "Learning Notes design is complete": its list of sources read and not yet read, and its prompt asking the next AI to sweep the vault and my other projects. Done: that sweep is the audit in Part 8, and the sources it listed as not yet read are all in the table.

[[14-0058]]
### Past looks kept for reference

[[14-0059]]
Looks I used before and moved out of the rulebook. Kept here so nothing is lost; any of them can come back later as a theme, on request.

[[14-0060]]
#### Violet and glass (View A, Learning Notes app)

[[14-0061]]
**Decided:** Sketchbook (View B) is the theme. "View A I used in the past; there are many things I liked in it too. But the purple and glass theme I did not like in comparison to the sketch one." Only the violet and glass parts moved here; View A's other rules (fonts, icons, spacing and corners, motion, component looks, density, 44 pt targets) stay in the rulebook as shared rules.

[[14-0062]]
&#91;image: Reference: View A violet and glass next to View B Sketchbook\]

[[14-0063]]
The comparison that led to the decision.

[[14-0064]]
**Colour (violet)**

[[14-0065]]
- **Accent:** violet, only for main buttons, selection and focus. Light #6941E0, dark #A08CFF, sepia #5F37D4.

[[14-0066]]
- **Neutrals:** a faint violet tint (hue about 285) so the whole palette reads as one. Written as oklch with hex fallbacks.

[[14-0067]]
- **Background wash:** a soft violet-to-blue gradient behind the frame, fixed, never scrolling; plain under reduced transparency.

[[14-0068]]
- **Meaning colours:** green for good and saved; amber for "hard" and "due soon"; red for Delete and the Review's "Again"; orange for copy selection. Soft fills = the colour at 10 % (light) or 16 % (dark).

[[14-0069]]
- **Themes:** Day, Night and Sepia; Day the default for everyone. Text selection a soft purple fill with round handles.

[[14-0070]]
- **Charts:** six colours, chart 1 the accent; heatmaps in five shades of the accent.

[[14-0071]]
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

[[14-0072]]
&#91;image: Reference: default theme, follow the device or Night\]

[[14-0073]]
Default theme. Decided then: Day for everyone, Night set on my own devices.

[[14-0074]]
&#91;image: Reference: is Again in Review red, or only Delete\]

[[14-0075]]
Red. Decided then: B, red for Delete and for the Review's "Again".

[[14-0076]]
**Glass and depth**

[[14-0077]]
- **Two glasses:** frame glass (bars, sidebar, menus): 72 % light / 70 % dark fill, blur 16 bars, 20 sidebar, 24 menus. Card glass (cards, selection bars, panels): 88 to 92 % fill, blur 28, with a 1 px top highlight.

[[14-0078]]
- **Rules:** at most three blurred things on screen; blur never animates; the page is always solid; a "Reduce glass" switch (Automatic / Solid), switching itself when the device slows down.

[[14-0079]]
- **Glass in other rules:** glass only on the frame, never on the content; menus in frame glass; toasts solid, never glass.

[[14-0080]]
- **Depth:** level 0 the page; level 1 cards and tiles; level 2 menus and floating sidebar; level 3 dialogs and the command palette.

[[14-0081]]
- **Liked style at the time:** glassmorphism (frosted, translucent, layered).

[[14-0082]]
&#91;image: Reference: two glasses, frame and card, or one glass\]

[[14-0083]]
Glass. Decided then: A, two glasses on purpose.

[[14-0084]]
**Mixing Sketchbook with glass (tried, not chosen)**

[[14-0085]]
&#91;image: Reference: Mix 1, glass frame and sketchbook page\]

[[14-0086]]
Mix 1: glass frame, sketchbook page.

[[14-0087]]
&#91;image: Reference: Mix 2, solid paper frame, glass only on floating bars\]

[[14-0088]]
Mix 2: solid paper frame, glass only on floating bars. Decision: no glass at all; Sketchbook only.

[[14-0089]]
#### Other looks tried and set aside

[[14-0090]]
- **Three switchable themes (first draft):** A, watercolour sketchbook (cream paper, black ink, watercolour strokes behind titles); B, coloured-pencil workshop (pencil-texture paper, bold marker, clouds and journey roads); C, night studio (dark, glass cards over a faint painted graph). Night studio was rejected; the Sketchbook look carried on.

[[14-0091]]
- **Glass dashboards:** a Power BI style look with dark glass tiles and soft gradients for Home and trackers (liked at the time). Replaced by clean, calm dashboards on paper.

[[14-0092]]
- **Wasp yellow accent** and the **violet accent** were both dropped for a blue accent taken from my picture references.

[[14-0093]]
- **Sepia theme:** removed by me; only Day and Night remain (also listed above).

[[14-0094]]
#### Early sketch palette for drawings (replaced)

[[14-0095]]
The first Excalidraw sketch kit used cream paper #fdf6e3 and ink #1e1e1e, with accents orange #e8590c, green #2f9e44, blue #1971c2 and an amber highlight #f08c00; the app's violet only as an accent, and red kept for danger. Replaced by the final palette. It came from the plugin's UI/UX designer skill.

[[14-0096]]
#### Obsidian base themes I tried (set aside)

[[14-0097]]
Liked at first: Wasp (yellow), AnuPpuccin (picture banners), Oat Latte (warm paper); later none of them as a base.

[[14-0098]]
&#91;image: Theme tried: AnuPpuccin, dark, home\]

[[14-0099]]
AnuPpuccin, dark, home.

[[14-0100]]
&#91;image: Theme tried: AnuPpuccin, dark, page\]

[[14-0101]]
AnuPpuccin, dark, page.

[[14-0102]]
&#91;image: Theme tried: AnuPpuccin, light, home\]

[[14-0103]]
AnuPpuccin, light, home.

[[14-0104]]
&#91;image: Theme tried: AnuPpuccin, light, page\]

[[14-0105]]
AnuPpuccin, light, page.

[[14-0106]]
&#91;image: Theme tried: Oat Latte, light, home\]

[[14-0107]]
Oat Latte, light, home.

[[14-0108]]
&#91;image: Theme tried: Oat Latte, light, page\]

[[14-0109]]
Oat Latte, light, page.

[[14-0110]]
&#91;image: Theme tried: Wasp, dark, home\]

[[14-0111]]
Wasp, dark, home.

[[14-0112]]
&#91;image: Theme tried: Wasp, dark, page\]

[[14-0113]]
Wasp, dark, page.

[[14-0114]]
## Handoff for the next chat

[[14-0115]]
Stopped on 8 Dec 2026, with every part of Version 1 built into Version 2: Parts 1 to 8, History (with Version 1's History tab as "Past looks kept for reference") and App behaviour notes. Parts 1 to 3 were audited word by word against Version 1, and the whole doc was checked once for order, leftover dates, file paths and round names (none in the rulebook). Version 2 is built from Design Testing Version 1 (https://claude.ai/artifact/RzXLrZXTDh5EyB2ivXVuSV), which must not be changed any more.

[[14-0116]]
9 Dec 2026: crop restored on 3 close-ups in 3. App screens; new fold arrow picture (sideways, bigger) added under Action bar, with a note under the old step 2 picture; Design tab pointer now names the original rulebook as a record only; heading numbers in tabs 5 to 7 now match the tab names.

[[14-0117]]
9 Dec 2026, item 2: 9 new ticks in the design checklist (now 26), the reason under the "Day and Night" tick, the "Universal decisions" note and the "Toast rule" under the Clash log, and the Toyota pointer in Brands.

[[14-0118]]
**How we work on this doc**

[[14-0119]]
- Nothing from Version 1 may be lost; it is only reorganised. Every rule, my own words in quotes, and every picture that fits.

[[14-0120]]
- No dates, source file names or "decided on" notes in Version 2.

[[14-0121]]
- Every picture goes right beside the rule it belongs to, even if a picture appears more than once. Copy pictures from Version 1 into this doc as each piece is written.

[[14-0122]]
- Go one small piece at a time: read it to me in full, in simple words, wait for my yes, then write it in.

  Each piece is now written straight into the doc with its pictures, and I review it here. Anything I turn down is taken out and logged in History.

[[14-0123]]
- Ask one question at a time, with options explained and a recommendation marked. I am a beginner.

[[14-0124]]
- Removed or replaced items go to History, never just deleted.

[[14-0125]]
- Process rules (how we decide and work) go to Part 7, not Principles.

[[14-0126]]
- Tokens are scarce: say before any big step.

[[14-0127]]
- Always go part by part, one heading at a time, so nothing gets cluttered.

[[14-0128]]
- How the app works (not how it looks) goes to App behaviour notes at the end, not into the rulebook.

[[14-0129]]
- A gap that only needs a missing line (the picture or app already shows the answer) is written straight in and reported to me; ask only about real choices.

[[14-0130]]
- To show an icon or idea, cut a close-up from a reference picture already in the doc (crop it) and put it beside the rule; the full picture stays where it is.

[[14-0131]]
**Done (in this doc)**

[[14-0132]]
- Part 1, headings 1 to 4: North star and feeling; The core principles (12); Simple, but nothing lost; The Sketchbook way.

[[14-0133]]
- Part 1, heading 5: "What to avoid", "Instead", the quality bar and the finish line (touch targets settled as 44 pt). Heading 6: Real, meaningful content, with the project cards picture. Heading 7: Inspiration and references, in full (likes, rejections, style references, artists, vaults, Student Notebook, how references are used, top ten app lessons).

[[14-0134]]
- Part 7: Same product, new look; Old ideas, new touch. Goal at the top of the doc. Part 2, Theme, in full with its ten pictures (Sepia settled: removed).

[[14-0135]]
- Part 1: "One owner, one design" under Simple, but nothing lost (split by who the build is for).

[[14-0136]]
- Part 3, heading 1: The frame (side rail, top bar, side bar and panel, Cupertino side bar look, side bar references A, B and C, final side bar, scrolling), with 9 pictures. Version 1 lines merged in: Undo and Redo setting on the PC, upright iPad side bar, Cupertino side bar. Heading 2: Bars (names, tool bar, editing and layouts, while writing, Action bar, Hold menu, Selection bars, floating bars, GoodNotes references), with 9 pictures; merged in the detailed tool and menu lines and my mock-up comments about bars. Heading 3: More, sheets, dialogs and menus (closing rules, More, More sheet, Page sheet, small dialogs, pop menus, "/" list), with 7 pictures. Heading 4: Toasts and messages, with 1 picture (Undo message settled as 8 s; 6 s is in History). Part 1: principle 13, closing the same way everywhere, gathered from every close rule in Version 1. Small dialogs settled as 420 (Part 2 updated; 480 in History). Bars gained "Moving, docking and pinning a bar" and "Customise bar…", from the Learning Notes app's own specs (drag-and-dock, bar place, bar shell, customiser) and 4 app screenshots. Bars also gained "Folding into a circle (iPhone)" from the Obsidian vault, with 5 pictures, and a table of which bar topics are confirmed for the Obsidian plugin. Settled: the Learning Notes app and the Obsidian plugin share one set of tool bar rules, the circle fold included. Heading 5: Sizes (table, breakpoints, layers), with 3 pictures repeated from earlier headings; small dialog 420 added to the table. Heading 6: Customising, one pattern everywhere, with 3 pictures (2 copied from Version 1). Heading 7: Touch, layers and cards (4 new lines; 3 already under The frame, Bars, Toasts). Heading 8: Devices and Obsidian. Heading 9: Tools and menus (only the lines not already under Bars and More: icons, writing menus, search, device modes, help, shortcuts, databases and calendar, inspiration-app patterns). Headings 10 to 12: Screen feedback; My words by area; What the products already have. Headings 13 to 15: The customisation screen; Tabs; Screen looks and patterns, with 7 screen-reference pictures (6 copied from Version 1). Headings 16 to 23: Comments; Boards; Overview and control pages; Screens in detail; Boxes, notes and small details; From my mock-up comments; From my chats; My own note-making style. Lines already in Version 2 were not repeated. "How design briefs are shown to me" went to Part 7; the Sepia screen check went to History. Headings 24 and 25: Screen pictures (23 pictures) and More screen pictures I loved (33 pictures; the section now holds 32, checked 9 Dec against Version 1); 43 copied from Version 1, 13 reused. Settled: Undo and Redo per device, iPad both on the tool bar, iPhone Undo on the tool row and Redo in ⋯ (can be added), the PC keys only (old rule in History). Settled: "Changed by me" moved to History; Liked is one page property, and folders are where a page lives ("Move to…" like a file manager). "Maps one click away" added under Screens in detail. Part 3 is finished.

[[14-0137]]
- History: four entries. Picture audit of Parts 1 to 3: all 95 pictures found, none missing. Word-by-word audit of Part 1: nothing lost; settled line width (about 72 by default), sideways scroll (only when needed), clouds and glow, old app versus Obsidian (case by case, ask me), changed control shows nothing extra, 120 fps; old wording in History.

[[14-0138]]
- Motion settled while auditing Part 2: changed controls show nothing extra; the "Satisfying motion" rule under Part 2, Motion (real springs, one feel adjusted for size, soft paper and wood sounds, blue accent landing spots, lists with drop line and see-through copy, card decks, bars and pin). Approved demo: "Satisfying motion demo" (https://claude.ai/artifact/Qhcp7ERoLJ4fbfo9CXzeZd). Principle 8, text boxes, lists and the switch were updated to match; every old version is in History.

[[14-0139]]
- Part 3 audit, headings 1 to 4 (The frame; Bars; More, sheets, dialogs and menus; Toasts and messages): nothing lost. Settled: Undo and Redo out of the top bar order; search result gets a fading ink outline, no glow; iPad Undo and Redo first on the tool bar, iPhone Undo on the row and Redo in ⋯ (can be added); the Action bar's pin only keeps it in place and a separate » folds it into the Mini circle bar (tap to open, hold to move); the Mini circle bar is the fifth bar name, shows the active tool's icon, starts with one tool and has the same customising as the tool bar; 3 close-ups cut from reference pictures beside the Action bar rule; small dialogs corner 20. Every old version is in History.

[[14-0140]]
- Part 3 audit, heading 5 (Sizes): nothing lost. Filled in the table: floating bar 760 at most, command palette 640, phone screen 390 or wider. Settled: one numbered layer list in Part 2 and Part 3, pop menu above dialog; the page behind a dialog is dimmed and locked, and a tap outside a menu closes only the menu. Added a drawing of a menu inside a dialog and 2 screen pictures beside the layer rule. The two old lists are in History.

[[14-0141]]
- Part 3 audit, headings 6 to 8 (Customising: one pattern everywhere; Touch, layers and cards; Devices and Obsidian): nothing lost. Filled in: on the iPhone in Obsidian our tool bar folds into the Mini circle bar while Obsidian's own parts stay, with the fold picture beside the rule.

[[14-0142]]
- Part 3 audit, headings 9 to 25: nothing lost; source file names left out on purpose; all 55 screen pictures and their notes are there. Settled: one delete wording everywhere, "Are you sure you want to delete \[name\]?" in danger red (old Small dialogs line in History). Part 3 audit is finished.

[[14-0143]]
* Part 4, headings 1 and 2: How the AI picks a diagram; The seven diagram types, with Reference pictures by type (6 pictures copied from Version 1). "Pickers like Round 4" written as "pickers that show options side by side" (no round names in Version 2). Headings 3 to 5: Flowchart: style choices (Version 1's table); Mind map (with My words; 3 pictures, 1 reused); Galaxy graph (with The full direction; 6 pictures). The mind map's app behaviour went to App behaviour notes. Settled: clouds on mind maps are not the default but not forbidden, added whenever they make a map more interactive and appealing (old line in History). Headings 6 and 7: Banners and illustrations (2 pictures, 1 reused); Illustration style: coloured pencil storybook (1 picture). Headings 8 and 9: Summary page; Diagram and page taste, each pick with its gallery picture (10 pictures, 3 reused); Y11's "overall only average" added from the gallery note. Heading 10: My visual principle (with Look per page kind and Drawings). Version 1's "How the drawings are built" was split, nothing lost: the mind map sizes went under Mind map, the hand-made feel and clean-look layout under My visual principle, and the tools, sources and risks to App behaviour notes. Settled: every drawing follows the theme, cream by day and the Night theme's colours at night (Part 2 rule replaced; old wording in History). Headings 11 and 12: Charts and project visuals; More visual rules. Placed by topic: "The galaxy as built" under Galaxy graph, "Moving banners" under Banners; the mood-pictures line waits for Reference pictures, all in one place, to sit beside those pictures. Heading 13: Reference pictures, all in one place, pictures 21 to 43 (22 pictures: 19 copied, 3 reused; Version 1 has no picture 40), with the mood-pictures line on top. File paths left out on purpose. Then My gallery pictures Y1 to Y21 under the same heading, all 21 (11 copied, 10 reused); "Claude's description" written as "it shows". Settled: the picture index folded into one line, "Where pictures live" (old table noted in History). Heading 14: Design notes from my other projects (chat names and dates left out). Settled: highlight meanings approved (purple heading, blue key term, pink limit, green rule), plus yellow for key lines (about one or two per page recommended, more when needed). Settled: the journey path tells a story of growth (done, current, ahead), with my app-building journey as the example; its look is recorded under "How the journey path looks" (smooth inked road, blue wash, gold dashed centre line, gold done stops, thin-line icons), and the turned-down drafts are in History. Part 4 is finished; Version 1's "Version 1: baseline" test diagram goes to Part 5. Next: Part 5 (Versions).

[[14-0144]]
* Settled while building Part 4, each written in with old wording in History: drawings follow the theme (cream paper by day, Night colours at night); Night paper is charcoal everywhere (Part 2 palette Night column now #1E1E1E paper, #252525 card, #2A2A2A side bar, #3A3A3A lines); detail text colour #2B3445 by day and #DDD6C8 at night; highlight colours approved, plus yellow for key lines (about one or two per page, not a hard limit); the journey path rule and its full look (smooth inked road, gold dashed centre line, gold done stops, two colours per stop, crisp marker notes, centred heading, large centred icons, text never over the drawing, day and night).

[[14-0145]]
* Part 5, first piece: How the version test works; How we got here; Version 1: baseline, no diagram skill (diagram picture copied from Version 1; file name left out); Next versions. "You" written as "me". Working rules: rules 1, 3 and 4 stay in Part 5, marked as only for this version test; rule 2 (explain, show the picture, add after my yes) went to Part 7 as "Adding new work to the doc". The rest of Version 1's Part 5 is written into Part 7 after "Adding new work to the doc": How we decide; Pages made for me; Which rule wins; Clash log (dates left out); Recording; Checklist (as tick boxes); How design work is done; Finding my taste; Making and checking pictures; Building the look into a product; Tools and cost; Research behind the method (with the extra taste research merged in, source path left out). "How to use this in another app" became one line in Part 2, How the theme travels (the never-hard-code line was already there). "Sources added" waits for Part 8. Settled: Recording keeps status only (settled, liked, open, each explained), no dates; old wording in History. Part 5 is finished.

[[14-0146]]
* Part 6, Approved mock-ups: the full table of 22 mock-ups and the patterns behind the approvals, with dates and the source file left out. Added one line on top: where a later rule in Parts 1 to 3 differs (Undo and Redo place, glow), the later rule wins most of the time, and Claude asks me first when planning or when I could confirm better (settled). Version 1's "Tool bar settings rows" had lost its "why" (a broken cell); my own reason was written in (Beginner builds up to Professional in apps for others; my own builds start in Professional), and compared with what Version 2 already said (Part 1 principle 2, Beginner and Professional, One owner, one design; Part 3 first launch and Show all settings): it all matched, so only two missing details were added in Part 1: the Beginner tool bar example (3 of 10 tools, "+" and edit) and Professional by default in my own builds. Version 1's note on which approval sections were read waits for Part 8. Part 6 is finished; next are Part 8 (Sources and audit) and the History tab.

[[14-0147]]
* Part 8, Sources and audit: the table of every source checked (18 rows) and the picture folders table (10 groups), with the not-covered and left-out-on-purpose lines. Settled: sources named in plain words, no folder paths or dates (the paths, file names and dates are in History). Merged in: the design system and picker files from Version 1's Part 5 "Sources added", and which owner-decision sections were read for Part 6. Version 1's old handoff noted in History (its sweep is this audit). Part 8 is finished; next is the History tab.

[[14-0148]]
* History tab: Version 1's History tab written in under History as "Past looks kept for reference": Violet and glass (the decision in my words, colour list, token table, glass and depth, mixing Sketchbook with glass), Other looks tried and set aside, Early sketch palette for drawings, Obsidian base themes I tried, with all 14 pictures copied from Version 1. Dates and file paths left out; "44 px targets" written as 44 pt to match principle 5. The "Obsidian base themes liked at first" line was merged into its own heading. Every part of Version 1 is now in Version 2. Next: suggest the list of skills.

[[14-0149]]
* Final organisation audit: Parts 1 to 8, History, Handoff and App behaviour notes are in order; no dates, file paths or round names left in the rulebook (only in History and this Handoff, on purpose). Settled: Part 7's 16 bold topic lines became headings, and the three research groups became sub-headings, so Part 7 matches the other Parts. Same words.

[[14-0150]]
**Next, in order**

[[14-0151]]
1. Word-by-word audit, one Part at a time: Part 1 is done; Part 2 is checked (nothing lost; line width matched to Part 1; the satisfying spring motion rule written under Motion, with landing spots in the theme's accent colour). Part 2 is finished (spacing: 48 normal top, 64 and 80 only when needed; "plus small tweaks per task" restored). Next: Part 3, heading by heading. Heading 1 (The frame) is checked: nothing lost; Undo and Redo taken out of the top bar order. The search result now gets a fading ink outline instead of a glow. Heading 2 (Bars) is checked: nothing lost; iPhone Undo on the row and Redo in ⋯ (can be added); the Action bar's pin and » fold are separate buttons; hold the circle to move it, tap to open; Undo and Redo first on the tool bar. Headings 3 and 4 (More, sheets, dialogs and menus; Toasts and messages) are checked: nothing lost; small dialogs settled as corner 20. Heading 5 (Sizes) is checked: nothing lost; one layer list. Headings 6 to 8 (Customising; Touch, layers and cards; Devices and Obsidian) are checked: nothing lost. Heading 9 (Tools and menus) is checked: nothing lost; every Version 1 line is under Tools and menus, Bars, More, or Part 2 (Icons, Principles). Headings 10 to 12 (Screen feedback; My words by area; What the products already have) are checked: nothing lost. Headings 13 to 23 are checked: nothing lost (source file names left out on purpose). Settled: one delete wording everywhere, "Are you sure you want to delete \[name\]?" in danger red. Headings 24 and 25 (the screen pictures) are checked: all 55 pictures and their notes are there. Part 3 audit is finished. Next: Part 4 (Visuals), then Parts 5 to 8. Each line of Version 1 is checked against Version 2; every difference is asked about one by one.

[[14-0152]]
2. Every part of Version 1 is built into Version 2, the History tab included (see Done). Word-by-word audit of Parts 4 to 8 is done: nothing lost; every Part 4 picture (61) and the Part 5 diagram are there. Filled in: Part 5 heading back to "How the context became the diagram" (Version 1's word); the research note line "(Read from the takeaways of three research notes: AI design tooling, design-system practice, taste elicitation.)" at the end of Research behind the method; Part 7's opening line back to its full list; "with very long lines cut short" in Part 8's owner-decisions row. Two empty "to come" placeholders for Parts 7 and 8 were removed. I confirmed the audit is complete. A full Word copy with every picture at full size is in my Google Drive folder on the PC (My Drive, "Design Rulebook Version 2.docx"), checked part by part against this doc; a copy of the Word file is also saved inside this doc (kept on purpose). Next: plan the skills fresh, one question at a time. Earlier skill planning was dropped.

[[14-0153]]
**Open questions for me**

[[14-0154]]
None right now.

[[14-0155]]
**Prompt to start the next chat**

[[14-0156]]
> Continue my Design Rulebook Version 2 (https://claude.ai/artifact/HZhWJg57UkqbGy3bcsh3mo). Read the "Handoff for the next chat" section at the end of it first and follow its rules. Do not change Version 1. The word-by-word audit is complete and approved; only the skills are left. Plan the skills fresh, one question at a time, with options explained and a recommendation.
