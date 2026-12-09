# S16 · Hard bugs: a feedback loop that goes red first

> **Matt's /diagnosing-bugs:** Diagnosis loop for hard bugs and performance regressions. Use when the user says "diagnose"/"debug this", or reports something broken/throwing/failing/slow.  
> Skill file: [.claude/skills/diagnosing-bugs/SKILL.md](../../.claude/skills/diagnosing-bugs/SKILL.md) · his guide: [diagnosing-bugs.md](../tools/matt-pocock-skills/docs/engineering/diagnosing-bugs.md)


## How our workflow fits here

- **Fit:** When a fault appears, make it happen again on purpose, fix the root cause, then test again ([08-0098](S16-diagnosing-bugs.md#b08-0098), [15-0098](S16-diagnosing-bugs.md#b15-0098)). /diagnosing-bugs does this: it first builds a feedback loop that goes red on this bug.
- **Plain:** Catch the bug in the act before you fix it.
- **Also:** [08-0099](S11-tdd.md#b08-0099) tricky-case tests (S11).

<sub>Note from ticket T3.</sub>

## Our workflow, word for word (V3) · 2 blocks


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › The core principles</sub>

<a id="b08-0098"></a>

- A fault is made to happen again on purpose, fixed at its root, and tested again.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 1. Principles › The core principles</sub>

<a id="b15-0098"></a>

- A fault is made to happen again on purpose, fixed at its root, and tested again.
