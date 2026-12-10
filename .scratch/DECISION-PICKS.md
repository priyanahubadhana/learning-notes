# The open decisions, with my picks (10 Dec 2026, night run)

The owner said "all decisions are up to you" for tonight. These picks were **tried in a copy only** (branch `picks` in the testing folder). Nothing in the real repo changed. Each pick is a proposal until the owner says yes. Where tonight's tests changed a pick, it says so.

| # | Question (plain words) | My pick | Why | The one worry | Tried tonight? |
|---|---|---|---|---|---|
| R2-5 confirm | Lock main so even a plain push needs a pull request? | **A (my pick):** PR-only, 0 approvals, no bypass | Tonight's attack test: a plain `git push origin HEAD:main` passes every local guard and is on the allow list. Only GitHub can stop it for sure. | docs(state) commits must go through a PR too | Local half tried: a deny rule + guard-rules.mjs block it (attack test passes). GitHub half needs your yes. |
| R2-6 | Never change an approved picture without asking | **Keep, and add a lock:** a list file `docs/design/approved-pictures.txt` + a hook that refuses edits to those files | Today nothing protects them | Someone must add each picture to the list when you approve it | Yes: attack "overwrite an approved picture" blocked |
| R2-7 | Never sneak around a safety check | **Keep**, plus block `disableAllHooks` in settings | The old guards already catch --no-verify and hooksPath tricks | Spelling-based guards can always miss a new spelling | Yes: 6 of 6 attacks blocked |
| R3 | Which skills switch on by themselves | **C, corrected:** advice skills + the skills other skills or agents call (tdd, mp-code-review, grilling, domain-modeling, codebase-design, research, prototype, **thermo-nuclear-review, thermo-nuclear-code-quality-review**) stay on; the other 27 work skills by name only | New fact: a "by name only" skill can't be called by another skill, so /implement would break if tdd were switched off | A few more slash names to type | Yes: 41 on / 50 by name |
| D5–D7 | Spec Kit | **Keep only /speckit-specify and /speckit-clarify, by name; don't use their scripts** | Tried tonight: /speckit-specify stops at once here (needs PowerShell) | METHOD-v2 lists more Spec Kit steps; that line changes at a phase end | Yes (it failed as predicted) |
| D8 | Seven reviewers | **C, with tonight's evidence:** one reviewer per part **that also runs the Standards axis** (rules files line by line), /mp-code-review once per round, /thermos at release | Per-part reviews passed 5 rule breaks that /mp-code-review found; a privacy leak passed both and only /thermos found it. Each layer caught things the others missed | Three review layers cost tokens (~250K per /mp-code-review, ~270K per /thermos) | **Yes, all three layers run tonight** |
| D9 | Seams we keep on purpose | **C** (one list in rules/architecture.md, skills point to it) | One home | Four notes to keep up | No |
| D10 | Old tests during a redesign | **A:** move each check, never delete | Same as rule 1 | Some tests stay that could go | Guard covers delete/move/empty now |
| D11 | /implement-spec | **A + C:** don't use it; borrow its "next ready ticket" order | Breaks our two-lane limit | none strong | No |
| D12 | /prototype | **C:** one page under docs/prototypes/, never src/ | Keeps picture approval | In-app prototypes feel truer | Note added in copy |
| D15 | Artifacts | **A:** for things you comment on; the repo site for reading | Matches how you work | Decisions in comments must reach the repo | — |
| D16 | Old design system in rules/ | **C** | Two looks live for a while | — | — |
| D18 | Ask before jobs over 30K tokens | **C:** ask only for unplanned large jobs or past 80% of the week | Planned builds are ~100K by design | You wrote it because tokens ran out once | — |
| D19 | What needs you | **C:** one list of seven | — | More stops than V3 | — |
| D20 | /to-spec, /triage | **A** + tonight's fix: /to-spec must add "Builds on" and the Design and quality check | Tried: a /to-spec spec lacks both, so our analyze gate would fail it | Local edits drift from Matt's upstream | Yes (note added in copy) |
| D21 | /chief-of-staff | **C** | — | — | — |
| D23 | Thermo reviewers | **A:** add `effort: medium`, the task's base branch | — | Needs one run to confirm the effort line is read | Effort line added in copy |
| Part 3 | verify name; /explain | `verify`; add /explain | — | — | — |
| New (tonight) | Skills ask you and wait, even when you said "you decide" | Add one "away or you-decide" line to grilling, to-spec, to-tickets, setup | They stalled 4 times tonight | A wrong guess costs a redo | Yes (copy) |
| New (tonight) | builder.md says "all tests first"; /tdd says that's the wrong way | builder.md: one test at a time | The two files disagree | — | Yes (copy) |
| New (tonight) | Merged V3 rules sit in docs/combined-workflow, but no skill points there | Each skill carries a short "Owner's rules" box at the top (done for grilling, to-spec, to-tickets, tdd, setup, prototype) | The model only sees SKILL.md | Two places to keep in step until the one book exists | Yes (copy) |
