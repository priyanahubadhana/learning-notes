# S13 · The shape of a pull request: evidence, one-way or two-way door

> **Matt's /pr:** Use when writing a PR body.  
> Skill file: [.claude/skills/pr/SKILL.md](../../.claude/skills/pr/SKILL.md) · his guide: [pr.md](../tools/matt-pocock-skills/docs/engineering/pr.md)


## How our workflow fits here

Fit: V3 one-way/two-way door and Install match the PR door call: test before if it cannot be undone.
Plain: if you can undo it, ship first; if not, check first.

<sub>Placed by ticket T1.</sub>

## Our workflow, word for word (V3) · 4 blocks


<sub>From V3: Workflow › Workflow › 8. Feedback Loop</sub>

<!-- 01-0065 -->
- One-way or two-way door: if installing can't be undone, test before Install. If it can be rolled back, you can install first and test after.


<sub>From V3: Workflow › Workflow › 10. Install</sub>

<!-- 01-0080 -->
#### 10. Install

<!-- 01-0081 -->
- The finished build is installed.

<!-- 01-0082 -->
- If the install can be rolled back (a two-way door), testing can continue after it.
