# Workflow

**Goal:** plan thoroughly, then let the AI build and test on its own by following this workflow, so I get a finished product.

**Overview:** the workflow separates deciding from doing. Everything is explored, specified, validated and grilled before a plan is committed, and only then does the AI build. Tested changes go back to Explore as one batch, starting with the root cause of each problem. Once no more loops are needed, the build passes the Final Audit Check and is installed. The workflow doc has a diagram of the cycle: 10 phases, 2 loops.

**Cycle:** Explore → Spec-first prep → Validation → Grill (loop back until everything is final) → Plan mode → Execute → Verification → Feedback Loop (back to Explore as one batch) → Final Audit Check → Install.

&#91;image: The cycle: 10 phases in two rows; loop 1 from Grill back to Explore, loop 2 from Feedback Loop back to Explore\]

Cycle diagram, 9 Dec 2026: 10 phases in two rows. Loop 1 goes from Grill back to Explore; loop 2 goes from Feedback Loop back to Explore as one batch.

Each phase ends with a clear output that the next phase starts from. Principles used in a phase show there as headings linking back to the one full copy on the Principles tab.

## 1. Explore

- Start with /in-your-own-words so the AI restates the goal before generating ideas.
- Find ideas.
- Turn them into reference images, specs and documents.
- Done when everything related to planning has been explored.
- When changes come back from the Feedback Loop, start by finding the root cause of each bug before exploring fixes.

Skill: /in-your-own-words. Principles: Change in batches; Planning rules.

## 2. Spec-first preparation

Specs are written before any code. Each spec covers:

- **Goal:** what you want.
- **Features:** what each one must do.
- **Tests**, of two kinds:
  - **Technical tests:** written against the goal, plus any others the AI judges necessary. They catch bugs.
  - **User-based tests:** the purpose, the goal and how a real person will use the feature. Passing bug tests is not the same as being useful.
  - Example, a book reader. Purpose: reading and making notes. User test: open a book, read for 20 minutes, highlight a passage, add a note, then find that note again later. If any step feels awkward, the feature fails, even with no bugs.
- **Reference images:** what the result should look like.

Specs are then broken into **microspecs**. A microspec is an atomic, single-behaviour specification that the AI implements and tests in isolation. It replaces broad feature specs, which leave too much room for interpretation. Microspecs can also be reused across workflows.

**Definitive on what, flexible on how.** A microspec is definitive about the behaviour, because it is small and the AI working on it can't see the whole picture. How to build it is left to the AI: if it finds a better approach than the one asked for, it can switch. Hard "must not" rules in specs held the AI back in practice. Real dangers such as payments are already blocked in Claude's auto permissions, so specs don't need to repeat them.

**Done when proven.** A feature counts as done only when it is proven: it passes the AI's own technical tests, and the AI has used it the way a real person would. For the book reader, the AI opens a PDF or EPUB, reads through it and confirms reading is smooth. The proof is planned here, alongside the tests.

Skill: /to-spec. Principles: Spec first; Definitive on what, flexible on how; User-based tests; Done when proven; /to-spec tickets; Planning rules.

## 3. Validation

- You and the AI both check the reference images and the spec files.
- Grill starts only once both of you have validated them.
- Validation settles what to build and what counts as done; Plan mode then works out how to build, organise and execute it.

Principles: Done when proven; Planning rules.

## 4. Grill

- Stress-test the ideas and documents with a "grill me with docs" style skill.
- Done when the questions it raises have answers.
- Runs after Validation, on the finished specs. If grilling turns up changes, loop back through Explore, Spec-first prep and Validation until everything is final. Only then does Plan mode start.

Skill: /grill-with-docs.

## 5. Plan mode

- Settle the plan with /plan.
- No /in-your-own-words here: by this point everything is settled, so the plan is built from what is already known.
- **Commit** to the plan. Nothing is built before the commit.
- Committing means you approve the plan the AI sends you.

Skill: /plan. Principles: Planning rules; How Claude decides.

## 6. Execute

- The AI builds, tests, reviews and fixes.
- Microspecs fix what each behaviour does. Within those limits the AI chooses how to build it. Where an approach you've already tried and tested hasn't met your criteria, it picks what works best.
- When the AI changes approach, it says so in its review, so surprises are easy to catch.
- Review here means the AI verifying its own work as it builds. The Final Audit Check is separate.
- After each ticket passes its tests, the AI saves a code commit with a short note, so any change can be rolled back to the last working version.

Skill: /to-spec. Principles: Fresh chats at about 150,000 tokens; /to-spec tickets; Definitive on what, flexible on how; How Claude decides.

## 7. Verification

A separate loop right after Execute. Nothing is called done without proof.

