# S13 · The shape of a pull request: evidence, one-way or two-way door

> **Matt's /pr:** Use when writing a PR body.  
> Skill file: [.claude/skills/pr/SKILL.md](../../.claude/skills/pr/SKILL.md) · his guide: [pr.md](../tools/matt-pocock-skills/docs/engineering/pr.md)


## How our workflow fits here

- **Fit:** V3 one-way/two-way door and Install match the PR door call: test before if it cannot be undone.
- **Plain:** if you can undo it, ship first; if not, check first.

<sub>Note from ticket T1.</sub>

## Our workflow, word for word (V3) · 4 blocks


<sub>From V3: Workflow › 8. Feedback Loop</sub>

<a id="b01-0065"></a>

- One-way or two-way door: if installing can't be undone, test before Install. If it can be rolled back, you can install first and test after.


<sub>From V3: Workflow › 10. Install</sub>

<a id="b01-0080"></a>

#### 10. Install

<a id="b01-0081"></a>

- The finished build is installed.

<a id="b01-0082"></a>

- If the install can be rolled back (a two-way door), testing can continue after it.
