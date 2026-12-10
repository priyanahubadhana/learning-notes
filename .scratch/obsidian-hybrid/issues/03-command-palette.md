# 03: Command palette (Ctrl/Cmd+P)

**What to build:** a palette dialog listing the commands of every plugin that is on, filtered as you type, Enter runs, Escape closes; opened by Ctrl/Cmd+P and by a top-bar button. Adds core commands: "Open settings", "Toggle side panel" (no-op until 04), "Switch theme".

**Blocked by:** 02

**Status:** ready-for-agent

- [ ] Unit test for the filter (words in any order, case-insensitive)
- [ ] Browser test: Ctrl+P, type, Enter runs the command; Escape closes and returns focus
- [ ] Off plugin's commands do not appear
