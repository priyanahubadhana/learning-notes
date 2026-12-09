# S30 · Test data without type casts

> **Matt's /migrate-to-shoehorn:** Migrate test files from `as` type assertions to @total-typescript/shoehorn. Use when user mentions shoehorn, wants to replace `as` in tests, or needs partial test data.  
> Skill file: [.claude/skills/migrate-to-shoehorn/SKILL.md](../../.claude/skills/migrate-to-shoehorn/SKILL.md)


## How our workflow fits here

- **Fit:** V3 has no use for /migrate-to-shoehorn yet. It changes test files in TypeScript, and V3 sets no test library. Use it only if a TypeScript project has many `as` casts in its tests. V3 rules still hold: never weaken, skip or delete a test.
- **Plain:** A small fix-up tool for one language's tests. We have no such tests yet.
- **Also:** [04-0047](S01-ask-matt.md#b04-0047), [01-0055](S11-tdd.md#b01-0055)

<sub>Note from ticket T9.</sub>

## Our workflow, word for word (V3) · 0 blocks

_No V3 block has this as its main place._
