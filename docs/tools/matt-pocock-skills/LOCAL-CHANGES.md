# Matt Pocock's skills: what we changed locally

Source: github.com/mattpocock/skills, commit `1fffdf0c54d934d4cde43044cdf7477ec5284dfd` (9 Dec 2026). MIT licence: [LICENSE](LICENSE).
Installed on branch `claude/install-pocock-skills-df43x8` only; not merged into main.

## Where things are

- Skills: `.claude/skills/<name>/` (40 skills from engineering, productivity, misc, in-progress; the bucket folders are flattened because Claude Code reads one level).
- His README (skill map and workflow): [README.md](README.md). Glossary: [GLOSSARY.md](GLOSSARY.md). Per-skill guides: [docs/](docs/). Bucket readmes: [buckets/](buckets/).
- Left out: every `agents/openai.yaml` (Codex only); repo tooling (`.changeset`, `.github`, `scripts`, `package*.json`, CHANGELOG, CONTRIBUTING, SCOPE, CLAUDE.md).

## Changes to his files

1. `code-review` renamed to **`mp-code-review`** (folder and `name:`), because it clashes with Claude Code's built-in `/code-review`. Callers updated: `implement`, `implement-spec`, `tdd`, `ask-matt`. His docs/ still say `code-review`; read that as `mp-code-review`.
2. `mp-code-review`: both sub-agent briefs end with "do not invoke the review again or spawn more agents". His own docs (docs/engineering/code-review.md, "Its sub-agents keep invoking...") report a loop of 50+ agents without it.
3. `docs/agents/triage-labels.md`: the link to SCOPE.md now points at his GitHub copy (the file is not copied).

## Watch-outs against our rules (not changed, listed so nobody runs them blindly)

- `codebase-design/DEEPENING.md` says to delete old unit tests; our rule: never delete a test.
- `git-guardrails-claude-code` would block `git push`; our rule: push after each step.
- `setup-pre-commit`, `migrate-to-shoehorn`, `setup-ts-deep-modules` install npm packages; `setup-matt-pocock-skills` creates GitHub labels; `implement`, `scaffold-exercises`, `setup-pre-commit` commit by themselves; `wayfinder` pushes branches; `implement-spec` opens PRs. Use only with the owner's OK.
- `wizard/template.sh` writes `.env` and GitHub secrets when a human runs it.
