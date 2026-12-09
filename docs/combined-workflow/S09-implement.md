# S09 · Building one ticket

> **Matt's /implement:** Implement a piece of work based on a spec or set of tickets.  
> Skill file: [.claude/skills/implement/SKILL.md](../../.claude/skills/implement/SKILL.md) · his guide: [implement.md](../tools/matt-pocock-skills/docs/engineering/implement.md)


## How our workflow fits here

Fit: V3 Execute builds per ticket, commits after each pass, and names any changed approach.
Plain: build one piece, save, repeat.

<sub>Placed by ticket T1.</sub>

Fit: Each task gets a short spec (goal, where, done when, do not touch, report); a builder builds; the manager reviews once against spec and picture.
Plain: One worker, one job card, one checker.

<sub>Placed by ticket T2.</sub>

Fit: The V2 record says how to build the look into a product: share tokens, not component code; new look behind an on/off switch.
Plain: How to put the chosen look into the real app safely.

<sub>Placed by ticket T8.</sub>

## Our workflow, word for word (V3) · 18 blocks


<sub>From V3: Workflow › Workflow › 6. Execute</sub>

<!-- 01-0041 -->
#### 6. Execute

<!-- 01-0042 -->
- The AI builds, tests, reviews and fixes.

<!-- 01-0043 -->
- Microspecs fix what each behaviour does. Within those limits the AI chooses how to build it. Where an approach you've already tried and tested hasn't met your criteria, it picks what works best.

<!-- 01-0044 -->
- When the AI changes approach, it says so in its review, so surprises are easy to catch.

<!-- 01-0045 -->
- Review here means the AI verifying its own work as it builds. The Final Audit Check is separate.

<!-- 01-0046 -->
- After each ticket passes its tests, the AI saves a code commit with a short note, so any change can be rolled back to the last working version.

<!-- 01-0047 -->
Skill: /to-spec. Principles: Fresh chats at about 150,000 tokens; /to-spec tickets; Definitive on what, flexible on how; How Claude decides.


<sub>From V3: Workflow › Workflow › Future</sub>

<!-- 01-0094 -->
#### Future

<!-- 01-0095 -->
Ideas to try later, not part of the workflow yet.

<!-- 01-0096 -->
- **Shortcut for trivial fixes.** A tiny fix, such as a typo, goes straight to Execute instead of round the whole loop.


<sub>From V3: Design › 6. How we work on design › 6. How we work › Same product, new look › Building the look into a product</sub>

<!-- 13-0081 -->
#### Building the look into a product

<!-- 13-0082 -->
- Tokens to Obsidian: a CSS snippet mapping tokens onto Obsidian's variables for light and dark, no !important, with Style Settings switches; the new look behind an on/off switch, the old look one tap away.

<!-- 13-0083 -->
- Tokens to a web app: the same tokens file (or design-token JSON via Style Dictionary). Share tokens, not component code.

<!-- 13-0084 -->
- Each task: a short spec (goal, where, done when, do not touch, report); a builder builds; the manager reviews once against the spec and the approved picture.

<!-- 13-0085 -->
- One worker per place, one adviser per batch.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 7. How we work › Building the look into a product</sub>

<!-- 15-1378 -->
#### Building the look into a product

<!-- 15-1379 -->
- Tokens to Obsidian: a CSS snippet mapping tokens onto Obsidian's variables for light and dark, no !important, with Style Settings switches; the new look behind an on/off switch, the old look one tap away.

<!-- 15-1380 -->
- Tokens to a web app: the same tokens file (or design-token JSON via Style Dictionary). Share tokens, not component code.
