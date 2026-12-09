# pstack: what we took and what we changed locally

Source: Lauren Tan's pstack (github.com/cursor/plugins, folder pstack), as ported to Claude Code by Michael Denyer: github.com/michael-denyer/pstack-claude, commit `83e5ca3def271025f0b7fa4b896dedfbfb2eb7d5` (9 Dec 2026, plugin version 0.9.184). MIT licences: [LICENSE](LICENSE) (Lauren Tan, Michael Denyer), [LICENSE-cursor-team-kit](LICENSE-cursor-team-kit) (Cursor: deslop), [LICENSE-thermos](LICENSE-thermos) (Cursor: the thermo reviews). Where each skill came from: [NOTICE-skills.md](NOTICE-skills.md).
Installed on the skills branch only; not merged into main. Added on the owner's word of 9 Dec ("add whatever is useful for our workflow and combine it").

## Where things are

- Skills: `.claude/skills/<name>/` for the 42 names in [SKILLS.txt](SKILLS.txt). Agents: `.claude/agents/thermo-nuclear-review-subagent.md` and `.claude/agents/thermo-nuclear-code-quality-review-subagent.md`.
- Their place in the combined workflow: sections S37 to S45, plus /ketchup in S06 and /bro in S25 ([README](../../combined-workflow/README.md)).
- Every copied file was read line by line before copying (two read-only helpers, plus a scan for downloads, network sends, pushes and installs: none found).
- Left out of every skill: `agents/openai.yaml` (Codex only).

## Left out, and why

- **poteto-mode** (101 files, about 43,000 words), **poteto-help**, **setup-pstack**, the session-start **hooks** and the `pstack-models.md` sheet: a complete method of its own that routes every task through itself on every session. Taking it would replace METHOD-v2 and the combined workflow; that is a rule change for the owner.
- **tdd**, **teach**: Matt's skills of the same name are already installed.
- **interrogate**: needs the `arena` skill and picks Haiku and Fable by default (our rules: no Haiku in the build, Fable only with the owner). Our outside auditors do the attack read.
- **no-comments** and its **comment-sicko** agent: depend on poteto-mode, use a joke persona, and delete comments by themselves.
- **principle-migrate-callers-then-delete-legacy-apis**, **principle-outcome-oriented-execution**: they load by themselves and say to delete old tests and to accept breakage mid-change (our rules: never delete a test; a red test stops the line).
- **arena**, **swarm**: many parallel agents per job (token cost, weekly quota).
- **statechart**, **create-formal-verification-skill**, **maintain-formal-verification-skill**: TLA+ and Lean proofs; not needed for this app.
- **babysit**, **fix-ci**, **get-pr-comments**, **fix-merge-conflicts**, **make-pr-easy-to-review**: pull-request flow built on `gh pr` and poteto-mode scripts; `gh pr` is refused in our cloud sessions.
- **reflect**: runs scripts over chat transcripts and edits skills by itself (our /retro covers it).
- **automate-me**, **figure-it-out**, **show-me-your-work**, **no-prose**, **recall**, **ketchup-video**, **what-did-i-get-done**: overlap our method (STATE, DECISIONS, METHOD-v2) or need poteto-mode.

## Changes to their files

1. `thermos`: the two reviewer names lose the `pstack:` prefix (plugin namespace; ours are project agents). Both reviewers are pinned to `model: "opus"` with no effort field; the "Models" and "Reasoning effort" sections that read the pstack sheet are replaced by one line. The base branch is the one the task names, never assumed to be `main`.
2. The two thermo agents: `model: opus` added to the front matter; the `pstack:` prefix removed from their example call.
3. An "In this project (local line)" sentence added under the front matter of: principle-test-behavior-not-implementation, correct, principle-never-block-on-the-human, principle-experience-first, principle-subtract-before-you-add, principle-redesign-from-first-principles, create-verification-skill, maintain-verification-skill. Each defers to CLAUDE.md (never delete or weaken a test, never drop a feature, rule changes only at a phase end with the owner's OK, the "Do it yourself" list, our own branch never main, the generated skill named `verify-app`).

## Watch-outs (not changed, listed so nobody runs them blindly)

- Many skills have lines "On Codex / Copilot / Muse / Antigravity ... read ../poteto-mode/references/...". These apply only to other tools; the links are dead here and harmless.
- Several principle files are short: the port keeps the rule in the one-line description and trims the body (encode-lessons-in-structure, exhaust-the-design-space, guard-the-context-window, laziness-protocol).
- `thermo-nuclear-review`, `why`, `ketchup`, `blast-radius` read pull requests with `gh pr` or `glab`; here only `gh api` (REST) works.
- `thermo-nuclear-code-quality-review` asks for ambitious restructuring and writes a report under `/tmp`; scope freeze and "no extras" still apply, and reports go to the scratchpad.
- `blast-radius` mentions an `arena` step and `architect` mentions `arena`: not installed; skip that step.
- `ketchup` opens with one sentence; our messages start with Status, Time left and Needs you.
- `deslop` edits the branch: only the files of the task in hand.
- `technical-writing` says to indent code with tabs: the repo formatter wins.
- `create-verification-skill` may create a missing asset to start the app and opens a PR in `maintain-verification-skill`: our own branch only.
- `principle-build-the-lever` says to commit the tool: small commits on our own branch, as always.