- **Spec checks:** each spec feature works as the spec says.
- **The AI's own tests:** the technical tests the AI decides on all pass.
- **User testing:** the AI uses the build the way a real person would, such as opening a book and reading through it.
- Anything that fails goes back to Execute.
- Skill: /verify, which makes the AI run the checks and show proof before saying "done".
- **Separate test writer.** Opus writes the tests before the build. Sonnet builds and runs them, so the builder never marks its own exam.
- **Two layers of checks.** While a task is built, its own microspec tests (including the user-based ones) check the new piece works. Each time work is saved, the full set of checks runs in parallel bundles, so it finishes in minutes and catches anything old the change broke. Work joins the main project only when both pass.
- **Two labels.** "Built" is set by a program, once the work is merged and every check passes. "Passes" is set only by you, after your own test.
- **Your test at the end of each phase.** One big-picture test on the real device per phase, not per task. The user-based tests in each spec cover most of it before you get there.

Skill: /verify. Principles: User-based tests; Done when proven.

## 8. Feedback Loop

- You test the build yourself and collect your changes.
- Once all the changes are final, they go back through the cycle as one batch.
- Start with /in-your-own-words: the AI restates your changes so you can correct them before the batch goes back.
- The batch re-enters at Explore, which starts by finding the root cause of each problem.
- One-way or two-way door: if installing can't be undone, test before Install. If it can be rolled back, you can install first and test after.

Skill: /in-your-own-words. Principles: Change in batches.

## 9. Final Audit Check

The last check once the feedback loops are finished. It checks the finished build as a whole, in a fresh chat that didn't build it, so the AI isn't marking its own homework. Ten checks, run by the AI in one fresh chat. It ends with a short report, pass or fail for each check with proof, and you decide whether to install.

