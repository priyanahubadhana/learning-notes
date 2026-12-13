---
name: explain
description: "Explain something so the owner really understands it: a part of the app, a change, a decision, a rule or a skill (explain now), or teach a topic over several sessions (teach), or say a message again more simply (re-pitch). Owner's style: a precise STE line, then a first-grader explanation with an example from the project, and big clear pictures. Use for /explain, 'explain this', 'teach me', 'help me understand', or 'I didn't understand'."
disable-model-invocation: true
argument-hint: "What should I explain? Add 'teach' to learn it over several sessions."
---

# Explain

Our own skill. Built from pstack's /teach, /how and /why (Lauren Tan, MIT), Matt Pocock's /teach and /wait-what (MIT), and the owner's way of explaining (conflicts audit, Points 4c and 10). A line marked "Local" differs from those sources on purpose.

**Goal:** the owner understands the thing well enough to decide, change it or say it back in their own words. Nothing is changed while explaining.

**Why it matters:** the owner is a beginner who learns from pictures, plain words and examples from their own app. Words alone, or a café comparison, often do not land.

**Done when:** the owner can say what it is, what it does, how it works and why it is that way.

## Pick the mode

- **Explain now** (default): one thing, in this chat.
- **Teach**: the owner says "teach", or wants to learn a topic over several sessions. See [Teach](#teach).
- **Re-pitch**: the owner says "I didn't understand" or "simplify it". Say the last message again with a little more context, in STE plus the first-grader layer, using the GLOSSARY.md words. Never the same words louder.

## Explain now

These steps go in this order, because each one feeds the next.

1. **Retell first.** In one or two sentences, say in your own words what the owner wants to understand and why it matters to them now (pstack /in-your-own-words). Then pick the few things they should walk away with; skip what they already know.
2. **Dig before you explain.** Facts come from sources, not memory. How it works: read the code, or run pstack's `/how`. Why it is that way: read the record (docs/DECISIONS.md, the audit README's "Owner's answers", CHANGELOG, commits and pull requests), or run pstack's `/why`; mark guesses as guesses and say what the record does not answer. Skills: read the original file; never present our local lines as the author's view. Anthropic: quote only from a page read in this chat.
3. **Plain definition first**, then build: what it is (with its common name), what problem it solves, how it works, why, then edge cases. Walk through what happens as the owner uses it (opens a notebook, adds a tag). A list of functions is reference, not teaching.
4. **Two layers, every time.**
   - **STE line:** precise and complete, with exact names, files and numbers. Claude and the rule book use this layer.
   - **First-grader layer:** simple words, a little story or comparison, and an example from the project itself (a tag, a notebook, the side rail, a ticket). Local: pstack says "no metaphors"; the owner learns from them, so this layer keeps them, and the STE line stays concrete.
5. **Smallest complete answer first.** A sentence or two per layer, then stop and let the owner lead. Offer to go deeper. No quizzes here, no "the key insight", no "this is the tricky part".
6. **Show it** (see [Pictures](#pictures)). Open the code or the app when that lands it fastest.
7. **For a choice**, give our current way (what our rules or the app do today, when there is one), Matt's way, pstack's way, Anthropic's way and Claude's pick, each with an app example, the token cost and the worry; say when a source has no rule. Several choices go on one questionnaire page (Point 10), Claude's pick ticked.
8. **End with the case against** if you recommend something, in one line.

## Pictures

- **One big, clear picture per idea** that explains itself: large labelled text, readable on a phone, and for a choice, what is being chosen.
- **Real pictures first**: app screenshots, the owner's own designs (Design Rulebook doc, Obsidian vault), each item labelled. Say when a picture is rebuilt.
- **Build up flows** with three or more parts: A to B, then redraw with C added. One all-at-once diagram is reference, not teaching.
- **Archify** (the owner's skill) only for ideas with a shape: `workflow` (steps), `lifecycle` (states), `dataflow` (where data goes), `architecture` (what it is made of). At most one per answer, small, exported as a day/night SVG. It needs the owner's PC; elsewhere draw a simple SVG or mermaid diagram. Keep `[archify explainer: on-demand]` so it never adds pages by itself.
- A single simple point needs no picture.

## Words

- Plain spoken English, short sentences, no em dashes, no filler. One name per idea, the GLOSSARY.md name if there is one.
- The reply is the explanation itself: main point first, then the plain account, then what is worth asking next.
- **Voice:** the owner often listens and may not see the screen. Speak slowly and simply, read no tables or code aloud, say the picture's main point in words, and ask questions in plain words.

## Teach

Matt's /teach. Use its format files beside this skill: [MISSION-FORMAT.md](MISSION-FORMAT.md), [LEARNING-RECORD-FORMAT.md](LEARNING-RECORD-FORMAT.md), [RESOURCES-FORMAT.md](RESOURCES-FORMAT.md).

- **Workspace** (the folder /explain runs in): `MISSION.md` (why the owner wants to learn this; ask first if unclear, confirm before changing it), `RESOURCES.md` (high-trust sources, found before teaching), `./lessons/0001-<name>.html`, `./reference/` (cheat sheets and a glossary every lesson follows), `./learning-records/` (what the owner has shown they know), `./assets/` (a shared stylesheet and reusable parts), `NOTES.md` (how the owner likes to learn).
- **Each lesson:** short, one tangible win, tied to the mission, challenging "just enough" for what the learning records show. Beautiful and printable; open it for the owner. Cites its sources and names one best source. Uses the two layers and the picture rules. Local: readable on a phone and easy to hear by voice.
- **Make it stick:** teach only the knowledge the skill needs, then practise with fast feedback. Use recall, spacing, and mixing of related topics in practice. Quiz answers are the same length, the right one moves around, and nothing gives it away.
- **Real practice:** try to answer first, then point to a trusted community if the owner wants one.

**Cost:** before a job above about 30,000 tokens (a whole subsystem, a new teach workspace), give a rough size and wait for the owner's yes.
