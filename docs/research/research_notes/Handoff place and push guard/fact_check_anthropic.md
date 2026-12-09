# Fact check against Anthropic's own pages (9 Dec 2026)

1. Fresh VM per cloud session, cloned from GitHub; idle VM pauses with files; a reclaimed VM is replaced by a fresh one. CONFIRMED (code.claude.com/docs/en/cloud-environments). "Unpushed work is lost" is not said in words; the docs say "push first if you have local commits".
2. The GitHub proxy "rejects branch deletions and pushes of anything other than a branch ... It doesn't limit which branches a push can update. To do that, use branch protection rules or rulesets on GitHub." CONFIRMED (cloud-environments).
3. `Bash(git push *)` does not stop `git -C . push origin main`; a deny or ask rule "isn't a security boundary around the program". CONFIRMED (permissions).
4. PreToolUse exit code 2 blocks; `onFailure: "block"` makes a failing hook block. CONFIRMED (hooks).
5. Progress file (claude-progress.txt) plus git commits, read at the start of each session. CONFIRMED (anthropic.com/engineering/effective-harnesses-for-long-running-agents, 26 Nov 2025), called "one possible set of solutions".
6. "save the plan to the repo, commit, and push so the cloud VM can clone it." CONFIRMED (claude-code-on-the-web, Tips). No page compares the repo with a temp folder.
7. Push advice: examples deny `Bash(git push *)` (permissions) or put it under "ask" (best-practices); auto mode blocks force pushes; best-practices names "the one branch it may push to" and says to protect main with a GitHub branch rule before an unattended cloud task (partly summary). No page gives a branch-only rule in so many words. PARTLY.
