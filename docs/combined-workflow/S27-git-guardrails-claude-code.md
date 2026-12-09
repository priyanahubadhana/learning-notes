# S27 · Hooks that block dangerous git commands

> **Matt's /git-guardrails-claude-code:** Set up Claude Code hooks to block dangerous git commands (push, reset --hard, clean, branch -D, etc.) before they execute. Use when user wants to prevent destructive git operations, add git safety hooks, or block git push/reset in Claude Code.  
> Skill file: [.claude/skills/git-guardrails-claude-code/SKILL.md](../../.claude/skills/git-guardrails-claude-code/SKILL.md)


## How our workflow fits here

- **Fit:** Before Claude installs an outside skill, it reads it, then keeps its own changed copy (fork) with the licence file.
- **Plain:** Taste a guest chef's recipe first, then write it into our own cookbook.

<sub>Note from ticket T5.</sub>

## Our workflow, word for word (V3) · 2 blocks


<sub>From V3: Design › 4. Visuals › How the AI picks a diagram › My visual principle</sub>

<a id="b11-0166"></a>

**Diagram skill: coleam00/excalidraw-diagram-skill (read 9 Dec 2026; safe to install).** Change three settings before use. Lines: use roughness 1 or 2 and Excalifont, not the skill's straight lines and code font. Paper: always draw on the default paper already chosen, warm cream by day and charcoal at night. Every app lets the user change the paper in Settings (for example dotted, lined, plain white, yellowish or dark), so drawings never pick their own paper. Colours: replace the skill's colour file with the final palette (Part 2).

<a id="b11-0167"></a>

**Our own copy of the skill.** Do not install the original and edit it in place. Learn from everything the skill offers now, then make our own copy of it (a fork) that holds all our changes: lines, paper, colours and the box style. Use our copy in Claude Code and in our own apps. Keep the original's licence file in the copy. Updates to the original never change our copy; we check them by hand and take only what we want.
