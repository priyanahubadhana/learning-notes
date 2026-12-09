# S03 · The interview itself: one question at a time until settled

> **Matt's /grilling:** Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, or uses any 'grill' trigger phrases.  
> Skill file: [.claude/skills/grilling/SKILL.md](../../.claude/skills/grilling/SKILL.md) · his guide: [grilling.md](../tools/matt-pocock-skills/docs/productivity/grilling.md)

> **Matt's /grill-me:** A relentless interview to sharpen a plan or design.  
> Skill file: [.claude/skills/grill-me/SKILL.md](../../.claude/skills/grill-me/SKILL.md) · his guide: [grill-me.md](../tools/matt-pocock-skills/docs/productivity/grill-me.md)


## How our workflow fits here

Fit: V3 asks one question at a time in chat; /in-your-own-words restates the goal first.
Plain: one question at the counter, and Claude repeats your wish back.
Also: 16-0019 (several questions in a doc may fit S24).

<sub>Placed by ticket T1.</sub>

Fit: Free talk, then a five-line "What I heard", then forms; every pick carries its case against. Run this before any questionnaire.
Plain: Talk first like friends at a table; write forms later.
Also: `04-0061`, `04-0063` (S24); `13-0066` (S24).

<sub>Placed by ticket T2.</sub>

Fit: The V2 record says: ask one question at a time with options and a pick. Never ask "do you like it". Use 3 to 5 feeling words and rounds of 12 items.
Plain: Ask the owner small, concrete questions, never "do you like it?".

<sub>Placed by ticket T8.</sub>

## Our workflow, word for word (V3) · 21 blocks


<sub>From V3: Skills › Skills</sub>

<!-- 02-0004 -->
**The full /in-your-own-words skill** (Lauren Tan's pstack collection, MIT License), the smallest possible skill:

<!-- 02-0005 -->
```
---
name: "in-your-own-words"
description: "Restate in your own words what the user's goals are and what problem they're trying to solve. Use only when the user asks for it or types /in-your-own-words."
---

Restate in your own words what you think the user's goals are and what problem they're trying to solve.

<!-- From Lauren Tan's pstack (github.com/subhan-io/pstack), MIT License, Copyright (c) 2026 Lauren Tan -->
```

<!-- 02-0006 -->
How it is built: the header between the two `---` lines is the part Claude reads to decide when to use the skill. The `description` says what it does and when to use it. Everything below the header is the instruction Claude follows. The last line is a hidden comment crediting the author.


<sub>From V3: Principles › Management › Management › Planning rules</sub>

<!-- 04-0058 -->
**How you approve:** planning ends only when you have approved each step, in this order.

<!-- 04-0059 -->
1. Free talk first, until it reaches a conclusion. No forms.

<!-- 04-0060 -->
2. After each round, Claude writes a five-line "What I heard", and you correct it on the spot.

<!-- 04-0066 -->
**Honesty throughout:** each of Claude's picks comes with the case against it. When you overrule Claude, your choice and Claude's reason against are logged. A fresh Opus chat attacks each risky spec, looking only for what is wrong.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 7. How we work › Finding my taste (never ask "do you like it?")</sub>

<!-- 15-1363 -->
#### Finding my taste (never ask "do you like it?")

<!-- 15-1364 -->
- Start from 3 to 5 target feeling words; show clearly different options; collect quick gut picks; check them against the words.

<!-- 15-1365 -->
- Methods, best first: this-or-that picture pairs (change ONE thing, random sides); pick 1 of 3 style tiles; pick up to 3 words it should feel like and 1 it must never (about 25 shuffled words, about 40 % negative); sliders only to confirm; thumbs on things I already know; optional text last.

<!-- 15-1366 -->
- Keep a round to 12 items or about 8 minutes. End with a "what we heard" summary to confirm.

<!-- 15-1367 -->
- Each answer maps to a token: airy or packed to spacing; round or sharp to radius; soft or bold to colour strength; hand-made or clean to heading font and box style; light or dark to theme. A "never" word becomes a hard rule.

<!-- 15-1368 -->
- Picks save to the PC by themselves; every picker page also has Save to PC and Copy buttons.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › Handoff for the next chat</sub>

<!-- 15-1532 -->
- Ask one question at a time, with options explained and a recommendation marked. I am a beginner.


<sub>From V3: Principles › Personal preference › Personal preference › Questions</sub>

<!-- 16-0017 -->
#### Questions

<!-- 16-0018 -->
- **Up to three simple questions:** asked together. (Replaced on 8 Dec by: one question at a time.)

<!-- 16-0019 -->
- **Where questions are asked (added 9 Dec):** in chat, ask one question at a time. In an artifact, an HTML page, a doc, or any other place where I can answer several questions at once (for example with comments), ask several questions together. In plain words: at the café counter, the waiter takes one order at a time; on a written order form, the customer can tick many boxes at once.

<!-- 16-0020 -->
- **Heavy or complex questions:** asked one at a time.

<!-- 16-0021 -->
- **If I ask:** Claude first checks how I want to go ahead.

<!-- 16-0022 -->
**Added 8 Dec:** one question at a time, unless I say to ask more. This follows the Design Rulebook ("Ask one question at a time, with options explained and a recommendation marked").

<!-- 16-0023 -->
Used in: Explore, Plan mode, and any chat with questions.
