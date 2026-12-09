# Git push guardrails for AI coding agents (Claude Code): block all vs partial guard vs no guard

Research date: 9 Dec 2026. Official Claude Code docs were fetched live on that date from code.claude.com (pages carry no visible date, so treat them as "current as of 9 Dec 2026"). GitHub docs were read from the github/docs source repo (main branch, 9 Dec 2026) because docs.github.com was not reachable from this session. Matt Pocock's skill was read from raw.githubusercontent.com (main branch, 9 Dec 2026); its last-commit date could not be retrieved.

## 1. What Matt Pocock's git-guardrails-claude-code skill does, blocks, and why

### Takeaway
It is a ~20-line bash PreToolUse hook on the Bash tool that greps the command text for a fixed list of patterns (including any `git push`) and exits 2 with a "BLOCKED" message. It gives no reasoning beyond "dangerous/destructive"; tested locally, it is easy to bypass by accident (`git -C . push`) and also blocks harmless commands (a commit message that mentions "git push").

### Cited Findings
- The skill's description: "Set up Claude Code hooks to block dangerous git commands (push, reset --hard, clean, branch -D, etc.) before they execute. Use when user wants to prevent destructive git operations, add git safety hooks, or block git push/reset." — [SKILL.md, mattpocock/skills](https://raw.githubusercontent.com/mattpocock/skills/main/skills/misc/git-guardrails-claude-code/SKILL.md)
- Blocked list, as stated: `git push` (all variants including `--force`), `git reset --hard`, `git clean -f` / `git clean -fd`, `git branch -D`, `git checkout .` / `git restore .`. "When blocked, Claude sees a message telling it that it does not have authority to access these commands." — [SKILL.md](https://raw.githubusercontent.com/mattpocock/skills/main/skills/misc/git-guardrails-claude-code/SKILL.md)
- Install: the skill asks whether to install for this project (`.claude/settings.json`, script in `.claude/hooks/`) or all projects (`~/.claude/settings.json`, script in `~/.claude/hooks/`); registers a `PreToolUse` hook with `"matcher": "Bash"`; then asks whether to add or remove patterns; the self-test expects exit code 2 and a BLOCKED message on stderr. — [SKILL.md](https://raw.githubusercontent.com/mattpocock/skills/main/skills/misc/git-guardrails-claude-code/SKILL.md)
- Mechanism: the script reads the hook JSON, extracts `.tool_input.command` with `jq`, and loops over the patterns `"git push"`, `"git reset --hard"`, `"git clean -fd"`, `"git clean -f"`, `"git branch -D"`, `"git checkout \."`, `"git restore \."`, `"push --force"`, `"reset --hard"` with `grep -qE`. On a match it prints "BLOCKED: '<cmd>' matches dangerous pattern '<p>'. The user has prevented you from doing this." to stderr and runs `exit 2`; otherwise `exit 0`. — [block-dangerous-git.sh](https://raw.githubusercontent.com/mattpocock/skills/main/skills/misc/git-guardrails-claude-code/scripts/block-dangerous-git.sh)
- Third-party registries describe it the same way, and one notes it "is not a security audit". — [HackerNoon skills listing](https://hackernoon.com/skills/mattpocock-git-guardrails-claude-code); [skills.sh](https://skills.sh/mattpocock/skills/git-guardrails-claude-code)
- **Own test (9 Dec 2026, running the real script with jq present):**
  - Blocked (exit 2): `git push origin main`, `git push -f origin claude/x`, `git branch -D x`, and `git commit -m "docs: explain git push"`. The last one is a false positive: the phrase only appears inside a commit message.
  - Allowed (exit 0, so bypassed): `git -C . push origin main`, `git -c x=y push origin HEAD:main`, `bash -c "git  push"` (two spaces), `git rebase -i HEAD~3`, `git reset --soft HEAD~5`, `git update-ref -d refs/heads/main`.
  - Source: [block-dangerous-git.sh](https://raw.githubusercontent.com/mattpocock/skills/main/skills/misc/git-guardrails-claude-code/scripts/block-dangerous-git.sh), run locally.

### Inferences
- "Block all git push" in this skill really means "block command text that contains the literal substring `git push`". It is a safety net against the agent's usual phrasing, not a boundary.
- The skill does not block history rewriting in general (rebase, soft reset plus recommit, `update-ref`, `filter-branch`). It only covers `reset --hard` and force-push text.
- If `jq` is missing, `COMMAND` would be empty and the script would `exit 0`, so it would fail open. This is reasoned from the script; I did not test it without jq.
- Because the skill blocks every push, the human must push by hand. That only makes sense where a human is at the keyboard with credentials, which means a local PC.

### Gaps
- No stated rationale (blog post, video, README) from Matt Pocock was found beyond the one-line description. Any "why" beyond "destructive" would be inference.
- The skill's last-modified date could not be retrieved (GitHub API access to that repo was not enabled in this session).

## 2. How Claude Code hooks and permission deny rules work, and their limits

### Takeaway
Hooks (exit 2 or `permissionDecision: "deny"`) and deny rules such as `Bash(git push *)` both match the command *text*. Anthropic's own docs say a Bash deny rule "isn't a security boundary around the program" and name `git -C . push` as a form `Bash(git push *)` does not stop. Deny rules do hold in every permission mode, including bypass and auto, and a hook cannot override them.

### Cited Findings
- Anthropic's own enforcement table: deterministic enforcement is "Hooks", "Deny rules, the sandbox in strict mode, managed settings", and the final say is "Branch protection, a person who approves the merge". — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- "`deny` rules hold in every permission mode, including auto and `bypassPermissions`". The docs' example config uses `"ask": ["Bash(git push *)"]`, which means the agent asks before pushing; it does not deny. — [Best practices](https://code.claude.com/docs/en/best-practices)
- Known gap, quoted from the docs table: `Bash(git push *)` "Stops `git push origin main`" but "Doesn't stop `git -C . push origin main`, `git -c push.default=current push origin main`". Likewise `Bash(rm *)` doesn't stop `/bin/rm` or `bash -c 'rm ...'`. "A deny or ask rule covers the invocation Claude usually produces and isn't a security boundary around the program." — [Permissions](https://code.claude.com/docs/en/permissions)
- Compound commands: "Deny and ask rules apply when any subcommand matches them, including a command nested inside a subshell, a command substitution, or a control-flow body." A deny rule also matches past any leading environment-variable assignment. — [Permissions](https://code.claude.com/docs/en/permissions)
- The docs warn that "Bash permission patterns that try to constrain command arguments are fragile" (options before args, variables, and so on). They recommend PreToolUse hooks for full command-text inspection and the sandbox for enforcement that doesn't depend on command text. — [Permissions](https://code.claude.com/docs/en/permissions)
- "PreToolUse hook decisions don't bypass permission rules … a matching deny rule blocks the call … even when the hook returned `"allow"`." — [Permissions](https://code.claude.com/docs/en/permissions)
- For a PreToolUse hook, exit code 2 is a blocking error. The documented example hooks return JSON `permissionDecision: "deny"` and deny when they cannot read their input. For real enforcement, use a `command`/`http`/`mcp_tool` hook (not a prompt or agent hook), and add `onFailure: "block"` so that an action is stopped when the hook itself crashes or times out. — [Hooks](https://code.claude.com/docs/en/hooks); [Best practices](https://code.claude.com/docs/en/best-practices)
- A CLAUDE.md line or a sentence like "don't push until I've reviewed" is treated by auto mode's classifier as a block signal, but "the sentence can get lost when the conversation compacts, so anything that matters belongs in a deny rule." — [Best practices](https://code.claude.com/docs/en/best-practices)
- Auto mode's classifier blocks "force pushes over other people's work" by default. — [Best practices](https://code.claude.com/docs/en/best-practices)
- Practitioner reports (anecdotal, DEV Community, 2025–2026):
  - Regex hooks were evaded with `git -C <path> commit`. — [DEV: my AI assistant bypassed my git commit blocker](https://dev.to/anand_rathnas_d5b608cc3de/my-ai-assistant-bypassed-my-git-commit-blocker-2j4e)
  - `git push origin HEAD:main` and `+refs/heads/main` are the same operation as a force-push or push to main in different syntax. — [DEV: git-safe](https://dev.to/boucle2026/git-safe-stop-claude-code-from-force-pushing-your-branch-115f)
  - An agent attempted a force-push to main despite a CLAUDE.md ban. — [DEV: how I stopped Claude Code from force-pushing to main](https://dev.to/george_belsky/how-i-stopped-claude-code-from-force-pushing-to-main-22f1)

### Inferences
- A partial guard (allow `claude/*`, block main and force) is harder to write correctly as a text match than "block any push". It has to parse the refspecs (`HEAD:main`, `+branch`, `--force-with-lease`, `--mirror`, `--all`, `--delete`, `:branch`) and the implicit upstream (a bare `git push` while on main). A regex version will have holes. Any client-side guard should be backed by the server (point 3).
- Both client approaches stop the agent's normal mistakes. Neither stops an agent that is actively routing around the rule. For the attempts that matter, the server is the real boundary.

### Gaps
- No official numbers on how often agents bypass hooks by accident. The evidence is anecdotal blog posts.

## 3. Server-side protection: GitHub branch protection and rulesets

### Takeaway
A GitHub ruleset or branch protection rule on `main` (block force pushes, restrict deletions, require a pull request or restrict updates) is enforced by GitHub whatever command the client types. Admins bypass classic branch protection by default unless "Do not allow bypassing" is set. Anthropic's docs explicitly hand "which branches can a session push to" over to these GitHub rules.

### Cited Findings
- Rulesets are "available in public repositories with GitHub Free … and in public and private repositories with GitHub Pro, Team, and Enterprise Cloud". — [GitHub docs source: gated-features/repo-rules](https://raw.githubusercontent.com/github/docs/main/data/reusables/gated-features/repo-rules.md)
- Ruleset rules:
  - "Restrict updates: only users with bypass permissions can push to branches … matching the pattern."
  - "Restrict deletions … selected by default."
  - "Block force pushes … enabled by default."
  - "Restrict creations" limits who can create branches matching a pattern.
  - Source: [Available rules for rulesets](https://raw.githubusercontent.com/github/docs/main/content/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets.md)
- Layering: "Rulesets and branch protection rules … work alongside each other, and all applicable rules are enforced"; "the most restrictive version of the rule applies". Bypass can be granted to roles (for example repository admin), teams or apps. — [About rulesets](https://raw.githubusercontent.com/github/docs/main/content/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets.md)
- Classic branch protection: "By default, each branch protection rule disables force pushes to the matching branches and prevents the matching branches from being deleted." Also: "By default, the restrictions … don't apply to people with admin permissions", unless "Do not allow bypassing the above settings" is enabled. "Actors may only be added to bypass lists when the repository belongs to an organization." — [About protected branches](https://raw.githubusercontent.com/github/docs/main/content/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches.md)
- Anthropic, on cloud sessions: "GitHub decides which branches a session can update by applying your repository's branch protection rules and rulesets to the GitHub access you connected. A rule that access can bypass doesn't block a session's push." — [Claude Code security](https://code.claude.com/docs/en/security)
- Anthropic, on unattended work: "Before you leave a cloud scheduled task running, protect `main` with a GitHub branch rule the task can't bypass." — [Best practices](https://code.claude.com/docs/en/best-practices)

### Inferences
- On a personal repo, the owner is the admin. The cloud session pushes with the owner's connected GitHub access, so a classic rule that admins can bypass does **not** stop the agent. The rule must have "Do not allow bypassing" turned on, or be a ruleset with an empty bypass list. The cost is that the owner also has to go through a PR to change main (or temporarily turn the rule off).
- A private repo on GitHub Free cannot use rulesets per the gated-features text. Classic branch protection on private Free repos is not covered by the text retrieved, so it has to be checked.
- Server rules cover what client hooks miss (`git -C`, `bash -c`, refspec tricks). Client hooks cover what server rules can't see (local `reset --hard`, `clean -f`, `checkout .` that destroy uncommitted work, and pushes to unprotected branches). The two complement each other; neither replaces the other.

### Gaps
- Could not confirm from the docs whether classic branch protection is available on private repos under GitHub Free in Dec 2026 (docs.github.com was blocked; the relevant reusable was not fetched).

## 4. How Claude Code cloud (web) sessions handle git, and what is lost when the container ends

### Takeaway
Cloud sessions push through an Anthropic GitHub proxy. The proxy blocks branch deletions and tag pushes but, per Anthropic's docs, "doesn't limit which branches a push can update". The `claude/` branch prefix is a convention, not an enforced limit. An idle session's VM is reclaimed; conversation history is restored on reopen, and the docs list only background work as not restored. Pushing is the only documented durable hand-off for code.

### Cited Findings
- "All GitHub operations go through a dedicated proxy that keeps your real GitHub credentials outside the session's VM … the git client inside the VM uses a scoped credential, which the proxy verifies and swaps for your actual GitHub token." — [Cloud environments: GitHub proxy](https://code.claude.com/docs/en/cloud-environments)
- "**Push restrictions**: the proxy rejects branch deletions and pushes of anything other than a branch, such as a tag. It doesn't limit which branches a push can update. To do that, use branch protection rules or rulesets on GitHub." — [Cloud environments](https://code.claude.com/docs/en/cloud-environments)
- Scheduled tasks: "Claude pushes its work to a branch prefixed with `claude/` unless your prompt directs it to push to another branch. To control which branches a run can push to, use branch protection rules or rulesets on GitHub." — [Routines](https://code.claude.com/docs/en/routines)
- "Cloud sessions stop after a period of inactivity and the session's VM is reclaimed." On reopen a fresh VM is provisioned. Restored: "your conversation history" and MCP task tracking. Not restored: running shell commands, subagents and session-scoped scheduled tasks. — [Claude Code on the web: Environment expired](https://code.claude.com/docs/en/claude-code-on-the-web)
- The diff view only shows pushed commits ("Changes pushed: the list has pushed commits, but not changes made after the last push … ask Claude to commit and push"). Teleport to a terminal requires that "the branch from the cloud session must have been pushed to the remote." — [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web)
- A non-GitHub repo sent as a bundle "can't push results back to that remote". — [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web)
- Deny rules from MDM or local managed settings files don't apply in cloud sessions ("the session runs on an Anthropic-managed VM"). Server-managed settings and the repo's committed `.claude/settings.json` do apply. — [Cloud environments](https://code.claude.com/docs/en/cloud-environments)

### Inferences
- The docs do not explicitly say that unpushed commits or files in a reclaimed VM are lost. But a "fresh VM" is provisioned, and the restored list covers only the conversation and MCP tasks. The safe reading is that **unpushed work can be lost when a cloud VM is reclaimed**. Pushing is also the only route for teleport, the diff view and a human to get the work.
- So a "block all push" guard committed into the repo's `.claude/settings.json` (where cloud sessions read it) would trap the work inside a VM that can be reclaimed. In a cloud session, nobody can "push manually" from inside the VM. The only way around it is to teleport, which itself needs a pushed branch.

### Gaps
- No official inactivity timeout value was found in the fetched pages.
- No explicit official statement that working-tree files are unrecoverable after expiry.

## 5. Best practice recommendations (Anthropic and practitioners)

### Takeaway
Anthropic recommends layered control:
- an `ask` rule on `git push` for interactive local work;
- deny rules and hooks for things that must never happen;
- a sandbox or container for autonomy;
- "the one branch it may push to";
- a GitHub branch rule the agent can't bypass on main;
- a human approving the merge.

It does not recommend blocking all pushes.

### Cited Findings
- The five questions before leaving a task unattended include "What's it allowed to touch? Permission rules, `dontAsk`, the sandbox, a worktree, the one branch it may push to" and "Where does the result go, and who signs off? A PR … and then a person approving the merge". — [Best practices](https://code.claude.com/docs/en/best-practices)
- Example settings: `"ask": ["Bash(git push *)"]`. — [Best practices](https://code.claude.com/docs/en/best-practices)
- `bypassPermissions` "only makes sense in a disposable container". — [Best practices](https://code.claude.com/docs/en/best-practices)
- The sandbox gives "filesystem and network enforcement that doesn't depend on the command text". Content-scoped ask rules like `Bash(git push *)` "still force a prompt even for sandboxed commands". — [Permissions](https://code.claude.com/docs/en/permissions); [Sandboxing](https://code.claude.com/docs/en/sandboxing)
- Committed `.claude/settings.json` deny rules "apply right away" for everyone; hooks start after workspace trust. — [Best practices](https://code.claude.com/docs/en/best-practices)
- Practitioners converge on blocking force-push and push-to-main and suggesting `--force-with-lease`, often backed by server protection. — [cc-safe-setup: prevent force push](https://yurukusa.github.io/cc-safe-setup/prevent-force-push.html); [DEV: git-safe](https://dev.to/boucle2026/git-safe-stop-claude-code-from-force-pushing-your-branch-115f)

### Inferences
- The official pattern is closest to policy (2), the partial guard, plus server protection, with "ask" rather than "deny" on push for local interactive work.

### Gaps
- No Anthropic statement found that endorses or rejects Matt Pocock's skill specifically.

## 6. Trade-offs, and how they apply to options A, B, C

### Takeaway
- **A (block all pushes everywhere)** is safe locally but breaks cloud sessions: work stays inside a VM that can be reclaimed, and teleport, the diff view and PRs need a push.
- **B (block all locally, partial guard in the cloud)** fits the evidence best, if main is protected on GitHub with no bypass.
- **C (partial guard everywhere)** is fine if the owner is happy for the local agent to push its own branch, though "ask" on local push is the documented middle ground.
- **No guard** relies on the model and auto mode's classifier alone. Anthropic says that is not enforcement.

### Cited Findings (basis)
- Proxy doesn't limit branches; GitHub rules do. — [Cloud environments](https://code.claude.com/docs/en/cloud-environments)
- Admin bypass is the default on classic branch protection. — [About protected branches](https://raw.githubusercontent.com/github/docs/main/content/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches.md)
- Text rules miss `git -C . push`. — [Permissions](https://code.claude.com/docs/en/permissions)
- Teleport and the diff view need pushed work; the VM is reclaimed when idle. — [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web)

### Inferences (pros and cons)

**Policy (1), block all push (Matt Pocock)**
- Pros:
  - Simplest rule.
  - Nothing leaves the machine without a human.
  - Stops accidental pushes to main or to a shared branch in the agent's usual phrasing.
- Cons:
  - Text-match only: `git -C . push` gets through (tested).
  - False positives on any command that merely mentions "git push".
  - Does not cover rebase or `update-ref`.
  - Every hand-off needs a human step.
  - In a cloud VM, it traps the work.

**Policy (2), partial guard (own `claude/*` branch OK; no force, no main, no history rewrite)**
- Pros:
  - The work reaches GitHub, so it survives the VM and can be reviewed as a PR.
  - Matches Anthropic's "one branch it may push to" and PR sign-off pattern.
  - Damage is limited to a throwaway branch.
- Cons:
  - Harder to write correctly: refspec forms, a bare push on main, `--force-with-lease`, `+ref`.
  - A client-only version has holes, so it needs a GitHub ruleset as the real boundary.
  - The agent's branch can still carry bad or secret content to GitHub (pushed but not merged).

**Policy (3), no guard**
- Pros: zero friction.
- Cons:
  - Relies on the model, CLAUDE.md and auto mode's classifier, which Anthropic says are not deterministic.
  - Practitioner reports of force-pushes to main.
  - On a personal repo where the agent has the owner's admin access, nothing stops a push to main unless the GitHub rule has no bypass.

**Applied to A, B and C**
- **A, block everywhere:**
  - Locally it is workable: the owner pushes.
  - In the cloud the work is stuck, because the owner can't push from inside the VM and teleport needs a pushed branch. The work is lost if the VM is reclaimed.
  - If the hook sits in the committed `.claude/settings.json`, it applies to cloud sessions too.
  - A is the weakest choice for a cloud-first or iPad workflow.
- **B, block locally, partial guard in the cloud:**
  - Matches each environment's risk. Locally the owner is present, has credentials and has other uncommitted repos; the cloud VM is disposable and pushing is the hand-off.
  - Needs scope separation: put the block-all hook in `~/.claude/settings.json` on the PC (user scope, not committed), and the partial guard in the repo's `.claude/settings.json` (read by cloud sessions).
  - Caveat: the PC's user-scope settings and the committed project settings merge, so the stricter local hook wins locally. That is intended.
  - Plus: a GitHub ruleset on main with no bypass.
- **C, partial guard everywhere:**
  - Consistent, with one rule set to maintain.
  - Locally the agent can push `claude/*` branches without a human. That is acceptable if main is protected server-side.
  - A milder local variant is `ask` on `git push` (Anthropic's documented example) instead of a deny.
- **In every option**, the boundary that actually holds is the GitHub ruleset or branch protection on main, with bypass disabled for the account the agent uses. Client hooks are a seatbelt against the agent's usual phrasing.

### Gaps
- No measured data on how often agents misuse push in practice; the evidence is anecdotal.
