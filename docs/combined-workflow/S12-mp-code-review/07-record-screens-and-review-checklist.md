# S12 · part 7 of 7 · Screens and the review checklist (V2 record)

Part of [S12 · Two-axis review: standards and spec](../S12-mp-code-review.md) (contents, and how our workflow fits Matt's /mp-code-review). The screen rules, a few visual lines and the review checklist as kept in the original Design Rulebook Version 2.

## Our workflow, word for word (V3) · 111 blocks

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


---

[← 6. The theme (V2 record)](06-record-theme.md) · [Contents](../S12-mp-code-review.md)
