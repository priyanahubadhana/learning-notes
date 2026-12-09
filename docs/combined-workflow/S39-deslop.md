# S39 · Clean-up: AI clutter in code, and making repeated mistakes impossible (pstack)

> **pstack's /deslop:** Remove AI-generated code slop and clean up code style  
> Skill file: [.claude/skills/deslop/SKILL.md](../../.claude/skills/deslop/SKILL.md)

> **pstack's /correct:** Find the mistakes agents keep repeating in this repo and make each one impossible. Try architecture first, then types, then a lint whose error names the fix, then a test, and write docs last. Prove each check fails on a real past mistake. Repeat this each time the operator corrects you. Use for /correct.  
> Skill file: [.claude/skills/correct/SKILL.md](../../.claude/skills/correct/SKILL.md)


## How our workflow fits here

- **Fit:** /deslop removes AI clutter from the code of one task before review (only that task's files). /correct finds the mistakes agents keep repeating and blocks each one with structure, a type, a lint or a test, proved on a real past mistake; it fits the retro (S14).
- **Plain:** Tidy your bench, then fix the shelf everyone keeps tripping on.
- **Clash:** [04-0048](S01-ask-matt.md#b04-0048) V3 hard rules (never delete or weaken a test; rules change only with the owner's OK) / /correct says "fix or delete any test" and edits the agent instruction file (correct/SKILL.md) → local line added: no test is deleted, a new check or rule waits for the owner at a phase end.

<sub>Note from ticket P1.</sub>

## Our workflow, word for word (V3) · 0 blocks

_No V3 block has this as its main place._
