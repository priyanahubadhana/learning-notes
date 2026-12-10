# 07: Excalidraw board plugin

**What to build:** the Excalidraw plugin: command and ribbon button "New board", a boards list, a board route #/board/<id> that lazy-loads @excalidraw/excalidraw and saves the scene in a new boards table (database upgrade step); title editable.

**Blocked by:** 02

**Status:** ready-for-agent

- [ ] Unit tests for the board service (create, save, list, rename)
- [ ] Browser test: new board, draw a rectangle, reload, it is still there
- [ ] Main bundle grows by less than 20 KB (Excalidraw only in its own chunk)
- [ ] Licence noted in docs/LICENCES (MIT)
