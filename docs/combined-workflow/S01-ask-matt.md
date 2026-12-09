# S01 · The map: flows, the main flow, on-ramps, phase boundaries

> **Matt's /ask-matt:** Ask which skill or flow fits your situation. A router over the skills in this repo.  
> Skill file: [.claude/skills/ask-matt/SKILL.md](../../.claude/skills/ask-matt/SKILL.md) · his guide: [ask-matt.md](../tools/matt-pocock-skills/docs/engineering/ask-matt.md)


## How our workflow fits here

Fit: V3 cycle (10 phases, 2 loops) is the map; each V3 phase sits in the Matt skill that does that job.
Plain: this is the road map; the other rooms are stops on it.
Clash: `01-0086` V3 says start a fresh chat at about 150,000 tokens / Matt's /ask-matt says "keep steps 1–3 in one unbroken context window" → the combined workflow follows V3; owner decides.
Also: 01-0058 (S12), 16-0006 (S06).

<sub>Placed by ticket T1.</sub>

Fit: Our model roles, escalation ladder, hard rules and planning order run inside Matt's main flow; the 150K-token limit is his "smart zone".
Plain: Matt draws the road map; our rules say who drives which stretch and when to swap drivers.
Clash: `04-0022` V3 says the manager (Opus) takes over after two fails / /implement-spec says "Delegate all hands-on work, including debugging, to subagents" → the combined workflow follows V3; owner decides.
Also: `04-0006` (S08), `04-0036` (S06), `04-0058` (S03), `04-0025` (S26).

<sub>Placed by ticket T2.</sub>

Fit: The V2 record gives two small process rules here: one intro to how we work on design, and "tokens are scarce, say before a big step".
Plain: A few lines about how we work together and saving tokens.

<sub>Placed by ticket T8.</sub>

## Our workflow, word for word (V3) · 62 blocks


<sub>From V3: Workflow › Workflow</sub>

<!-- 01-0001 -->
#### Workflow

<!-- 01-0002 -->
**Goal:** plan thoroughly, then let the AI build and test on its own by following this workflow, so I get a finished product.

<!-- 01-0003 -->
**Overview:** the workflow separates deciding from doing. Everything is explored, specified, validated and grilled before a plan is committed, and only then does the AI build. Tested changes go back to Explore as one batch, starting with the root cause of each problem. Once no more loops are needed, the build passes the Final Audit Check and is installed. The workflow doc has a diagram of the cycle: 10 phases, 2 loops.

<!-- 01-0004 -->
**Cycle:** Explore → Spec-first prep → Validation → Grill (loop back until everything is final) → Plan mode → Execute → Verification → Feedback Loop (back to Explore as one batch) → Final Audit Check → Install.

<!-- 01-0005 -->
&#91;image: The cycle: 10 phases in two rows; loop 1 from Grill back to Explore, loop 2 from Feedback Loop back to Explore\]

<!-- 01-0006 -->
Cycle diagram, 9 Dec 2026: 10 phases in two rows. Loop 1 goes from Grill back to Explore; loop 2 goes from Feedback Loop back to Explore as one batch.

<!-- 01-0007 -->
Each phase ends with a clear output that the next phase starts from. Principles used in a phase show there as headings linking back to the one full copy on the Principles tab.


<sub>From V3: Workflow › Workflow › AI management and optimisation</sub>

<!-- 01-0083 -->
#### AI management and optimisation

<!-- 01-0084 -->
The AI is kept in its "smart zone" by never letting one chat grow too large. This section holds: context window optimisation (150,000 tokens), /to-spec tickets (faster, cheaper, smarter), Who does what, When a fix fails, Length caps and Helpers start mid-way. These are the Management principles; their full text is in the Principles section below.


<sub>From V3: Workflow › Workflow › Rules that apply throughout</sub>

<!-- 01-0085 -->
#### Rules that apply throughout

<!-- 01-0086 -->
- **Fresh chats at about 150,000 tokens.** Start a new chat at around that point, because the AI's output gets worse past it.

<!-- 01-0091 -->
Principles in every phase (full text on the Principles tabs): Nothing lost; How Claude decides; Personal preference.


<sub>From V3: Workflow › Workflow › Open questions (all answered)</sub>

<!-- 01-0097 -->
#### Open questions (all answered)

