# S26 · Writing skills, CLAUDE.md and docs for agents

> **Matt's /writing-for-agents:** Writing documents for agents. Use when creating or editing skills, or modifying AGENTS.md or CLAUDE.md.  
> Skill file: [.claude/skills/writing-for-agents/SKILL.md](../../.claude/skills/writing-for-agents/SKILL.md) · his guide: [writing-for-agents.md](../tools/matt-pocock-skills/docs/productivity/writing-for-agents.md)


## How our workflow fits here

- **Fit:** V3 STE and two-layer writing, visuals, copy-paste and how to build a skill ([01-0099](S26-writing-for-agents.md#b01-0099)) are our rules for writing for agents. /writing-for-agents adds context pointers and the two loads; they match V3 briefs that point to files.
- **Plain:** The style guide for notes and skills Claude reads.

<sub>Note from ticket T1.</sub>

- **Fit:** Briefs under 200 words with file pointers; reports and reviews have line caps; we fork every community skill before use; give limits only as risk needs.
- **Plain:** Short notes, pointing to the full file, like a sticky note on a folder.

<sub>Note from ticket T2.</sub>

- **Fit:** Write every text for the owner in plain words: sentence case, short rules of about twelve words, specific names. These rules also govern how Claude words skills and CLAUDE.md.
- **Plain:** Talk to the owner the way you would to a friend, not in jargon.

<sub>Note from ticket T3.</sub>

- **Fit:** Claude picks a diagram by the reader's main need, draws it in the approved style, and writes the doc by the V3 working rules. Before Claude uses an outside skill, it reads it, then keeps its own changed copy (fork) with the licence file ([11-0166](S26-writing-for-agents.md#b11-0166)..[11-0167](S26-writing-for-agents.md#b11-0167), [04-0031](S26-writing-for-agents.md#b04-0031)..[04-0033](S26-writing-for-agents.md#b04-0033)).
- **Plain:** Choose the picture that makes the reader understand fastest, and taste a guest chef's recipe before you copy it into our own cookbook.
- **Fit:** The owner's note-making style ([10-0452](S26-writing-for-agents.md#b10-0452)..[10-0458](S26-writing-for-agents.md#b10-0458) and its V2 record twin [15-0840](S26-writing-for-agents.md#b15-0840)..[15-0846](S26-writing-for-agents.md#b15-0846)) sits here, with Visuals over words: keywords, flow arrows, cycle notes, 10 to 20 big lines a page.
- **Plain:** How the owner likes notes drawn: few words, arrows and loops.
- **Also:** [11-0291](S99-our-own.md#b11-0291)..[11-0303](S99-our-own.md#b11-0303) (other projects) is in S99, with its V2 record [15-1243](S99-our-own.md#b15-1243)..[15-1255](S99-our-own.md#b15-1255).

<sub>Note from ticket T5.</sub>

## Our workflow, word for word (V3) · 330 blocks


<sub>From V3: Workflow › Rules that apply throughout</sub>

<a id="b01-0089"></a>

- **Read community skills before installing.** Security scanners flag some as risky, so check what a skill does first.


<sub>From V3: Workflow › Skill: how we build one</sub>

<a id="b01-0099"></a>

#### Skill: how we build one

<a id="b01-0100"></a>

Every new skill is built with /skill-creator and follows the format of Anthropic's published skills ([anthropics/skills](https://github.com/anthropics/skills)). A skill is treated like a spec: it is done when its tests prove it works.

<a id="b01-0101"></a>

**The format.** A skill is a folder. Only SKILL.md is required. SKILL.md starts with a header (name and description), then the instructions.

<a id="b01-0102"></a>

```
---
name: skill-name
description: What the skill does and when to use it.
---

Instructions go here.
```

<a id="b01-0103"></a>

**Rules for writing one**

<a id="b01-0104"></a>

- **name:** lowercase, with hyphens for spaces.

<a id="b01-0105"></a>

- **description** decides when the skill is used, so every "when to use" goes here, not in the body. Make it a little pushy: Claude tends to use skills less often than it should.

<a id="b01-0106"></a>

- **Three loading levels.** The name and description are always visible to Claude. The body loads only when the skill is used. Files in scripts/, references/ and assets/ load only when the body points to them.

<a id="b01-0107"></a>

- **Keep SKILL.md under about 500 lines.** Move longer material into references/ and say in the body when to read each file.

<a id="b01-0108"></a>

- **Explain why, not just what.** Plain reasons work better than all-caps MUST rules. Add examples, and give the exact output template when the format matters.

<a id="b01-0109"></a>

- **No surprises.** A skill does only what its description says.

<a id="b01-0110"></a>

**Steps with /skill-creator**

<a id="b01-0111"></a>

1. **Capture the intent:** what the skill should do, when it should trigger, what it outputs, and whether it needs tests.

<a id="b01-0112"></a>

2. **Interview for edge cases:** inputs, outputs, example files, what counts as success.

<a id="b01-0113"></a>

3. **Draft SKILL.md** in the format above.

<a id="b01-0114"></a>

4. **Write 2–3 realistic test prompts** in an evals/ folder, the way a real user would ask.

<a id="b01-0115"></a>

5. **Run each test with and without the skill,** then compare and review the results.

<a id="b01-0116"></a>

6. **Rewrite from the feedback** and repeat until the results are right.

<a id="b01-0117"></a>

7. **Tune the description** so the skill triggers at the right moments.

<a id="b01-0118"></a>

**Update, tests first (added 8 Dec).** Before step 3, run the task once without the skill and note where Claude struggles. Then write 3 tests for those gaps, and only then draft SKILL.md. This follows Anthropic's skill guide ("build evaluations first") and the Design Rulebook.

<a id="b01-0119"></a>

Worked examples: /in-your-own-words is the smallest possible skill, one instruction. /skill-creator is a full one, with scripts, references and a test setup.


<sub>From V3: Skills</sub>

<a id="b02-0007"></a>

**Planned design skills** (from the Sketchbook Modular Architecture Specification, not yet built): one router skill (sketchbook-core-router) plus four skills: sketchbook-surface-tokens, sketchbook-interactions-physics, sketchbook-visual-diagrams and sketchbook-screens-taste-audit. The design rules they will hold are on Principles › Design.


<sub>From V3: Principles › Management › Length caps</sub>

<a id="b04-0025"></a>

#### Length caps

<a id="b04-0026"></a>

A brief is under 200 words and points to files instead of pasting them. Helper reports are 15 lines at most, summaries under 20, reviews under 25.

<a id="b04-0027"></a>

Used in: Execute, and any chat that uses helpers.


<sub>From V3: Principles › Management › Read community skills before installing</sub>

<a id="b04-0031"></a>

#### Read community skills before installing

<a id="b04-0032"></a>

Security scanners flag some as risky, so check what a skill does first.

<a id="b04-0033"></a>

**Added 9 Dec: our own copy of every skill.** For every community skill we use, learn from it, then make our own copy (a fork) with our changes, and use only our copy. Keep the original's licence file. Updates to the original never change our copy; we check them by hand and take only what we want. First example: the diagram skill in Design › 4. Visuals.

<a id="b04-0034"></a>

In plain words: every recipe we borrow gets written into our own café recipe book, so nobody else can change our menu.

<a id="b04-0035"></a>

Used in: Skills.


<sub>From V3: Principles › Spec</sub>

<a id="b05-0013"></a>

**Freedom matches risk.** Give Claude only as many limits as the task's risk needs. This rule comes from Anthropic's skill guide ("degrees of freedom"). Where many ways can work, give the goal and let Claude choose the way. Where a small mistake can break something, give the exact steps. Example: a new screen layout has many good answers, so the spec gives only the goal. A database change or an install has one safe way, so the spec gives the exact steps. Use this rule for specs, skills, plans and briefs. Used in: Spec-first preparation, Plan mode, Execute, Skill: how we build one.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › The core principles</sub>

<a id="b08-0102"></a>

**10. Plain words, the same everywhere.**

<a id="b08-0103"></a>

- One-line explanations in everyday language.

<a id="b08-0104"></a>

- Sentence case: "Time range", not "Time Range".

<a id="b08-0105"></a>

- A rule is about twelve words.

<a id="b08-0106"></a>

- Specific names: "Fountain pen", not "Pen"; "Time range", not "Period".


<sub>From V3: Design › 3. App screens › The frame › My own note-making style</sub>

<a id="b10-0452"></a>

#### My own note-making style

<a id="b10-0453"></a>

- I don't type or write full sentences. A big page holds only 10 to 20 big lines.

<a id="b10-0454"></a>

- **Keyword notes:** only the key words. Example from learning spec-driven development: a bullet "Done when proven".

<a id="b10-0455"></a>

- **Flow notes:** a big down arrow links one idea to the next. Example: "Done when proven" ↓ "proven to me" ↓ "when it's done, share proof".

<a id="b10-0456"></a>

- **Cycle diagrams:** a process drawn in a circle with arrows, so it reads as a loop, not a straight line. Example: build → test → review → fix → review by me → install → final review → repeat.

<a id="b10-0457"></a>

- I always make my notes this way, and "these always work for me".

<a id="b10-0458"></a>

- The name for it: visual note-taking (keyword notes, flow notes and cycle diagrams); with small drawings or icons added, it is called sketchnoting.


<sub>From V3: Design › 4. Visuals</sub>

<a id="b11-0001"></a>

#### 4. Visuals

<a id="b11-0002"></a>

How the AI picks a diagram, the seven diagram types, and how each kind of visual looks.


<sub>From V3: Design › 4. Visuals › How the AI picks a diagram</sub>

<a id="b11-0003"></a>

#### How the AI picks a diagram

<a id="b11-0004"></a>

The AI follows these steps in order, top to bottom, every time it makes a diagram:

<a id="b11-0005"></a>

1. **Pick the main purpose.** Ask what the reader needs to understand most. Purposes: process (steps in order), structure (how parts fit), ideas (mind maps, brainstorming), connections (what links to what), data (charts), comparison (side-by-side choices).

<a id="b11-0006"></a>

2. **Tie? Make two diagrams.** If two purposes are equally strong, draw two small diagrams instead of one crowded one.

<a id="b11-0007"></a>

3. **Choose the skills.** There will be several diagram skills. Use whichever fit the purpose, mixing them if needed.

<a id="b11-0008"></a>

4. **Too big? Zoom in.** If one step holds too much, draw a small diagram of it beside the main one, of any type and with whichever skill fits, linked to that step by an arrow. Example: a process loop where one step opens into its own flowchart.


<sub>From V3: Design › 4. Visuals › How the AI picks a diagram › The seven diagram types</sub>

<a id="b11-0009"></a>

#### The seven diagram types

<a id="b11-0010"></a>

Three groups, each answering one question. The AI asks which question the reader has, then picks from that group.

<a id="b11-0011"></a>

1. **How does it work?**
   - **Flowchart:** steps, loops and decisions.
   - **Timeline:** what happens when (plans, Gantt, week planner, focus grid).

<a id="b11-0012"></a>

2. **How does it fit?**
   - **Mind map:** ideas that branch and link (topics, notes, Obsidian-style connections).
   - **Board:** items you move around (brainstorming, Kanban, Miro-style planning).

<a id="b11-0013"></a>

3. **What does it look like?**
   - **Image:** design references with notes right beside each picture.
   - **UI mockup:** an app screen before it is built, from rough wireframe to polished mockup.
   - **HTML view:** a page to click, compare and pick (charts, comparisons, pickers that show options side by side).


<sub>From V3: Design › 4. Visuals › How the AI picks a diagram › The seven diagram types › Reference pictures by type</sub>

<a id="b11-0014"></a>

#### Reference pictures by type

<a id="b11-0015"></a>

Ideas only; colours and style come from the theme.

<a id="b11-0016"></a>

**Timeline**

<a id="b11-0017"></a>

&#91;image: Reference: week planner with days across, hours down and soft-coloured study blocks\]

<a id="b11-0018"></a>

Week planner: days across, hours down; rounded pastel blocks, each with a small tag, a title and a time; a side panel with the overall % in a donut.

<a id="b11-0019"></a>

&#91;image: Reference: progress grid with days across and weeks down\]

<a id="b11-0020"></a>

Focus grid: only the "Progress Report" grid (bottom right). Days across, weeks down; a darker square means more focus. Theme colours, not red.

<a id="b11-0021"></a>

**Board**

<a id="b11-0022"></a>

&#91;image: Reference: four framed areas on one board: flow chart, brainstorm, to-do columns, timeline\]

<a id="b11-0023"></a>

Miro-style board: four tools on one page, each in its own rounded box; sticky notes in colour groups; cards with a coloured edge and a status label.

<a id="b11-0024"></a>

&#91;image: Reference: plan grid with months across and areas down, big sticky notes and arrows\]

<a id="b11-0025"></a>

Plan grid: months across, areas down, each area with a title and a short question; big bright sticky notes for goals; the arrows and visual markers are awesome too; clean white board, soft colours, lots of space.

<a id="b11-0026"></a>

**HTML view (data and charts)**

<a id="b11-0027"></a>

&#91;image: Reference: donut chart with small numbers beside it\]

<a id="b11-0028"></a>

Donut with numbers beside it: one look shows everything; each number small and quiet, a label on top and a small change under it.

<a id="b11-0029"></a>

&#91;image: Reference: dashboard split into neat blocks: table, bar chart and big numbers\]

<a id="b11-0030"></a>

Dashboard in blocks: one block per kind of information, each with a small grey title; table rows show a % with a thin bar; a row turns light red when something is off.

<a id="b11-0031"></a>

**Flowchart, mind map, image and UI mockup:** the flowchart's look is in the "Style choices" table and Part 5 (Versions); mind map pictures are under the mind map headings below; image and UI mockup pictures are in Part 3 (App screens).


<sub>From V3: Design › 4. Visuals › How the AI picks a diagram › Flowchart: style choices</sub>

<a id="b11-0032"></a>

#### Flowchart: style choices

<a id="b11-0033"></a>

The flowchart's starting look, from the first test diagram (Part 5, Versions). Later versions change it only where Part 5 says so.

<a id="b11-0034"></a>

| Element | Choice |
| --- | --- |
| Canvas | 960 × 470, off-white background, one title line at the top |
| Font | Helvetica / Arial; bold for step names, smaller regular text for detail |
| Boxes | Rounded rectangles, white fill, coloured border only |
| Numbering | Each step numbered (1–7) inside its box |
| Arrows | Solid dark lines with arrowheads; straight on the main path |
| Loops | Routed around the outer edge, each with a short label |
| Colour | Blue start, purple key step, yellow decision, green end |
| Words | About 5 words per box at most |


<sub>From V3: Design › 4. Visuals › How the AI picks a diagram › Mind map</sub>

<a id="b11-0035"></a>

#### Mind map

<a id="b11-0036"></a>

- **Main: A, the sketchnote poster.** Topic in a centre circle, outlined drawn icons, a word next to every drawing, clean ink lines (never paint-brush lines). "I liked icons and text here, it's clean and easy to understand; also I can see small doodles or emoji, it's lovely."

<a id="b11-0037"></a>

- **Second theme: B, the notebook page.** "Very clear, will be used in some concepts."

<a id="b11-0038"></a>

- The night version is liked too.

<a id="b11-0039"></a>

- Liked earlier: organic branches, labelled containers, a tidy tree. Clouds are not the default, but there is no rule against them: add them whenever they make a map more interactive and appealing. Mind maps can have different themes and ready-made shapes.

<a id="b11-0040"></a>

- The app's mind maps come in three themes: Calm, Bold and Paper.

<a id="b11-0041"></a>

&#91;image: Reference: mind map A, the sketchnote poster\]

<a id="b11-0042"></a>

A, sketchnote poster (main): topic in a centre circle, numbered branches, drawn icons, a word next to every drawing.

<a id="b11-0043"></a>

&#91;image: Reference: mind map B, the notebook page\]

<a id="b11-0044"></a>

B, notebook page (second theme): lined paper, labelled boxes, open arrows, little lists.

<a id="b11-0045"></a>

&#91;image: Reference: mind map night version\]

<a id="b11-0046"></a>

Night version on warm dark paper (liked). The look is the reference; the colours follow the Night theme's charcoal (Part 2), not this warm brown.

<a id="b11-0047"></a>

**My words**

<a id="b11-0048"></a>

"I liked the icons, and the topic in a circle in the centre: loved it. The way the diagrams are outlined, I loved them. But they need to be more descriptive: a word should be near each. I hated the paintbrush lines on the branches. I want it more like an artist's creation." Branch colours did not work well; watercolour zones only partly. The current mind map in "Prompting well" was also really pretty: keep it as a theme.

<a id="b11-0049"></a>

**How a sketch mind map is drawn**

<a id="b11-0050"></a>

- Centre: an ellipse about 320 × 140, title size 36, a pale accent fill.

<a id="b11-0051"></a>

- Branches: 5 to 8, spread evenly round the centre; branch label size 24; a thick arrow (stroke 4) from the centre; one colour per branch.

<a id="b11-0052"></a>

- Sub-items: 2 to 4 per branch, further out, size 18, thin lines (stroke 2), the branch's colour, with air between them.

<a id="b11-0053"></a>

- One doodle (about 80 px) beside each branch label; key words highlighted with a translucent highlight behind the text.

<a id="b11-0054"></a>

- Paper follows the theme (Part 2, Colours): cream by day; the Night theme's colours at night, with light ink, as in the liked night picture above.

<a id="b11-0055"></a>

- What reads well: one image in the centre, short key words, branches thick at the root and thin at the tips, air between branches, at least three colours with one per branch, hierarchy by line weight and lettering size.


<sub>From V3: Design › 4. Visuals › How the AI picks a diagram › Diagram and page taste</sub>

<a id="b11-0125"></a>

#### Diagram and page taste

<a id="b11-0126"></a>

My gallery picks, each with its picture.

<a id="b11-0127"></a>

- A small diagram plus a small box: neat, clean, lots of information yet cleanly presented.

<a id="b11-0128"></a>

&#91;image: Reference Y3: small diagram plus small box\]

<a id="b11-0129"></a>

- A dashboard with percentages, cards and charts at the top: readable without thinking.

<a id="b11-0130"></a>

&#91;image: Reference Y4: dashboard with percentages, cards and charts at the top\]

<a id="b11-0131"></a>

- A file finder like Mac or Windows folders: familiar.

<a id="b11-0132"></a>

&#91;image: Reference: file finder like Mac or Windows folders\]

<a id="b11-0133"></a>

- Clean, balanced spacing and good-quality diagrams.

<a id="b11-0134"></a>

&#91;image: Reference Y6: clean, balanced spacing, good-quality diagrams\]

<a id="b11-0135"></a>

- Diagrams that look interactive and human-made; many sections, organised.

<a id="b11-0136"></a>

&#91;image: Reference: diagrams that look interactive and human-made\]

<a id="b11-0137"></a>

- The font and the drawn arrows; learning from annotated screenshots.

<a id="b11-0138"></a>

&#91;image: Reference: the font and the drawn arrows\]

<a id="b11-0139"></a>

- Font and objects that read like a visual story, a book vibe: loved.

<a id="b11-0140"></a>

&#91;image: Reference Y10: font and objects that read like a visual story, a book vibe. Loved\]

<a id="b11-0141"></a>

- A centred story path (good for build stages), text over diagrams; overall only average.

<a id="b11-0142"></a>

&#91;image: Reference Y11: centred story path (good for build stages), text over diagrams\]

<a id="b11-0143"></a>

- A graph synced with the image, translucent: loved.

<a id="b11-0144"></a>

&#91;image: Reference Y15: graph view that is visually appealing, synced with the image, translucent. Loved\]

<a id="b11-0145"></a>

- Few words, deep meaning through diagrams and flowcharts, sections forming a dashboard: "awesome".

<a id="b11-0146"></a>

&#91;image: Reference Y20: few words, deep meaning through diagrams and flowcharts, sections forming a dashboard\]


<sub>From V3: Design › 4. Visuals › How the AI picks a diagram › My visual principle</sub>

<a id="b11-0147"></a>

#### My visual principle

<a id="b11-0148"></a>

**In one line:** complex things become a page where the picture does the explaining and the words only label it.

<a id="b11-0149"></a>

What my reference pictures share:

<a id="b11-0150"></a>

- Hand-made, not boxed: handwriting, hand-drawn arrows, small doodles; never a grid of grey rectangles.

<a id="b11-0151"></a>

- One idea in the middle, five to eight branches outward, each branch a short phrase plus a tiny picture.

<a id="b11-0152"></a>

- Picture before words: a bicycle, a bomb, a ballot box carry the idea; the words only label it.

<a id="b11-0153"></a>

- Warm paper, few colours: cream or white paper, black ink, three or four accent colours used for meaning (one per branch), highlights under key words.

<a id="b11-0154"></a>

- Playful but orderly: lettering size makes the hierarchy (big title, medium branch names, small details).

<a id="b11-0155"></a>

- Dashboards calm and data-rich: big numbers, soft tiles, lots of air.

<a id="b11-0156"></a>

**Look per page kind (switchable per page):**

<a id="b11-0157"></a>

| Page kind | Look | Notes |
| --- | --- | --- |
| Summary boards, mind maps | Sketch: hand-drawn lines and font, doodles, warm paper | I may draw over it on the iPad; the generated part is the skeleton |
| Feature maps, big data sets, trackers | Clean: one colour per group, titled group frames, readable at every zoom | order over charm |
| Study pages | the app's design system as built | unchanged |
| Home, tracker dashboards | dashboard: big numbers, tiles, charts | numbers at a glance |

<a id="b11-0158"></a>

**Drawings:**

<a id="b11-0159"></a>

- Every generated drawing is an editable Excalidraw or Canvas file, never a flat picture.

<a id="b11-0160"></a>

- Free doodle and icon libraries may be used, plus a library of our own drawn in the Excalidraw style, reused everywhere for consistency.

<a id="b11-0161"></a>

- No AI-generated pictures that cost money.

<a id="b11-0162"></a>

- Each look starts with ONE sample I approve; then the rest follow.

<a id="b11-0163"></a>

- Hand-made feel: roughness 1 (artist) or 2 (cartoonist); font Excalifont (the free successor of Virgil), or a custom font; stroke widths 1, 2 or 4.

<a id="b11-0164"></a>

- Colours come from the final palette (Part 2), not older sketch colours.

<a id="b11-0165"></a>

- Clean look (Canvas): a column per layer, nodes stacked evenly with even gaps, one colour per group, the group label names the area; arrows only between neighbouring layers.

<a id="b11-0166"></a>

**Diagram skill: coleam00/excalidraw-diagram-skill (read 9 Dec 2026; safe to install).** Change three settings before use. Lines: use roughness 1 or 2 and Excalifont, not the skill's straight lines and code font. Paper: always draw on the default paper already chosen, warm cream by day and charcoal at night. Every app lets the user change the paper in Settings (for example dotted, lined, plain white, yellowish or dark), so drawings never pick their own paper. Colours: replace the skill's colour file with the final palette (Part 2).

<a id="b11-0167"></a>

**Our own copy of the skill.** Do not install the original and edit it in place. Learn from everything the skill offers now, then make our own copy of it (a fork) that holds all our changes: lines, paper, colours and the box style. Use our copy in Claude Code and in our own apps. Keep the original's licence file in the copy. Updates to the original never change our copy; we check them by hand and take only what we want.

<a id="b11-0168"></a>

In plain words: we learn a guest chef's recipe, then write it into our own café recipe book with our changes. If the chef changes the recipe later, our book stays the same, and we decide whether to try the new version.

<a id="b11-0169"></a>

**Box text style (fixed):** write box text in deep violet (#3a3566) with a thin cream-white glow (#fbf8ef) behind the letters. No black text. **Boxes and arrows (follow the theme):** by default, pastel fills (#dae7f3, #e6e1f0, #f5e9d3, #dcece2) with one dark ink outline (#141c2b). Nothing is drawn outside the box. **Spacing:** leave room for every arrow to show in full. Make gaps and heights a little uneven on purpose (for example gaps of 30, 34 and 31, boxes 1 or 2 px higher or lower), so it looks hand-placed but stays planned.

<a id="b11-0170"></a>

In plain words: the writing always wears the same outfit, violet with a soft white glow, like the café's own handwriting on every sign. The boards it is written on can change with the season, and they are set out by hand, never in a stiff grid.

<a id="b11-0171"></a>

&#91;image: Approved box style: pastel boxes, ink outline, violet text with a cream glow, hand-placed spacing\]

<a id="b11-0172"></a>

Approved box style, 9 Dec 2026: pastel fills, one ink outline, violet handwriting with a cream glow, slightly uneven spacing so every arrow shows.

<a id="b11-0173"></a>

**Artist look (chosen 9 Dec 2026, from the cycle diagram).** Purpose: drawings look hand-drawn by a doodle artist, in the same style as the Obsidian theme. Why: a perfectly smooth line looked machine-made, and a double sketch line looked messy; the Obsidian rulebook asks for "ink (slightly wobbly) and clean only". Chosen: each box is one continuous ink stroke (stroke width 2, ink #141c2b) with soft rounded corners (radius 12) and a small, slow wobble; the stroke runs a little past its start at the top-left corner, where the pen starts and stops, copied from the side bar's hand-drawn ink outline on the open item. Arrows use the same gentle ink line (stroke width 1.8), with rounded bends and small solid arrowheads.

<a id="b11-0174"></a>

In plain words: an artist draws round each box once with a good pen, without lifting it, and finishes a little past where they started. The hand moves a little, so the line is not ruler-straight, but it stays neat.

<a id="b11-0175"></a>

**Lettering (chosen 9 Dec 2026).** Purpose: words that read easily and feel hand-lettered. Why: Excalifont felt plain; Caveat Bold gives a sign-painter feel. The text was first too small and thin, then too big and touching the borders; these sizes are the balance. Chosen: Caveat Bold (free font, Open Font License), the "custom font" the Drawings rule allows. On a 1040 px wide drawing with 164 px wide boxes: box text 26 px, title 30 px, loop and note labels 22 px, line gap 26 px for two-line labels. Colour unchanged: deep violet #3a3566 with a thin cream-white glow #fbf8ef. Each label is centred on its box by measuring the real text. Clear space between the words and the border on all four sides.

<a id="b11-0176"></a>

In plain words: the words look like a sign painter wrote them, big enough to read across the café, always in the middle of the sign, with a clean edge all the way round.

<a id="b11-0177"></a>

**Box sizes (chosen 9 Dec 2026).** Purpose: a tidy, hand-placed look. Why: large height differences looked careless; a box with a short word (such as Grill) only looks smaller. Chosen: every box in one drawing has the same width; heights differ by 1 or 2 px only.

<a id="b11-0178"></a>

In plain words: every box is cut from the same size card, with only a tiny hand-made wobble.

<a id="b11-0179"></a>

**Many pastel colours together (chosen 9 Dec 2026).** Purpose: each box is easy to tell apart, and the whole set feels calm and premium. Why: four colours repeating looked dull; colours picked by eye did not match; neighbours looked alike (Spec-first prep and Validation, Plan mode and Execute); and brighter "pop" boxes broke the pastel theme, so they were removed. Chosen, learned from fashion and fabric designers (calm, dusty tones look premium): all ten colours share the same pastel lightness and softness (OKLCH lightness 0.89 to 0.94, chroma 0.03 to 0.06), with no bright boxes; boxes that touch (side by side, and above and below) sit far apart on the colour wheel, warm next to cool; proven fashion pairs sit together: powder blue with butter, dusty rose with moss, lilac with grapefruit; the cream paper is the warm backdrop that ties them together. The ten colours, in order: powder blue #cceafc, butter #f5ecc6, dusty rose #f8d8dc, moss #d8e9cf, lilac #eadcfc, grapefruit #ffd4c6, mint #cdefe2, dusty blue #d1dff2, clay #f3d8c4, lime #ddeec4. The four earlier default fills stay for drawings of four boxes or fewer.

<a id="b11-0180"></a>

In plain words: think of ten macarons from one bakery. Each is a different flavour, but all are baked to the same soft shade, and no look-alikes sit side by side, so the tray looks premium and calm.

<a id="b11-0181"></a>

&#91;image: Cycle diagram showing the artist look, lettering, box sizes and ten pastel colours\]

<a id="b11-0182"></a>

Approved artist look, 9 Dec 2026: the cycle diagram on the Workflow tab.


<sub>From V3: Design › 4. Visuals › How the AI picks a diagram › Charts and project visuals</sub>

<a id="b11-0183"></a>

#### Charts and project visuals

<a id="b11-0184"></a>

- **Clean bars, exact numbers on request.** Bars stay clean; a toggle under them shows the exact percent. "Show numbers" is closed by default and stays open on that device until I close it (not synced).

<a id="b11-0185"></a>

- **Time shown by length, not clock.** Day plan blocks are sized by how long they take (2 h, 3 h), with no clock times.

<a id="b11-0186"></a>

- **Charts I loved:** the plan-against-actual chart (keep it); a themed done and pending visual with an "at this pace" time; time and cost side by side, totals by default, with a date filter. Keep every purpose chart built before.

<a id="b11-0187"></a>

- **Flow over time.** The Flow view is the journey over time with time and cost: simple on top, depth on tap. A flowchart view shows the whole flow in one easy picture beside the mind map.

<a id="b11-0188"></a>

- **Hill chart and budget bar.** Each part shows a hill chart from "Finding out how" (left) to "Only doing it" (right), and a budget bar written as text, such as ▰▰▰▱▱▱ 1.5 of 3 days · then we cut, not add days. Status colours in plan maps: done green, building orange, to do grey.

<a id="b11-0189"></a>

- **Board cards** have a picture on top; the dashboard sits at the top of the board.

<a id="b11-0190"></a>

- **The graph is the real Obsidian graph,** never a drawn copy: coloured by life area (or by part, for a project), home pages (maps) shown in gold, archives hidden. My own graph settings are never changed.

<a id="b11-0191"></a>

- **Canvas maps:** one colour per part, titled group frames, a readable default zoom and status chips; Excalidraw where it looks better.


<sub>From V3: Design › 4. Visuals › How the AI picks a diagram › More visual rules</sub>

<a id="b11-0192"></a>

#### More visual rules

<a id="b11-0193"></a>

- **Review stats:** a retention line with the target band shaded, due-forecast bars, a mastery bar per notebook and a heatmap, filtered by notebook and time range.

<a id="b11-0194"></a>

- **Dashboard map:** loved the organisation; remove the "Remembered" review-card ring.

<a id="b11-0195"></a>

- **Section labels (new idea):** a small ribbon label as a section label inside Notes, for sub-headings.

<a id="b11-0196"></a>

- **Highlight meanings:** purple for a section heading, blue for a key term, pink for a limit, green for a rule, yellow for the key lines on a page (about one or two is recommended, not a hard limit: highlight more when the lines need it, but too much yellow stops meaning anything). Purple marks structure and yellow marks importance, so they never clash. Each colour has one job, so a page can be scanned for every limit or every rule at a glance. Soft highlighter tints taken from the final palette (Part 2).


<sub>From V3: Design › 7. History and sources › 7. Sources and audit › Handoff for the next chat</sub>

<a id="b14-0118"></a>

**How we work on this doc**

<a id="b14-0119"></a>

- Nothing from Version 1 may be lost; it is only reorganised. Every rule, my own words in quotes, and every picture that fits.

<a id="b14-0120"></a>

- No dates, source file names or "decided on" notes in Version 2.

<a id="b14-0121"></a>

- Every picture goes right beside the rule it belongs to, even if a picture appears more than once. Copy pictures from Version 1 into this doc as each piece is written.

<a id="b14-0122"></a>

- Go one small piece at a time: read it to me in full, in simple words, wait for my yes, then write it in.

  Each piece is now written straight into the doc with its pictures, and I review it here. Anything I turn down is taken out and logged in History.

<a id="b14-0123"></a>

- Ask one question at a time, with options explained and a recommendation marked. I am a beginner.

<a id="b14-0124"></a>

- Removed or replaced items go to History, never just deleted.

<a id="b14-0125"></a>

- Process rules (how we decide and work) go to Part 7, not Principles.

<a id="b14-0126"></a>

- Tokens are scarce: say before any big step.

<a id="b14-0127"></a>

- Always go part by part, one heading at a time, so nothing gets cluttered.

<a id="b14-0128"></a>

- How the app works (not how it looks) goes to App behaviour notes at the end, not into the rulebook.

<a id="b14-0129"></a>

- A gap that only needs a missing line (the picture or app already shows the answer) is written straight in and reported to me; ask only about real choices.

<a id="b14-0130"></a>

- To show an icon or idea, cut a close-up from a reference picture already in the doc (crop it) and put it beside the rule; the full picture stays where it is.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 1. Principles › The core principles</sub>

<a id="b15-0102"></a>

**10. Plain words, the same everywhere.**

<a id="b15-0103"></a>

- One-line explanations in everyday language.

<a id="b15-0104"></a>

- Sentence case: "Time range", not "Time Range".

<a id="b15-0105"></a>

- A rule is about twelve words.

<a id="b15-0106"></a>

- Specific names: "Fountain pen", not "Pen"; "Time range", not "Period".


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 3. App screens › My own note-making style</sub>

<a id="b15-0840"></a>

#### My own note-making style

<a id="b15-0841"></a>

- I don't type or write full sentences. A big page holds only 10 to 20 big lines.

<a id="b15-0842"></a>

- **Keyword notes:** only the key words. Example from learning spec-driven development: a bullet "Done when proven".

<a id="b15-0843"></a>

- **Flow notes:** a big down arrow links one idea to the next. Example: "Done when proven" ↓ "proven to me" ↓ "when it's done, share proof".

<a id="b15-0844"></a>

- **Cycle diagrams:** a process drawn in a circle with arrows, so it reads as a loop, not a straight line. Example: build → test → review → fix → review by me → install → final review → repeat.

<a id="b15-0845"></a>

- I always make my notes this way, and "these always work for me".

<a id="b15-0846"></a>

- The name for it: visual note-taking (keyword notes, flow notes and cycle diagrams); with small drawings or icons added, it is called sketchnoting.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals</sub>

<a id="b15-0971"></a>

How the AI picks a diagram, the seven diagram types, and how each kind of visual looks.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › How the AI picks a diagram</sub>

<a id="b15-0973"></a>

The AI follows these steps in order, top to bottom, every time it makes a diagram:

<a id="b15-0974"></a>

1. **Pick the main purpose.** Ask what the reader needs to understand most. Purposes: process (steps in order), structure (how parts fit), ideas (mind maps, brainstorming), connections (what links to what), data (charts), comparison (side-by-side choices).

<a id="b15-0975"></a>

2. **Tie? Make two diagrams.** If two purposes are equally strong, draw two small diagrams instead of one crowded one.

<a id="b15-0976"></a>

3. **Choose the skills.** There will be several diagram skills. Use whichever fit the purpose, mixing them if needed.

<a id="b15-0977"></a>

4. **Too big? Zoom in.** If one step holds too much, draw a small diagram of it beside the main one, of any type and with whichever skill fits, linked to that step by an arrow. Example: a process loop where one step opens into its own flowchart.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › The seven diagram types</sub>

<a id="b15-0979"></a>

Three groups, each answering one question. The AI asks which question the reader has, then picks from that group.

<a id="b15-0980"></a>

1. **How does it work?**
   - **Flowchart:** steps, loops and decisions.
   - **Timeline:** what happens when (plans, Gantt, week planner, focus grid).

<a id="b15-0981"></a>

2. **How does it fit?**
   - **Mind map:** ideas that branch and link (topics, notes, Obsidian-style connections).
   - **Board:** items you move around (brainstorming, Kanban, Miro-style planning).

<a id="b15-0982"></a>

3. **What does it look like?**
   - **Image:** design references with notes right beside each picture.
   - **UI mockup:** an app screen before it is built, from rough wireframe to polished mockup.
   - **HTML view:** a page to click, compare and pick (charts, comparisons, pickers that show options side by side).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › The seven diagram types › Reference pictures by type</sub>

<a id="b15-0984"></a>

Ideas only; colours and style come from the theme.

<a id="b15-0986"></a>

&#91;image: Reference: week planner with days across, hours down and soft-coloured study blocks\]

<a id="b15-0987"></a>

Week planner: days across, hours down; rounded pastel blocks, each with a small tag, a title and a time; a side panel with the overall % in a donut.

<a id="b15-0988"></a>

&#91;image: Reference: progress grid with days across and weeks down\]

<a id="b15-0989"></a>

Focus grid: only the "Progress Report" grid (bottom right). Days across, weeks down; a darker square means more focus. Theme colours, not red.

<a id="b15-0991"></a>

&#91;image: Reference: four framed areas on one board: flow chart, brainstorm, to-do columns, timeline\]

<a id="b15-0992"></a>

Miro-style board: four tools on one page, each in its own rounded box; sticky notes in colour groups; cards with a coloured edge and a status label.

<a id="b15-0993"></a>

&#91;image: Reference: plan grid with months across and areas down, big sticky notes and arrows\]

<a id="b15-0994"></a>

Plan grid: months across, areas down, each area with a title and a short question; big bright sticky notes for goals; the arrows and visual markers are awesome too; clean white board, soft colours, lots of space.

<a id="b15-0995"></a>

**HTML view (data and charts)**

<a id="b15-0996"></a>

&#91;image: Reference: donut chart with small numbers beside it\]

<a id="b15-0997"></a>

Donut with numbers beside it: one look shows everything; each number small and quiet, a label on top and a small change under it.

<a id="b15-0998"></a>

&#91;image: Reference: dashboard split into neat blocks: table, bar chart and big numbers\]

<a id="b15-0999"></a>

Dashboard in blocks: one block per kind of information, each with a small grey title; table rows show a % with a thin bar; a row turns light red when something is off.

<a id="b15-1000"></a>

**Flowchart, mind map, image and UI mockup:** the flowchart's look is in the "Style choices" table and Part 5 (Versions); mind map pictures are under the mind map headings below; image and UI mockup pictures are in Part 3 (App screens).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › Flowchart: style choices</sub>

<a id="b15-1002"></a>

The flowchart's starting look, from the first test diagram (Part 5, Versions). Later versions change it only where Part 5 says so.

<a id="b15-1003"></a>

| Element | Choice |
| --- | --- |
| Canvas | 960 × 470, off-white background, one title line at the top |
| Font | Helvetica / Arial; bold for step names, smaller regular text for detail |
| Boxes | Rounded rectangles, white fill, coloured border only |
| Numbering | Each step numbered (1–7) inside its box |
| Arrows | Solid dark lines with arrowheads; straight on the main path |
| Loops | Routed around the outer edge, each with a short label |
| Colour | Blue start, purple key step, yellow decision, green end |
| Words | About 5 words per box at most |


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › Mind map</sub>

<a id="b15-1005"></a>

- **Main: A, the sketchnote poster.** Topic in a centre circle, outlined drawn icons, a word next to every drawing, clean ink lines (never paint-brush lines). "I liked icons and text here, it's clean and easy to understand; also I can see small doodles or emoji, it's lovely."

<a id="b15-1006"></a>

- **Second theme: B, the notebook page.** "Very clear, will be used in some concepts."

<a id="b15-1007"></a>

- The night version is liked too.

<a id="b15-1008"></a>

- Liked earlier: organic branches, labelled containers, a tidy tree. Clouds are not the default, but there is no rule against them: add them whenever they make a map more interactive and appealing. Mind maps can have different themes and ready-made shapes.

<a id="b15-1009"></a>

- The app's mind maps come in three themes: Calm, Bold and Paper.

<a id="b15-1011"></a>

A, sketchnote poster (main): topic in a centre circle, numbered branches, drawn icons, a word next to every drawing.

<a id="b15-1012"></a>

&#91;image: Reference: mind map B, the notebook page\]

<a id="b15-1013"></a>

B, notebook page (second theme): lined paper, labelled boxes, open arrows, little lists.

<a id="b15-1014"></a>

&#91;image: Reference: mind map night version\]

<a id="b15-1015"></a>

Night version on warm dark paper (liked). The look is the reference; the colours follow the Night theme's charcoal (Part 2), not this warm brown.

<a id="b15-1017"></a>

"I liked the icons, and the topic in a circle in the centre: loved it. The way the diagrams are outlined, I loved them. But they need to be more descriptive: a word should be near each. I hated the paintbrush lines on the branches. I want it more like an artist's creation." Branch colours did not work well; watercolour zones only partly. The current mind map in "Prompting well" was also really pretty: keep it as a theme.

<a id="b15-1018"></a>

**How a sketch mind map is drawn**

<a id="b15-1019"></a>

- Centre: an ellipse about 320 × 140, title size 36, a pale accent fill.

<a id="b15-1020"></a>

- Branches: 5 to 8, spread evenly round the centre; branch label size 24; a thick arrow (stroke 4) from the centre; one colour per branch.

<a id="b15-1021"></a>

- Sub-items: 2 to 4 per branch, further out, size 18, thin lines (stroke 2), the branch's colour, with air between them.

<a id="b15-1022"></a>

- One doodle (about 80 px) beside each branch label; key words highlighted with a translucent highlight behind the text.

<a id="b15-1023"></a>

- Paper follows the theme (Part 2, Colours): cream by day; the Night theme's colours at night, with light ink, as in the liked night picture above.

<a id="b15-1024"></a>

- What reads well: one image in the centre, short key words, branches thick at the root and thin at the tips, air between branches, at least three colours with one per branch, hierarchy by line weight and lettering size.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › Diagram and page taste</sub>

<a id="b15-1095"></a>

My gallery picks, each with its picture.

<a id="b15-1096"></a>

- A small diagram plus a small box: neat, clean, lots of information yet cleanly presented.

<a id="b15-1097"></a>

&#91;image: Reference Y3: small diagram plus small box\]

<a id="b15-1098"></a>

- A dashboard with percentages, cards and charts at the top: readable without thinking.

<a id="b15-1099"></a>

&#91;image: Reference Y4: dashboard with percentages, cards and charts at the top\]

<a id="b15-1100"></a>

- A file finder like Mac or Windows folders: familiar.

<a id="b15-1102"></a>

- Clean, balanced spacing and good-quality diagrams.

<a id="b15-1103"></a>

&#91;image: Reference Y6: clean, balanced spacing, good-quality diagrams\]

<a id="b15-1104"></a>

- Diagrams that look interactive and human-made; many sections, organised.

<a id="b15-1106"></a>

- The font and the drawn arrows; learning from annotated screenshots.

<a id="b15-1108"></a>

- Font and objects that read like a visual story, a book vibe: loved.

<a id="b15-1109"></a>

&#91;image: Reference Y10: font and objects that read like a visual story, a book vibe. Loved\]

<a id="b15-1110"></a>

- A centred story path (good for build stages), text over diagrams; overall only average.

<a id="b15-1111"></a>

&#91;image: Reference Y11: centred story path (good for build stages), text over diagrams\]

<a id="b15-1112"></a>

- A graph synced with the image, translucent: loved.

<a id="b15-1113"></a>

&#91;image: Reference Y15: graph view that is visually appealing, synced with the image, translucent. Loved\]

<a id="b15-1114"></a>

- Few words, deep meaning through diagrams and flowcharts, sections forming a dashboard: "awesome".

<a id="b15-1115"></a>

&#91;image: Reference Y20: few words, deep meaning through diagrams and flowcharts, sections forming a dashboard\]


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › My visual principle</sub>

<a id="b15-1117"></a>

**In one line:** complex things become a page where the picture does the explaining and the words only label it.

<a id="b15-1118"></a>

What my reference pictures share:

<a id="b15-1119"></a>

- Hand-made, not boxed: handwriting, hand-drawn arrows, small doodles; never a grid of grey rectangles.

<a id="b15-1120"></a>

- One idea in the middle, five to eight branches outward, each branch a short phrase plus a tiny picture.

<a id="b15-1121"></a>

- Picture before words: a bicycle, a bomb, a ballot box carry the idea; the words only label it.

<a id="b15-1122"></a>

- Warm paper, few colours: cream or white paper, black ink, three or four accent colours used for meaning (one per branch), highlights under key words.

<a id="b15-1123"></a>

- Playful but orderly: lettering size makes the hierarchy (big title, medium branch names, small details).

<a id="b15-1124"></a>

- Dashboards calm and data-rich: big numbers, soft tiles, lots of air.

<a id="b15-1125"></a>

**Look per page kind (switchable per page):**

<a id="b15-1126"></a>

| Page kind | Look | Notes |
| --- | --- | --- |
| Summary boards, mind maps | Sketch: hand-drawn lines and font, doodles, warm paper | I may draw over it on the iPad; the generated part is the skeleton |
| Feature maps, big data sets, trackers | Clean: one colour per group, titled group frames, readable at every zoom | order over charm |
| Study pages | the app's design system as built | unchanged |
| Home, tracker dashboards | dashboard: big numbers, tiles, charts | numbers at a glance |

<a id="b15-1128"></a>

- Every generated drawing is an editable Excalidraw or Canvas file, never a flat picture.

<a id="b15-1129"></a>

- Free doodle and icon libraries may be used, plus a library of our own drawn in the Excalidraw style, reused everywhere for consistency.

<a id="b15-1130"></a>

- No AI-generated pictures that cost money.

<a id="b15-1131"></a>

- Each look starts with ONE sample I approve; then the rest follow.

<a id="b15-1132"></a>

- Hand-made feel: roughness 1 (artist) or 2 (cartoonist); font Excalifont (the free successor of Virgil), or a custom font; stroke widths 1, 2 or 4.

<a id="b15-1133"></a>

- Colours come from the final palette (Part 2), not older sketch colours.

<a id="b15-1134"></a>

- Clean look (Canvas): a column per layer, nodes stacked evenly with even gaps, one colour per group, the group label names the area; arrows only between neighbouring layers.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › Charts and project visuals</sub>

<a id="b15-1136"></a>

- **Clean bars, exact numbers on request.** Bars stay clean; a toggle under them shows the exact percent. "Show numbers" is closed by default and stays open on that device until I close it (not synced).

<a id="b15-1137"></a>

- **Time shown by length, not clock.** Day plan blocks are sized by how long they take (2 h, 3 h), with no clock times.

<a id="b15-1138"></a>

- **Charts I loved:** the plan-against-actual chart (keep it); a themed done and pending visual with an "at this pace" time; time and cost side by side, totals by default, with a date filter. Keep every purpose chart built before.

<a id="b15-1139"></a>

- **Flow over time.** The Flow view is the journey over time with time and cost: simple on top, depth on tap. A flowchart view shows the whole flow in one easy picture beside the mind map.

<a id="b15-1140"></a>

- **Hill chart and budget bar.** Each part shows a hill chart from "Finding out how" (left) to "Only doing it" (right), and a budget bar written as text, such as ▰▰▰▱▱▱ 1.5 of 3 days · then we cut, not add days. Status colours in plan maps: done green, building orange, to do grey.

<a id="b15-1141"></a>

- **Board cards** have a picture on top; the dashboard sits at the top of the board.

<a id="b15-1142"></a>

- **The graph is the real Obsidian graph,** never a drawn copy: coloured by life area (or by part, for a project), home pages (maps) shown in gold, archives hidden. My own graph settings are never changed.

<a id="b15-1143"></a>

- **Canvas maps:** one colour per part, titled group frames, a readable default zoom and status chips; Excalidraw where it looks better.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › More visual rules</sub>

<a id="b15-1145"></a>

- **Review stats:** a retention line with the target band shaded, due-forecast bars, a mastery bar per notebook and a heatmap, filtered by notebook and time range.

<a id="b15-1146"></a>

- **Dashboard map:** loved the organisation; remove the "Remembered" review-card ring.

<a id="b15-1147"></a>

- **Section labels (new idea):** a small ribbon label as a section label inside Notes, for sub-headings.

<a id="b15-1148"></a>

- **Highlight meanings:** purple for a section heading, blue for a key term, pink for a limit, green for a rule, yellow for the key lines on a page (about one or two is recommended, not a hard limit: highlight more when the lines need it, but too much yellow stops meaning anything). Purple marks structure and yellow marks importance, so they never clash. Each colour has one job, so a page can be scanned for every limit or every rule at a glance. Soft highlighter tints taken from the final palette (Part 2).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 4. Visuals › Reference pictures, all in one place</sub>

<a id="b15-1204"></a>

&#91;image: Reference Y3: small diagram plus small box\]

<a id="b15-1206"></a>

&#91;image: Reference Y4: dashboard with percentages, cards and charts at the top\]

<a id="b15-1210"></a>

&#91;image: Reference Y6: clean, balanced spacing, good-quality diagrams\]

<a id="b15-1218"></a>

&#91;image: Reference Y10: font and objects that read like a visual story, a book vibe. Loved\]

<a id="b15-1220"></a>

&#91;image: Reference Y11: centred story path (good for build stages), text over diagrams\]

<a id="b15-1228"></a>

&#91;image: Reference Y15: graph view that is visually appealing, synced with the image, translucent. Loved\]

<a id="b15-1238"></a>

&#91;image: Reference Y20: few words, deep meaning through diagrams and flowcharts, sections forming a dashboard\]


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Handoff for the next chat</sub>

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

<a id="b15-1532"></a>

- Ask one question at a time, with options explained and a recommendation marked. I am a beginner.

<a id="b15-1533"></a>

- Removed or replaced items go to History, never just deleted.

<a id="b15-1534"></a>

- Process rules (how we decide and work) go to Part 7, not Principles.

<a id="b15-1535"></a>

- Tokens are scarce: say before any big step.

<a id="b15-1536"></a>

- Always go part by part, one heading at a time, so nothing gets cluttered.

<a id="b15-1537"></a>

- How the app works (not how it looks) goes to App behaviour notes at the end, not into the rulebook.

<a id="b15-1538"></a>

- A gap that only needs a missing line (the picture or app already shows the answer) is written straight in and reported to me; ask only about real choices.

<a id="b15-1539"></a>

- To show an icon or idea, cut a close-up from a reference picture already in the doc (crop it) and put it beside the rule; the full picture stays where it is.


<sub>From V3: Principles › Personal preference</sub>

<a id="b16-0001"></a>

#### Personal preference

<a id="b16-0002"></a>

How Claude talks to me: status updates, writing, questions, visuals and copying. These rules hold in every chat and every phase.


<sub>From V3: Principles › Personal preference › How Claude writes</sub>

<a id="b16-0009"></a>

#### How Claude writes

<a id="b16-0010"></a>

Writing for Claude is strict and exact. Writing for me is easy to follow but keeps its depth.

<a id="b16-0011"></a>

- **Writing for Claude** (specs, plans, handoffs, rules) follows Simplified Technical English (ASD-STE100). It is a standard from the aircraft industry, made so manuals cannot be misread. Use plain words, one word for one thing, active voice and one instruction per sentence. Aim for 20 words or fewer per sentence. This is a guide, not a hard limit: when the limit makes the meaning less clear or breaks the flow, clarity wins.

<a id="b16-0012"></a>

- **Replies to me** are beginner-friendly. Explain so a complete beginner understands easily, without losing depth. Name the proper term and say what the word means. Plain words and one meaning per word still apply, but sentences can run longer when that is clearer.

<a id="b16-0013"></a>

- **Status updates** stay short and plain.

<a id="b16-0014"></a>

**Added 8 Dec:** I liked the replies when I asked Claude to explain like it is explaining to a first grader, using human techniques (simple words, everyday examples, little stories, comparisons). It creates great output.

<a id="b16-0015"></a>

**Added 9 Dec: two-layer rules.** Every rule and every explanation has two layers. Layer 1 is a precise, complete STE line with all the detail, written for Claude. Layer 2 is directly under it: a plain explanation for a first grader, with the Feynman technique (simple words, an everyday example, a little story or a comparison). In plain words: like a medicine box, the exact label is on the front and a simple leaflet is inside, so nothing is lost and everything is easy to follow.

<a id="b16-0016"></a>

From the Lessons entry "STE writing, short sentences" (30 Nov). Used in: every chat, in every phase.


<sub>From V3: Principles › Personal preference › Visuals over words</sub>

<a id="b16-0024"></a>

#### Visuals over words

<a id="b16-0025"></a>

Show, don't tell.

<a id="b16-0026"></a>

- Use sketches, keyword notes, short phrases and arrows. Use flow or cycle diagrams for processes.

<a id="b16-0027"></a>

- Each color has one meaning, kept the same every time. For example: green for done, orange for waiting on me, red for a problem.

<a id="b16-0028"></a>

- About seven boxes per diagram, as a guide. For a bigger process, draw one overview of the main steps, then a detail diagram for each step that needs one.

<a id="b16-0029"></a>

- A one-line caption goes under each diagram and says what to take from it.

<a id="b16-0030"></a>

- Diagrams use the same terms as the text.

<a id="b16-0031"></a>

- Use different text sizes, bold, italic, a handwritten font, colored borders, shadows and filled boxes where they help.

<a id="b16-0032"></a>

- Follow the Design principles.

<a id="b16-0033"></a>

Used in: every chat, in every phase.


<sub>From V3: Principles › Personal preference › Copy-paste blocks</sub>

<a id="b16-0034"></a>

#### Copy-paste blocks

<a id="b16-0035"></a>

Anything I need to copy, such as a prompt, a command or a setting, goes in a code block, so I can copy it with one click. Used in: every chat, in every phase.
