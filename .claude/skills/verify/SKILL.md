---
name: verify
description: Drive the Learning Notes app (Obsidian-hybrid sandbox; web UI, React + Vite) like a user and keep screenshots as proof. Use after building or fixing a feature, before saying "done", or when asked to verify, check or prove a screen works (palette, side panel, boards, graph, plugins).
---

# Verify the Learning Notes app

Made with /create-verification-skill on 10 Dec 2026 (sandbox). Proven once end to end: doctor, palette→graph, board journeys all PASS (evidence under `.scratch-out/verify/`).

## Launch
- Dev server, plain http, no build (fast): `E2E=1 npx vite --port 5299 --strictPort` from the repo root. Ready when `curl -s -o /dev/null -w "%{http_code}" http://localhost:5299/` prints 200 (about 5–20 s).
- Built app (slower, closest to live): `E2E=1 npm run build && E2E=1 npx vite preview --port 5299 --strictPort`. Do not rebuild `dist/` while another run (the Playwright webServer) is serving it.
- Without `E2E=1` the server is **https** with a self-signed certificate.
- A fresh profile: with the live switch set (new shell) it opens on "No notebooks yet"; the sample notebook (18 pages, 4 links) appears in some flows (graph tests saw it). Every run gets a new browser profile: data does not carry over. To see data, make it in the journey or use an e2e spec.
- The live app runs with the new shell ON. On localhost every switch is OFF, so the script opens `/?flags=<live set>` (see `LIVE_FLAGS` in the script). Theme: Graphite (`VERIFY_THEME=day|night|sepia|graphite`).

## Doctor (run first, read-only)
`VERIFY_URL=http://localhost:5299 node .claude/skills/verify/scripts/verify.mjs doctor`
Prints the build (version.json, or "dev server"), whether the new shell and the palette button are up, the theme and page errors; exit 1 if not worth driving.

## Drive
- `… verify.mjs journey palette-graph`: Ctrl+P → type "graph" → Enter → `#/graph` with the canvas drawn.
- `… verify.mjs journey board`: ribbon "New board" → press `r` and drag a rectangle → reload → the scene in IndexedDB (`learning-notes` › `boards`) still has the element.
- `… verify.mjs shot '#/settings' settings`: a screenshot of any route. Extra state before load (e.g. the side panel open): `VERIFY_LS='{"learning-notes:sidePanel":"{\"open\":true,\"tab\":null}"}'`.
- Ports: each worktree/session picks its own free port; check `ss -ltn` first. Stop servers you started when done.
- For journeys with typed note links (Backlinks, status bar), drive the existing specs: `PW_PORT=<free> npx playwright test e2e/sidePanel.spec.ts e2e/statusBar.spec.ts --project=chromium --global-timeout=1200000` (they build first: ~2 min).
- Stable handles: roles and names (`dialog "Command palette"`, `option "Open graph view"`, `button "New board"`, `button "Side panel"`), `.sh-frame` (new shell), routes `#/graph`, `#/board/<id>`, `#/settings/...`.

## Evidence
Each run writes `.scratch-out/verify/<time>-<command>/` with numbered PNGs and `log.txt` (PASS/FAIL lines, page errors). Proof = the action and the resulting state (e.g. drawn → reloaded → stored), on the real user path (keyboard, buttons), never by setting state directly.

## Cleanup
Stop only the server you started (its task id, or `kill <pid>` of the vite you launched). Never `pkill node`. Keep `.scratch-out/verify/`.

## Known noise
- Excalidraw logs "Permissions policy violation: unload is not allowed" four times per board; harmless, comes from the app's permissions policy.
- On a 2-core machine with other jobs, browsers can crash ("Target crashed"); re-run once before calling it a bug.

Feature map: [features/README.md](features/README.md). Keep it honest with /maintain-verification-skill.
