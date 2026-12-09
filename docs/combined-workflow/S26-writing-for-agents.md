# S26 · Writing skills, CLAUDE.md and docs for agents

> **Matt's /writing-for-agents:** Writing documents for agents. Use when creating or editing skills, or modifying AGENTS.md or CLAUDE.md.  
> Skill file: [.claude/skills/writing-for-agents/SKILL.md](../../.claude/skills/writing-for-agents/SKILL.md) · his guide: [writing-for-agents.md](../tools/matt-pocock-skills/docs/productivity/writing-for-agents.md)


## How our workflow fits here

Fit: V3 STE and two-layer writing, visuals, copy-paste, and how to build a skill are the rules for writing for agents.
Plain: the style guide for notes Claude reads.

<sub>Placed by ticket T1.</sub>

Fit: Briefs under 200 words with file pointers; reports and reviews have line caps; we fork every community skill before use; give limits only as risk needs.
Plain: Short notes, pointing to the full file, like a sticky note on a folder.

<sub>Placed by ticket T2.</sub>

Fit: Write every text for the owner in plain words: sentence case, short rules of about twelve words, specific names. These rules also govern how Claude words skills and CLAUDE.md.
Plain: Talk to the owner the way you would to a friend, not in jargon.

<sub>Placed by ticket T3.</sub>

Fit: Claude picks a diagram by the reader's main need, draws it in the approved style, and writes the doc by V3's working rules.
Plain: Choose the picture that makes the reader understand fastest, then draw it neatly in our house style.
Also: 11-0166..0167 (outside diagram skill) is in S27; 11-0291..0303 is in S99.

<sub>Placed by ticket T5.</sub>

## Our workflow, word for word (V3) · 291 blocks


<sub>From V3: Workflow › Workflow › Rules that apply throughout</sub>

<!-- 01-0089 -->
- **Read community skills before installing.** Security scanners flag some as risky, so check what a skill does first.


<sub>From V3: Workflow › Workflow › Skill: how we build one</sub>

<!-- 01-0099 -->
#### Skill: how we build one

<!-- 01-0100 -->
Every new skill is built with /skill-creator and follows the format of Anthropic's published skills ([anthropics/skills](https://github.com/anthropics/skills)). A skill is treated like a spec: it is done when its tests prove it works.

<!-- 01-0101 -->
**The format.** A skill is a folder. Only SKILL.md is required. SKILL.md starts with a header (name and description), then the instructions.

<!-- 01-0102 -->
```
---
name: skill-name
description: What the skill does and when to use it.
---

Instructions go here.
```

<!-- 01-0103 -->
**Rules for writing one**

<!-- 01-0104 -->
- **name:** lowercase, with hyphens for spaces.

<!-- 01-0105 -->
- **description** decides when the skill is used, so every "when to use" goes here, not in the body. Make it a little pushy: Claude tends to use skills less often than it should.

<!-- 01-0106 -->
- **Three loading levels.** The name and description are always visible to Claude. The body loads only when the skill is used. Files in scripts/, references/ and assets/ load only when the body points to them.

<!-- 01-0107 -->
- **Keep SKILL.md under about 500 lines.** Move longer material into references/ and say in the body when to read each file.

<!-- 01-0108 -->
- **Explain why, not just what.** Plain reasons work better than all-caps MUST rules. Add examples, and give the exact output template when the format matters.

<!-- 01-0109 -->
- **No surprises.** A skill does only what its description says.

<!-- 01-0110 -->
**Steps with /skill-creator**

<!-- 01-0111 -->
1. **Capture the intent:** what the skill should do, when it should trigger, what it outputs, and whether it needs tests.

<!-- 01-0112 -->
2. **Interview for edge cases:** inputs, outputs, example files, what counts as success.

<!-- 01-0113 -->
3. **Draft SKILL.md** in the format above.

<!-- 01-0114 -->
4. **Write 2–3 realistic test prompts** in an evals/ folder, the way a real user would ask.

<!-- 01-0115 -->
5. **Run each test with and without the skill,** then compare and review the results.

<!-- 01-0116 -->
6. **Rewrite from the feedback** and repeat until the results are right.

<!-- 01-0117 -->
7. **Tune the description** so the skill triggers at the right moments.

<!-- 01-0118 -->
**Update, tests first (added 8 Dec).** Before step 3, run the task once without the skill and note where Claude struggles. Then write 3 tests for those gaps, and only then draft SKILL.md. This follows Anthropic's skill guide ("build evaluations first") and the Design Rulebook.

<!-- 01-0119 -->
Worked examples: /in-your-own-words is the smallest possible skill, one instruction. /skill-creator is a full one, with scripts, references and a test setup.


<sub>From V3: Skills › Skills</sub>

<!-- 02-0007 -->
**Planned design skills** (from the Sketchbook Modular Architecture Specification, not yet built): one router skill (sketchbook-core-router) plus four skills: sketchbook-surface-tokens, sketchbook-interactions-physics, sketchbook-visual-diagrams and sketchbook-screens-taste-audit. The design rules they will hold are on Principles › Design.


<sub>From V3: Principles › Management › Management › Length caps</sub>

<!-- 04-0025 -->
#### Length caps

<!-- 04-0026 -->
A brief is under 200 words and points to files instead of pasting them. Helper reports are 15 lines at most, summaries under 20, reviews under 25.

<!-- 04-0027 -->
Used in: Execute, and any chat that uses helpers.


<sub>From V3: Principles › Management › Management › Read community skills before installing</sub>

<!-- 04-0031 -->
#### Read community skills before installing

