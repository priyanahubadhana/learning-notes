# The real app (main @ 1436411, read only), checked 10 Dec 2026 night

| Check | Result | Time |
|---|---|---|
| Unit tests (`npm test`) | **4,765 passed**, 1 expected fail, 0 failed (537 files) | 6.5 min |
| Lint | clean (3 old warnings) | 1 min |
| Format check | clean | 1 min |
| Build | OK; warning: some chunks over 500 KB | 46 s |
| First-load size (`check:size`) | **314,143 B of 320,000 B (98.2%)**, ~5.9 KB left | — |
| Key-flows browser set (`fast-chromium`, the "every merge" set) | **240 passed, 1 flaky**, 0 failed (241) | 45 min* |
| Full chromium browser set (4,129 tests) | not run: ~10+ hours on this 2-core machine | — |
| iPad / WebKit set | not possible here: WebKit can't be downloaded in this sandbox | — |

*Other jobs were running; on its own it would be faster.

The one flaky test: `e2e/saveFailure.spec.ts:41` "a failed save shows a lasting notice and is retried". First try: the browser tab crashed ("Target crashed") while typing; the retry passed. That points at memory pressure on this machine, not at the app; worth one re-run on a quiet machine.

Setup problems found while testing (real repo):
- The project's Playwright (1.64.1) wants browser build 1248; this cloud image has 1243. Fixed here by pointing one at the other; a fresh cloud session will hit the same wall: every browser test fails at once with "Executable doesn't exist". Pinning the Playwright version to the image, or a note in the README, would save a confused session.
- The test preview server is HTTPS on `vite preview`, but the e2e config builds with `E2E=1` for HTTP; a hand-started preview and the test one are not the same thing (cost me one failed screenshot).
