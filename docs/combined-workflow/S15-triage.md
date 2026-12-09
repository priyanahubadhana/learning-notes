# S15 · Incoming bugs and requests

> **Matt's /triage:** Move issues and external PRs through a state machine of triage roles, categorise, verify, grill if needed, and write agent-ready briefs.  
> Skill file: [.claude/skills/triage/SKILL.md](../../.claude/skills/triage/SKILL.md) · his guide: [triage.md](../tools/matt-pocock-skills/docs/engineering/triage.md)


## How our workflow fits here

- **Fit:** Use /triage when many bugs and requests pile up in an issue tracker. V3 has no issue tracker or labels yet. The V3 Feedback Loop ([01-0060](S15-triage.md#b01-0060)..[01-0066](S15-triage.md#b01-0066)) and Change in batches ([01-0088](S15-triage.md#b01-0088), [04-0009](S15-triage.md#b04-0009)..[04-0011](S15-triage.md#b04-0011)) sit here: the owner tests and collects changes, they return as one batch, and Explore finds each root cause first. Use /triage later to sort that batch and write one brief per item.
- **Plain:** Like a hospital front desk that sorts who needs help first. V3 has one short list for now, so no desk is needed yet.
- **Also:** [03-0006](S14-retro.md#b03-0006) (S14), [04-0050](S01-ask-matt.md#b04-0050), [04-0021](S01-ask-matt.md#b04-0021) (S01), [01-0096](S09-implement.md#b01-0096) (S09).

<sub>Note from ticket T9.</sub>

## Our workflow, word for word (V3) · 11 blocks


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

<a id="b01-0065"></a>

- One-way or two-way door: if installing can't be undone, test before Install. If it can be rolled back, you can install first and test after.

<a id="b01-0066"></a>

Skill: /in-your-own-words. Principles: Change in batches.


<sub>From V3: Workflow › Rules that apply throughout</sub>

<a id="b01-0088"></a>

- **Change in batches.** Feedback is collected and finalised before it re-enters the cycle, not fed in one item at a time.


<sub>From V3: Principles › Management › Change in batches</sub>

<a id="b04-0009"></a>

#### Change in batches

<a id="b04-0010"></a>

Feedback is collected and finalised before it re-enters the cycle, not fed in one item at a time.

<a id="b04-0011"></a>

Used in: Explore, Feedback Loop.
