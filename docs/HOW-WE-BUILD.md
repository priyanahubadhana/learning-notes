# How we build (from 14 Nov 2026)

The plan is [MASTER-PLAN.md](MASTER-PLAN.md) and [plans/stage-1-plan.md](plans/stage-1-plan.md) (the old phase plan is in [archive/plans/phase-plan.md](archive/plans/phase-plan.md)). The state is [STATE.md](STATE.md). This page is how the helpers work inside a phase. It replaces the "economy mode" pages of 13 Nov (kept in archive/plans/archive/).

## 1. Roles: the cheapest model that can do the job does it

| Who                     | Does                                                                                                                                                                                                                         | Never                            |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| **Sonnet**, `builder`   | one planned task, from the first test to merged                                                                                                                                                                              | starts unplanned work            |
| **Opus, medium effort** | manages the build; reviews each task once (`reviewer`): the code against the plan and the look against the approved picture; takes a task over when Sonnet failed it three times; raises its own effort to high before Fable | weakens a test to get green      |
| **Fable**               | plans each phase with the owner; solves what Opus (medium, then high) failed                                                                                                                                                 | does routine reviews or building |

Every model works at medium effort, except the Opus high step of the ladder (owner, 20 and 21 Nov 2026): Sonnet builders, Opus manager and reviewers (the start call sets it), and Fable. No Haiku in the build.

**Two ways to run:**

