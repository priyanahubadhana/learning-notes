# My Claude development workflow, combined with Matt Pocock's skills

Draft, built 9 Dec 2026. Not the live method until the owner says yes. Source: V3 version `1796811781-3ae6` (unchanged); Matt's skills commit `1fffdf0c`.

Every word of V3 is here, word for word, inside the Matt skill it fits. Every one of Matt's 40 skills has a section. How it was built: [merge/SPEC.md](../tools/matt-pocock-skills/merge/SPEC.md).

In plain words: Matt's skills are the rooms of a house; our V3 rules are the furniture, each carried into the room where it is used.

| Section | Matt skill(s) | What it is | V3 blocks |
| --- | --- | --- | --- |
| [S01](S01-ask-matt.md) | /ask-matt | The map: flows, the main flow, on-ramps, phase boundaries | 45 |
| [S02](S02-grill-with-docs.md) | /grill-with-docs | Grilling with a paper trail (glossary, decision records) | 12 |
| [S03](S03-grilling.md) | /grilling, /grill-me | The interview itself: one question at a time until settled | 22 |
| [S04](S04-domain-modeling.md) | /domain-modeling | Shared words (glossary) and decision records (ADRs) | 343 |
| [S05](S05-prototype.md) | /prototype | Throwaway prototypes: logic, and UI variations to look at (in 11 parts) | 1172 |
| [S06](S06-handoff.md) | /handoff, /claude-handoff | Handoffs between chats, folders and people | 72 |
| [S07](S07-to-spec.md) | /to-spec | Turning decisions into a spec | 490 |
| [S08](S08-to-tickets.md) | /to-tickets | Cutting a spec into tracer-bullet tickets with blocking edges | 11 |
| [S09](S09-implement.md) | /implement | Building one ticket | 20 |
| [S10](S10-implement-spec.md) | /implement-spec | Building a whole spec with parallel helpers on one branch | 4 |
| [S11](S11-tdd.md) | /tdd | Tests first, red then green, at agreed seams | 15 |
| [S12](S12-mp-code-review.md) | /mp-code-review | Two-axis review: standards and spec (in 7 parts) | 737 |
| [S13](S13-pr.md) | /pr | The shape of a pull request: evidence, one-way or two-way door | 3 |
| [S14](S14-retro.md) | /retro | Improving the environment after a session | 15 |
| [S15](S15-triage.md) | /triage | Incoming bugs and requests | 11 |
| [S16](S16-diagnosing-bugs.md) | /diagnosing-bugs | Hard bugs: a feedback loop that goes red first | 2 |
| [S17](S17-wayfinder.md) | /wayfinder | Huge foggy efforts: a map of decision tickets | 0 |
| [S18](S18-improve-codebase-architecture.md) | /improve-codebase-architecture | Survey for deepening opportunities | 0 |
| [S19](S19-codebase-design.md) | /codebase-design | Deep modules, seams, interfaces | 0 |
| [S20](S20-research.md) | /research | Research from high-trust primary sources, cited | 75 |
| [S21](S21-wizard.md) | /wizard | Step-by-step wizards for things only a human can do | 0 |
| [S22](S22-setup-matt-pocock-skills.md) | /setup-matt-pocock-skills | One-time setup per repo | 0 |
| [S23](S23-teach.md) | /teach | Teaching over several sessions | 0 |
| [S24](S24-to-questionnaire.md) | /to-questionnaire | A questionnaire for the one person who can decide | 27 |
| [S25](S25-wait-what.md) | /wait-what | Re-explaining a message that did not land | 0 |
| [S26](S26-writing-for-agents.md) | /writing-for-agents | Writing skills, CLAUDE.md and docs for agents | 330 |
| [S27](S27-git-guardrails-claude-code.md) | /git-guardrails-claude-code | Hooks that block dangerous git commands | 0 |
| [S28](S28-setup-pre-commit.md) | /setup-pre-commit | Pre-commit checks | 1 |
| [S29](S29-setup-ts-deep-modules.md) | /setup-ts-deep-modules | Enforcing module boundaries | 0 |
| [S30](S30-migrate-to-shoehorn.md) | /migrate-to-shoehorn | Test data without type casts | 0 |
| [S31](S31-scaffold-exercises.md) | /scaffold-exercises | Exercise scaffolds | 0 |
| [S32](S32-chief-of-staff.md) | /chief-of-staff | Delegating and remembering across work | 12 |
| [S33](S33-loop-me.md) | /loop-me | Recurring loops | 0 |
| [S34](S34-perfect-docs.md) | /perfect-docs | The target shape of a documentation site | 0 |
| [S35](S35-software-factory.md) | /software-factory | Running agents as a software factory | 0 |
| [S36](S36-writing-beats.md) | /writing-beats, /writing-fragments, /writing-shape | Writing prose: beats, fragments, shape | 0 |
| [S99](S99-our-own.md) | — | Our own: V3 material no Matt skill covers (reason required per block group) | 26 |
