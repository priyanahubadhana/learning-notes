# S05 · part 5 of 11 · Versions and how we work

Part of [S05 · Throwaway prototypes: logic, and UI variations to look at](../S05-prototype.md) (contents, and how our workflow fits Matt's /prototype). The version test (how it works, rules, version 1, next versions), and how design work is done: same product new look, briefs, pictures, tools and cost.

## Our workflow, word for word (V3) · 69 blocks

<sub>From V3: Design › 5. Versions and approved mock-ups</sub>

<a id="b12-0001"></a>

#### 5. Versions

<a id="b12-0002"></a>

One fixed piece of content is redrawn in every version, so each new diagram skill can be judged side by side against the last.


<sub>From V3: Design › 5. Versions and approved mock-ups › How the version test works</sub>

<a id="b12-0003"></a>

#### How the version test works

<a id="b12-0004"></a>

- **Fixed test subject:** Anthropic's guide on how to make a skill ([Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)). It stays the same in every version.

<a id="b12-0005"></a>

- **Each version** redraws that same content, using whatever diagram skills we have added by then.

<a id="b12-0006"></a>

- **Each version records:** the diagram, how the content was turned into it, what we used, the style choices, and my verdict.

<a id="b12-0007"></a>

- **Compare** versions side by side to judge whether a skill made the picture better and more to our liking.


<sub>From V3: Design › 5. Versions and approved mock-ups › How the version test works › How we got here</sub>

<a id="b12-0008"></a>

#### How we got here

<a id="b12-0009"></a>

1. Asked what "graph engineering" is; three meanings came up (knowledge graphs, AI agent workflows, graph databases).

<a id="b12-0010"></a>

2. Looked at pictures of each; my YouTube slide matched AI agent workflows.

<a id="b12-0011"></a>

3. Lesson from the slide: draw the steps first, so weak steps become visible and can be fixed.

<a id="b12-0012"></a>

4. Tried examples from our app: mind map (too complex), note to flashcard (no loop), flashcard review (had a guessing step that rarely applies).

<a id="b12-0013"></a>

5. Settled on making a skill in Claude Code: it has a real loop and its source is fixed, so it works as a test subject.

<a id="b12-0014"></a>

6. Drew it, checked it, showed me, added it here.


<sub>From V3: Design › 5. Versions and approved mock-ups › How the version test works › Working rules</sub>

<a id="b12-0015"></a>

#### Working rules

<a id="b12-0016"></a>

These hold only for this version test, not for the rest of the design work.

<a id="b12-0017"></a>

- Only this doc is changed; nothing else in the project.

<a id="b12-0018"></a>

- No word limit here: note everything, to split into several skills later.

<a id="b12-0019"></a>

- Same test subject every version; only the diagram method changes.


<sub>From V3: Design › 5. Versions and approved mock-ups › How the version test works › Version 1: baseline, no diagram skill</sub>

<a id="b12-0020"></a>

#### Version 1: baseline, no diagram skill

<a id="b12-0021"></a>

**Diagram**

<a id="b12-0022"></a>

&#91;image: How to make a skill in Claude Code, drawn as a graph: try the task without a skill, note where Claude struggles, write 3 tests, write SKILL.md, run the tests, all pass? then use it; failures and new problems loop back to SKILL.md\]

<a id="b12-0023"></a>

The yellow "no" line is the test-and-fix loop; the bottom line is the real-use loop.

<a id="b12-0024"></a>

**How the context became the diagram**

<a id="b12-0025"></a>

1. **Gather the context.** Collect the source: our conversation plus Anthropic's guide.

<a id="b12-0026"></a>

2. **Find the shape.** Decide what kind of thing it is: a straight list, a loop, a branch or a hierarchy. Making a skill is a sequence with one decision and two loops.

<a id="b12-0027"></a>

3. **Cut it into steps.** One box per step: a bold action name ("Write 3 tests") plus at most one short line of detail.

<a id="b12-0028"></a>

4. **Draw the connections.** Arrows show order. The decision gets labelled exits ("yes", "no"). Each loop gets a line saying why it loops back.

<a id="b12-0029"></a>

5. **Lay it out for reading.** Left to right, then wrap to the next row. The main path stays straight; loops run around the outside so no lines cross.

<a id="b12-0030"></a>

6. **Use colour for meaning.** Blue = start, purple = the key step, yellow = the decision, green = the end. Everything else stays black.

<a id="b12-0031"></a>

7. **Cut words.** The diagram holds only names and short labels; the full explanation stays in the text beside it.

<a id="b12-0032"></a>

8. **Check it.** Render it, look at it, fix overlaps, then show it to me before adding it here.

<a id="b12-0033"></a>

**What we used**

<a id="b12-0034"></a>

- **Idea:** a YouTube slide, "Make it draw the graph, from input to output".

<a id="b12-0035"></a>

- **Content:** Anthropic's skill authoring guide.

<a id="b12-0036"></a>

- **Tools:** a hand-written SVG image, checked by rendering it in a browser. No diagram skill yet, which makes this the baseline.

<a id="b12-0037"></a>

**How to recreate it**

<a id="b12-0038"></a>

Paste this prompt, with the next diagram skill loaded:

<a id="b12-0039"></a>

> Read Anthropic's skill authoring best practices. Turn "how to make a skill" into one diagram. Find its shape first, one box per step, labelled arrows, loops routed around the outside, colour only for meaning, short labels only. Render and check it before showing me. Then tell me how you turned the content into the diagram.

<a id="b12-0040"></a>

**Verdict**

<a id="b12-0041"></a>

- [ ] My rating of Version 1 and what I would change: open.


<sub>From V3: Design › 5. Versions and approved mock-ups › How the version test works › Next versions</sub>

<a id="b12-0042"></a>

#### Next versions

<a id="b12-0043"></a>

- Version 2: redraw the same guide with a diagram skill I share (candidates from GitHub: skill-flowchart, diagram-design, graph-engineering). Record it the same way and compare with Version 1.


<sub>From V3: Design › 6. How we work on design</sub>

<a id="b13-0001"></a>

#### 6. How we work

<a id="b13-0002"></a>

How we make design decisions together: how we decide, which rule wins, the clash log, the checklist, recording, tools and cost, and research.


<sub>From V3: Design › 6. How we work on design › Same product, new look</sub>

<a id="b13-0003"></a>

#### Same product, new look

<a id="b13-0004"></a>

- A new look changes only the style; every feature stays.

<a id="b13-0005"></a>

- New screens show only what the app really has or plans to have.

<a id="b13-0006"></a>

- No invented tabs, areas, buttons or panels. A new idea is written down as a suggestion and waits for my yes.

<a id="b13-0007"></a>

- Before drawing a screen, take a picture of the real one and keep every part in the same spot.

<a id="b13-0008"></a>

- Inside that, the designer can still make it look nicer, and can show a better idea next to the faithful version, marked "new idea".


<sub>From V3: Design › 6. How we work on design › Same product, new look › How design briefs are shown to me</sub>

<a id="b13-0014"></a>

#### How design briefs are shown to me

<a id="b13-0015"></a>

- A design brief puts each picture right next to my note about it, grouped by screen, never "see Image 1"; a markdown-only brief was "too complicated".


<sub>From V3: Design › 6. How we work on design › Same product, new look › Adding new work to the doc</sub>

<a id="b13-0016"></a>

#### Adding new work to the doc

<a id="b13-0017"></a>

- Explain first, show the picture, then add it to the doc only after I confirm.


<sub>From V3: Design › 6. How we work on design › Same product, new look › How design work is done</sub>

<a id="b13-0064"></a>

- Show only what changed, each with a fresh comment box.

<a id="b13-0065"></a>

- Pages for me are Artifacts, so I can comment on them.


<sub>From V3: Design › 6. How we work on design › Same product, new look › Making and checking pictures</sub>

<a id="b13-0072"></a>

#### Making and checking pictures

<a id="b13-0073"></a>

- Live HTML or SVG pages, big and full width (I judge on the iPad), reusing the shared drawing helpers (watercolour, wash, ink, pencil).

<a id="b13-0074"></a>

- One shared kit for every picture (header, rail, range bar) and one source for sample numbers; never hand-type numbers.

<a id="b13-0075"></a>

- Screenshot every screen and look at it before showing me.

<a id="b13-0076"></a>

- Ask with pictures, not words; show only what changed.

<a id="b13-0077"></a>

- Each place gets its own character; the heavy hand-made outline only on key cards, to avoid "the same pattern everywhere".

<a id="b13-0078"></a>

- Today's look always stays as the view "Classic" (today's layout, drawn in the current palette inside the shared frame); new looks are added as views, plus "+ View".

<a id="b13-0079"></a>

- "New idea" proposals: a yellow label next to the faithful version, at most 3 per round.

<a id="b13-0080"></a>

- Self-review before showing (Nielsen's ten, short): visible status; real-world words; undo and escape; consistency with the system; error prevention; recognition over recall; shortcuts for experts; minimal design; clear errors; help where needed. Plus: does it match the approved picture and the rules?


<sub>From V3: Design › 6. How we work on design › Same product, new look › Tools and cost</sub>

<a id="b13-0086"></a>

#### Tools and cost

<a id="b13-0087"></a>

- Free and local: Style Dictionary, Obsidian snippets and Style Settings, Playwright screenshots, Anthropic skills (frontend-design, theme-factory, canvas-design), shadcn MCP, Penpot MCP (open source).

<a id="b13-0088"></a>

- Figma writing needs a paid seat: ask me before any account or money.


---

[← 4. Galaxy graph and illustrations](04-galaxy-graph-and-illustrations.md) · [Contents](../S05-prototype.md) · [6. Design principles and inspiration (V2 record)](06-record-principles-and-inspiration.md) →
