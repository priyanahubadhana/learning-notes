# S05 · Throwaway prototypes: logic, and UI variations to look at

> **Matt's /prototype:** Build a throwaway prototype to answer a design question. Use when the user wants to sanity-check whether a state model or logic feels right, or explore what a UI should look like.  
> Skill file: [.claude/skills/prototype/SKILL.md](../../.claude/skills/prototype/SKILL.md) · his guide: [prototype.md](../tools/matt-pocock-skills/docs/engineering/prototype.md)


## How our workflow fits here

- **Fit:** V3 design rules (calm, sentence case, own dialogs, same product new look) shape every UI variation. V3 draws each new screen part as a picture, and the owner approves it before any build ([10-0355](S05-prototype/02-look-and-frame.md#b10-0355)); a /prototype UI variant comes after that picture, not in its place.
- **Plain:** Sketch the screen first; the owner says yes to the sketch, then we build.
- **Clash:** [13-0074](S05-prototype/05-versions-and-how-we-work.md#b13-0074) V3 says one shared kit for every picture / Matt's /prototype says "Skip the polish." (prototype/SKILL.md) → the combined workflow follows V3 for owner-facing pictures; owner decides.
- **Also:** [12-0044](S04-domain-modeling.md#b12-0044) (S04), [13-0035](S12-mp-code-review/04-screens-and-review-checklist.md#b13-0035) (S12).

<sub>Note from ticket T2.</sub>

- **Fit:** Give each /prototype UI variant the Sketchbook look, the "what to avoid" list, the liked references and the reference pictures ([11-0197](S05-prototype/04-galaxy-graph-and-illustrations.md#b11-0197)..[11-0290](S05-prototype/04-galaxy-graph-and-illustrations.md#b11-0290)). Take ideas only, never copy art. Keep the variants structurally different.
- **Plain:** A mood board you hand to the designer before they sketch three options.
- **Clash:** [08-0149](S12-mp-code-review/02-design-principles.md#b08-0149)..[08-0154](S12-mp-code-review/02-design-principles.md#b08-0154) and [15-1375](S05-prototype/11-record-versions-and-how-we-work.md#b15-1375) V3 never deletes a look: the old look stays as a theme or as the view "Classic" / Matt's prototype UI.md says the user "picks one (or steals bits from each), then throws the rest away" (prototype/UI.md); the winner goes into real code and the losing variants move to a throwaway branch → the combined workflow follows V3; owner decides.
- **Also:** [08-0223](S12-mp-code-review/02-design-principles.md#b08-0223)..[08-0231](S12-mp-code-review/02-design-principles.md#b08-0231) quality bar (S12); [11-0001](S26-writing-for-agents.md#b11-0001)..[11-0055](S26-writing-for-agents.md#b11-0055) (diagram picking) and [11-0125](S26-writing-for-agents.md#b11-0125)..[11-0165](S26-writing-for-agents.md#b11-0165) (visual taste) sit in S26.

<sub>Note from ticket T3.</sub>

- **Fit:** The V2 record holds the look explorations and verdicts: galaxy, banners, journey path, taste pictures, loved screens, reference galleries, diagram version tests and drawing tools. Make each look as a sample the owner approves first.
- **Plain:** The pictures and looks we tried before building a screen, and which ones the owner loved.

<sub>Note from ticket T8.</sub>

## Our workflow, word for word (V3) · 1172 blocks

This section is long, so its V3 text is split into 11 parts by topic. Every block keeps its anchor (`#bNN-NNNN`); a link to a block goes to the part that holds it.

| Part | What it holds | V3 blocks |
| --- | --- | --- |
| [1. Design principles and inspiration](S05-prototype/01-principles-and-inspiration.md) | The design lessons, the north star and feeling, the Sketchbook way, and the apps and references we take ideas from. | 101 |
| [2. The look and the frame](S05-prototype/02-look-and-frame.md) | The Sketchbook look, then the app frame: bars, sheets and menus, sizes, customising, devices, tools, screen feedback and screen patterns. | 141 |
| [3. Screen pictures](S05-prototype/03-screen-pictures.md) | The screen pictures, and the screen pictures the owner loved. | 123 |
| [4. Galaxy graph and illustrations](S05-prototype/04-galaxy-graph-and-illustrations.md) | The galaxy graph, banners, the coloured-pencil storybook style, the summary page, and every reference picture in one place. | 163 |
| [5. Versions and how we work](S05-prototype/05-versions-and-how-we-work.md) | The version test (how it works, rules, version 1, next versions), and how design work is done: same product new look, briefs, pictures, tools and cost. | 69 |
| [6. Design principles and inspiration (V2 record)](S05-prototype/06-record-principles-and-inspiration.md) | The same principles and references as kept in the original Design Rulebook Version 2. | 94 |
| [7. The look and the frame (V2 record)](S05-prototype/07-record-look-and-frame.md) | The Sketchbook look and the app frame as kept in the original Design Rulebook Version 2. | 122 |
| [8. Screen pictures (V2 record)](S05-prototype/08-record-screen-pictures.md) | The screen pictures and the loved screen pictures as kept in the original Design Rulebook Version 2. | 123 |
| [9. Galaxy graph and illustrations (V2 record)](S05-prototype/09-record-galaxy-graph-and-illustrations.md) | The galaxy graph, banners, storybook style, summary page and reference pictures as kept in the original Design Rulebook Version 2. | 156 |
| [10. Diagrams (V2 record)](S05-prototype/10-record-diagrams.md) | A few lines on picking diagrams, the seven types, flowcharts, mind maps and diagram taste; the full diagram rules live in S26. | 16 |
| [11. Versions and how we work (V2 record)](S05-prototype/11-record-versions-and-how-we-work.md) | The version test and how design work is done, as kept in the original Design Rulebook Version 2. | 64 |
