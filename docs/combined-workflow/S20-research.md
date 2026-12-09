# S20 · Research from high-trust primary sources, cited

> **Matt's /research:** Investigate a question against high-trust primary sources and capture the findings as a Markdown file in the repo. Use when the user wants a topic researched, docs or API facts gathered, or reading legwork delegated to a background agent.  
> Skill file: [.claude/skills/research/SKILL.md](../../.claude/skills/research/SKILL.md) · his guide: [research.md](../tools/matt-pocock-skills/docs/engineering/research.md)


## How our workflow fits here

_No note yet._

## Our workflow, word for word (V3) · 37 blocks


<sub>From V3: Design › 6. How we work on design › 6. How we work › Same product, new look › Research behind the method</sub>

<!-- 13-0089 -->
#### Research behind the method


<sub>From V3: Design › 6. How we work on design › 6. How we work › Same product, new look › Research behind the method › Design-system practice</sub>

<!-- 13-0090 -->
#### Design-system practice

<!-- 13-0091 -->
- The working sequence loops: research, information architecture, wireframes, visual design, prototype, usability test, handoff, iteration. Each step has a known output (personas, journey maps, site maps, flowcharts, wireframes, prototypes, test reports).

<!-- 13-0092 -->
- Tokens in three tiers: primitive values, semantic roles, component tokens. Components read only semantic or component tokens. The shared format is DTCG (stable version 2025.10).

<!-- 13-0093 -->
- One visual language across apps: share tokens and principles, not component code; each platform builds its own components from the tokens. Themes are sets of values for the same token names (brand, mode, density). For a plugin inside another app, the host's theme variables drive the semantic tier.

<!-- 13-0094 -->
- Fixed scales for spacing, type, radii and elevation; strong hierarchy through clear jumps in size and weight; WCAG 2.2 AA (text 4.5:1, large text and non-text 3:1; targets at least 24 px, 44 px at the stricter level we use).

<!-- 13-0095 -->
- Governance: contribution backed by evidence; versions follow deprecate, migrate, remove.

<!-- 13-0096 -->
- New components pass the GOV.UK gate: useful, unique, usable, consistent, versatile; plus Nielsen's ten and the WCAG checks.

<!-- 13-0097 -->
- Why AI pages look generic: they drift to the average of their training. Fix: decide the specific look and the system (type, colour, spacing, radius) before generating anything, then use real content.


<sub>From V3: Design › 6. How we work on design › 6. How we work › Same product, new look › Research behind the method › Finding taste (for a non-designer)</sub>

<!-- 13-0098 -->
#### Finding taste (for a non-designer)

<!-- 13-0099 -->
- Pin 3 to 5 target words first, then show concrete visual options and score reactions against the words. Image-based forced choices work best; open "what do you like?" questions and long rating grids work worst.

<!-- 13-0100 -->
- Questionnaire order: context and goals, target words, visual reactions (pairs or tiles), anti-goals (what would be wrong), optional notes last. 15 questions or fewer, under 10 minutes (ideally 5 to 8 items).

<!-- 13-0101 -->
- Narrow each word in context (what "bold" means here), turn it into settings for colour, type, spacing and density, shape and imagery, then check the first draft back against the words.

<!-- 13-0102 -->
- Mood boards set the feeling before any mock-up; mark notes on them as keep (green) or avoid (red). Use one board per mood and never mix opposite moods (calm and serious with fun and cute). Boards are about visuals, not features.

<!-- 13-0103 -->
- Style tiles sit between a mood board and a mock-up: fonts, colours and sample buttons and headings, with no layout. Several fully finished mock-ups can hurt, because people mix pieces into a "Frankencomp" and feel falsely finished.

<!-- 13-0104 -->
- Pick words, then narrow them: metaphor questions ("if this app were a vehicle, which one?") and opposite pairs (modern or old-fashioned) bring out the words; each word is then narrowed in context ("premium" can mean refined, exclusive or simply minimal).

<!-- 13-0105 -->
- Perception maps: place references on two axes (traditional to progressive, understated to bold); disagreements are the most useful result, and references guide the feeling, never final choices.

<!-- 13-0106 -->
- Avoid near-identical options: they make people invent an answer (the "query effect"); never ask only "do you like it?", always "which, and why?" against the target words.


<sub>From V3: Design › 6. How we work on design › 6. How we work › Same product, new look › Research behind the method › Tools an agent can use</sub>

<!-- 13-0107 -->
#### Tools an agent can use

<!-- 13-0108 -->
- Penpot (open source, free): official MCP that can read and write components, styles, tokens and pages; the best free option.

<!-- 13-0109 -->
- Figma: an agent can edit through the Figma MCP (beta), but it needs a paid plan and will become usage-based.

<!-- 13-0110 -->
- Miro, Framer and Canva have official MCP servers; Excalidraw and tldraw mostly community ones.

<!-- 13-0111 -->
- Anthropic design skills (frontend-design, theme-factory, canvas-design, brand-guidelines, web-artifacts-builder, webapp-testing) and the shadcn/ui MCP are free.

<!-- 13-0112 -->
- Style Dictionary turns one DTCG tokens file into CSS for both the web app and Obsidian (Obsidian themes are CSS variables; Style Settings adds switches).

