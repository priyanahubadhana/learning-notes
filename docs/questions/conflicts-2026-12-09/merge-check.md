# Merge check: combined workflow, Matt's skills, pstack, Spec Kit, branches (9 Dec 2026)

Read only. Checked branch `origin/claude/handoff-split-s05-s12-fquvve` at 9520316b (= skills branch `claude/install-pocock-skills-df43x8` at 41eaddaa + 2 pstack commits), against `origin/main` at 14364110 and the other remote branches. Upstreams fetched fresh: mattpocock/skills @ 1fffdf0c, pstack-claude @ 83e5ca3d.

**Short answer:** the copying itself is complete. Every V3 word, every Matt file and every kept pstack file is there, and each difference is one the LOCAL-CHANGES files document. What is "not merged" is decisions and side work that live on other branches: the owner's 15 clash answers, the 26 Nov rule changes (step 2b), the 229-finding conflicts audit, and the fact that none of this is on main.

## Summary table

| # | What | Where it should be | Where it is | Missing/partial | Severity | Suggested fix |
|---|---|---|---|---|---|---|
| 1 | Owner's answers to the 15 V3-vs-Matt clashes (`clash-answers-2026-12-09.md`), 3 DECISIONS lines, the clashes page (html + 4 png), research reports (handoff place, push guard), `HANDOFF-split-S05-S12.md` | Skills branch (and the combined workflow's "Clash:" lines) | Only on `claude/pocock-handoff-questions-s578bn` (9 commits, 15 files) | Not merged. The combined workflow still says "follows V3; owner decides" at about 30 Clash lines in 19 files, though the owner has answered | High | Merge or cherry-pick the 9 commits onto the skills branch. Then mark each Clash line with the owner's answer (as a pointer, because the answers are rule changes for a phase end) |
| 2 | Step 2b rule changes (owner said yes on 26 Nov; list review closed "all ok") | CLAUDE.md, METHOD-v2 on main, plus phase-1m, stage-1-plan, builder.md, reviewer.md, phase-manager.md, new part-manager.md and test-writer.md, STATE fixed facts | CLAUDE.md and METHOD-v2 edits only on `docs/rules-2b` (447eed76). The other 7 files were never started. The answer list is on main, but the rule files are not | Partial (2 of 9 files), never merged. STATE.md says "part done, NOT in force" | High | Finish step 2b on `docs/rules-2b` (rebase on main first: main has newer rule-changes and phase-1b text). Then a fresh-helper check, then merge, per the list's section 5. The conflicts audit's R1 pick C needs this done first |
| 3 | `.claude/agents/test-writer.md`, `.claude/agents/part-manager.md` | `.claude/agents/` | Nowhere (named in rule-changes section 5 and plan-after-1a) | Missing | High (Q5 says "Opus writes the tests", and no helper file does this) | Write both as part of step 2b |
| 4 | Conflicts audit of the skills merge (229 findings: 33 high, 113 medium, 83 low; R1 to R3, D1 to D12 and more) and the owner's R1 answer | Skills branch / `docs/questions/` | Only on `claude/upbeat-galileo-cxtw8n` (2 commits, 9 files) | Not merged. Only R1 answered; R2, R3, D* open | High | Merge it onto the skills branch. Ask R2, R3, D1 to D12 |
| 5 | pstack addition (42 skills, 2 agents, S37 to S45) | Skills branch, after the owner's audit (HANDOFF-audit-pstack.md) | Only on `handoff-split-s05-s12-fquvve` | Not on the skills branch, by design (waits for the audit). The audit (item 4) is done; the owner's yes is not | Medium | After the owner's yes: fast-forward the skills branch to 9520316b. It is a direct descendant, so no conflicts |
| 6 | The whole skills work (40 + 42 skills, combined workflow, merge tools) | main, if the owner makes it the live method | Only on claude/* branches; main has 0 commits of it | Not merged. Handoff question 3 ("does this become the live method") has no recorded answer | Medium (decision) | Ask question 3. Merge to main only after R1/2b, because it is a rule change |
| 7 | Spec Kit has no section in the combined workflow | `docs/combined-workflow/` (a section or S99 note) | check.py removes `speckit*` from the skill check on purpose; README names none of the 9 | Missing (9 skills not mapped) | Medium | Add a section, or an S99 note that maps /speckit-* to V3's spec steps (the audit's D5 to D7 cover what to say) |
| 8 | Spec Kit scripts for Linux | `.specify/scripts/bash/` | Only `.specify/scripts/powershell/` (init `"script": "ps"`); `pwsh` is not installed in the cloud | Partial. /speckit-specify, /speckit-plan, /speckit-tasks and /speckit-analyze cannot run their setup scripts here | Medium | Re-init Spec Kit with `--script sh` alongside, or adopt the audit's D6 pick (use clarify/specify only, no scripts) |
| 9 | Matt's setup output: `docs/agents/issue-tracker.md`, `docs/agents/domain.md`, `docs/agents/triage-labels.md`, `GLOSSARY.md`, `docs/adr/`, the "Agent skills" block in CLAUDE.md | Repo root / docs | None exist. /setup-matt-pocock-skills was never run (it creates labels, so it needs the owner's OK) | Missing. triage, to-tickets, domain-modeling and improve-codebase-architecture read these files | Medium | Run /setup-matt-pocock-skills once with the owner's OK (S22 says so), or write the three docs/agents files by hand, pointing to GitHub Issues and the FEATURES register |
| 10 | Dead links in Matt's copied README and bucket readmes | `docs/tools/matt-pocock-skills/README.md` and `buckets/*-README.md` | Links point at `./skills/engineering/<x>/SKILL.md` (his repo layout); about 70 links do not resolve | Partial (dead links, not documented in LOCAL-CHANGES) | Low | Add one LOCAL-CHANGES line ("read `./skills/<bucket>/<x>` as `.claude/skills/<x>`"), or rewrite the links |
| 11 | Undocumented leave-outs | LOCAL-CHANGES files | Matt: upstream `AGENTS.md` not copied and not in the "Left out" list. pstack: agent `poteto-agent.md`, grok-only `pstack-routing`, root `NOTICE.md` (licence notice table) not copied and not named | Not documented | Low | Add them to the "Left out" lines. Consider copying pstack `NOTICE.md` (MIT attribution) |
| 12 | Discoverability of the combined workflow | `docs/INDEX.md` ("read first") and `docs/STATE.md` (the live state file) | Neither mentions `combined-workflow`, Matt or pstack on the skills/pstack branches | Missing pointers | Low | One INDEX line and one STATE line |
| 13 | Stale numbers in the handoff and spec | `merge/HANDOFF-2026-12-09.md`, `SPEC.md` | Handoff says "36 sections" and "40 skills"; the branch now has 46 sections and 82 skills. SPEC says the export replaced pictures with "text placeholders"; none exist (V3 has no pictures now; docx export of the V2 record is 89 KB) | Stale | Low | Add a dated line to the handoff; correct the pictures sentence |
| 14 | Unmerged code branches (not part of the skills work) | main / build/next | `fix/flaky-g1` 8 commits (probes and "CI: ipad-webkit 12 shards, one worker"); `probe/g1-frames` 6 ("never merge"); `slice/g1-c25` and `g1-c25b` 1 each (C25 test timeout fix) | Not merged | Low (check only) | Confirm C25 and the shard change were superseded on main, then delete those branches. Probes stay unmerged on purpose |
| 15 | V3 text names things that do not exist (V3 itself, not the merge) | — | V3 Skills tab: "/plan", "/verify", "/design-check", sketchbook-* skills (planned), "each one has its own sub-tab" (the doc has none); V2 record: "a copy of the Word file is also saved inside this doc" (the doc has no file) | Info | Info | None for the merge. Note it for the owner |

## Details

### 1. V3, word for word: complete

- `python3 -I tools/check.py` → `blocks 3445, placed 3445, sections 46, skills 82, files 65, anchors 3445 / PASS`.
- `sha256sum -c v3-source/SHA256SUMS`: all 16 OK. check.py also pins the hash of SHA256SUMS itself and re-splits v3-source fresh.
- Independent check, not using the block split: every non-blank line of the 16 v3-source files (3,893 lines, 2,074 distinct; headings compared without `#`) occurs in `docs/combined-workflow/**` at least as many times as in the source. 0 short.
- Original V3: Claude Doc / artifact `8622fb40-4424-4a68-afcf-4d20d68d7c2e`, live version still `1796811781-3ae6` (unchanged). It has 16 tabs and 16 page files, no attached files or blobs, and no comments. The markdown export size of every tab equals the v3-source file size byte for byte (16 of 16, 437,340 bytes in total). Tab "Principles" (943 bytes) was exported in full and matches `03-principles.md` exactly (cmp). V3 has no pictures today (the docx exports are text-sized), so no picture was left behind.
- Nothing in V3 was missed. The only caveats are the stale wording items 13 and 15.

### 2. Matt's skills: complete except documented changes

- Upstream @ 1fffdf0c has 40 SKILL.md folders; all 40 are in `.claude/skills/`, and every file in every folder is there.
- The only content differences: the `code-review` → `mp-code-review` rename (folder, `name:`, callers in ask-matt, implement, implement-spec, tdd), the added anti-loop guard, and the SCOPE.md link in `docs/agents/triage-labels.md`. All three are documented. 39 `agents/openai.yaml` files were left out (documented).
- `GLOSSARY.md`, `LICENSE`, `README.md`, `docs/**` (29 files) and the 5 bucket readmes are byte-identical, apart from the triage-labels link.
- Not copied and not documented: upstream `AGENTS.md` (item 11).

### 3. pstack: complete except documented changes

- 42 skills from SKILLS.txt: every upstream file is present. The diffs are exactly the documented ones: thermos (prefix, model, Models/effort sections replaced), plus 8 files where a line was only added, none removed.
- 2 agents: our copy adds a `model: opus` line and drops the `pstack:` prefix; nothing else differs. LICENSE, LICENSE-cursor-team-kit, LICENSE-thermos and NOTICE-skills.md are byte-identical.
- Upstream has 69 skill folders. All 27 left out are named with a reason in LOCAL-CHANGES. Not named: agent `poteto-agent.md`, the grok-only `pstack-routing`, root `NOTICE.md`.
- The known dead links `../poteto-mode/references/*.md` (7 skills) are documented as harmless.
- Small inconsistency: the thermos local line says "no effort field" while also saying "Opus at medium effort". The reviewers therefore inherit the session's effort.

### 4. Sections and links

- Every one of the 82 Matt and pstack skills is named in a section fit note (check.py). All 46 section files appear in README.
- No dead relative links in `docs/combined-workflow/**` or `docs/tools/pstack/**`, and every `#bNN-NNNN` link lands on its block.
- Dead links exist only in the copied Matt README and bucket readmes (item 10) and in `setup-ts-deep-modules` (`./src/packages/README.md`, an example path in his text).
- The 9 Spec Kit skills have no section (item 7).

### 5. Branches

- main (14364110) is the merge base of the skills branch, so main has nothing newer that the skills branch lacks. `build/next` is fully in main.
- `claude/pocock-handoff-questions-s578bn` (based on main, 9 commits, 15 files): `docs/DECISIONS.md` (+3 lines), `docs/questions/{HANDOFF-split-S05-S12.md, clash-answers-2026-12-09.md, clashes-2026-12-09.html, c400/c1200/s400/s1200.png}`, `docs/research/reports/Handoff place and push guard*` (5 files), and a copy of HANDOFF-2026-12-09 (identical to the skills branch). Not in the skills or pstack branch. The DECISIONS lines record the clash answers, the "Lock main" ruleset id 29131157, and the artifact exception. They should be merged.
- `claude/upbeat-galileo-cxtw8n` (based on main, 2 commits): `docs/questions/conflicts-2026-12-09/` (README + 7 finding files) and a CHANGELOG entry. Owner's R1: "no book wins by default ... one single rule book". It should be merged where the skills work lives.
- `docs/rules-2b` (7 commits; base 2743c26e, 26 Nov): its CLAUDE.md and METHOD-v2 changes are not on main. main's CLAUDE.md still has "20 of 20 before a merge", the weekly card, the four gate layers, outside auditors at two gates, and the old ladder. All of these were approved to change on 26 Nov. main has a newer `rule-changes-2026-11-26.md` (+14 lines with the owner's answers) and `phase-1b-notebook-talk.md` (+126), so rebase before merging. Undo tag `rules-before-2b-2026-11-26` exists on origin.
- Older code branches: item 14. The many 21 to 25 Nov `slice/*` and `tool/*` branches show thousands of "ahead" commits because of the old history; they were not part of this check.

### 6. Spec Kit

- v1.4.3 (`.specify/VERSION`, `init-options.json`). The 13 `.specify` files in `speckit.manifest.json` are present and unchanged.
- The 9 skills in `claude.manifest.json` are present. constitution, implement and converge differ from their install hashes, as intended (commit 9fecb8d8: "implement disabled; constitution points at CLAUDE.md"). converge has `disable-model-invocation: true`.
- `memory/constitution.md`, `templates/overrides/spec-template.md` and `workflows/` are present.
- Gap: only PowerShell scripts exist (item 8). Spec Kit is not in the combined workflow (item 7).

### 7. Said to exist but missing

`.claude/agents/test-writer.md` and `part-manager.md` (step 2b); `docs/agents/`, `GLOSSARY.md`, `docs/adr/`, `CONTEXT.md` (Matt's setup); no repo-root `LICENSE` or `NOTICE` (not needed: the licences sit next to each copied pack in `docs/tools/*/LICENSE*`); pstack root `NOTICE.md`.

Scratch used: upstream clones `matt` and `up`; scripts in `scripts/`.
