# Where to store handoff notes: OS temp folder, repo file, or external doc tool

Research date: 9 Dec 2026. Sources fetched the same day unless a publish date is given. Three sites could not be reached from this cloud session (freedesktop.org, support.microsoft.com, aihero.dev are outside its network allowlist). For those, search-result summaries or mirror copies were used, and each such case is marked.

## 1. What do the official Claude Code docs say about cloud session persistence?

### Takeaway
A cloud session runs on a fresh VM that starts from a fresh clone of the repo. An idle VM pauses with its files saved, but a paused VM can later be "reclaimed". When you reopen a reclaimed session you get a new VM: the conversation history comes back, but running work does not. The docs never say that files written outside git survive a reclaim. Anything that has to reach another session or another machine must be committed and pushed. Teleport also needs the branch to be pushed.

### Cited Findings
- "In Anthropic-hosted environments, each session gets a fresh virtual machine (VM) running Ubuntu 24.04 ... with your repository cloned" — [Configure cloud environments](https://code.claude.com/docs/en/cloud-environments)
- "Cloud sessions start from a fresh clone of your repository." — [Configure cloud environments](https://code.claude.com/docs/en/cloud-environments)
- "after a few minutes without activity, a session's VM pauses with its files saved, and a paused VM can later be reclaimed." — [Configure cloud environments](https://code.claude.com/docs/en/cloud-environments)
- "Cloud sessions stop after a period of inactivity and the session's VM is reclaimed." Reopening "provision[s] a fresh VM". **Restored:** "your conversation history, and tracking of MCP tasks". **Not restored:** shell commands, subagents and session-scoped scheduled tasks that were running or pending. — [Use Claude Code in the cloud, "Environment expired"](https://code.claude.com/docs/en/claude-code-on-the-web)
- Packages Claude installs mid-session "don't carry over to other sessions". Only what the environment setup script writes goes into the shared snapshot. That snapshot expires after about seven days. — [Configure cloud environments, "Environment caching"](https://code.claude.com/docs/en/cloud-environments)
- User files from the local PC are not in the cloud. The table marks the user `~/.claude/CLAUDE.md`, user skills, agents and commands, and user-scope MCP as "No", because they live "on your machine, not in the repo". — [Configure cloud environments](https://code.claude.com/docs/en/cloud-environments)
- "Auto memory is machine-local ... Files are not shared across machines or cloud environments." It is stored at `~/.claude/projects/<project>/memory/`. — [How Claude remembers your project](https://code.claude.com/docs/en/memory)
- Teleport pulls a cloud session into the terminal. It loads the conversation, and the branch is checked out only if "the branch from the cloud session must have been pushed to the remote". It also needs a clean local git state. Handoff is one-way: "you can't push an existing terminal session to the cloud." — [Use Claude Code in the cloud, Teleport](https://code.claude.com/docs/en/claude-code-on-the-web)
- `claude --cloud` "clones your current directory's GitHub remote at your current branch, not your local checkout, so push first if you have local commits". Also: "Commits that exist only on your machine and uncommitted changes aren't in the session." — [Use Claude Code in the cloud](https://code.claude.com/docs/en/claude-code-on-the-web)
- The docs advise putting a plan in the repo before going to the cloud: "save the plan to the repo, commit, and push so the cloud VM can clone it." — [Use Claude Code in the cloud](https://code.claude.com/docs/en/claude-code-on-the-web)
- The Changes card lists "pushed commits, but not changes made after the last push. ... ask Claude to commit and push." — [Use Claude Code in the cloud](https://code.claude.com/docs/en/claude-code-on-the-web)
- Checked in this session (9 Dec 2026): `TMPDIR=/tmp`, and `/tmp` sits on the VM's root disk (ext4 `/dev/vda`), not on a separate tmpfs. So a temp-folder handoff lives on the same VM disk that gets reclaimed. — local check in this session

### Inferences
- A handoff in `/tmp` of a cloud VM survives a pause, because the docs say files are saved. It is gone after a reclaim, because a fresh VM is built from a fresh clone plus the setup snapshot, and the "Restored" list names only conversation history and MCP task tracking. It is never visible to a different new cloud session, which gets its own VM, or to the local PC.
- A file that is committed but not pushed has the same weakness inside a cloud VM. Only a push to GitHub makes it durable.
- The next chat is often a *new* session (new VM), not a reopened one. For that case the temp folder fails every time, not only some of the time.

### Gaps
- The docs do not say outright "uncommitted or unpushed files are lost when the VM is reclaimed". That conclusion comes from "fresh VM" plus the restore list. The docs give no exact idle time before pause or before reclaim.
- The docs do not say whether a reclaimed and reopened session re-clones the session's pushed branch or the default branch.

## 2. How long do OS temp folders survive on Windows, macOS and Linux?

### Takeaway
On a local PC, the temp folder can last days or weeks, but nothing guarantees it. Linux with systemd removes files in `/tmp` after 10 days, and many setups clear `/tmp` at reboot. macOS clears `/tmp` at reboot, and its `$TMPDIR` cleaner removes files not accessed for 3 days. On Windows, `%TEMP%` stays until Storage Sense or Disk Cleanup removes it. Storage Sense is off by default.

### Cited Findings
- Linux (systemd): the upstream `tmp.conf` holds `q /tmp 1777 root root 10d` and `q /var/tmp 1777 root root 30d`, meaning items older than 10 days in `/tmp` and 30 days in `/var/tmp` are removed. — [systemd tmp.conf (mirror)](https://third-party-mirror.googlesource.com/systemd/+/refs/heads/master/tmpfiles.d/tmp.conf) (search summary; freedesktop.org was not reachable). Older CentOS 7 uses `v` with the same 10d/30d. — [cnblogs (CentOS 7)](https://cnblogs.com/outsrkem/p/11649528.html)
- A file is removed only when its atime, mtime and ctime are all past the age limit. An admin override in `/etc/tmpfiles.d/` takes precedence. — [Qiita](https://qiita.com/naga_kt/items/87900d6a0b5172c091ea) (community)
- macOS: the `dirhelper` daemon runs daily at 3:35 AM and removes files in the per-user temp area (`/var/folders/...`, which is `$TMPDIR`) that have not been accessed for 3 days. The default comes from `CLEAN_FILES_OLDER_THAN_DAYS` = 3. `/tmp` is cleared at reboot, `/var/tmp` is not. — [Apple Developer Forums thread 71382](https://developer.apple.com/forums/thread/71382); [dirhelper.c source](https://git.saurik.com/apple/system_cmds.git/blob/a8daac8f698fa38f1ca3aaa2a3ed6ac20e5128e2:/dirhelper.tproj/dirhelper.c) (community and old sources, via search summary)
- Windows: Storage Sense "works on your system drive only" and "is off by default". It can remove temporary files that apps are not using. — [Microsoft Support, Manage drive space with Storage Sense](https://support.microsoft.com/en-us/windows/manage-drive-space-with-storage-sense-654f6ada-7bfc-45e5-966b-e24aded96ad5) (search summary; the page itself was not reachable). Storage Sense runs only when you are signed in. — [Microsoft Q&A](https://learn.microsoft.com/en-us/answers/questions/5824808/temporary-files) (community answer)

### Inferences
- On a local PC, a temp handoff is fine for "close the chat, open a new one today". It is risky for "come back after a weekend" on macOS (3-day rule) or after a reboot on Linux and macOS.
- Temp is local to one machine. A handoff written on the PC cannot be read by a cloud session or on another device.

### Gaps
- I could not open Microsoft's own page to confirm the default age options for temp files in Storage Sense (the page was blocked). The 1/14/30/60-day options apply to the Recycle Bin and Downloads. I did not verify an age option for temp files.
- Whether `/tmp` is a tmpfs (wiped at every reboot) depends on the distro and version. I did not verify this per distro.

## 3. What does Matt Pocock's /handoff skill say, and why does it use temp?

### Takeaway
The skill says to save "to the temporary directory of the user's OS ... not the current workspace". Pocock does not explain the choice in the skill itself. A secondary write-up explains it as "a handoff is a document in transit, not an artifact you maintain". The same write-up says the temp location is the skill's most-reported problem.

### Cited Findings
- Full instruction from `skills/productivity/handoff/SKILL.md`: "Write a handoff document summarising the current conversation so a fresh agent can continue the work. Save to the temporary directory of the user's OS (`$TMPDIR`, else `/tmp`; `%TEMP%` on Windows) - not the current workspace." — [mattpocock/skills, handoff SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/productivity/handoff/SKILL.md) (raw file fetched 9 Dec 2026)
- Other rules in the same file:
  - Start the note with the date and time, and warn the reader that "every claim was true then but may have moved on: check any state (branches, PRs, issues) before acting on it."
  - Add a "suggested skills" section.
  - "Do not duplicate content already captured in other artifacts (specs, plans, ADRs, issues, commits, diffs). Reference them by path or URL instead."
  - Redact API keys, passwords and personal data.
  - The skill is user-invoked only (`disable-model-invocation: true`).

  — [same file](https://github.com/mattpocock/skills/blob/main/skills/productivity/handoff/SKILL.md)
- AI Hero's skill page describes temp as deliberate, with the handoff as "a document in transit, not an artifact you maintain", meant for moving work to a new harness, folder or colleague. It also says some environments clear temp between sessions (Codex is the reported case), that a reboot empties `/private/tmp`, and that the temp location is the most-reported problem. Its advice is to ask for the path and keep it. — [AI Hero, skills/handoff](https://aihero.dev/skills-handoff) (search summary only; the page could not be fetched)
- Several community forks change this. One example asks where to save the note and offers a config option. — [search results, e.g. alirezarezvani handoff](https://alirezarezvani.github.io/claude-skills/skills/productivity/handoff-session-handoff/)

### Inferences
- Why temp, in plain terms: it keeps throwaway notes out of git history and the working tree. It needs no commit. It cannot cause merge conflicts. It disappears on its own, so stale notes do not pile up. This fits one person handing off on the same machine.
- The skill's real protection against stale notes is the timestamp and the "check state before acting" warning, not the storage place. Its "reference, don't duplicate" rule keeps the note short whatever the place.
- The skill assumes the next agent runs on the same machine. A cloud VM breaks that assumption.

### Gaps
- I found no direct quote from Pocock (post, video or commit message) that explains the temp choice. The rationale above is AI Hero's, and I saw it only through a search summary.

## 4. What do other practitioners and Anthropic recommend for agent memory and handoff?

### Takeaway
Anthropic's own long-running-agent pattern keeps progress in the repo: a `claude-progress.txt` file, git commits with clear messages, and a feature-list file. Each new session reads them on startup. The context-engineering post endorses "structured note-taking" (for example NOTES.md). Community handoff tools are split. Many gitignore HANDOFF.md as transient, and some commit it.

### Cited Findings
- "Effective harnesses for long-running agents" (Anthropic Engineering, 26 Nov 2025):
  - An initializer agent creates "a claude-progress.txt file that keeps a log of what agents have done".
  - Each coding agent should "commit its progress to git with descriptive commit messages" and write progress summaries into that file.
  - The key problem is "finding a way for agents to quickly understand the state of work when starting with a fresh context window". Each new session reads the progress file, the git log and the feature list, then runs a basic end-to-end check before new work.

  — [Anthropic Engineering](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- The same post says git let the model "revert bad code changes and recover working states". — [Anthropic Engineering](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- "Effective context engineering for AI agents" (29 Sep 2025): "Structured note-taking, or agentic memory, is a technique where the agent regularly writes notes" that are kept outside the context window and pulled back in later. Example given: "your custom agent maintaining a NOTES.md file". Also mentions the memory tool in beta. — [Anthropic Engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- Official Claude Code memory:
  - CLAUDE.md (committed) is for instructions.
  - `CLAUDE.local.md` is for private per-project notes ("add to `.gitignore`"). A gitignored file exists only in the worktree where it was created.
  - Auto memory is machine-local and not shared with cloud environments.

  — [How Claude remembers your project](https://code.claude.com/docs/en/memory)
- Community practice:
  - Some handoff skills treat HANDOFF.md as transient and gitignore it, because "it gets rewritten every session; committing it would only churn the log".
  - Others write `.claude/session-handoff.md` and commit it.
  - Against staleness: "replace, don't append", or move old notes into a timestamped `.handoffs/` folder.

  — community results via search: [anthropics/claude-code issue 11455](https://github.com/anthropics/claude-code/issues/11455), [claude-code-playbook handoff](https://ao92265.github.io/claude-code-playbook/skills/handoff/SKILL/), [claude-project-discipline handoffs](https://robtaylor.github.io/claude-project-discipline/handoffs.html), [dev.to](https://dev.to/devforgedev/the-one-file-that-makes-claude-code-sessions-actually-persistent-48n2)
- A Nov 2025 feature request (issue 11455) proposed a SessionEnd hook that writes the handoff, a SessionStart hook that reads it, automatic archiving, and gitignore by default. It is a request, not a shipped feature. — [GitHub issue 11455](https://github.com/anthropics/claude-code/issues/11455)

### Inferences
- Anthropic's own recipe for agents that span sessions or machines puts the progress note in the repo and commits it. That matches policy C. Its fixes for staleness are "one file, rewritten" plus the git log, which matches this project's docs/STATE.md rule ("Rewritten in place, never appended").
- This repo already uses the repo-file pattern: docs/STATE.md, docs/HANDOFF.md, and docs/plans/handoff-*.md files dated 26 and 27 Nov 2026. docs/CONTINUITY.md has the next session read "HANDOFF + INDEX + PENDING + git log".

### Gaps
- I found no study or measurement that compares the failure rates of the three storage places.

## 5. The three places and policies A, B and C compared (downsides of repo files included)

### Takeaway
Temp is clean but machine-local and short-lived, and it does not work in cloud sessions. A pushed repo file is the only place that both a cloud session and the PC are sure to reach. Its costs are clutter, stale notes, merge conflicts and private data in git history, and rules can keep each of these small. External doc tools (Notion, Claude Docs) reach every device, but they add a login and a connector, and they split the truth away from git. In this project they also conflict with a written rule. Policy C fits best for a cloud-plus-PC owner. Policy B is the runner-up but adds a branch that can go wrong.

### Cited Findings
- Repo file, against: the commit cost is "churn the log". Stale notes are a known problem and are handled by overwrite or archive. — [claude-project-discipline handoffs](https://robtaylor.github.io/claude-project-discipline/handoffs.html), [issue 11455](https://github.com/anthropics/claude-code/issues/11455) (community)
- Repo file, against: secrets or personal data in a committed note stay in git history. Pocock's skill includes a redaction rule for this reason, even for temp. — [handoff SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/productivity/handoff/SKILL.md)
- Repo file, for: only pushed work reaches the cloud ("push first if you have local commits"), and teleport needs the pushed branch. — [Use Claude Code in the cloud](https://code.claude.com/docs/en/claude-code-on-the-web)
- Temp, against in the cloud: a fresh VM on every new session, and machine-local files are not shared with cloud environments. — [cloud-environments](https://code.claude.com/docs/en/cloud-environments), [memory](https://code.claude.com/docs/en/memory)
- External tool, against in this project: the project's CLAUDE.md says "No Claude artifacts for the owner's reading; the site renders the repo". — /home/user/learning-notes/CLAUDE.md. Connectors reach cloud sessions only when they are enabled for the account. The docs mark user-scope MCP servers as not available in the cloud. — [cloud-environments](https://code.claude.com/docs/en/cloud-environments)

### Inferences
**Pros and cons of each place**

| Place | For | Against |
|---|---|---|
| 1. OS temp folder | No git noise. No merge conflicts. Cleans itself up. Private data never enters history. One step, no push. | Cloud: gone after a reclaim, and never seen by a new session. PC: lost after a reboot (Linux, macOS `/tmp`), after 3 days unread (macOS `$TMPDIR`) or after 10 days (Linux systemd). The path is easy to lose, since the file lives outside the project. It cannot be read on another device. |
| 2. Committed and pushed repo file | Reaches every session, cloud or PC, and works with teleport. Matches Anthropic's progress-file pattern and this repo's STATE.md. The history shows what was handed over. | Commits add noise. Old notes go stale if not rewritten in place. Two sessions writing the same file cause merge conflicts. Private data stays in history. It fails silently if the push is forgotten (hence a push guard). |
| 3. External doc tool (Notion, Claude Docs) | Reaches every device. Readable on the iPad. No git noise. | Needs a login and connector in every session, and they may be missing in a cloud environment. A second source of truth away from git. Against this project's "the site renders the repo" rule. An outside service. Its own risk of stale notes. |

**The three policies**
- **A (temp everywhere):** fails in every cloud session that hands off to a new session. Fine only for a PC-only owner. Not suitable here.
- **B (temp on the PC, repo file in the cloud):** keeps PC history clean. But the agent must correctly detect where it runs (for example with `CLAUDE_CODE_REMOTE` or a similar signal, not verified here). A PC handoff cannot be picked up by a later cloud session. The owner gets two places to look. A wrong detection loses the note silently.
- **C (repo file everywhere):** one place and one rule. Works across PC to cloud, cloud to PC (teleport) and cloud to cloud. To limit the downsides:
  - One fixed file, rewritten in place (as with STATE.md), or dated files in one folder with old ones archived.
  - A timestamp plus Pocock's "check state before acting" warning.
  - "Reference, don't duplicate."
  - A redaction rule.
  - A push check before the session ends (the "push guard").
  - Short commits.

  The case against C: commit noise, and a stale or wrong note in history if it is not rewritten.

### Gaps
- I did not verify which environment variable reliably tells an agent it is running in a cloud session. Policy B depends on that.
- I did not test whether Notion or Claude Docs connectors are reliably available in this project's cloud sessions.