<!-- 04-0032 -->
Security scanners flag some as risky, so check what a skill does first.

<!-- 04-0033 -->
**Added 9 Dec: our own copy of every skill.** For every community skill we use, learn from it, then make our own copy (a fork) with our changes, and use only our copy. Keep the original's licence file. Updates to the original never change our copy; we check them by hand and take only what we want. First example: the diagram skill in Design › 4. Visuals.

<!-- 04-0034 -->
In plain words: every recipe we borrow gets written into our own café recipe book, so nobody else can change our menu.

<!-- 04-0035 -->
Used in: Skills.


<sub>From V3: Principles › Spec › Spec</sub>

<!-- 05-0013 -->
**Freedom matches risk.** Give Claude only as many limits as the task's risk needs. This rule comes from Anthropic's skill guide ("degrees of freedom"). Where many ways can work, give the goal and let Claude choose the way. Where a small mistake can break something, give the exact steps. Example: a new screen layout has many good answers, so the spec gives only the goal. A database change or an install has one safe way, so the spec gives the exact steps. Use this rule for specs, skills, plans and briefs. Used in: Spec-first preparation, Plan mode, Execute, Skill: how we build one.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › The core principles</sub>

<!-- 08-0102 -->
**10. Plain words, the same everywhere.**

<!-- 08-0103 -->
- One-line explanations in everyday language.

<!-- 08-0104 -->
- Sentence case: "Time range", not "Time Range".

<!-- 08-0105 -->
- A rule is about twelve words.

<!-- 08-0106 -->
- Specific names: "Fountain pen", not "Pen"; "Time range", not "Period".


<sub>From V3: Design › 4. Visuals › 4. Visuals</sub>

<!-- 11-0001 -->
#### 4. Visuals

<!-- 11-0002 -->
How the AI picks a diagram, the seven diagram types, and how each kind of visual looks.


<sub>From V3: Design › 4. Visuals › 4. Visuals › How the AI picks a diagram</sub>

<!-- 11-0003 -->
#### How the AI picks a diagram

<!-- 11-0004 -->
The AI follows these steps in order, top to bottom, every time it makes a diagram:

<!-- 11-0005 -->
1. **Pick the main purpose.** Ask what the reader needs to understand most. Purposes: process (steps in order), structure (how parts fit), ideas (mind maps, brainstorming), connections (what links to what), data (charts), comparison (side-by-side choices).

<!-- 11-0006 -->
2. **Tie? Make two diagrams.** If two purposes are equally strong, draw two small diagrams instead of one crowded one.

<!-- 11-0007 -->
3. **Choose the skills.** There will be several diagram skills. Use whichever fit the purpose, mixing them if needed.

<!-- 11-0008 -->
4. **Too big? Zoom in.** If one step holds too much, draw a small diagram of it beside the main one, of any type and with whichever skill fits, linked to that step by an arrow. Example: a process loop where one step opens into its own flowchart.


<sub>From V3: Design › 4. Visuals › 4. Visuals › How the AI picks a diagram › The seven diagram types</sub>

<!-- 11-0009 -->
#### The seven diagram types

<!-- 11-0010 -->
Three groups, each answering one question. The AI asks which question the reader has, then picks from that group.

<!-- 11-0011 -->
1. **How does it work?**
   - **Flowchart:** steps, loops and decisions.
   - **Timeline:** what happens when (plans, Gantt, week planner, focus grid).

<!-- 11-0012 -->
2. **How does it fit?**
   - **Mind map:** ideas that branch and link (topics, notes, Obsidian-style connections).
   - **Board:** items you move around (brainstorming, Kanban, Miro-style planning).

<!-- 11-0013 -->
3. **What does it look like?**
   - **Image:** design references with notes right beside each picture.
   - **UI mockup:** an app screen before it is built, from rough wireframe to polished mockup.
   - **HTML view:** a page to click, compare and pick (charts, comparisons, pickers that show options side by side).


<sub>From V3: Design › 4. Visuals › 4. Visuals › How the AI picks a diagram › The seven diagram types › Reference pictures by type</sub>

<!-- 11-0014 -->
#### Reference pictures by type

<!-- 11-0015 -->
Ideas only; colours and style come from the theme.

<!-- 11-0016 -->
**Timeline**

<!-- 11-0017 -->
&#91;image: Reference: week planner with days across, hours down and soft-coloured study blocks\]

<!-- 11-0018 -->
Week planner: days across, hours down; rounded pastel blocks, each with a small tag, a title and a time; a side panel with the overall % in a donut.

<!-- 11-0019 -->
&#91;image: Reference: progress grid with days across and weeks down\]

<!-- 11-0020 -->
Focus grid: only the "Progress Report" grid (bottom right). Days across, weeks down; a darker square means more focus. Theme colours, not red.

<!-- 11-0021 -->
**Board**

<!-- 11-0022 -->
&#91;image: Reference: four framed areas on one board: flow chart, brainstorm, to-do columns, timeline\]

<!-- 11-0023 -->
Miro-style board: four tools on one page, each in its own rounded box; sticky notes in colour groups; cards with a coloured edge and a status label.

<!-- 11-0024 -->
&#91;image: Reference: plan grid with months across and areas down, big sticky notes and arrows\]

<!-- 11-0025 -->
Plan grid: months across, areas down, each area with a title and a short question; big bright sticky notes for goals; the arrows and visual markers are awesome too; clean white board, soft colours, lots of space.

<!-- 11-0026 -->
**HTML view (data and charts)**

<!-- 11-0027 -->
&#91;image: Reference: donut chart with small numbers beside it\]

