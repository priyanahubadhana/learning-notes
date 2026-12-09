# S14 · Improving the environment after a session

> **Matt's /retro:** Conduct a retrospective on a coding session.  
> Skill file: [.claude/skills/retro/SKILL.md](../../.claude/skills/retro/SKILL.md) · his guide: [retro.md](../tools/matt-pocock-skills/docs/engineering/retro.md)


## How our workflow fits here

Fit: V3 Feedback Loop batches changes with root cause first; lessons, Toyota habits and "What we dropped" feed the retro.
Plain: after a build, write down what to do better next time.

<sub>Placed by ticket T1.</sub>

Fit: After each finished task, add one task-log line (date, model, tokens, rounds, hours); /retro reads it.
Plain: Ring up each sale on the till so the day's total is true.

<sub>Placed by ticket T2.</sub>

## Our workflow, word for word (V3) · 22 blocks


<sub>From V3: Workflow › Workflow › 8. Feedback Loop</sub>

<!-- 01-0060 -->
#### 8. Feedback Loop

<!-- 01-0061 -->
- You test the build yourself and collect your changes.

<!-- 01-0062 -->
- Once all the changes are final, they go back through the cycle as one batch.

<!-- 01-0063 -->
- Start with /in-your-own-words: the AI restates your changes so you can correct them before the batch goes back.

<!-- 01-0064 -->
- The batch re-enters at Explore, which starts by finding the root cause of each problem.

<!-- 01-0066 -->
Skill: /in-your-own-words. Principles: Change in batches.


<sub>From V3: Workflow › Workflow › Rules that apply throughout</sub>

<!-- 01-0088 -->
- **Change in batches.** Feedback is collected and finalised before it re-enters the cycle, not fed in one item at a time.


<sub>From V3: Workflow › Workflow › What we dropped</sub>

<!-- 01-0120 -->
#### What we dropped

<!-- 01-0121 -->
Ways of working we tried and stopped, with the reason, so nobody goes back to an old mistake. Design history is in Principles › Design › 7. History and sources.

<!-- 01-0122 -->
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


<sub>From V3: Principles › Principles › Toyota habits (for all work)</sub>

<!-- 03-0003 -->
#### Toyota habits (for all work)

<!-- 03-0004 -->
These five habits hold for every piece of work, not only apps.

<!-- 03-0005 -->
- **Stop the line when any test is red.** Fix the fault before any other work goes on.

<!-- 03-0006 -->
- **Find the root cause (5 whys).** Ask "why?" until the real cause shows, then fix that cause, not only the symptom.

<!-- 03-0007 -->
- **Small steady improvements (kaizen).**

<!-- 03-0008 -->
- **Standard work for every builder.**

<!-- 03-0009 -->
- **Go and see: the real iPad is the truth.**

<!-- 03-0010 -->
From the learning-notes app's quality standard (owner-approved 11 Nov 2026). Added 9 Dec 2026. The Design tab's Brands list points here.


<sub>From V3: Principles › Management › Management › Keep the task log</sub>

<!-- 04-0069 -->
#### Keep the task log

<!-- 04-0070 -->
Keep the task log: one line per finished task, with the date, task, model, tokens, review rounds and hours. It is part of "Done when".

<!-- 04-0071 -->
In plain words: like a café till, a sale only counts once it is rung up, so a task only counts as done once its log line is written.

<!-- 04-0072 -->
From the notes app (docs/metrics/tasks.csv; its log stopped on 23 Nov while work went on to 28 Nov). Added 9 Dec 2026.