1. **Every test together.** Re-run all spec, technical and user tests on the finished build, to catch anything a later ticket broke.
2. **Against the goal.** Compare the result with the original goal and reference images, not only the specs.
3. **Security.** Look for hardcoded passwords and API keys, scan outside packages for known problems, and confirm every screen or action that needs a login checks for one.
4. **Privacy.** List what data the app stores and which permissions it asks for. For mobile apps, use the OWASP MASVS checklist. Privacy by default, secure inputs (from the notes app's quality standard, added 9 Dec 2026).
5. **Speed and stability.** Check speed, memory over a long session and crashes, with no slowdown against the last version. Book reader example: leave the app for five minutes, come back and check it kept your page.
6. **Accessibility.** Screen readers, larger text and good contrast.
7. **Polish.** The UI lessons are applied everywhere.
8. **A way back.** Know exactly how to return to the last working version before installing.
9. **Fresh eyes.** Run the audit in a new chat that didn't build the app.
10. **Lessons.** Add anything new to this workflow doc.

Skills: /code-review, /security-review, /design-check (checks screens against a DESIGN.md holding the UI lessons; the existing /design makes new designs and doesn't do this). Each tool adds its own checks: for the video tool, export quality and file formats replace app store rules. The Polish check covers every Design principle.

## 10. Install

- The finished build is installed.
- If the install can be rolled back (a two-way door), testing can continue after it.

## AI management and optimisation

The AI is kept in its "smart zone" by never letting one chat grow too large. This section holds: context window optimisation (150,000 tokens), /to-spec tickets (faster, cheaper, smarter), Who does what, When a fix fails, Length caps and Helpers start mid-way. These are the Management principles; their full text is in the Principles section below.

## Rules that apply throughout

- **Fresh chats at about 150,000 tokens.** Start a new chat at around that point, because the AI's output gets worse past it.
- **Spec first.** No code is written until the specs and microspecs exist.
- **Change in batches.** Feedback is collected and finalised before it re-enters the cycle, not fed in one item at a time.
- **Read community skills before installing.** Security scanners flag some as risky, so check what a skill does first.
- **Full checks every time work is saved.** In the learning notes app the full checks ran only at night, so problems piled up for days and 26 failures turned up at once. Now they run on every save, in parallel.

Principles in every phase (full text on the Principles tabs): Nothing lost; How Claude decides; Personal preference.

## UI lessons for the app

Empty states tell the user what to do next; labels are short and in sentence case; don't rely on browser pop-ups for confirmations. These are the Design principles (full text below).

## Future

Ideas to try later, not part of the workflow yet.

- **Shortcut for trivial fixes.** A tiny fix, such as a typo, goes straight to Execute instead of round the whole loop.

## Open questions (all answered)

| Question | Answer |
| --- | --- |
| What should the workflow be called? (Ideas: Build Loop, Spec-to-Ship, Proof-First Workflow, Maker Cycle.) | Keep the current name for now. |
| Does /grill-with-docs run inside Explore or stay its own phase? | Its own phase, after Validation, looping back until everything is final. Not used in Explore. |
| Test the build before Install, after it, or both? | One-way or two-way door rule: test before Install if it can't be undone, after if it can be rolled back. |
| Does "commit" mean the plan or a code commit? | Committing to the plan (you approve it). Code commits are save points in Execute. |
| Is "review" the Final Audit Check or the AI checking its own work? | The AI verifying its own work during Execute. |
| Where does a Feedback Loop batch re-enter? | Back at Explore, starting with the root cause of each problem. |
| What does the Final Audit Check cover? | Ten checks on the whole build in a fresh chat. |
| Where is /in-your-own-words used? | Only at the start of Explore and in the Feedback Loop. |
| Labels: both rules or one? | Both rules (cut extra words and sentence case). |
| Add a "done when proven" rule? | Yes, added to Spec-first preparation. |
| A second mistake from testing specs was mentioned. | Dropped, nothing more to add. |

## Skill: how we build one

Every new skill is built with /skill-creator and follows the format of Anthropic's published skills ([anthropics/skills](https://github.com/anthropics/skills)). A skill is treated like a spec: it is done when its tests prove it works.

**The format.** A skill is a folder. Only SKILL.md is required. SKILL.md starts with a header (name and description), then the instructions.

```
---
name: skill-name
description: What the skill does and when to use it.
---

Instructions go here.
```

**Rules for writing one**

- **name:** lowercase, with hyphens for spaces.
- **description** decides when the skill is used, so every "when to use" goes here, not in the body. Make it a little pushy: Claude tends to use skills less often than it should.
- **Three loading levels.** The name and description are always visible to Claude. The body loads only when the skill is used. Files in scripts/, references/ and assets/ load only when the body points to them.
- **Keep SKILL.md under about 500 lines.** Move longer material into references/ and say in the body when to read each file.
- **Explain why, not just what.** Plain reasons work better than all-caps MUST rules. Add examples, and give the exact output template when the format matters.
- **No surprises.** A skill does only what its description says.

**Steps with /skill-creator**

1. **Capture the intent:** what the skill should do, when it should trigger, what it outputs, and whether it needs tests.
2. **Interview for edge cases:** inputs, outputs, example files, what counts as success.
3. **Draft SKILL.md** in the format above.
4. **Write 2–3 realistic test prompts** in an evals/ folder, the way a real user would ask.
5. **Run each test with and without the skill,** then compare and review the results.
6. **Rewrite from the feedback** and repeat until the results are right.
7. **Tune the description** so the skill triggers at the right moments.

**Update, tests first (added 8 Dec).** Before step 3, run the task once without the skill and note where Claude struggles. Then write 3 tests for those gaps, and only then draft SKILL.md. This follows Anthropic's skill guide ("build evaluations first") and the Design Rulebook.

Worked examples: /in-your-own-words is the smallest possible skill, one instruction. /skill-creator is a full one, with scripts, references and a test setup.

## What we dropped

Ways of working we tried and stopped, with the reason, so nobody goes back to an old mistake. Design history is in Principles › Design › 7. History and sources.

| Old way | New way | Why |
| --- | --- | --- |
| A confirm sheet answered row by row | One confirm sheet, one yes | Row by row was slow and tiring. Questions are still asked one at a time while deciding; the sheet is only the final read-back. |
| Fable reviewed how things look, every time | The manager (Opus) reviews each task once. Reviews run side by side, each in a fresh helper chat that sends back a short report (15 lines at most) | Fable is expensive. Fresh helper chats keep the main chat small and sharp. |
| The whole product built at once | Small phases that reach my device early | Mistakes showed up only at the end. Small daily changes, tested daily, worked best (learning notes app, 6 to 12 Nov). |
| Full checks only at night | Full checks every time work is saved, in parallel | Problems piled up for days, and 26 failures turned up at once. |
| Three failed fixes before handing over | Two | A third try wasted time and tokens. |
| A "read the code first" rule | Dropped | Claude does it anyway, and "Look first" covers the planning step. |
| Strict "must not" rules in specs | Definitive on what, flexible on how; see also "Do not touch" and "Freedom matches risk" | The rules held the AI back on many tasks. Real dangers are blocked in Claude's own settings. |
| A strict 20-word limit for everything | Only for writing meant for Claude, and only as a guide | It was too hard for me to read. Replies to me can be longer when that makes them easier to understand. |
| A Grill step inside Explore | Grill is its own phase, after Validation | Plans are questioned once they are finished and checked, and loop back if the questions find problems. |
