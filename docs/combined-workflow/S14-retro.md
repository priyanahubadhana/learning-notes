# S14 · Improving the environment after a session

> **Matt's /retro:** Conduct a retrospective on a coding session.  
> Skill file: [.claude/skills/retro/SKILL.md](../../.claude/skills/retro/SKILL.md) · his guide: [retro.md](../tools/matt-pocock-skills/docs/engineering/retro.md)


## How our workflow fits here

- **Fit:** V3 Feedback Loop batches changes with root cause first; lessons, Toyota habits and "What we dropped" feed the retro.
- **Plain:** after a build, write down what to do better next time.

<sub>Note from ticket T1.</sub>

- **Fit:** After each finished task, add one task-log line (date, model, tokens, rounds, hours); /retro reads it.
- **Plain:** Ring up each sale on the till so the day's total is true.

<sub>Note from ticket T2.</sub>

## Our workflow, word for word (V3) · 22 blocks


<sub>From V3: Workflow › 8. Feedback Loop</sub>

<a id="b01-0060"></a>

#### 8. Feedback Loop

<a id="b01-0061"></a>

- You test the build yourself and collect your changes.

<a id="b01-0062"></a>

- Once all the changes are final, they go back through the cycle as one batch.

<a id="b01-0063"></a>

- Start with /in-your-own-words: the AI restates your changes so you can correct them before the batch goes back.

<a id="b01-0064"></a>

- The batch re-enters at Explore, which starts by finding the root cause of each problem.

<a id="b01-0066"></a>

Skill: /in-your-own-words. Principles: Change in batches.


<sub>From V3: Workflow › Rules that apply throughout</sub>

<a id="b01-0088"></a>

- **Change in batches.** Feedback is collected and finalised before it re-enters the cycle, not fed in one item at a time.


<sub>From V3: Workflow › What we dropped</sub>

<a id="b01-0120"></a>

#### What we dropped

<a id="b01-0121"></a>

Ways of working we tried and stopped, with the reason, so nobody goes back to an old mistake. Design history is in Principles › Design › 7. History and sources.

<a id="b01-0122"></a>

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


<sub>From V3: Principles › Toyota habits (for all work)</sub>

<a id="b03-0003"></a>

#### Toyota habits (for all work)

<a id="b03-0004"></a>

These five habits hold for every piece of work, not only apps.

<a id="b03-0005"></a>

- **Stop the line when any test is red.** Fix the fault before any other work goes on.

<a id="b03-0006"></a>

- **Find the root cause (5 whys).** Ask "why?" until the real cause shows, then fix that cause, not only the symptom.

<a id="b03-0007"></a>

- **Small steady improvements (kaizen).**

<a id="b03-0008"></a>

- **Standard work for every builder.**

<a id="b03-0009"></a>

- **Go and see: the real iPad is the truth.**

<a id="b03-0010"></a>

From the learning-notes app's quality standard (owner-approved 11 Nov 2026). Added 9 Dec 2026. The Design tab's Brands list points here.


<sub>From V3: Principles › Management › Keep the task log</sub>

<a id="b04-0069"></a>

#### Keep the task log

<a id="b04-0070"></a>

Keep the task log: one line per finished task, with the date, task, model, tokens, review rounds and hours. It is part of "Done when".

<a id="b04-0071"></a>

In plain words: like a café till, a sale only counts once it is rung up, so a task only counts as done once its log line is written.

<a id="b04-0072"></a>

From the notes app (docs/metrics/tasks.csv; its log stopped on 23 Nov while work went on to 28 Nov). Added 9 Dec 2026.
