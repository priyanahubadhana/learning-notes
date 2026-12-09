# S11 · Tests first, red then green, at agreed seams

> **Matt's /tdd:** Test-driven development. Use when the user wants to build features or fix bugs test-first, mentions "red-green-refactor", or wants integration tests.  
> Skill file: [.claude/skills/tdd/SKILL.md](../../.claude/skills/tdd/SKILL.md) · his guide: [tdd.md](../tools/matt-pocock-skills/docs/engineering/tdd.md)


## How our workflow fits here

Fit: V3 has Opus write tests before the build; Sonnet builds and runs them. Two check layers run on every save.
Plain: one person writes the exam, another sits it.
Clash: `01-0055` V3 says Opus writes the tests before the build / Matt's /tdd says "Horizontal slicing: writing all tests first, then all implementation" is an anti-pattern → follow V3; owner decides.
Clash: `01-0056` V3 runs full checks on every save / Matt's /implement says "full test suite once at the end" → follow V3; owner decides.

<sub>Placed by ticket T1.</sub>

Fit: Opus writes tests first, Sonnet builds; proof means a real-person use; full checks run on every save; "Built" is set by a program.
Plain: The builder never marks their own exam.
Clash: `05-0007` V3 says Opus writes the tests, Sonnet builds / /implement-spec says implementer "calls the Skill tool with `tdd` to build the ticket" → the combined workflow follows V3; owner decides.

<sub>Placed by ticket T2.</sub>

Fit: Always write tests for the tricky cases first: fast taps, pen versus finger, offline, reload.
Plain: Test the awkward moments, not only the easy ones.

<sub>Placed by ticket T3.</sub>

Fit: Use the V3 test order (PC, then iPad, then iPhone) and its edge cases (fast taps, Pencil versus finger) as the cases for screen tests.
Plain: The list of awkward ways a person might tap, so the tests try them.

<sub>Placed by ticket T4.</sub>

Fit: The V2 record says to repeat each fault on purpose, fix the root cause, then test again. Always test fast taps, pen versus finger, offline and reload.
Plain: Make a bug happen again first, fix it, then prove it with a test.

<sub>Placed by ticket T6.</sub>

## Our workflow, word for word (V3) · 16 blocks


<sub>From V3: Workflow › Workflow › 7. Verification</sub>

<!-- 01-0055 -->
- **Separate test writer.** Opus writes the tests before the build. Sonnet builds and runs them, so the builder never marks its own exam.

<!-- 01-0056 -->
- **Two layers of checks.** While a task is built, its own microspec tests (including the user-based ones) check the new piece works. Each time work is saved, the full set of checks runs in parallel bundles, so it finishes in minutes and catches anything old the change broke. Work joins the main project only when both pass.


<sub>From V3: Principles › Spec › Spec</sub>

<!-- 05-0005 -->
**User-based tests.** Every spec has user-based tests next to its technical tests: the purpose, the goal and how a real person will use the feature. Passing bug tests is not the same as being useful. Used in: Spec-first preparation, Verification.

<!-- 05-0006 -->
**Done when proven.** A feature counts as done only when it is proven: it passes the AI's own technical tests, and the AI has used it the way a real person would and shows the proof. Used in: Spec-first preparation, Validation, Verification.

<!-- 05-0007 -->
**Separate test writer.** Opus writes the tests before the build. Sonnet builds and runs them, so the builder never marks its own exam. Used in: Verification.

<!-- 05-0008 -->
**Two layers of checks.** While a task is built, its own microspec tests (including the user-based ones) check the new piece works. Each time work is saved, the full set of checks runs in parallel bundles, so it finishes in minutes and catches anything old the change broke. Work joins the main project only when both pass. Used in: Verification.

<!-- 05-0009 -->
**Full checks every time work is saved.** In the learning notes app the full checks ran only at night, so problems piled up for days and 26 failures turned up at once. Now they run on every save, in parallel. Used in: Verification, and throughout.

<!-- 05-0010 -->
**Two labels.** "Built" is set by a program, once the work is merged and every check passes. "Passes" is set only by you, after your own test. Used in: Verification.

<!-- 05-0011 -->
**Your test at the end of each phase.** One big-picture test on the real device per phase, not per task. The user-based tests in each spec cover most of it before you get there. Used in: Verification, Feedback Loop.


<sub>From V3: Design › 1. Principles › Design Rulebook Version 2 › 1. Principles › The core principles</sub>

<!-- 08-0099 -->
- Tricky cases are always tested: fast taps, pen versus finger, offline, reload.


<sub>From V3: Design › 3. App screens › 3. App screens › The frame › Devices and Obsidian</sub>

<!-- 10-0286 -->
- Test order: PC, then iPad, then iPhone. Edge cases: fast taps, Pencil versus finger, offline, reload, app switch, small screen, big notebook.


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
