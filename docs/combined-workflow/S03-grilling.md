# S03 · The interview itself: one question at a time until settled

> **Matt's /grilling:** Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, or uses any 'grill' trigger phrases.  
> Skill file: [.claude/skills/grilling/SKILL.md](../../.claude/skills/grilling/SKILL.md) · his guide: [grilling.md](../tools/matt-pocock-skills/docs/productivity/grilling.md)

> **Matt's /grill-me:** A relentless interview to sharpen a plan or design.  
> Skill file: [.claude/skills/grill-me/SKILL.md](../../.claude/skills/grill-me/SKILL.md) · his guide: [grill-me.md](../tools/matt-pocock-skills/docs/productivity/grill-me.md)


## How our workflow fits here

- **Fit:** V3 runs free talk first, then a five-line "What I heard" (/in-your-own-words), then forms; every pick carries its case against. /grilling (and /grill-me, which only calls /grilling) is the strict interview that follows.
- **Plain:** Talk first like friends at a table; Claude repeats your wish back; then comes the strict quiz.
- **Clash:** [16-0019](S03-grilling.md#b16-0019) V3 says "in chat, ask one question at a time" / Matt's /grilling says "Ask the whole frontier in one round" (grilling/SKILL.md) → the combined workflow follows V3 in chat; in a doc, a full round fits V3; owner decides.
- **Also:** How you approve ([04-0058](S03-grilling.md#b04-0058)..[04-0068](S03-grilling.md#b04-0068)) sits here; [13-0066](S24-to-questionnaire.md#b13-0066) (S24).

<sub>Note from ticket T1.</sub>

- **Fit:** The V2 record says: ask one question at a time with options and a pick. Never ask "do you like it". Use 3 to 5 feeling words and rounds of 12 items.
- **Plain:** Ask the owner small, concrete questions, never "do you like it?".

<sub>Note from ticket T8.</sub>

## Our workflow, word for word (V3) · 22 blocks


<sub>From V3: Skills</sub>

<a id="b02-0004"></a>

**The full /in-your-own-words skill** (Lauren Tan's pstack collection, MIT License), the smallest possible skill:

<a id="b02-0005"></a>

```
---
name: "in-your-own-words"
description: "Restate in your own words what the user's goals are and what problem they're trying to solve. Use only when the user asks for it or types /in-your-own-words."
---

Restate in your own words what you think the user's goals are and what problem they're trying to solve.

<!-- From Lauren Tan's pstack (github.com/subhan-io/pstack), MIT License, Copyright (c) 2026 Lauren Tan -->
```

<a id="b02-0006"></a>

How it is built: the header between the two `---` lines is the part Claude reads to decide when to use the skill. The `description` says what it does and when to use it. Everything below the header is the instruction Claude follows. The last line is a hidden comment crediting the author.


<sub>From V3: Principles › Management › Planning rules</sub>

<a id="b04-0058"></a>

**How you approve:** planning ends only when you have approved each step, in this order.

<a id="b04-0059"></a>

1. Free talk first, until it reaches a conclusion. No forms.

<a id="b04-0060"></a>

2. After each round, Claude writes a five-line "What I heard", and you correct it on the spot.

<a id="b04-0061"></a>

3. A questionnaire with options records the answers. Each question offers a recommended answer, an alternative and "other". Open design points are drawn as pictures with Claude's pick marked. Claude decides small details itself.

<a id="b04-0062"></a>

4. The spec is drafted with a goal line, the expected behaviour, the steps to get there (each with its own test), a "builds on" list of related specs, and a design and quality check at the bottom.

<a id="b04-0063"></a>

5. A confirm sheet: you answer each point with "Yes", "Explain again" or "Change to…", in chat. The sheet is also shown on a visual page you can tap.

<a id="b04-0064"></a>

6. The picture comes once the specs are approved. Specs come as a formatted, visual page, and each section starts with a drawing; words only label it. The picture fits the case: an image for a change to how something looks, a diagram for a long plan, and an HTML file to try for a drag or movement. When only part changes, Claude shows just the changed area, at the same scale.

<a id="b04-0065"></a>

7. /plan turns what you approved into the final plan, which you approve before anything is built.

<a id="b04-0066"></a>

**Honesty throughout:** each of Claude's picks comes with the case against it. When you overrule Claude, your choice and Claude's reason against are logged. A fresh Opus chat attacks each risky spec, looking only for what is wrong.

<a id="b04-0067"></a>

**Reminders:** anything waiting on you is sent right away, then listed under "Needs you" in every message until you answer.

<a id="b04-0068"></a>

Used in: Explore, Spec-first preparation, Validation, Plan mode.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 7. How we work › Finding my taste (never ask "do you like it?")</sub>

<a id="b15-1363"></a>

#### Finding my taste (never ask "do you like it?")


<sub>From V3: Principles › Personal preference › Questions</sub>

<a id="b16-0017"></a>

#### Questions

<a id="b16-0018"></a>

- **Up to three simple questions:** asked together. (Replaced on 8 Dec by: one question at a time.)

<a id="b16-0019"></a>

- **Where questions are asked (added 9 Dec):** in chat, ask one question at a time. In an artifact, an HTML page, a doc, or any other place where I can answer several questions at once (for example with comments), ask several questions together. In plain words: at the café counter, the waiter takes one order at a time; on a written order form, the customer can tick many boxes at once.

<a id="b16-0020"></a>

- **Heavy or complex questions:** asked one at a time.

<a id="b16-0021"></a>

- **If I ask:** Claude first checks how I want to go ahead.

<a id="b16-0022"></a>

**Added 8 Dec:** one question at a time, unless I say to ask more. This follows the Design Rulebook ("Ask one question at a time, with options explained and a recommendation marked").

<a id="b16-0023"></a>

Used in: Explore, Plan mode, and any chat with questions.
