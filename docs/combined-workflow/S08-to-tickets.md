# S08 · Cutting a spec into tracer-bullet tickets with blocking edges

> **Matt's /to-tickets:** Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published to the configured tracker (edges as text in one file per ticket locally, or native blocking links on a real tracker).  
> Skill file: [.claude/skills/to-tickets/SKILL.md](../../.claude/skills/to-tickets/SKILL.md) · his guide: [to-tickets.md](../tools/matt-pocock-skills/docs/engineering/to-tickets.md)


## How our workflow fits here

Fit: V3 microspecs are small single-behaviour units; V3 Plan commit comes before any build.
Plain: cut the job into bite-size pieces, then say yes to the plan.
Clash: `01-0024`/`01-0047` V3 names /to-spec for tickets and Execute / Matt's /to-tickets "Break a plan, spec... into tracer-bullet tickets" → follow V3; owner decides.

<sub>Placed by ticket T1.</sub>

Fit: Break each approved spec into small tickets, one behaviour each, one fresh chat each; /plan makes the final plan before tickets.
Plain: Cut the cake into slices one person can finish alone.
Also: `04-0065` is the /plan step.

<sub>Placed by ticket T2.</sub>

Fit: One V2 rule: every task gets a short spec (goal, where, done when, do not touch, report).
Plain: Each small job gets a short written brief.

<sub>Placed by ticket T8.</sub>

## Our workflow, word for word (V3) · 13 blocks


<sub>From V3: Workflow › Workflow › 2. Spec-first preparation</sub>

<!-- 01-0021 -->
Specs are then broken into **microspecs**. A microspec is an atomic, single-behaviour specification that the AI implements and tests in isolation. It replaces broad feature specs, which leave too much room for interpretation. Microspecs can also be reused across workflows.

<!-- 01-0022 -->
**Definitive on what, flexible on how.** A microspec is definitive about the behaviour, because it is small and the AI working on it can't see the whole picture. How to build it is left to the AI: if it finds a better approach than the one asked for, it can switch. Hard "must not" rules in specs held the AI back in practice. Real dangers such as payments are already blocked in Claude's auto permissions, so specs don't need to repeat them.


<sub>From V3: Workflow › Workflow › 5. Plan mode</sub>

<!-- 01-0035 -->
#### 5. Plan mode

<!-- 01-0036 -->
- Settle the plan with /plan.

<!-- 01-0037 -->
- No /in-your-own-words here: by this point everything is settled, so the plan is built from what is already known.

<!-- 01-0038 -->
- **Commit** to the plan. Nothing is built before the commit.

<!-- 01-0039 -->
- Committing means you approve the plan the AI sends you.

<!-- 01-0040 -->
Skill: /plan. Principles: Planning rules; How Claude decides.


<sub>From V3: Principles › Management › Management › /to-spec tickets</sub>

<!-- 04-0006 -->
#### /to-spec tickets

<!-- 04-0007 -->
Specs are broken into small tickets, each covering one behaviour, like a microspec. Each ticket goes to a separate chat holding only that ticket and the context it needs, where it is built, tested and code-reviewed. Faster, because tickets can run side by side; cheaper, because each chat carries less text; smarter, because no chat leaves the smart zone.

<!-- 04-0008 -->
Used in: Spec-first preparation, Execute.


<sub>From V3: Principles › Management › Management › Planning rules</sub>

<!-- 04-0065 -->
7. /plan turns what you approved into the final plan, which you approve before anything is built.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 7. How we work › Building the look into a product</sub>

<!-- 15-1381 -->
- Each task: a short spec (goal, where, done when, do not touch, report); a builder builds; the manager reviews once against the spec and the approved picture.
