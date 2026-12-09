# S09 · Building one ticket

> **Matt's /implement:** Implement a piece of work based on a spec or set of tickets.  
> Skill file: [.claude/skills/implement/SKILL.md](../../.claude/skills/implement/SKILL.md) · his guide: [implement.md](../tools/matt-pocock-skills/docs/engineering/implement.md)


## How our workflow fits here

- **Fit:** V3 Execute builds per ticket, commits after each pass, and names any changed approach. /implement does the same for one ticket: tests first at agreed seams, a commit, then /mp-code-review.
- **Plain:** Build one piece, save, repeat.

<sub>Note from ticket T1.</sub>

- **Fit:** Each task gets a short spec (goal, where, done when, do not touch, report); a builder builds; the manager reviews once against the spec and the picture.
- **Plain:** One worker, one job card, one checker.

<sub>Note from ticket T2.</sub>

- **Fit:** The V2 record says how to build the look into a product: share tokens, not component code; new look behind an on/off switch.
- **Plain:** How to put the chosen look into the real app safely.

<sub>Note from ticket T8.</sub>

## Our workflow, word for word (V3) · 20 blocks


<sub>From V3: Workflow › 6. Execute</sub>

<a id="b01-0041"></a>

#### 6. Execute

<a id="b01-0042"></a>

- The AI builds, tests, reviews and fixes.

<a id="b01-0043"></a>

- Microspecs fix what each behaviour does. Within those limits the AI chooses how to build it. Where an approach you've already tried and tested hasn't met your criteria, it picks what works best.

<a id="b01-0044"></a>

- When the AI changes approach, it says so in its review, so surprises are easy to catch.

<a id="b01-0045"></a>

- Review here means the AI verifying its own work as it builds. The Final Audit Check is separate.

<a id="b01-0046"></a>

- After each ticket passes its tests, the AI saves a code commit with a short note, so any change can be rolled back to the last working version.

<a id="b01-0047"></a>

Skill: /to-spec. Principles: Fresh chats at about 150,000 tokens; /to-spec tickets; Definitive on what, flexible on how; How Claude decides.


<sub>From V3: Workflow › Future</sub>

<a id="b01-0094"></a>

#### Future

<a id="b01-0095"></a>

Ideas to try later, not part of the workflow yet.

<a id="b01-0096"></a>

- **Shortcut for trivial fixes.** A tiny fix, such as a typo, goes straight to Execute instead of round the whole loop.


<sub>From V3: Design › 6. How we work on design › Same product, new look › Building the look into a product</sub>

<a id="b13-0081"></a>

#### Building the look into a product

<a id="b13-0082"></a>

- Tokens to Obsidian: a CSS snippet mapping tokens onto Obsidian's variables for light and dark, no !important, with Style Settings switches; the new look behind an on/off switch, the old look one tap away.

<a id="b13-0083"></a>

- Tokens to a web app: the same tokens file (or design-token JSON via Style Dictionary). Share tokens, not component code.

<a id="b13-0084"></a>

- Each task: a short spec (goal, where, done when, do not touch, report); a builder builds; the manager reviews once against the spec and the approved picture.

<a id="b13-0085"></a>

- One worker per place, one adviser per batch.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › 7. How we work › Building the look into a product</sub>

<a id="b15-1378"></a>

#### Building the look into a product

<a id="b15-1379"></a>

- Tokens to Obsidian: a CSS snippet mapping tokens onto Obsidian's variables for light and dark, no !important, with Style Settings switches; the new look behind an on/off switch, the old look one tap away.

<a id="b15-1380"></a>

- Tokens to a web app: the same tokens file (or design-token JSON via Style Dictionary). Share tokens, not component code.

<a id="b15-1381"></a>

- Each task: a short spec (goal, where, done when, do not touch, report); a builder builds; the manager reviews once against the spec and the approved picture.

<a id="b15-1382"></a>

- One worker per place, one adviser per batch.
