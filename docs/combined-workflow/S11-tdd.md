# S11 · Tests first, red then green, at agreed seams

> **Matt's /tdd:** Test-driven development. Use when the user wants to build features or fix bugs test-first, mentions "red-green-refactor", or wants integration tests.  
> Skill file: [.claude/skills/tdd/SKILL.md](../../.claude/skills/tdd/SKILL.md) · his guide: [tdd.md](../tools/matt-pocock-skills/docs/engineering/tdd.md)


## How our workflow fits here

Fit: The V2 record says to repeat each fault on purpose, fix the root cause, then test again. Always test fast taps, pen versus finger, offline and reload.
Plain: Make a bug happen again first, fix it, then prove it with a test.

<sub>Placed by ticket T6.</sub>

## Our workflow, word for word (V3) · 5 blocks


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 1. Principles › The core principles</sub>

<!-- 15-0097 -->
**9. Reliable, never stuck.**

<!-- 15-0098 -->
- A fault is made to happen again on purpose, fixed at its root, and tested again.

<!-- 15-0099 -->
- Tricky cases are always tested: fast taps, pen versus finger, offline, reload.

<!-- 15-0100 -->
- Nothing waits without a message and a way out (like Cancel or Back).

<!-- 15-0101 -->
- Mistake-proof design: the wrong action is made impossible (poka-yoke), for example a Save button that cannot be pressed twice.
