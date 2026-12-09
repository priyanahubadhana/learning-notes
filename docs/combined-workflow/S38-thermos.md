# S38 · Deep review before release: bugs, security, code health, what else could break (pstack)

> **pstack's /thermos:** Launch both thermo-nuclear review subagents in parallel, then synthesize their findings. Use for thermos, double thermo review, or combined bug/security and code-quality branch audits.  
> Skill file: [.claude/skills/thermos/SKILL.md](../../.claude/skills/thermos/SKILL.md)

> **pstack's /thermo-nuclear-review:** Comprehensive security and correctness audit of a branch's changes. Use for thermo nuclear, thermonuclear, or deep review requests, or branch/PR diff audits focused on bugs, breaking changes, security issues, devex regressions, and feature-gate leaks.  
> Skill file: [.claude/skills/thermo-nuclear-review/SKILL.md](../../.claude/skills/thermo-nuclear-review/SKILL.md)

> **pstack's /thermo-nuclear-code-quality-review:** Run an extremely strict maintainability review for abstraction quality, giant files, and spaghetti-condition growth. Use for a thermo-nuclear code quality review, thermonuclear review, deep code quality audit, or especially harsh maintainability review.  
> Skill file: [.claude/skills/thermo-nuclear-code-quality-review/SKILL.md](../../.claude/skills/thermo-nuclear-code-quality-review/SKILL.md)

> **pstack's /blast-radius:** Find what a change could break somewhere else before it ships, beyond the diff, and prove the one fact it's safe because of by running real code instead of writing it up. Use for 'blast radius of X', 'what could this break', reviewing a small diff you don't trust, or a brief that asserts something about existing code ('make X public', 'X already handles Y') before you design against that assertion.  
> Skill file: [.claude/skills/blast-radius/SKILL.md](../../.claude/skills/blast-radius/SKILL.md)


## How our workflow fits here

- **Fit:** Before a release, /thermos runs two Opus reviewers side by side: /thermo-nuclear-review (bugs, security, breaking changes) and /thermo-nuclear-code-quality-review (giant files, tangled code). /blast-radius checks what a change could break outside the diff and proves the one fact it relies on by running code. They add depth to the single review in S12; they do not replace it.
- **Plain:** A second, stricter inspector, plus one who checks the neighbours' houses.
- **Clash:** [04-0015](S32-chief-of-staff.md#b04-0015) V3 says the manager (Opus, medium effort) reviews each task once / pstack's /thermos picks models and effort from its own sheet (thermos/SKILL.md) → local change: pinned to Opus, no effort field; use it at release, not per task; owner decides.
- **Clash:** [04-0048](S01-ask-matt.md#b04-0048) V3 hard rules (never delete or weaken a test) / /thermo-nuclear-review says not to report breakage the branch means to cause (thermo-nuclear-review/SKILL.md) → a removed or weaker test is always reported.
- **Also:** [01-0054](S12-mp-code-review/01-review-steps.md#b01-0054) /verify (S12) is the proof step that comes before these reviews.

<sub>Note from ticket P1.</sub>

## Our workflow, word for word (V3) · 0 blocks

_No V3 block has this as its main place._
