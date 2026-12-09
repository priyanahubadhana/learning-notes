# S27 · Hooks that block dangerous git commands

> **Matt's /git-guardrails-claude-code:** Set up Claude Code hooks to block dangerous git commands (push, reset --hard, clean, branch -D, etc.) before they execute. Use when user wants to prevent destructive git operations, add git safety hooks, or block git push/reset in Claude Code.  
> Skill file: [.claude/skills/git-guardrails-claude-code/SKILL.md](../../.claude/skills/git-guardrails-claude-code/SKILL.md)


## How our workflow fits here

- **Fit:** No V3 block has S27 as its main place; reading and forking outside skills ([11-0166](S26-writing-for-agents.md#b11-0166)..[11-0167](S26-writing-for-agents.md#b11-0167)) is in S26. /git-guardrails-claude-code adds a hook that blocks git push, reset --hard, clean -f and branch -D for Claude. V3 would use it only with push allowed, because V3 commits after each passed ticket ([01-0046](S09-implement.md#b01-0046)) and our rules push each step.
- **Plain:** A lock on the dangerous git buttons; it stays in the drawer, because our rules need Claude to save and send work after each step.
- **Clash:** CLAUDE.md says "small commits pushed after each step" / Matt's /git-guardrails-claude-code blocks "`git push` (all variants including `--force`)" (git-guardrails-claude-code/SKILL.md) → the combined workflow follows our rule; owner decides.

<sub>Note from ticket T5.</sub>

## Our workflow, word for word (V3) · 0 blocks

_No V3 block has this as its main place._