- **Lean (default).** The main chat is on Opus at medium effort and manages directly: no manager helper, one or two builders, no hourly pulse. Builders report to the main chat.
- **Full team (only on the owner's word).** The main chat starts one `phase-manager` (Opus) for the phase; it runs as many builders as the phase has separate tasks; the main chat checks the hourly pulse (section 9).

## 2. The path of one task

**From phase 1M (planned 22 Nov 2026):** one task runs in one fresh builder window (under 100K), passes the four gate layers in their own windows and writes its own numbers; the manager chat is cleared at each part boundary. The page: [plans/phases/phase-1m-build-machine.md](plans/phases/phase-1m-build-machine.md). Until 1M-13 is merged the steps below apply unchanged.

**From 22 Nov 2026 the path of one part is [METHOD-v2.md](METHOD-v2.md)** (replaces METHOD.md of 20 Nov) (spec first, "builds on" required, the Design and quality check, scenarios that run as tests, the owner's sign-off; bugs are GitHub Issues, statuses set by a program; reuse gate: rules/quality.md section 2). The steps below are the helpers' mechanics inside it; a brief points to the part's scenarios and detail lines.

1. The manager (the main chat in lean mode, the phase manager in full mode) gives a planned task to a builder (brief in section 6).
2. The builder writes the tests first, builds until they pass, uses it for real on an iPad size, runs the local checks (section 5) and pushes its branch.
3. The reviewer checks it once: the code against the task's spec lines, and the pictures against the approved picture. A fix list goes back to the **same** builder.
4. After the reviewer's pass the builder merges, with the part switched OFF. One merge at a time on hot files.
5. The manager rewrites the task's row in STATE.md and adds one row to docs/metrics/tasks.csv (when merged, phase, task, builder model, helper tokens, review rounds, test runs green and red, hours from start to merged).

**No approved picture, no build (owner, 15 Nov):** anything whose look the approved pictures don't show gets a small mock-up (an artifact or a picture) first; building waits for the owner's OK on it.

Before the owner's first look of a phase (owner, 15 Nov): the reviewer puts every screen of the phase side by side with the approved design (light and dark, iPad both ways and phone), lists every difference, and the differences are fixed first; a task's own pictures are not enough.

At the end of a phase: the owner's first look on the iPad, fixes, polish to the release bar, the reviewer's check of the full picture set against the approved pictures, the full test set green, the owner's yes, then the switch ON in the live app.

## 3. Rules

1. **Only planned work.** A builder builds what its task says. New ideas go to docs/IDEAS.md; unclear points go back to the manager.
2. **Green before push.** The push guard runs the quick checks. CI confirms; it is not the first place a fault is seen.
3. **Red stops the line.** A red test on the code line is the manager's first job. Never re-run until green. Never weaken, skip or delete a test.
4. **Escalate by yourself (owner, 20 Nov 2026).** Sonnet fails the same thing three times: a builder with `model: opus` takes it at medium effort; if that falls short, Opus at high effort; then Fable (ladder of 21 Nov replaces "Opus five times"; CLAUDE.md "Owner settings"). A try counts only if it differs from the one before; no new try without new evidence (a failing test, a trace, a measurement), and for a fault only the real iPad shows, none without a new trace from the owner; before each higher step, the one before writes down what was tried and what is known. Log each step in STATE.md.
5. **No queue.** Merge a task as soon as it is reviewed. Do not add builders while a reviewed task has waited more than an hour to merge.
6. **One state file.** STATE.md is one table, rewritten in place, under 100 lines. History goes to docs/CHANGELOG.md.
7. **Never go quiet.** A phase manager ends every run with `RESTART phase-manager` or `STOPPED: <reason>`. Estimates use the measured pace and say "likely".
8. **Questions go up a ladder, and the owner is last (owner, 14 Nov).** First the plan and the approved picture answer. If they do not, the manager (Opus) decides. If Opus is unsure, Fable decides. Each decision taken this way is logged in docs/DECISIONS.md "Decisions to review" and the work goes on. The owner is asked only for: money; logins and Supabase; switching a part ON in the live app; possible data loss; a test on a real device; and a real product or design decision, meaning one that changes an approved picture, changes or drops a feature, or changes a rule.
9. **When the safety check blocks a planned action,** no helper can overrule it. The manager notes the kind of action and asks the owner once to allow that kind for good, so the same stop does not come back.

## 4. Where code goes

- **Until Phase 0 task 0.7 is done:** `build/next`, through pull request #5, which runs the tests and publishes the preview. Bookkeeping files are written on `main`; merge `main` into `build/next` right after any such push, or the pull request clashes and no test run starts.
- **After task 0.7:** small task branches merge into `main`, new parts OFF in the live app; the owner switches a phase on with the test preset.
- **Branch names start with `slice/`** (for example `slice/p1-preset`), so the push guard runs its full checks on them.
- One working copy per task (`C:\Users\pc\Downloads\ln-<name>`), reused. Never delete folders.
- **Hot files** (one builder at a time, merged alone): `src/App.tsx`, `src/core/db.ts`, `src/core/types.ts`, `src/settings/builtinSettings.ts`, `src/app/flags.ts`, `package.json`, `playwright.config.ts`.

## 5. Tests

- **Before a push:** `npm run format:check`, `npm run lint`, `npx tsc --noEmit`, `npm test`, `npm run check:links`, `npm run check:size`, and the task's own e2e files on chromium and ipad-webkit. Run them in the task's own working copy, not in the main one.
- **Which tool runs a check (Learning Notes' own choice, 14 Dec; the universal rule names no tool):** Playwright for now, including ipad-webkit at iPad size, locally and in GitHub Actions; Claude in Chrome when a check needs a real, signed-in browser used like a normal user. Only the real iPad goes to the owner, for what no tool can copy: its speed (Playwright's iPad WebKit was about 3.5 times off, 14 Dec), its status bar, real touch and the Apple Pencil feel.
- **Running Playwright by hand:** set `PW_PORT` to a free port first; every working copy uses port 5199 otherwise, and a second run cannot start. Only **one** ipad-webkit suite at a time on this PC (measured 14 Nov: two at once gave timeouts and 9 of 20 failures in one test; alone 20/20); the manager says when it is free. Every run by hand adds `--global-timeout=1200000` (20 minutes) so a stuck run stops by itself (owner, 15 Nov; helpers cannot stop test programs).
- **On the code line:** a push to `build/next` (pull request #5) runs the checks and the fast set, 9.5 minutes measured on 14 Nov, and publishes the preview. The full set (33 to 43 minutes) runs on every push to `main`, every night at 02:00 IST on `build/next`, and by hand before a release: `gh workflow run ci.yml --ref <branch> -f full=true`. The fast list is `e2e/fastSet.ts` (36 files, 16 of them also on iPad); a unit test keeps it from shrinking. Until task 0.7, do not start a run by hand on `main` without `full`: main has no fast list yet.

## 6. Brief for a builder (under 200 words; point to files, never paste them)

```
Task <phase>.<n>: <one line, what the user gets>. You own it until it is merged.
Where: working copy C:\Users\pc\Downloads\<folder>, branch slice/<name>, switch <flag> (OFF).
Spec: docs/features/<file>.md lines <IDs>. Won't do: <lines>. Picture: docs/mockups/<file>.
Files: <paths>. Not yours: <hot files, other tasks>. Copy this pattern: <file:line>.
The reviewer will compare with: <the approved picture and the lines most likely to go wrong>.
Done when: <tests>. Follow .claude/agents/builder.md.
```

## 7. Faults that kept coming back (every builder checks its own work against this list)

- a thin scroll bar under any row that is cut off; one shared scroll bar everywhere;
- a toast sits above the phone tab bar, never on it;
- the sidebar is closed on iPad upright; the layout after turning the device equals a fresh load;
- shared parts only: no browser drop-downs, radio dots or resize grips; Lucide icons only; one button style per panel;
- no key names on touch screens; a ✕ on every field and pop-up; the focus ring shows for the keyboard only;
- pictures taken after the last source edit, with real data, tips and toasts closed;
- "dark" pictures that are really light: set the theme the way the app does, check the theme attribute and a dark background before each shot, and open every picture you list (failed review twice on 14 Nov: tasks 0.6 and P1.2).

## 8. Guards

- **Test guard** (`.claude/hooks/guard-tests.mjs`): blocks `.only`, fewer `expect()` calls and emptied test files; a higher timeout, a skip or a deleted test file needs a `test-guard-reason:` line that the owner or Fable approved.
- **Push guard** (`scripts/push-guard.mjs`, run by `.githooks/pre-push`): Prettier and `check:links` on every branch; on every branch that changes code also ESLint, `tsc -b` and the related unit tests; on `build/next` and `slice/` branches also `check:ratchet` and the changed e2e files. Fix the cause; never `--no-verify`.
- **Failure sorter** (`npm run ci:sort`, or `node scripts/ci-sort.mjs --run <id>`): a fixed program, no AI, that says in plain lines what kind of failure a red run is (simple check, new, repeat, shaky, test file changed). Run it before anyone reads a log.
- **Windows note:** run git and test commands from a path with a capital drive letter (`C:\...`). With a small `c:` Vitest loads itself twice and reports "no tests" (seen 14 Nov in the main working copy).
- **Packages link:** many working copies hold `node_modules` as a Windows link (junction) to the main project's packages. Never delete a working copy recursively, and never run `npm ci` or `npm install` inside a linked working copy: both can go through the link and empty the main packages (seen 16 Nov). Use `git worktree remove`; if it leaves a folder that holds only that link, delete the link by itself (not recursively), then the empty folder.
- **Pushes:** helpers may push normally; force pushes are denied (owner, 14 Nov).
- **Secret scan** on every shell command.

## 9. Hourly pulse (full team only)

`bash scripts/build-pulse.sh` prints `PROGRESS` or `STALL`. On `STALL`: message the phase manager once; if the next pulse is still `STALL`, stop it and start a fresh one.

## 10. Start and stop

- **Start, lean:** the owner says "restart" and switches the main chat to Opus at medium effort. The main chat starts the next task of docs/STATE.md with one `builder`.
- **Start, full team:** agent `phase-manager` (Opus, medium effort) with the phase page and "Read .claude/agents/phase-manager.md and docs/STATE.md and follow them."
- **Stop:** the owner says pause. Stop every helper, switch the pulse off, write `PAUSED` at the top of STATE.md.