<!-- 01-0098 -->
| Question | Answer |
| --- | --- |
| What should the workflow be called? (Ideas: Build Loop, Spec-to-Ship, Proof-First Workflow, Maker Cycle.) | Keep the current name for now. |
| Does /grill-with-docs run inside Explore or stay its own phase? | Its own phase, after Validation, looping back until everything is final. Not used in Explore. |
| Test the build before Install, after it, or both? | One-way or two-way door rule: test before Install if it can't be undone, after if it can be rolled back. |
| Does "commit" mean the plan or a code commit? | Committing to the plan (you approve it). Code commits are save points in Execute. |
| Is "review" the Final Audit Check or the AI checking its own work? | The AI verifying its own work during Execute. |
| Where does a Feedback Loop batch re-enter? | Back at Explore, starting with the root cause of each problem. |
| What does the Final Audit Check cover? | Ten checks on the whole build in a fresh chat. |
| Where is /in-your-own-words used? | Only at the start of Explore and in the Feedback Loop. |
| Labels: both rules or one? | Both rules (cut extra words and sentence case). |
| Add a "done when proven" rule? | Yes, added to Spec-first preparation. |
| A second mistake from testing specs was mentioned. | Dropped, nothing more to add. |


<sub>From V3: Skills › Skills</sub>

<!-- 02-0001 -->
#### Skills

<!-- 02-0002 -->
The skills the workflow relies on. A skill is a folder with a SKILL.md file: a short header (name and description) that tells Claude when to use it, then the instructions. Each one has its own sub-tab in the workflow doc.

<!-- 02-0003 -->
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


<sub>From V3: Principles › Principles</sub>

<!-- 03-0001 -->
#### Principles

<!-- 03-0002 -->
The rules and disciplines behind how I build, grouped into four topics: Management, Spec, Design and Personal preference. Each principle is written once on its topic's tab. Wherever it applies in the workflow, its heading appears with a link back (in Notion: a synced block). A new learning joins an existing topic; a new topic is added only when nothing fits.


<sub>From V3: Principles › Management › Management</sub>

<!-- 04-0001 -->
#### Management

<!-- 04-0002 -->
How the AI is managed so it stays in its smart zone. Delegation belongs here too.


<sub>From V3: Principles › Management › Management › Fresh chats at about 150,000 tokens</sub>

<!-- 04-0003 -->
#### Fresh chats at about 150,000 tokens

<!-- 04-0004 -->
The context window is the AI's working desk: every message, file and reply sits on it. Past roughly 150,000 tokens it gets crowded, and the AI starts missing details and contradicting itself (the "dumb zone"). Start a new chat, or clear it with /clear, at around that point. The same 150,000 limit applies to the main chat and to helper chats (subagents).

<!-- 04-0005 -->
Used in: Execute, and any long chat in any phase.


<sub>From V3: Principles › Management › Management › Change in batches</sub>

<!-- 04-0009 -->
#### Change in batches

<!-- 04-0010 -->
Feedback is collected and finalised before it re-enters the cycle, not fed in one item at a time.

<!-- 04-0011 -->
Used in: Explore, Feedback Loop.


<sub>From V3: Principles › Management › Management › Who does what</sub>

<!-- 04-0012 -->
#### Who does what

<!-- 04-0013 -->
Each job goes to the cheapest model that can do it. Names in brackets are today's models and will change.

<!-- 04-0014 -->
- **Planning:** you and the manager model plan together (currently Opus, medium effort). Opus can also plan on its own when needed. High effort only when the task needs it.

<!-- 04-0015 -->
- **Manager** (currently Opus, medium effort): manages the work and reviews each task once it is done.

<!-- 04-0016 -->
- **Builders and code reviewers** (currently Sonnet): subagents that write and review the code.

<!-- 04-0017 -->
- **Readers** (currently Haiku): subagents for reading-heavy jobs. They send back a short report, and the manager reads only that.

<!-- 04-0018 -->
- **Fable:** only when you ask for it, because it is expensive.

<!-- 04-0019 -->
**Added 8 Dec, reviews:** the manager reviews each task once. For design work, the manager also checks it against the approved picture before it comes back to me. The advisor joins only after two failed fixes. Reviews run side by side, each in a fresh helper chat, and send back a short report.

<!-- 04-0020 -->
Used in: Plan mode, Execute.


<sub>From V3: Principles › Management › Management › When a fix fails</sub>

<!-- 04-0021 -->
#### When a fix fails

<!-- 04-0022 -->
Builder (Sonnet) → after two fails, the manager (Opus) takes over → the advisor (Opus, high effort) → Fable. Each step costs more, so cheap models do most of the work.

