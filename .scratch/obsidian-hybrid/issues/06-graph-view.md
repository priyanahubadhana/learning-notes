# 06: Graph view plugin

**What to build:** a Graph view at #/graph (ribbon button + command "Open graph view"): pages as dots, note links as lines, simple force layout on a canvas, the current page marked, click a dot opens the page; trashed pages left out. Lazy-loaded.

**Blocked by:** 02

**Status:** ready-for-agent

- [ ] Unit test for the graph data builder
- [ ] Browser test: two linked pages show 2 dots and 1 line; clicking a dot opens it
- [ ] 300 pages lay out in under 1 s on the test machine (measured)
