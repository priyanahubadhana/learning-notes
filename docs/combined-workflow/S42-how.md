# S42 · Reading code: how it works and why it is that way (pstack)

> **pstack's /how:** Use for \"how does X work\", code walkthroughs before changing something, and placement / ownership / layering questions (\"where should this live\", \"which package owns this\", \"is this the right layer\"). Explains subsystem architecture, runtime flow, onboarding mental models. Use why for motivation.  
> Skill file: [.claude/skills/how/SKILL.md](../../.claude/skills/how/SKILL.md)

> **pstack's /why:** Use for 'why does X work this way', 'why we picked Y', design rationale, regressions, postmortems, or data-backed thresholds. Returns a cited read on decisions and tradeoffs. Use how for runtime behavior.  
> Skill file: [.claude/skills/why/SKILL.md](../../.claude/skills/why/SKILL.md)


## How our workflow fits here

- **Fit:** /how explains how a part of the code works before a change; /why reads commits and decisions to explain why it is that way. Both are read-only and send back a short report, which fits the readers in [04-0017](S32-chief-of-staff.md#b04-0017).
- **Plain:** Ask the old hand how the machine works and why it was built that way.
- **Clash:** [04-0017](S32-chief-of-staff.md#b04-0017) V3 says readers run on Haiku / our CLAUDE.md says no Haiku in the build → the combined workflow follows CLAUDE.md for builds; owner decides.

<sub>Note from ticket P1.</sub>

## Our workflow, word for word (V3) · 0 blocks

_No V3 block has this as its main place._