<!-- 04-0023 -->
**Added 8 Dec:** Fable only when I say so. If the advisor also fails, Claude stops and asks me. If I am not there, Claude carries on with other work this problem does not block, and writes the problem in the file of open points.

<!-- 04-0024 -->
Used in: Execute, Verification.


<sub>From V3: Principles › Management › Management › Helpers start mid-way</sub>

<!-- 04-0028 -->
#### Helpers start mid-way

<!-- 04-0029 -->
A helper can start whenever the work needs one; no fresh chat is needed to begin.

<!-- 04-0030 -->
Used in: Execute, and any phase that needs a helper.


<sub>From V3: Principles › Management › Management › How Claude decides</sub>

<!-- 04-0044 -->
#### How Claude decides

<!-- 04-0045 -->
Planning is a conversation with you; building runs without stopping to ask.

<!-- 04-0046 -->
- **Plan, then build:** in planning, Claude talks things through with you often. In building, Claude decides on its own, based on the plan, the instructions already given and the information it has, and never against them. It changes course only when the plan can't be followed or isn't the best approach. The builder (currently Sonnet) makes no real choices: if the plan seems wrong or unclear, it asks the manager (currently Opus), who decides, going to the advisor and then Fable if unsure. Any change from the plan is written down.

<!-- 04-0047 -->
- **Ask you only about four things:** money, logins, live changes, and tests on your device. Claude decides everything else.

<!-- 04-0048 -->
- **Hard rules:** never broken. Each one starts with Never or Always and gives its reason, because Claude follows a rule better when it knows why.
  1. Always ask before spending money, because spending can't be undone.
  2. Never put secrets, such as passwords or keys, in chat or in code, because they can leak.
  3. Never make live changes without your yes, because real users see them.
  4. Never weaken, skip or delete a test, because tests are the proof that work is done.

<!-- 04-0049 -->
- **Why write them down if Claude already does some:** Claude has some of this caution built in, such as around payments and logins. They are written here anyway because built-in caution differs by setting (with auto-approve in Claude Code, commands can run without asking), cheaper models slip more, and nothing built in covers some of them, such as keeping tests or holding back live changes.

<!-- 04-0050 -->
- **One file of open points:** questions Claude couldn't settle and any changes from the plan go into one file, which you read at the end of each phase.

<!-- 04-0051 -->
**Added 8 Dec, design questions:** design choices are made in planning, where I approve the picture. In building, Claude still asks me only about the four things. A design question found in building goes into the file of open points. Whenever I check in, Claude lists the open questions; I do not have to wait for the end of the phase.

<!-- 04-0052 -->
Used in: Plan mode, Execute, and every phase.


<sub>From V3: Principles › Management › Management › Planning rules</sub>

<!-- 04-0053 -->
#### Planning rules

<!-- 04-0054 -->
Work is planned in small steps, and nothing is built before you approve the specs and then a picture.

<!-- 04-0055 -->
- **Look first:** at the start of planning, Claude decides for itself whether the existing app needs checking first, and how much of it.

<!-- 04-0056 -->
- **Specs, then a picture, then build:** before building anything you will see, Claude first shows you the spec docs, in the form set in Spec-first preparation: the goal, the features, the technical and user-based tests, and how each feature will be proven done. Once you approve them, it shows you a picture of the result. The picture can be a rough sketch or a full screen of the app, depending on the task. Building starts only once you have approved both.

<!-- 04-0057 -->
- **Small, even tasks with a time guide:** when planning, Claude splits the work into small, even phases and tasks, so each one gets done in a small step. Each feature gets a time limit, set when it is planned, based on how big and how important it is. The limit is only a guide: if a feature runs over, Claude carries on and tells you. It never skips checks to stay on time; quality comes first.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 7. How we work</sub>

<!-- 15-1309 -->
#### 7. How we work

<!-- 15-1310 -->
How we make design decisions together: how we decide, which rule wins, the clash log, the checklist, recording, tools and cost, and research.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › Handoff for the next chat</sub>

<!-- 15-1535 -->
- Tokens are scarce: say before any big step.


<sub>From V3: Principles › Personal preference › Personal preference › Tokens are scarce</sub>

<!-- 16-0038 -->
#### Tokens are scarce

<!-- 16-0039 -->
A job under about 30,000 tokens: Claude decides and does it. A job over that: Claude stops, gives a rough size, such as "about 80,000 tokens", and waits for my yes. If I am not there, Claude does the small jobs and waits on the big ones. From the Design Rulebook ("Tokens are scarce: say before any big step"). Used in: every chat, in every phase.