<!-- 11-0028 -->
Donut with numbers beside it: one look shows everything; each number small and quiet, a label on top and a small change under it.

<!-- 11-0029 -->
&#91;image: Reference: dashboard split into neat blocks: table, bar chart and big numbers\]

<!-- 11-0030 -->
Dashboard in blocks: one block per kind of information, each with a small grey title; table rows show a % with a thin bar; a row turns light red when something is off.

<!-- 11-0031 -->
**Flowchart, mind map, image and UI mockup:** the flowchart's look is in the "Style choices" table and Part 5 (Versions); mind map pictures are under the mind map headings below; image and UI mockup pictures are in Part 3 (App screens).


<sub>From V3: Design › 4. Visuals › 4. Visuals › How the AI picks a diagram › Flowchart: style choices</sub>

<!-- 11-0032 -->
#### Flowchart: style choices

<!-- 11-0033 -->
The flowchart's starting look, from the first test diagram (Part 5, Versions). Later versions change it only where Part 5 says so.

<!-- 11-0034 -->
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


<sub>From V3: Design › 4. Visuals › 4. Visuals › How the AI picks a diagram › Mind map</sub>

<!-- 11-0035 -->
#### Mind map

<!-- 11-0036 -->
- **Main: A, the sketchnote poster.** Topic in a centre circle, outlined drawn icons, a word next to every drawing, clean ink lines (never paint-brush lines). "I liked icons and text here, it's clean and easy to understand; also I can see small doodles or emoji, it's lovely."

<!-- 11-0037 -->
- **Second theme: B, the notebook page.** "Very clear, will be used in some concepts."

<!-- 11-0038 -->
- The night version is liked too.

<!-- 11-0039 -->
- Liked earlier: organic branches, labelled containers, a tidy tree. Clouds are not the default, but there is no rule against them: add them whenever they make a map more interactive and appealing. Mind maps can have different themes and ready-made shapes.

<!-- 11-0040 -->
- The app's mind maps come in three themes: Calm, Bold and Paper.

<!-- 11-0041 -->
&#91;image: Reference: mind map A, the sketchnote poster\]

<!-- 11-0042 -->
A, sketchnote poster (main): topic in a centre circle, numbered branches, drawn icons, a word next to every drawing.

<!-- 11-0043 -->
&#91;image: Reference: mind map B, the notebook page\]

<!-- 11-0044 -->
B, notebook page (second theme): lined paper, labelled boxes, open arrows, little lists.

<!-- 11-0045 -->
&#91;image: Reference: mind map night version\]

<!-- 11-0046 -->
Night version on warm dark paper (liked). The look is the reference; the colours follow the Night theme's charcoal (Part 2), not this warm brown.

<!-- 11-0047 -->
**My words**

<!-- 11-0048 -->
"I liked the icons, and the topic in a circle in the centre: loved it. The way the diagrams are outlined, I loved them. But they need to be more descriptive: a word should be near each. I hated the paintbrush lines on the branches. I want it more like an artist's creation." Branch colours did not work well; watercolour zones only partly. The current mind map in "Prompting well" was also really pretty: keep it as a theme.

<!-- 11-0049 -->
**How a sketch mind map is drawn**

<!-- 11-0050 -->
- Centre: an ellipse about 320 × 140, title size 36, a pale accent fill.

<!-- 11-0051 -->
- Branches: 5 to 8, spread evenly round the centre; branch label size 24; a thick arrow (stroke 4) from the centre; one colour per branch.

<!-- 11-0052 -->
- Sub-items: 2 to 4 per branch, further out, size 18, thin lines (stroke 2), the branch's colour, with air between them.

<!-- 11-0053 -->
- One doodle (about 80 px) beside each branch label; key words highlighted with a translucent highlight behind the text.

<!-- 11-0054 -->
- Paper follows the theme (Part 2, Colours): cream by day; the Night theme's colours at night, with light ink, as in the liked night picture above.

<!-- 11-0055 -->
- What reads well: one image in the centre, short key words, branches thick at the root and thin at the tips, air between branches, at least three colours with one per branch, hierarchy by line weight and lettering size.


<sub>From V3: Design › 4. Visuals › 4. Visuals › How the AI picks a diagram › Diagram and page taste</sub>

<!-- 11-0125 -->
#### Diagram and page taste

<!-- 11-0126 -->
My gallery picks, each with its picture.

<!-- 11-0127 -->
- A small diagram plus a small box: neat, clean, lots of information yet cleanly presented.

<!-- 11-0128 -->
&#91;image: Reference Y3: small diagram plus small box\]

<!-- 11-0129 -->
- A dashboard with percentages, cards and charts at the top: readable without thinking.

<!-- 11-0130 -->
&#91;image: Reference Y4: dashboard with percentages, cards and charts at the top\]

<!-- 11-0131 -->
- A file finder like Mac or Windows folders: familiar.

<!-- 11-0132 -->
&#91;image: Reference: file finder like Mac or Windows folders\]

<!-- 11-0133 -->
- Clean, balanced spacing and good-quality diagrams.

<!-- 11-0134 -->
&#91;image: Reference Y6: clean, balanced spacing, good-quality diagrams\]

<!-- 11-0135 -->
- Diagrams that look interactive and human-made; many sections, organised.

<!-- 11-0136 -->
&#91;image: Reference: diagrams that look interactive and human-made\]

<!-- 11-0137 -->
- The font and the drawn arrows; learning from annotated screenshots.

<!-- 11-0138 -->
&#91;image: Reference: the font and the drawn arrows\]

