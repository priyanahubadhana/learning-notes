# The real app (main @ 1436411, read only), checked 10 Dec 2026 night

| Check                                                          | Result                                                        | Time     |
| -------------------------------------------------------------- | ------------------------------------------------------------- | -------- |
| Unit tests (`npm test`)                                        | **4,765 passed**, 1 expected fail, 0 failed (537 files)       | 6.5 min  |
| Lint                                                           | clean (3 old warnings)                                        | 1 min    |
| Format check                                                   | clean                                                         | 1 min    |
| Build                                                          | OK; warning: some chunks over 500 KB                          | 46 s     |
| First-load size (`check:size`)                                 | **314,143 B of 320,000 B (98.2%)**, ~5.9 KB left              | —        |
| Key-flows browser set (`fast-chromium`, the "every merge" set) | **240 passed, 1 flaky**, 0 failed (241)                       | 45 min\* |
| Full chromium browser set (4,129 tests)                        | not run: ~10+ hours on this 2-core machine                    | —        |
| iPad / WebKit set                                              | not possible here: WebKit can't be downloaded in this sandbox | —        |

\*Other jobs were running; on its own it would be faster.

The one flaky test: `e2e/saveFailure.spec.ts:41` "a failed save shows a lasting notice and is retried". First try: the browser tab crashed ("Target crashed") while typing; the retry passed. That points at memory pressure on this machine, not at the app; worth one re-run on a quiet machine.

Setup problems found while testing (real repo):

- The project's Playwright (1.64.1) wants browser build 1248; this cloud image has 1243. Fixed here by pointing one at the other; a fresh cloud session will hit the same wall: every browser test fails at once with "Executable doesn't exist". Pinning the Playwright version to the image, or a note in the README, would save a confused session.
- The test preview server is HTTPS on `vite preview`, but the e2e config builds with `E2E=1` for HTTP; a hand-started preview and the test one are not the same thing (cost me one failed screenshot).

# First-screen timing and screen checks, 14 Dec 2026 (night-test build @ 2d49b63)

How: `npm run build`, then `vite preview` on https://localhost:4173 on the owner's PC. A small timer badge was added to the built `dist/` only (not to the source). "Main content" is the browser's largest-contentful-paint time. "Live switches" means the switches the live site turns on (on localhost every switch starts OFF, so the first readings were of the old app).

## Timing

| Device                                         | Switches | Visit                               | First paint  | Main content   | Ready      | Load       |
| ---------------------------------------------- | -------- | ----------------------------------- | ------------ | -------------- | ---------- | ---------- |
| Owner's iPad (Safari)                          | all OFF  | first                               | 194 ms       | 534 ms         | 143 ms     | 146 ms     |
| Owner's iPad (Safari)                          | all OFF  | reload                              | 517 ms       | not reported\* | 454 ms     | 455 ms     |
| **Owner's iPad (Safari)**                      | **live** | **first (Safari closed, no touch)** | **911 ms**   | **969 ms**     | **504 ms** | **511 ms** |
| PC, Playwright Chromium (3 runs)               | all OFF  | first                               | 236–244 ms   | 320–336 ms     | 131–134 ms | 131–135 ms |
| PC, Playwright Chromium (3 runs)               | live     | first                               | 300–304 ms   | 300–304 ms     | 130–131 ms | 135–136 ms |
| PC, Playwright WebKit, iPad emulation (3 runs) | all OFF  | first                               | 1250–1328 ms | 1834–1911 ms   | 627–655 ms | 656–682 ms |
| PC, Playwright WebKit, iPad emulation (3 runs) | live     | first                               | 2195–2207 ms | 2924–2955 ms   | 618–631 ms | 654–668 ms |

\*Safari sent no main-content entry; the old badge printed 0. Badge v2 prints "not reported".

Notes:

- The real iPad with the live switches: main content 969 ms, under 1 s. The live switches add about 0.4 s on the real iPad (534 → 969 ms).
- The WebKit emulation on this PC is about 3× slower than the real iPad, so it cannot stand in for the iPad's number. It is steady (±40 ms), so it can catch a slowdown between builds.
- Safari reports a size for only a few files, so "JS … KB" on the iPad (14 KB) is not usable. The file count is (234 to 245).
- The live-switch iPad visit showed "SW on": the offline helper from the earlier visits was already active.
- `check:size`: first load 318,468 B of 320,000 B (1,532 B left).

## Screen checks (Playwright, live switches, sign-in gate off by the tests' own switch)

