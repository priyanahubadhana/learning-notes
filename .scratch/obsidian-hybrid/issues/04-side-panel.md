# 04: Right side panel with Backlinks, Outgoing links and Outline

**What to build:** a right side panel in the shell (toggle by top-bar button and command) showing tabs for the panel views of plugins that are on; three plugins: Backlinks (uses the existing backlinks service), Outgoing links (links table, fromPageId), Outline (headings of the open page). Clicking an item opens that page or heading.

**Blocked by:** 02

**Status:** ready-for-agent

- [ ] Unit tests for outgoing links and outline data
- [ ] Browser test: page A links to B; on B the Backlinks tab lists A; click opens A
- [ ] Panel open/closed is remembered; 44 px targets; works by keyboard
