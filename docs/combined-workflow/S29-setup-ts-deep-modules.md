# S29 · Enforcing module boundaries

> **Matt's /setup-ts-deep-modules:** Wire dependency-cruiser into a TypeScript repo so each package is a deep module, with implementation hidden in subfolders and reachable only through its entry-point files. User-invoked.  
> Skill file: [.claude/skills/setup-ts-deep-modules/SKILL.md](../../.claude/skills/setup-ts-deep-modules/SKILL.md)


## How our workflow fits here

- **Fit:** V3 has no use for /setup-ts-deep-modules yet. It wires dependency-cruiser into a TypeScript repo. V3 is not tied to one language or tool set. Use it only after the owner picks TypeScript for a project and asks for module-boundary checks, and then add it as a spec with a test first.
- **Plain:** A fence tool for one kind of garden. We have not chosen that garden, so the tool stays in the shed.
- **Also:** [04-0006](S08-to-tickets.md#b04-0006), [01-0090](S28-setup-pre-commit.md#b01-0090)

<sub>Note from ticket T9.</sub>

## Our workflow, word for word (V3) · 0 blocks

_No V3 block has this as its main place._