<!-- 11-0139 -->
- Font and objects that read like a visual story, a book vibe: loved.

<!-- 11-0140 -->
&#91;image: Reference Y10: font and objects that read like a visual story, a book vibe. Loved\]

<!-- 11-0141 -->
- A centred story path (good for build stages), text over diagrams; overall only average.

<!-- 11-0142 -->
&#91;image: Reference Y11: centred story path (good for build stages), text over diagrams\]

<!-- 11-0143 -->
- A graph synced with the image, translucent: loved.

<!-- 11-0144 -->
&#91;image: Reference Y15: graph view that is visually appealing, synced with the image, translucent. Loved\]

<!-- 11-0145 -->
- Few words, deep meaning through diagrams and flowcharts, sections forming a dashboard: "awesome".

<!-- 11-0146 -->
&#91;image: Reference Y20: few words, deep meaning through diagrams and flowcharts, sections forming a dashboard\]


<sub>From V3: Design › 4. Visuals › 4. Visuals › How the AI picks a diagram › My visual principle</sub>

<!-- 11-0147 -->
#### My visual principle

<!-- 11-0148 -->
**In one line:** complex things become a page where the picture does the explaining and the words only label it.

<!-- 11-0149 -->
What my reference pictures share:

<!-- 11-0150 -->
- Hand-made, not boxed: handwriting, hand-drawn arrows, small doodles; never a grid of grey rectangles.

<!-- 11-0151 -->
- One idea in the middle, five to eight branches outward, each branch a short phrase plus a tiny picture.

<!-- 11-0152 -->
- Picture before words: a bicycle, a bomb, a ballot box carry the idea; the words only label it.

<!-- 11-0153 -->
- Warm paper, few colours: cream or white paper, black ink, three or four accent colours used for meaning (one per branch), highlights under key words.

<!-- 11-0154 -->
- Playful but orderly: lettering size makes the hierarchy (big title, medium branch names, small details).

<!-- 11-0155 -->
- Dashboards calm and data-rich: big numbers, soft tiles, lots of air.

<!-- 11-0156 -->
**Look per page kind (switchable per page):**

<!-- 11-0157 -->
| Page kind | Look | Notes |
| --- | --- | --- |
| Summary boards, mind maps | Sketch: hand-drawn lines and font, doodles, warm paper | I may draw over it on the iPad; the generated part is the skeleton |
| Feature maps, big data sets, trackers | Clean: one colour per group, titled group frames, readable at every zoom | order over charm |
| Study pages | the app's design system as built | unchanged |
| Home, tracker dashboards | dashboard: big numbers, tiles, charts | numbers at a glance |

<!-- 11-0158 -->
**Drawings:**

<!-- 11-0159 -->
- Every generated drawing is an editable Excalidraw or Canvas file, never a flat picture.

<!-- 11-0160 -->
- Free doodle and icon libraries may be used, plus a library of our own drawn in the Excalidraw style, reused everywhere for consistency.

<!-- 11-0161 -->
- No AI-generated pictures that cost money.

<!-- 11-0162 -->
- Each look starts with ONE sample I approve; then the rest follow.

<!-- 11-0163 -->
- Hand-made feel: roughness 1 (artist) or 2 (cartoonist); font Excalifont (the free successor of Virgil), or a custom font; stroke widths 1, 2 or 4.

<!-- 11-0164 -->
- Colours come from the final palette (Part 2), not older sketch colours.

<!-- 11-0165 -->
- Clean look (Canvas): a column per layer, nodes stacked evenly with even gaps, one colour per group, the group label names the area; arrows only between neighbouring layers.

<!-- 11-0168 -->
In plain words: we learn a guest chef's recipe, then write it into our own café recipe book with our changes. If the chef changes the recipe later, our book stays the same, and we decide whether to try the new version.