1. Right side panel at 1024×768 and 820×1180: **fail**. It lies over the page and covers the end of every text line and part of the tool bar. The left notebooks panel does not cover text.
2. Settings "Plugins 0": the number counts the settings in a group, not plugins (`src/settings/SettingsScreen.tsx:154`). The Plugins group has no settings of its own (`src/plugins/pluginSettings.ts:4`), only its page with 7 plugin switches. It shows only in the old Settings (settings.v3 OFF).
3. "Saved" chip at 1200 px: **pass**. It covers no button; the page path beside it becomes very short.
4. Drawing (Excalidraw) fonts: **fail**. All 9 families are asked from esm.sh and blocked by the app's `font-src 'self'` rule (230 blocked requests, 209 of them Xiaolai). The app's folder holds 2 families (Assistant, Excalifont), but they are never asked for. Setting the font path before start-up did not change it; the cause is not found.
5. Graph with 3,000 pages and 6,000 links (test browser only): **fail**. 7.4 s to open on the PC, with one 2.1 s freeze. Likely cause: the layout compares every dot with every other dot, 200 times, in one go (`src/graph/graphLayout.ts:56`, started at `src/graph/GraphScreen.tsx:86`).

## Toast check on the owner's real iPad (14 Dec 2026, Safari tab, not the Home Screen app)

Set up with `https://192.168.29.133:4173/?lnsetup=1` (live switches ON, the tests' sign-in-off switch, a seeded "Test" notebook). Page: Lungs. Toast: "Removed from favourites" (Page options › Page › Add to favourites, tapped twice).

| Question                                                                                                                        | Seen on the iPad                                                                                                                    | Result                            |
| ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| Does the toast cover the iPad's top status bar?                                                                                 | No. It shows at the bottom.                                                                                                         | **pass**                          |
| Does it cover the Home bar corner?                                                                                              | No.                                                                                                                                 | **pass**                          |
| Place: `docs/design/shell-spec.md` §7 (owner, 22 Nov, Q5) says "bottom-right on every device", 24 px up, above any floating bar | Bottom centre, as a white pill                                                                                                      | **fail**                          |
| Does it cover anything?                                                                                                         | It partly covers the faded word-count line ("403 words · 2,273 characters") of the app's own status bar, just above the timer badge | **fail**                          |
| Close ✕ at the pill's top-left (shell-spec §7; owner-decisions "Close ✕ on notices", 16 Nov)                                    | Not in the iPad report; none in the Playwright iPad copy (screenshot)                                                               | **fail (to confirm on the iPad)** |

Badge on that screen: First paint 561 ms · Main content 1684 ms · Ready 154 ms · Load 162 ms · JS 233 files 3 KB · SW on · navigate · v2. This was not a cold start (pages had been opened before), so it is not a first-screen timing reading.

Also seen: the "Keep your notes safe: add this app to your Home Screen" banner at the top.

## Parked (owner, 14 Dec 2026)

App testing and app bug fixes are parked (owner, 14 Dec): the universal workflow (rule book) comes first. Learning Notes stays a practice project: the workflow lessons it shows are not parked (next section). Nothing here is merged.

Done:

- First-screen timing on the PC and the owner's iPad. Real iPad with the live switches: main content 969 ms.
- Five screen checks: side panel at iPad sizes fail; "Plugins 0" explained (it counts settings, not plugins); Saved chip at 1200 px pass; drawing (Excalidraw) fonts fail; graph with 3,000 pages fail (2.1 s freeze).
- Toast check on the real iPad: the top status bar is not covered (pass); it fails the owner's Q5 rule (bottom-right) and covers the word-count line; the ✕ is not confirmed.

Open (app testing and app bug fixes), parked until the universal workflow is in place:

- The real iPad touch test.
- The toast in Home Screen mode, and the ✕ on the toast.
- The fixes for the four bugs (side panel, drawing fonts, graph freeze, toast place).
- "Lighten the start" (the first load is 1,532 B under the 320,000 B limit).

## Workflow lessons for the universal rule book (14 Dec 2026)

1. Scriptable checks (PC timing, layout screen checks) were handed to the owner; Playwright can run them.
2. The 30,000-token size gate was skipped by reading D18 as in force; approved answers do not say "in force now" or "later".
3. The 320 KB card was asked without searching first; decisions live in about six places.
4. The first timings ran with every feature switch OFF (the localhost default); a check must name and set the live configuration (a verify-app doctor should check the switches).
5. The emulated iPad (WebKit on the PC) was about 3 times slower than the real iPad; use it for trends only, never for the iPad's own number.
6. The toast check was framed as "does it cover the top status bar", not against the owner's Q5 toast spec; the spec fail showed only when the spec was read.
7. The timer badge showed 0 for "not measured"; a measurement must show "not reported", never a number.
8. The owner's main folder had a broken origin/main ref (fetch failed), found only when the work started; a start-of-work check should catch it.
9. The security warnings (npm audit: 8, 1 critical, in the night-test branch's old libraries) showed up only at merge time, after the owner's yes, which forced a second question; the checks a merge needs should run and be reported before asking for the yes.
