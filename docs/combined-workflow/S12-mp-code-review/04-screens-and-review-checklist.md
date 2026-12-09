# S12 · part 4 of 7 · Screens and the review checklist

Part of [S12 · Two-axis review: standards and spec](../S12-mp-code-review.md) (contents, and how our workflow fits Matt's /mp-code-review). Sheets, dialogs and menus, toasts, sizes, customising, touch and cards, and the checklist for every design and review.

## Our workflow, word for word (V3) · 80 blocks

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


---

[← 3. The theme](03-theme.md) · [Contents](../S12-mp-code-review.md) · [5. Design principles (V2 record)](05-record-principles.md) →
