# S40 · Driving the real app like a user to prove it works (pstack)

> **pstack's /create-verification-skill:** Generate a project-local verification skill that drives your app the way a user does — any language, framework, or platform. Use for /create-verification-skill, \"make a control skill for this repo\", \"make a driver skill for this repo\", or when a project has no scripted way to prove UI/CLI/service behavior.  
> Skill file: [.claude/skills/create-verification-skill/SKILL.md](../../.claude/skills/create-verification-skill/SKILL.md)

> **pstack's /maintain-verification-skill:** Periodic pass that keeps a project's verification skill and feature map honest: parallel source readers per feature, one live session driving every feature, at most one PR of proven corrections. Use for /maintain-verification-skill or \"audit the verify skill\".  
> Skill file: [.claude/skills/maintain-verification-skill/SKILL.md](../../.claude/skills/maintain-verification-skill/SKILL.md)


## How our workflow fits here

- **Fit:** V3 asks for /verify: the AI runs the checks and shows proof before "done" ([01-0054](S12-mp-code-review/01-review-steps.md#b01-0054), [01-0059](S12-mp-code-review/01-review-steps.md#b01-0059)). /create-verification-skill writes that skill for this app once (launch, drive like a user, screenshot); /maintain-verification-skill keeps it true before each release.
- **Plain:** A test drive script, written once and checked before each sale.
- **Clash:** [01-0054](S12-mp-code-review/01-review-steps.md#b01-0054) V3 calls it /verify / Claude Code has its own /verify → owner decided (13 Dec, conflicts audit Part 3): the generated skill is named `verify`; it replaces Claude Code's bundled /verify at the repo root on purpose.

<sub>Note from ticket P1.</sub>

## Our workflow, word for word (V3) · 0 blocks

_No V3 block has this as its main place._
