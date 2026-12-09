# S28 · Pre-commit checks

> **Matt's /setup-pre-commit:** Set up Husky pre-commit hooks with lint-staged (Prettier), type checking, and tests in the current repo. Use when user wants to add pre-commit hooks, set up Husky, configure lint-staged, or add commit-time formatting/typechecking/testing.  
> Skill file: [.claude/skills/setup-pre-commit/SKILL.md](../../.claude/skills/setup-pre-commit/SKILL.md)


## How our workflow fits here

- **Fit:** V3 full checks on every save work like a pre-commit gate.
- **Plain:** a gatekeeper at every door.

<sub>Note from ticket T1.</sub>

## Our workflow, word for word (V3) · 1 block


<sub>From V3: Workflow › Rules that apply throughout</sub>

<a id="b01-0090"></a>

- **Full checks every time work is saved.** In the learning notes app the full checks ran only at night, so problems piled up for days and 26 failures turned up at once. Now they run on every save, in parallel.
