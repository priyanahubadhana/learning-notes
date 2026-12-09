[[04-0001]]
# Management

[[04-0002]]
How the AI is managed so it stays in its smart zone. Delegation belongs here too.

[[04-0003]]
## Fresh chats at about 150,000 tokens

[[04-0004]]
The context window is the AI's working desk: every message, file and reply sits on it. Past roughly 150,000 tokens it gets crowded, and the AI starts missing details and contradicting itself (the "dumb zone"). Start a new chat, or clear it with /clear, at around that point. The same 150,000 limit applies to the main chat and to helper chats (subagents).

[[04-0005]]
Used in: Execute, and any long chat in any phase.

[[04-0006]]
## /to-spec tickets

[[04-0007]]
Specs are broken into small tickets, each covering one behaviour, like a microspec. Each ticket goes to a separate chat holding only that ticket and the context it needs, where it is built, tested and code-reviewed. Faster, because tickets can run side by side; cheaper, because each chat carries less text; smarter, because no chat leaves the smart zone.

[[04-0008]]
Used in: Spec-first preparation, Execute.

[[04-0009]]
## Change in batches

[[04-0010]]
Feedback is collected and finalised before it re-enters the cycle, not fed in one item at a time.

[[04-0011]]
Used in: Explore, Feedback Loop.

[[04-0012]]
## Who does what

[[04-0013]]
Each job goes to the cheapest model that can do it. Names in brackets are today's models and will change.

[[04-0014]]
- **Planning:** you and the manager model plan together (currently Opus, medium effort). Opus can also plan on its own when needed. High effort only when the task needs it.

[[04-0015]]
- **Manager** (currently Opus, medium effort): manages the work and reviews each task once it is done.

[[04-0016]]
- **Builders and code reviewers** (currently Sonnet): subagents that write and review the code.

[[04-0017]]
- **Readers** (currently Haiku): subagents for reading-heavy jobs. They send back a short report, and the manager reads only that.

[[04-0018]]
- **Fable:** only when you ask for it, because it is expensive.

[[04-0019]]
**Added 8 Dec, reviews:** the manager reviews each task once. For design work, the manager also checks it against the approved picture before it comes back to me. The advisor joins only after two failed fixes. Reviews run side by side, each in a fresh helper chat, and send back a short report.

[[04-0020]]
Used in: Plan mode, Execute.

[[04-0021]]
## When a fix fails

[[04-0022]]
Builder (Sonnet) → after two fails, the manager (Opus) takes over → the advisor (Opus, high effort) → Fable. Each step costs more, so cheap models do most of the work.

[[04-0023]]
**Added 8 Dec:** Fable only when I say so. If the advisor also fails, Claude stops and asks me. If I am not there, Claude carries on with other work this problem does not block, and writes the problem in the file of open points.

[[04-0024]]
Used in: Execute, Verification.

[[04-0025]]
## Length caps

[[04-0026]]
A brief is under 200 words and points to files instead of pasting them. Helper reports are 15 lines at most, summaries under 20, reviews under 25.

[[04-0027]]
Used in: Execute, and any chat that uses helpers.

[[04-0028]]
## Helpers start mid-way

[[04-0029]]
A helper can start whenever the work needs one; no fresh chat is needed to begin.

[[04-0030]]
Used in: Execute, and any phase that needs a helper.

[[04-0031]]
## Read community skills before installing

[[04-0032]]
Security scanners flag some as risky, so check what a skill does first.

[[04-0033]]
**Added 9 Dec: our own copy of every skill.** For every community skill we use, learn from it, then make our own copy (a fork) with our changes, and use only our copy. Keep the original's licence file. Updates to the original never change our copy; we check them by hand and take only what we want. First example: the diagram skill in Design › 4. Visuals.

[[04-0034]]
In plain words: every recipe we borrow gets written into our own café recipe book, so nobody else can change our menu.

[[04-0035]]
Used in: Skills.

[[04-0036]]
## Nothing lost

[[04-0037]]
Decisions must outlive the chat they were made in.

[[04-0038]]
- **When to save:** decisions go straight into their real home: the workflow doc (Claude Docs) and its Notion copy. They are written in one batch once a whole group is decided and you have approved its changes. If the chat nears its limit before a group is done, Claude asks first and you decide then. The handoff is only a backup.

[[04-0039]]
- **Where to look:** to find a past decision or lesson, look in this order: the latest handoff, then the workflow doc, then the Lessons database in Notion. Then say plainly where it was found, or that it was not found. The Notion copy of the workflow doc is not searched separately.

[[04-0040]]
- **Handoff at the end of every chat:** six short parts: where things stand, what was decided, what is still open, what comes next, what was tried and failed, and what must not change. Handoffs live in Claude Docs, one doc each, not in Notion.

[[04-0041]]
- **Watch the limit:** near the chat limit (150,000 tokens) or the usage limit, Claude checks how much room is left, stops, and asks you before writing the batch and the handoff. If you are not there, Claude decides on its own and saves.

[[04-0042]]
**Added 8 Dec, when changes are written:** the design tabs take one small piece at a time, with its picture, after my yes. The other tabs take one batch per group, after my yes. If I do not follow something, I ask, and Claude explains it or slows down to one piece at a time.