<!-- 11-0169 -->
**Box text style (fixed):** write box text in deep violet (#3a3566) with a thin cream-white glow (#fbf8ef) behind the letters. No black text. **Boxes and arrows (follow the theme):** by default, pastel fills (#dae7f3, #e6e1f0, #f5e9d3, #dcece2) with one dark ink outline (#141c2b). Nothing is drawn outside the box. **Spacing:** leave room for every arrow to show in full. Make gaps and heights a little uneven on purpose (for example gaps of 30, 34 and 31, boxes 1 or 2 px higher or lower), so it looks hand-placed but stays planned.

<!-- 11-0170 -->
In plain words: the writing always wears the same outfit, violet with a soft white glow, like the café's own handwriting on every sign. The boards it is written on can change with the season, and they are set out by hand, never in a stiff grid.

<!-- 11-0171 -->
&#91;image: Approved box style: pastel boxes, ink outline, violet text with a cream glow, hand-placed spacing\]

<!-- 11-0172 -->
Approved box style, 9 Dec 2026: pastel fills, one ink outline, violet handwriting with a cream glow, slightly uneven spacing so every arrow shows.

<!-- 11-0173 -->
**Artist look (chosen 9 Dec 2026, from the cycle diagram).** Purpose: drawings look hand-drawn by a doodle artist, in the same style as the Obsidian theme. Why: a perfectly smooth line looked machine-made, and a double sketch line looked messy; the Obsidian rulebook asks for "ink (slightly wobbly) and clean only". Chosen: each box is one continuous ink stroke (stroke width 2, ink #141c2b) with soft rounded corners (radius 12) and a small, slow wobble; the stroke runs a little past its start at the top-left corner, where the pen starts and stops, copied from the side bar's hand-drawn ink outline on the open item. Arrows use the same gentle ink line (stroke width 1.8), with rounded bends and small solid arrowheads.

<!-- 11-0174 -->
In plain words: an artist draws round each box once with a good pen, without lifting it, and finishes a little past where they started. The hand moves a little, so the line is not ruler-straight, but it stays neat.

<!-- 11-0175 -->
**Lettering (chosen 9 Dec 2026).** Purpose: words that read easily and feel hand-lettered. Why: Excalifont felt plain; Caveat Bold gives a sign-painter feel. The text was first too small and thin, then too big and touching the borders; these sizes are the balance. Chosen: Caveat Bold (free font, Open Font License), the "custom font" the Drawings rule allows. On a 1040 px wide drawing with 164 px wide boxes: box text 26 px, title 30 px, loop and note labels 22 px, line gap 26 px for two-line labels. Colour unchanged: deep violet #3a3566 with a thin cream-white glow #fbf8ef. Each label is centred on its box by measuring the real text. Clear space between the words and the border on all four sides.

<!-- 11-0176 -->
In plain words: the words look like a sign painter wrote them, big enough to read across the café, always in the middle of the sign, with a clean edge all the way round.

<!-- 11-0177 -->
**Box sizes (chosen 9 Dec 2026).** Purpose: a tidy, hand-placed look. Why: large height differences looked careless; a box with a short word (such as Grill) only looks smaller. Chosen: every box in one drawing has the same width; heights differ by 1 or 2 px only.

<!-- 11-0178 -->
In plain words: every box is cut from the same size card, with only a tiny hand-made wobble.

<!-- 11-0179 -->
**Many pastel colours together (chosen 9 Dec 2026).** Purpose: each box is easy to tell apart, and the whole set feels calm and premium. Why: four colours repeating looked dull; colours picked by eye did not match; neighbours looked alike (Spec-first prep and Validation, Plan mode and Execute); and brighter "pop" boxes broke the pastel theme, so they were removed. Chosen, learned from fashion and fabric designers (calm, dusty tones look premium): all ten colours share the same pastel lightness and softness (OKLCH lightness 0.89 to 0.94, chroma 0.03 to 0.06), with no bright boxes; boxes that touch (side by side, and above and below) sit far apart on the colour wheel, warm next to cool; proven fashion pairs sit together: powder blue with butter, dusty rose with moss, lilac with grapefruit; the cream paper is the warm backdrop that ties them together. The ten colours, in order: powder blue #cceafc, butter #f5ecc6, dusty rose #f8d8dc, moss #d8e9cf, lilac #eadcfc, grapefruit #ffd4c6, mint #cdefe2, dusty blue #d1dff2, clay #f3d8c4, lime #ddeec4. The four earlier default fills stay for drawings of four boxes or fewer.

<!-- 11-0180 -->
In plain words: think of ten macarons from one bakery. Each is a different flavour, but all are baked to the same soft shade, and no look-alikes sit side by side, so the tray looks premium and calm.

<!-- 11-0181 -->
&#91;image: Cycle diagram showing the artist look, lettering, box sizes and ten pastel colours\]

<!-- 11-0182 -->
Approved artist look, 9 Dec 2026: the cycle diagram on the Workflow tab.


<sub>From V3: Design › 4. Visuals › 4. Visuals › How the AI picks a diagram › Charts and project visuals</sub>

<!-- 11-0183 -->
#### Charts and project visuals

<!-- 11-0184 -->
- **Clean bars, exact numbers on request.** Bars stay clean; a toggle under them shows the exact percent. "Show numbers" is closed by default and stays open on that device until I close it (not synced).

<!-- 11-0185 -->
- **Time shown by length, not clock.** Day plan blocks are sized by how long they take (2 h, 3 h), with no clock times.

<!-- 11-0186 -->
- **Charts I loved:** the plan-against-actual chart (keep it); a themed done and pending visual with an "at this pace" time; time and cost side by side, totals by default, with a date filter. Keep every purpose chart built before.

<!-- 11-0187 -->
- **Flow over time.** The Flow view is the journey over time with time and cost: simple on top, depth on tap. A flowchart view shows the whole flow in one easy picture beside the mind map.

<!-- 11-0188 -->
- **Hill chart and budget bar.** Each part shows a hill chart from "Finding out how" (left) to "Only doing it" (right), and a budget bar written as text, such as ▰▰▰▱▱▱ 1.5 of 3 days · then we cut, not add days. Status colours in plan maps: done green, building orange, to do grey.

<!-- 11-0189 -->
- **Board cards** have a picture on top; the dashboard sits at the top of the board.

<!-- 11-0190 -->
- **The graph is the real Obsidian graph,** never a drawn copy: coloured by life area (or by part, for a project), home pages (maps) shown in gold, archives hidden. My own graph settings are never changed.

<!-- 11-0191 -->
- **Canvas maps:** one colour per part, titled group frames, a readable default zoom and status chips; Excalidraw where it looks better.


<sub>From V3: Design › 4. Visuals › 4. Visuals › How the AI picks a diagram › More visual rules</sub>

<!-- 11-0192 -->
#### More visual rules

<!-- 11-0193 -->
- **Review stats:** a retention line with the target band shaded, due-forecast bars, a mastery bar per notebook and a heatmap, filtered by notebook and time range.

<!-- 11-0194 -->
- **Dashboard map:** loved the organisation; remove the "Remembered" review-card ring.

<!-- 11-0195 -->
- **Section labels (new idea):** a small ribbon label as a section label inside Notes, for sub-headings.

<!-- 11-0196 -->
- **Highlight meanings:** purple for a section heading, blue for a key term, pink for a limit, green for a rule, yellow for the key lines on a page (about one or two is recommended, not a hard limit: highlight more when the lines need it, but too much yellow stops meaning anything). Purple marks structure and yellow marks importance, so they never clash. Each colour has one job, so a page can be scanned for every limit or every rule at a glance. Soft highlighter tints taken from the final palette (Part 2).


<sub>From V3: Design › 4. Visuals › 4. Visuals › How the AI picks a diagram › Reference pictures, all in one place</sub>

<!-- 11-0197 -->
#### Reference pictures, all in one place

<!-- 11-0198 -->
Every picture here is taste to learn from, never something to copy into the app.

<!-- 11-0199 -->
**Mood pictures I chose, taste only, never to copy into the app:** purple-gold knowledge graph art; moonlit blue cliffs; blue-flower samurai (night blue); sunset mountains with a motorbike (teal sky, peach and orange); a "Daily mindmap" with curved coloured lines and words; an illustrated Japan map poster (aged paper, muted red, small drawings, labels); a hand-drawn mind map on lined paper (outlined boxes, arrows, bulb, gears); a pastel concept map; a Hokusai-style wave (indigo, cream, ochre).

<!-- 11-0200 -->
&#91;image: Reference 21: purple-gold knowledge graph art\]

<!-- 11-0201 -->
Picture 21: Purple-gold knowledge graph art.

<!-- 11-0202 -->
&#91;image: Reference 22: moonlit blue cliffs (night)\]

<!-- 11-0203 -->
Picture 22: Moonlit blue cliffs (night).

<!-- 11-0204 -->
&#91;image: Reference 23: blue-flower samurai (night blue)\]

<!-- 11-0205 -->
Picture 23: Blue-flower samurai (night blue).

<!-- 11-0206 -->
&#91;image: Reference 24: sunset mountains and a motorbike (teal sky, peach and orange)\]

<!-- 11-0207 -->
Picture 24: Sunset mountains and a motorbike (teal sky, peach and orange).

<!-- 11-0208 -->
&#91;image: Reference 25: "Daily mindmap": curved coloured lines with words, a teal box on cream\]

<!-- 11-0209 -->
Picture 25: "Daily mindmap": curved coloured lines with words, a teal box on cream.

<!-- 11-0210 -->
&#91;image: Reference 26: illustrated Japan map poster: aged paper, muted red, small drawings, labels\]

<!-- 11-0211 -->
Picture 26: Illustrated Japan map poster: aged paper, muted red, small drawings, labels.

<!-- 11-0212 -->
&#91;image: Reference 27: hand-drawn mind map on lined paper: outlined boxes, arrows, bulb, gears\]

<!-- 11-0213 -->
Picture 27: Hand-drawn mind map on lined paper: outlined boxes, arrows, bulb, gears.

<!-- 11-0214 -->
&#91;image: Reference 28: pastel concept map\]

<!-- 11-0215 -->
Picture 28: Pastel concept map.

<!-- 11-0216 -->
&#91;image: Reference 29: Hokusai-style wave: indigo, cream, ochre\]

<!-- 11-0217 -->
Picture 29: Hokusai-style wave: indigo, cream, ochre.

<!-- 11-0218 -->
&#91;image: Reference 30: Student Notebook (Vanilla) theme\]

<!-- 11-0219 -->
Picture 30: Student Notebook (Vanilla): "So clean and tidy and so beautiful and elegant." Used for how to categorise things.

<!-- 11-0220 -->
**Art factor pictures**

<!-- 11-0221 -->
&#91;image: Reference 31: woodblock print, Liberty and Fuji with cherry blossom\]

<!-- 11-0222 -->
Picture 31: Woodblock print, Liberty and Fuji with cherry blossom: "pretty refined, I like the edges here" (clean framed edges, ink outlines, flat layered colour).

<!-- 11-0223 -->
&#91;image: Reference 32: sunrise rice terraces\]

<!-- 11-0224 -->
Picture 32: Sunrise rice terraces.

<!-- 11-0225 -->
&#91;image: Reference 33: sunset sea blend\]

<!-- 11-0226 -->
Picture 33: Sunset sea blend: areas flowing softly into each other.

<!-- 11-0227 -->
&#91;image: Reference 34: art nouveau clouds and temple\]

<!-- 11-0228 -->
Picture 34: Art nouveau clouds and temple: ornamental curling clouds.

<!-- 11-0229 -->
**Galaxy graph pictures (my own references)**

<!-- 11-0230 -->
&#91;image: Reference 35: dense graph of thousands of crisp tiny points and hair-thin links\]

<!-- 11-0231 -->
Picture 35: Dense graph of thousands of crisp tiny points and hair-thin links.

<!-- 11-0232 -->
&#91;image: Reference 36: Orion nebula\]

<!-- 11-0233 -->
Picture 36: Orion nebula: vivid, sharp stars on a rich cloud.

<!-- 11-0234 -->
&#91;image: Reference 37: small galaxies linked by thin crisp orbit lines with nebula filaments\]

<!-- 11-0235 -->
Picture 37: Small galaxies linked by thin crisp orbit lines with nebula filaments.

<!-- 11-0236 -->
&#91;image: Reference 38: aurora\]

<!-- 11-0237 -->
Picture 38: Aurora: sharp curtains of light with a reflection.

<!-- 11-0238 -->
&#91;image: Reference 39: "Waterlicht" blue light waves\]

<!-- 11-0239 -->
Picture 39: "Waterlicht" blue light waves: crisp bands of light across the sky.

<!-- 11-0240 -->
&#91;image: Reference 41: Milky Way colours\]

<!-- 11-0241 -->
Picture 41: Milky Way colours.

<!-- 11-0242 -->
&#91;image: Reference 42: Andromeda galaxy\]

<!-- 11-0243 -->
Picture 42: Andromeda galaxy.

<!-- 11-0244 -->
&#91;image: Reference 43: Milky Way over a tree\]

<!-- 11-0245 -->
Picture 43: Milky Way over a tree.

<!-- 11-0246 -->
**My gallery pictures Y1 to Y21**

<!-- 11-0247 -->
Pictures I gave for the artist gallery. Notes are mine where I wrote one; where I wrote none, the line says what the picture shows.

<!-- 11-0248 -->
&#91;image: Reference Y1: my own vault in dark mode\]

<!-- 11-0249 -->
Y1: no note from me; it shows my own vault in dark mode, Projects side bar, phases as columns on a board, AI helper panel on the right.

<!-- 11-0250 -->
&#91;image: Reference Y2: my own vault, phases as boxed lanes\]

<!-- 11-0251 -->
Y2: no note from me; it shows my own vault, phases as boxed lanes of feature cards joined by lines.

<!-- 11-0252 -->
&#91;image: Reference Y3: small diagram plus small box\]

<!-- 11-0253 -->
Y3: small diagram plus small box; neat, clean, lots of information yet cleanly presented.

<!-- 11-0254 -->
&#91;image: Reference Y4: dashboard with percentages, cards and charts at the top\]

<!-- 11-0255 -->
Y4: dashboard with percentages, cards and charts at the top; readable without thinking.

<!-- 11-0256 -->
&#91;image: Reference Y5: file finder like Mac or Windows folders\]

<!-- 11-0257 -->
Y5: file finder like Mac or Windows folders; familiar.

<!-- 11-0258 -->
&#91;image: Reference Y6: clean, balanced spacing, good-quality diagrams\]

<!-- 11-0259 -->
Y6: clean, balanced spacing, good-quality diagrams.

<!-- 11-0260 -->
&#91;image: Reference Y7: diagrams that look interactive and human-made\]

<!-- 11-0261 -->
Y7: diagrams that look interactive and human-made; many sections, organised.

<!-- 11-0262 -->
&#91;image: Reference Y8: the font and the drawn arrows\]

<!-- 11-0263 -->
Y8: the font and the drawn arrows; learning from annotated screenshots.

<!-- 11-0264 -->
&#91;image: Reference Y9: dense colourful sketchnote of a talk\]

<!-- 11-0265 -->
Y9: no note from me; it shows a dense, colourful sketchnote of an Alan Kay talk (Melinda Walker): bold marker lettering, doodles, bright colours.

<!-- 11-0266 -->
&#91;image: Reference Y10: font and objects that read like a visual story, a book vibe. Loved\]

<!-- 11-0267 -->
Y10: font and objects that read like a visual story, a book vibe. Loved.

<!-- 11-0268 -->
&#91;image: Reference Y11: centred story path (good for build stages), text over diagrams\]

<!-- 11-0269 -->
Y11: centred story path (good for build stages), text over diagrams; overall only average.

<!-- 11-0270 -->
&#91;image: Reference Y12: hand-drawn sketchnote in a spiral sketchbook\]

<!-- 11-0271 -->
Y12: no note from me; it shows a hand-drawn sketchnote "Design systems at scale" in a spiral sketchbook: black ink lettering, small doodles, a touch of colour.

<!-- 11-0272 -->
&#91;image: Reference Y13: KPI dashboard advert\]

<!-- 11-0273 -->
Y13: no note from me; it shows a KPI dashboard advert: dark navy, glossy blue 3D icons, charts on a laptop.

<!-- 11-0274 -->
&#91;image: Reference Y14: CRM dashboard\]

<!-- 11-0275 -->
Y14: no note from me; it shows a CRM dashboard: white page, blue number tiles, line charts and donuts.

<!-- 11-0276 -->
&#91;image: Reference Y15: graph view that is visually appealing, synced with the image, translucent. Loved\]

<!-- 11-0277 -->
Y15: graph view that is visually appealing, synced with the image, translucent. Loved.

<!-- 11-0278 -->
&#91;image: Reference Y16: dark dashboard with gradient cards\]

<!-- 11-0279 -->
Y16: no note from me; it shows a dark dashboard with purple and pink gradient cards and an area chart.

<!-- 11-0280 -->
&#91;image: Reference Y17: Obsidian Excalidraw plugin page with a sketched mind map\]

<!-- 11-0281 -->
Y17: no note from me; it shows the Obsidian Excalidraw plugin page, with a hand-sketched mind map example.

<!-- 11-0282 -->
&#91;image: Reference Y18: my vault notebook page in dark mode with stat tiles\]

<!-- 11-0283 -->
Y18: no note from me; it shows my own vault notebook page in dark mode: stat tiles (learned, due) and a "Pages by folder" table.

<!-- 11-0284 -->
&#91;image: Reference Y19: the same notebook page with more stat tiles\]

<!-- 11-0285 -->
Y19: no note from me; it shows the same notebook page with more stat tiles (pages, review cards, due, learned).

<!-- 11-0286 -->
&#91;image: Reference Y20: few words, deep meaning through diagrams and flowcharts, sections forming a dashboard\]

<!-- 11-0287 -->
Y20: few words, deep meaning through diagrams and flowcharts, sections forming a dashboard. "Awesome".

<!-- 11-0288 -->
&#91;image: Reference Y21: Brandy Agerbeck's site, watercolour paint dots\]

<!-- 11-0289 -->
Y21: Brandy Agerbeck's site: the watercolour paint dots. "Look so realistic, but different and unique and pretty".

<!-- 11-0290 -->
**Where pictures live:** every picture sits right beside the rule it belongs to, even when that means showing it twice. The thousands of other original pictures (redrawn screens, mock-ups, proof screenshots, galaxy versions, palettes, banners, app test shots) are listed with their folders in Version 1's picture index, for when an original is needed.


<sub>From V3: Design › 7. History and sources › 7. Sources and audit › Handoff for the next chat</sub>

<!-- 14-0118 -->
**How we work on this doc**

<!-- 14-0119 -->
- Nothing from Version 1 may be lost; it is only reorganised. Every rule, my own words in quotes, and every picture that fits.

<!-- 14-0120 -->
- No dates, source file names or "decided on" notes in Version 2.

<!-- 14-0121 -->
- Every picture goes right beside the rule it belongs to, even if a picture appears more than once. Copy pictures from Version 1 into this doc as each piece is written.

<!-- 14-0122 -->
- Go one small piece at a time: read it to me in full, in simple words, wait for my yes, then write it in.

  Each piece is now written straight into the doc with its pictures, and I review it here. Anything I turn down is taken out and logged in History.

<!-- 14-0123 -->
- Ask one question at a time, with options explained and a recommendation marked. I am a beginner.

<!-- 14-0124 -->
- Removed or replaced items go to History, never just deleted.

<!-- 14-0125 -->
- Process rules (how we decide and work) go to Part 7, not Principles.

<!-- 14-0126 -->
- Tokens are scarce: say before any big step.

<!-- 14-0127 -->
- Always go part by part, one heading at a time, so nothing gets cluttered.

<!-- 14-0128 -->
- How the app works (not how it looks) goes to App behaviour notes at the end, not into the rulebook.

<!-- 14-0129 -->
- A gap that only needs a missing line (the picture or app already shows the answer) is written straight in and reported to me; ask only about real choices.

<!-- 14-0130 -->
- To show an icon or idea, cut a close-up from a reference picture already in the doc (crop it) and put it beside the rule; the full picture stays where it is.


<sub>From V3: Principles › Personal preference › Personal preference</sub>

<!-- 16-0001 -->
#### Personal preference

<!-- 16-0002 -->
How Claude talks to me: status updates, writing, questions, visuals and copying. These rules hold in every chat and every phase.


<sub>From V3: Principles › Personal preference › Personal preference › How Claude writes</sub>

<!-- 16-0009 -->
#### How Claude writes

<!-- 16-0010 -->
Writing for Claude is strict and exact. Writing for me is easy to follow but keeps its depth.

<!-- 16-0011 -->
- **Writing for Claude** (specs, plans, handoffs, rules) follows Simplified Technical English (ASD-STE100). It is a standard from the aircraft industry, made so manuals cannot be misread. Use plain words, one word for one thing, active voice and one instruction per sentence. Aim for 20 words or fewer per sentence. This is a guide, not a hard limit: when the limit makes the meaning less clear or breaks the flow, clarity wins.

<!-- 16-0012 -->
- **Replies to me** are beginner-friendly. Explain so a complete beginner understands easily, without losing depth. Name the proper term and say what the word means. Plain words and one meaning per word still apply, but sentences can run longer when that is clearer.

<!-- 16-0013 -->
- **Status updates** stay short and plain.

<!-- 16-0014 -->
**Added 8 Dec:** I liked the replies when I asked Claude to explain like it is explaining to a first grader, using human techniques (simple words, everyday examples, little stories, comparisons). It creates great output.

<!-- 16-0015 -->
**Added 9 Dec: two-layer rules.** Every rule and every explanation has two layers. Layer 1 is a precise, complete STE line with all the detail, written for Claude. Layer 2 is directly under it: a plain explanation for a first grader, with the Feynman technique (simple words, an everyday example, a little story or a comparison). In plain words: like a medicine box, the exact label is on the front and a simple leaflet is inside, so nothing is lost and everything is easy to follow.

<!-- 16-0016 -->
From the Lessons entry "STE writing, short sentences" (30 Nov). Used in: every chat, in every phase.


<sub>From V3: Principles › Personal preference › Personal preference › Visuals over words</sub>

<!-- 16-0024 -->
#### Visuals over words

<!-- 16-0025 -->
Show, don't tell.

<!-- 16-0026 -->
- Use sketches, keyword notes, short phrases and arrows. Use flow or cycle diagrams for processes.

<!-- 16-0027 -->
- Each color has one meaning, kept the same every time. For example: green for done, orange for waiting on me, red for a problem.

<!-- 16-0028 -->
- About seven boxes per diagram, as a guide. For a bigger process, draw one overview of the main steps, then a detail diagram for each step that needs one.

<!-- 16-0029 -->
- A one-line caption goes under each diagram and says what to take from it.

<!-- 16-0030 -->
- Diagrams use the same terms as the text.

<!-- 16-0031 -->
- Use different text sizes, bold, italic, a handwritten font, colored borders, shadows and filled boxes where they help.

<!-- 16-0032 -->
- Follow the Design principles.

<!-- 16-0033 -->
Used in: every chat, in every phase.


<sub>From V3: Principles › Personal preference › Personal preference › Copy-paste blocks</sub>

<!-- 16-0034 -->
#### Copy-paste blocks

<!-- 16-0035 -->
Anything I need to copy, such as a prompt, a command or a setting, goes in a code block, so I can copy it with one click. Used in: every chat, in every phase.
