---
name: explain
description: "Explain something so the owner really understands it: a part of the app, a change, a decision, a rule or a skill (explain now), or teach a topic over several sessions with lessons, a cheat sheet and a record of what was learned (teach). Uses the owner's style: a precise STE line, then a first-grader explanation with an example from the project, and big clear pictures. Use for /explain, 'explain this', 'teach me', 'help me understand', 'how does X work and why', or when the owner says a message did not land."
disable-model-invocation: true
argument-hint: "What should I explain? Add 'teach' to learn it over several sessions."
---

# Explain

Our own skill (13 Dec 2026). Built from pstack's /teach (Lauren Tan, MIT: explain a body of work now, using /how and /why) and Matt Pocock's /teach and /wait-what (MIT: teach over several sessions; re-pitch in Simplified Technical English), plus the owner's own way of explaining, settled in the conflicts audit (docs/questions/conflicts-2026-12-09/README.md, Points 4c and 10). Where a rule here differs from pstack or Matt, the line says "Local".

**Goal:** the owner understands the thing well enough to decide, change it or teach it back. Nothing is changed while explaining. Done means the owner can say in their own words what it is, how it works and why it is that way.

## Pick the mode

- **Explain now** (default): one thing, in this chat. A part of the app, a change, a decision, a rule, a skill, a bug.
- **Teach** (the owner says "teach", or wants to learn a topic over several sessions): Matt's teaching workspace. See [Teach mode](#teach-mode).
- **Re-pitch** (the owner says "I didn't understand", "it's hard to understand", "simplify it"; Matt's /wait-what): explain the last message again with a little more context, in ASD-STE100 Simplified Technical English plus the first-grader layer, using the words in GLOSSARY.md (follow GLOSSARY-MAP.md to the right one if there are several). Do not repeat the same words louder.

## Explain now

1. **Retell the question in your own words first** (pstack /in-your-own-words). One or two sentences: what the owner wants to understand and why it matters to them now (about to decide, about to change it, reviewing it, debugging it, new to it). Read this from the conversation; do not quiz the owner. Then decide the few things the owner should walk away understanding. Skip what they plainly already know, and put the depth where their question is (pstack).
2. **Dig before you explain.** Facts come from the sources, not from memory.
   - How it works: read the code and docs yourself to get oriented, then run pstack's `/how` for a subsystem (one read-only helper explores and writes the explanation; present it with light edits only).
   - Why it is that way: read the record (docs/DECISIONS.md, the conflicts-audit README "Owner's answers", docs/CHANGELOG.md, commit messages and pull requests), or run pstack's `/why`. Cite what the record says, mark your own guesses as guesses, and say what the record does not answer. Keep `/why`'s hedges: they are findings.
   - Skills: read the original file (pstack: github.com/michael-denyer/pstack-claude; Matt: the skills branch). Our copies carry local lines; never present a local line as the author's view.
   - Anthropic: quote only from a page read in this chat.
   - Run `/how` and `/why` side by side and combine what they find; match the size to the question (both for a subsystem, maybe one for a small change). Let them do the digging; do not redo it.
3. **Start with a plain definition**, then build (pstack). Name the thing and say what it is in general terms, with its common name if it has one; tie it to the case in front of you ("in the app, we use this to ..."); then how it works, the deeper reasons, the edge cases. For each part say the problem it solves and how it actually works, and walk through what happens as the owner does the thing (opens a notebook, adds a tag) when that is what makes it land. A list of functions and constants is reference, not teaching. For a beginner, always cover what it is, what it does and why it matters (CLAUDE.md).
4. **Two layers, always in this order.**
   - **STE line:** one precise, complete sentence or short paragraph in Simplified Technical English, with every detail and exact names (files, settings, numbers). This is the layer Claude and the rule book use.
   - **First-grader layer:** simple words, a little story or comparison, and an **example from the project itself** (a tag, a notebook, the side rail, a ticket, a part card), never an unrelated picture like a café or a kitchen. Feynman technique: if a first grader could not follow it, simplify again.
   - Local (differs from pstack, which says "the concrete mechanism, not a metaphor"): the owner learns from stories and comparisons, so the first-grader layer may use them. The STE layer stays concrete.
5. **Smallest complete answer first**, then stop and let the owner lead (pstack). A sentence or two per layer, not a wall of text. Offer to go deeper or move on, and follow the owner's lead. No quizzes in this mode, no asking the owner to say it back, no "pause", no framing labels ("the key insight", "at its core", "TL;DR", "this is the tricky part"): just say it. When no one is there to answer (a run the owner reads later), deliver it cleanly and put the offer to go deeper at the end.
6. **Show, do not only tell** (see [Pictures](#pictures)). Open the code, the diff or the app when that is the fastest way to land it. For three or more moving parts, build the picture up step by step (pstack): A to B, then redraw with C added, then the return path.
7. **When a choice is involved**, lay out what Matt does, what pstack does, what Anthropic says, and Claude's pick, each with an app example, the cost in tokens and the worry. Say plainly where a source has no rule. Several choices at once go on a questionnaire page (Point 10), Claude's pick ticked by default.
8. **Close with the case against** when the explanation recommends something, in one line.

### Words and style

- Plain spoken English. Normal sentence case. No em dashes. Short sentences; split when clauses pile up. One name per idea, kept the whole way (the GLOSSARY.md name if it has one).
- Numbers come with their unit and where they came from.
- Write through pstack's unslop rules: tight, not terse; cut filler and hedging; no mirror sentences ("A without B, or B without A") and no tidy closers ("the rest follows"). One or two commas a sentence; prefer periods. The step names in this skill are directions to you, not headings to print.
- Reply as the explanation itself, never a report about what you did: the main point first, then the plain account of what it is, how it works and why, then the threads worth chasing next with `/how` or `/why`.
- **Voice** (the owner often talks by voice and may not see the screen): speak slowly and simply, short sentences, no tables or code read aloud, read the picture's main point out in words, and ask any question in plain words.

## Pictures

The owner understands from pictures; words alone often do not land. A design or document piece shown for approval always comes with its picture.

- **One big, clear picture** per idea that shows on its own what it is for, what each part means and, for a choice, what is being chosen. Large text, every box and icon labelled, nothing smaller than the reader can read on a phone. A small sketch is not enough.
- **Real pictures first** when they exist: a screenshot of the app, the owner's own design (the Design Rulebook doc, the Obsidian vault designs), each item labelled. Rebuilt look-alikes are labelled as rebuilt.
- **Build-up series** for flows: each picture redraws the last and adds one part (pstack). A single all-at-once diagram saved for the end is reference, not teaching.
- **Match the picture to the idea:** a flow or structure where labels carry the meaning gets a diagram; a spatial idea (layout, overlap, scroll position, a before and after) gets a drawn picture with a few short labels, or real before-and-after screenshots.
- **Diagrams with Archify** (the owner's skill, github.com/tt-a1i/archify) only when the idea has a shape: `workflow` for steps and gates, `lifecycle` for states, `dataflow` for where data goes, `architecture` for what something is made of. At most one Archify diagram per answer, small (main path and needed branches), everyday labels, exported as a static day/night SVG on the page. Archify needs Node and Chrome, so it runs in Claude Code on the owner's PC; elsewhere, hand-draw a simple SVG or a mermaid diagram instead. Keep `[archify explainer: on-demand]` so Archify never adds pages by itself.
- A single simple point needs no picture.

## Teach mode

Matt's /teach, kept as written (see its format files beside this skill: [MISSION-FORMAT.md](MISSION-FORMAT.md), [LEARNING-RECORD-FORMAT.md](LEARNING-RECORD-FORMAT.md), [RESOURCES-FORMAT.md](RESOURCES-FORMAT.md)), with our style added.

- The current directory is the teaching workspace (paths resolve from where /explain was run; the format files resolve from this skill's folder): `MISSION.md` (why the owner wants to learn this; ask first if it is unclear), `RESOURCES.md` (trusted sources; never trust memory), `./lessons/0001-<name>.html` (one short lesson each, one tangible win, tied to the mission), `./reference/*.html` (cheat sheets and a glossary), `./learning-records/0001-<name>.md` (what the owner has shown they know, prior knowledge, misconceptions corrected), `./assets/` (a shared stylesheet and reusable parts), `NOTES.md` (how the owner likes to learn).
- Until RESOURCES.md is well filled, the first job is finding high-trust sources. Knowledge comes from them, not from memory.
- Pick the next lesson by the owner's zone of proximal development: read the learning records and the mission, and teach the most relevant thing that challenges "just enough". If the owner names the topic, teach that.
- Teach only the knowledge the skill needs, first, then practise the skill with a feedback loop that is immediate and, where possible, automatic. For knowledge, difficulty is the enemy; for skills, effortful recall is the tool. Some topics are mostly knowledge, some mostly skill: shape the lesson to match.
- Build long-term memory, not just fluency: recall from memory, spacing, and mixing related topics (mixing for skills practice only). Quiz answers are the same length, the right answer moves around, and nothing gives it away. Lessons may also guide the owner through real-world steps.
- Lessons are beautiful and print well (think Tufte), short, and completable quickly. Open the lesson for the owner when a command can.
- Reference sheets are the compressed essence of the lessons, made for quick look-up; once a glossary exists, every lesson uses its words.
- Reuse is the default: read `./assets/` before writing a lesson; a shared stylesheet is the first component; never inline code a later lesson would copy.
- A mission can change as the owner learns: confirm with the owner first, then update MISSION.md and add a learning record.
- Each lesson cites its sources, recommends one best primary source, links to other lessons and reference sheets, and reminds the owner to ask follow-up questions.
- Local: every lesson uses the two layers (STE line, then first-grader with a project example) and the [Pictures](#pictures) rules; a lesson is a page the owner can read on a phone and hear by voice.
- For wisdom (real practice), try to answer first, then point to a trusted, high-reputation community; respect the owner's wish if they would rather not join one, and note it in RESOURCES.md.

## Cost

Explaining reads files and may run /how and /why. Before a job above about 30,000 tokens (a whole subsystem, a teach workspace from scratch), give a rough size and wait for the owner's yes.