<!-- 13-0113 -->
- Playwright MCP drives a real browser for screenshots and design review.

<!-- 13-0114 -->
(Read from the takeaways of three research notes: AI design tooling, design-system practice, taste elicitation.)


<sub>From V3: Design › 7. History and sources › 7. Sources and audit</sub>

<!-- 14-0001 -->
#### 7. Sources and audit

<!-- 14-0002 -->
Where every rule came from, and how carefully each source was checked. Version 2 is built from Design Testing Version 1, part by part, with nothing lost; Version 1 was built from the sources below.


<sub>From V3: Design › 7. History and sources › 7. Sources and audit › Every source checked</sub>

<!-- 14-0003 -->
#### Every source checked

<!-- 14-0004 -->
"Read in full" = every line read; "line check" = every line compared with the doc, and the lines not yet in it were read; "searched" = only lines with my own words or look rules were pulled out and checked.

<!-- 14-0005 -->
| Source | Where it lives | How it was checked | Status |
| --- | --- | --- | --- |
| Obsidian plugin design files: design system, design rules, design principles, visual principle, owner references, owner taste, picker notes, screen frame notes, briefs and fixes | the plugin's design folder | read in full, then line check | added |
| The plugin's design system file and the picker files (colours, reading font, mind map, side bar, extras) | the plugin's design folder | read in full | added; cutting comes later |
| Plugin decisions log (145 entries, 76 mine) | the plugin's docs folder | read in full | added |
| Owner pages and comment files (end talk, home-status comments, feature keep list) | the plugin's owner folder | line check | added |
| Validation tables (17 files) and the register addendum | the plugin's validation folder | searched | added |
| App audits (home data, study, write with AI, shell look) | the plugin's app audit folder | line check | added |
| Design research (taste, design systems, AI tooling) and theme research | the plugin's research notes | read, then line check | added |
| Feature references (progress brief, Recall, calendar) | the plugin's design references folder | searched | added (no new taste found) |
| Obsidian vault: decision notes, feature notes, guide pages, the AI instructions file, design styles | my test vault | read in full | added |
| Learning Notes app design files (owner decisions, principles, quality standard, system, shell spec, screens, UI patterns) | the app's design folder | read, then line check | added |
| Owner decisions, for Part 6 (Approved mock-ups) | the app's design folder | approval sections read in full; text-box and selection sections skimmed, with very long lines cut short; bug register, planning and reader-revamp sections not read in detail | added |
| App earlier decisions, found wishes, mock-up feedback | the app's plans folder | line check | added |
| App feature specs (97 files) | the app's features folder | searched | added |
| My comments on about 40 Claude mock-up pages | my Claude artifacts | read in full | added |
| Other projects (plant website, Notion-like app, Instagram, ARIA, Indo-Western) | past Claude chats and memory notes | searched | added (ARIA and Indo-Western: nothing found) |
| Past Claude chats in general | claude.ai | searched for design topics only, then a full sweep of 12 design searches | most was already in files; the new parts are in Part 3, From my chats |
| Pictures: 74 key pictures | design folders and vault | placed with captions | added |
| Pictures: about 6,000 more (variants, proofs, app test screenshots) | see "Where pictures live" in Part 4 | listed by folder only | indexed, not placed one by one |

<!-- 14-0006 -->
The 12 chat searches: look, colour, fonts, tool bar, mock-up feedback, dark mode, galaxy and mind map, plant website, Instagram, settings, study notes, search.

<!-- 14-0007 -->
Not covered: picture pages saved as HTML in my folders (their pictures are in the folder index), and any design talk in chats that never reached a file or a mock-up comment.


<sub>From V3: Design › 7. History and sources › 7. Sources and audit › Every source checked › What the picture folders hold</sub>

<!-- 14-0008 -->
#### What the picture folders hold

<!-- 14-0009 -->
About 18,000 picture files across my three folders. Only a small part is about design; the rest are copies and proof shots.

<!-- 14-0010 -->
| Group | Count | Useful for design? |
| --- | --- | --- |
| Copies inside the app's code worktrees | about 9,750 | no: duplicates of files elsewhere |
| App test screenshots | about 3,250 | no: proof that a build step worked |
| Review rounds (seven live rounds) | about 1,440 | no: earlier rounds, replaced by the finals |
| Mock-up build checks | about 1,100 | no: screenshots taken while building mock-ups |
| Validation proof shots and owner model shots | about 660 | mostly no: checks, not looks |
| Automatic test screenshots | about 100 | no |
| Sketchbook screen frames | about 400 | yes: the current design; loved ones are in Part 3 |
| Galaxy, palette, side bar, mind map, extras | about 340 | yes: finals are in Part 4 and Part 2 |
| Final mock-ups | about 220 | partly: approved ones are in Part 6 |
| Vault pictures and other | about 900 | mood and reference pictures are in Part 4; the rest are covers and icons |

<!-- 14-0011 -->
Left out on purpose: rejected looks (Classic Notes, Classic Review tab, the Reading mode frame, the galaxy references I did not heart, the sakura banner apart from its one "rejected" picture), old violet-and-glass screens (in History), and every test or proof screenshot.
