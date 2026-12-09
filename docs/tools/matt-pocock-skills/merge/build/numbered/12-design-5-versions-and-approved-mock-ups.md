[[12-0001]]
## 5. Versions

[[12-0002]]
One fixed piece of content is redrawn in every version, so each new diagram skill can be judged side by side against the last.

[[12-0003]]
### How the version test works

[[12-0004]]
- **Fixed test subject:** Anthropic's guide on how to make a skill ([Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)). It stays the same in every version.

[[12-0005]]
- **Each version** redraws that same content, using whatever diagram skills we have added by then.

[[12-0006]]
- **Each version records:** the diagram, how the content was turned into it, what we used, the style choices, and my verdict.

[[12-0007]]
- **Compare** versions side by side to judge whether a skill made the picture better and more to our liking.

[[12-0008]]
### How we got here

[[12-0009]]
1. Asked what "graph engineering" is; three meanings came up (knowledge graphs, AI agent workflows, graph databases).

[[12-0010]]
2. Looked at pictures of each; my YouTube slide matched AI agent workflows.

[[12-0011]]
3. Lesson from the slide: draw the steps first, so weak steps become visible and can be fixed.

[[12-0012]]
4. Tried examples from our app: mind map (too complex), note to flashcard (no loop), flashcard review (had a guessing step that rarely applies).

[[12-0013]]
5. Settled on making a skill in Claude Code: it has a real loop and its source is fixed, so it works as a test subject.

[[12-0014]]
6. Drew it, checked it, showed me, added it here.

[[12-0015]]
### Working rules

[[12-0016]]
These hold only for this version test, not for the rest of the design work.

[[12-0017]]
- Only this doc is changed; nothing else in the project.

[[12-0018]]
- No word limit here: note everything, to split into several skills later.

[[12-0019]]
- Same test subject every version; only the diagram method changes.

[[12-0020]]
### Version 1: baseline, no diagram skill

[[12-0021]]
**Diagram**

[[12-0022]]
&#91;image: How to make a skill in Claude Code, drawn as a graph: try the task without a skill, note where Claude struggles, write 3 tests, write SKILL.md, run the tests, all pass? then use it; failures and new problems loop back to SKILL.md\]

[[12-0023]]
The yellow "no" line is the test-and-fix loop; the bottom line is the real-use loop.

[[12-0024]]
**How the context became the diagram**

[[12-0025]]
1. **Gather the context.** Collect the source: our conversation plus Anthropic's guide.

[[12-0026]]
2. **Find the shape.** Decide what kind of thing it is: a straight list, a loop, a branch or a hierarchy. Making a skill is a sequence with one decision and two loops.

[[12-0027]]
3. **Cut it into steps.** One box per step: a bold action name ("Write 3 tests") plus at most one short line of detail.

[[12-0028]]
4. **Draw the connections.** Arrows show order. The decision gets labelled exits ("yes", "no"). Each loop gets a line saying why it loops back.

[[12-0029]]
5. **Lay it out for reading.** Left to right, then wrap to the next row. The main path stays straight; loops run around the outside so no lines cross.

[[12-0030]]
6. **Use colour for meaning.** Blue = start, purple = the key step, yellow = the decision, green = the end. Everything else stays black.

[[12-0031]]
7. **Cut words.** The diagram holds only names and short labels; the full explanation stays in the text beside it.

[[12-0032]]
8. **Check it.** Render it, look at it, fix overlaps, then show it to me before adding it here.

[[12-0033]]
**What we used**

[[12-0034]]
- **Idea:** a YouTube slide, "Make it draw the graph, from input to output".

[[12-0035]]
- **Content:** Anthropic's skill authoring guide.

[[12-0036]]
- **Tools:** a hand-written SVG image, checked by rendering it in a browser. No diagram skill yet, which makes this the baseline.

[[12-0037]]
**How to recreate it**

[[12-0038]]
Paste this prompt, with the next diagram skill loaded:

[[12-0039]]
> Read Anthropic's skill authoring best practices. Turn "how to make a skill" into one diagram. Find its shape first, one box per step, labelled arrows, loops routed around the outside, colour only for meaning, short labels only. Render and check it before showing me. Then tell me how you turned the content into the diagram.

[[12-0040]]
**Verdict**

[[12-0041]]
- [ ] My rating of Version 1 and what I would change: open.

[[12-0042]]
### Next versions

[[12-0043]]
- Version 2: redraw the same guide with a diagram skill I share (candidates from GitHub: skill-flowchart, diagram-design, graph-engineering). Record it the same way and compare with Version 1.

[[12-0044]]
## 5b. Approved mock-ups: what was approved and why

[[12-0045]]
Each row: what I approved, the conditions I set, and why I likely approved it: Claude's reading of the reason, written so I can correct it later. Where a "why" is wrong, edit it; the corrected reason becomes a rule. Where a later rule in Parts 1 to 3 differs (for example where Undo and Redo sit, or glow), that later rule wins most of the time; the old approvals stay as a record. When planning, or whenever I could confirm it better, ask me first.

[[12-0046]]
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

[[12-0047]]
**Patterns behind the approvals (Claude's reading)**

[[12-0048]]
- I approve when every old function is kept and something gets simpler.

[[12-0049]]
- I approve familiar models (GoodNotes, Kindle, Notion) improved with my own wishes, never copied.

[[12-0050]]
- I approve calm: no loud previews, no repeated hints, no surprise moves.

[[12-0051]]
- I approve control I can see and undo: live previews, glow, Undo, Reset.

[[12-0052]]
- I reject too many changes at once (Settings v4).

[[12-0053]]
- I approve with conditions: small fixes go into the build rather than blocking the picture.
