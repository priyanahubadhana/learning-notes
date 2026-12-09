[[02-0001]]
# Skills

[[02-0002]]
The skills the workflow relies on. A skill is a folder with a SKILL.md file: a short header (name and description) that tells Claude when to use it, then the instructions. Each one has its own sub-tab in the workflow doc.

[[02-0003]]
| Skill | What it does | Used in | Status |
| --- | --- | --- | --- |
| /in-your-own-words | The AI restates your goal and the problem in its own words so you can correct it before work continues | Start of Explore; Feedback Loop | Available |
| /grill-with-docs | Questions you and the documents hard, closing the communication gap between you and the AI. Done when its questions have answers | Grill | To download later (community skill: read it before installing) |
| /plan | Turns the validated material into a plan you commit to. Committing means you approve the plan; nothing is built before it | Plan mode | Available |
| /to-spec | Breaks specs into small tickets, each covering one behaviour, each run in its own fresh chat where it is built, tested and code-reviewed | Spec-first prep and Execute | Skill pack to add later |
| /verify | Builds and runs the app to confirm it works end to end, and makes the AI run the checks and show proof before saying "done" | Verification | Available |
| /code-review | Hunts for bugs. On the workflow-tracker test app it flagged browser pop-ups used for confirmations, which became a Design principle | Final Audit Check | Available |
| /security-review | Checks for security holes, such as exposed keys and missing login checks | Final Audit Check | Available |
| /design-check | Checks screens against a DESIGN.md file holding the UI lessons (the Design principles). The existing /design makes new designs from a brief, so it can't do this check | Final Audit Check | Custom skill to write with /skill-creator once DESIGN.md holds every Design principle |

[[02-0004]]
**The full /in-your-own-words skill** (Lauren Tan's pstack collection, MIT License), the smallest possible skill:

[[02-0005]]
```
---
name: "in-your-own-words"
description: "Restate in your own words what the user's goals are and what problem they're trying to solve. Use only when the user asks for it or types /in-your-own-words."
---

Restate in your own words what you think the user's goals are and what problem they're trying to solve.

<!-- From Lauren Tan's pstack (github.com/subhan-io/pstack), MIT License, Copyright (c) 2026 Lauren Tan -->
```

[[02-0006]]
How it is built: the header between the two `---` lines is the part Claude reads to decide when to use the skill. The `description` says what it does and when to use it. Everything below the header is the instruction Claude follows. The last line is a hidden comment crediting the author.

[[02-0007]]
**Planned design skills** (from the Sketchbook Modular Architecture Specification, not yet built): one router skill (sketchbook-core-router) plus four skills: sketchbook-surface-tokens, sketchbook-interactions-physics, sketchbook-visual-diagrams and sketchbook-screens-taste-audit. The design rules they will hold are on Principles › Design.