[[04-0043]]
Used in: every chat, in every phase.

[[04-0044]]
## How Claude decides

[[04-0045]]
Planning is a conversation with you; building runs without stopping to ask.

[[04-0046]]
- **Plan, then build:** in planning, Claude talks things through with you often. In building, Claude decides on its own, based on the plan, the instructions already given and the information it has, and never against them. It changes course only when the plan can't be followed or isn't the best approach. The builder (currently Sonnet) makes no real choices: if the plan seems wrong or unclear, it asks the manager (currently Opus), who decides, going to the advisor and then Fable if unsure. Any change from the plan is written down.

[[04-0047]]
- **Ask you only about four things:** money, logins, live changes, and tests on your device. Claude decides everything else.

[[04-0048]]
- **Hard rules:** never broken. Each one starts with Never or Always and gives its reason, because Claude follows a rule better when it knows why.
  1. Always ask before spending money, because spending can't be undone.
  2. Never put secrets, such as passwords or keys, in chat or in code, because they can leak.
  3. Never make live changes without your yes, because real users see them.
  4. Never weaken, skip or delete a test, because tests are the proof that work is done.

[[04-0049]]
- **Why write them down if Claude already does some:** Claude has some of this caution built in, such as around payments and logins. They are written here anyway because built-in caution differs by setting (with auto-approve in Claude Code, commands can run without asking), cheaper models slip more, and nothing built in covers some of them, such as keeping tests or holding back live changes.

[[04-0050]]
- **One file of open points:** questions Claude couldn't settle and any changes from the plan go into one file, which you read at the end of each phase.

[[04-0051]]
**Added 8 Dec, design questions:** design choices are made in planning, where I approve the picture. In building, Claude still asks me only about the four things. A design question found in building goes into the file of open points. Whenever I check in, Claude lists the open questions; I do not have to wait for the end of the phase.

[[04-0052]]
Used in: Plan mode, Execute, and every phase.

[[04-0053]]
## Planning rules

[[04-0054]]
Work is planned in small steps, and nothing is built before you approve the specs and then a picture.

[[04-0055]]
- **Look first:** at the start of planning, Claude decides for itself whether the existing app needs checking first, and how much of it.

[[04-0056]]
- **Specs, then a picture, then build:** before building anything you will see, Claude first shows you the spec docs, in the form set in Spec-first preparation: the goal, the features, the technical and user-based tests, and how each feature will be proven done. Once you approve them, it shows you a picture of the result. The picture can be a rough sketch or a full screen of the app, depending on the task. Building starts only once you have approved both.

[[04-0057]]
- **Small, even tasks with a time guide:** when planning, Claude splits the work into small, even phases and tasks, so each one gets done in a small step. Each feature gets a time limit, set when it is planned, based on how big and how important it is. The limit is only a guide: if a feature runs over, Claude carries on and tells you. It never skips checks to stay on time; quality comes first.

[[04-0058]]
**How you approve:** planning ends only when you have approved each step, in this order.

[[04-0059]]
1. Free talk first, until it reaches a conclusion. No forms.

[[04-0060]]
2. After each round, Claude writes a five-line "What I heard", and you correct it on the spot.

[[04-0061]]
3. A questionnaire with options records the answers. Each question offers a recommended answer, an alternative and "other". Open design points are drawn as pictures with Claude's pick marked. Claude decides small details itself.

[[04-0062]]
4. The spec is drafted with a goal line, the expected behaviour, the steps to get there (each with its own test), a "builds on" list of related specs, and a design and quality check at the bottom.

[[04-0063]]
5. A confirm sheet: you answer each point with "Yes", "Explain again" or "Change to…", in chat. The sheet is also shown on a visual page you can tap.

[[04-0064]]
6. The picture comes once the specs are approved. Specs come as a formatted, visual page, and each section starts with a drawing; words only label it. The picture fits the case: an image for a change to how something looks, a diagram for a long plan, and an HTML file to try for a drag or movement. When only part changes, Claude shows just the changed area, at the same scale.

[[04-0065]]
7. /plan turns what you approved into the final plan, which you approve before anything is built.

[[04-0066]]
**Honesty throughout:** each of Claude's picks comes with the case against it. When you overrule Claude, your choice and Claude's reason against are logged. A fresh Opus chat attacks each risky spec, looking only for what is wrong.

[[04-0067]]
**Reminders:** anything waiting on you is sent right away, then listed under "Needs you" in every message until you answer.

[[04-0068]]
Used in: Explore, Spec-first preparation, Validation, Plan mode.

[[04-0069]]
## Keep the task log

[[04-0070]]
Keep the task log: one line per finished task, with the date, task, model, tokens, review rounds and hours. It is part of "Done when".

[[04-0071]]
In plain words: like a café till, a sale only counts once it is rung up, so a task only counts as done once its log line is written.

[[04-0072]]
From the notes app (docs/metrics/tasks.csv; its log stopped on 23 Nov while work went on to 28 Nov). Added 9 Dec 2026.
