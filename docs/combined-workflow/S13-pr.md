# S13 · The shape of a pull request: evidence, one-way or two-way door

> **Matt's /pr:** Use when writing a PR body.  
> Skill file: [.claude/skills/pr/SKILL.md](../../.claude/skills/pr/SKILL.md) · his guide: [pr.md](../tools/matt-pocock-skills/docs/engineering/pr.md)


## How our workflow fits here

- **Fit:** V3 Install ([01-0080](S13-pr.md#b01-0080)..[01-0082](S13-pr.md#b01-0082)) uses the one-way or two-way door: test first if it cannot be undone. /pr writes the same call into the PR body under "Merge Danger", next to before-and-after evidence.
- **Plain:** If you can undo it, ship first; if not, check first.

<sub>Note from ticket T1.</sub>

## Our workflow, word for word (V3) · 3 blocks


<sub>From V3: Workflow › 10. Install</sub>

<a id="b01-0080"></a>

#### 10. Install

<a id="b01-0081"></a>

- The finished build is installed.

<a id="b01-0082"></a>

- If the install can be rolled back (a two-way door), testing can continue after it.
