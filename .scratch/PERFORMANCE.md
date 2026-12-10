# Speed: the real app (main) vs the Obsidian hybrid (sandbox), 10 Dec 2026

Checked with the /benchmark-checklist skill. Both built the same way (`E2E=1 vite build`, production build, served by `vite preview` on localhost), Chromium headless, 1400×900, fresh profile each run, **5 runs per side, taking turns (main, hybrid, main, …)**. Machine: 2 cores, 8 GB, load ~1.7–2.4 (one idle dev server running). Script: perf.cjs (kept with the report).

| What a person waits for | Real app (median, range) | Hybrid (median, range) | Verdict |
|---|---|---|---|
| First screen usable ("Create notebook" visible) | 895 ms (870–1060) | 1,168 ms (773–1,221) | **inconclusive**: a second probe of 2+2 runs reversed it (main 1,180/921 ms, hybrid 898/683 ms); the run-to-run noise is as big as the gap |
| Typing (ms per character, 300 chars) | 7.9 (7.6–8.3) | 8.4 (7.1–8.6) | no measurable difference |
| Slowest single input event | 104 ms (88–136) | 112 ms (104–128) | no measurable difference |
| Open a 400-paragraph page after reload | 1,505 ms (1,504–1,625) | 1,464 ms (1,368–1,594) | no measurable difference |
| Memory used by the page (JS heap) | 42–69 MB | 40–73 MB | no measurable difference (two levels = garbage collection timing) |
| First download, gzipped (check:size) | 314,143 B | 318,321 B (+4,178 B, +1.3%) | measured exactly; Excalidraw (523 KB) and Graph load only when opened |

Checklist answers:
- **Did the work happen? (Q7)** yes: the typed text, the 400 pasted paragraphs (waited for "Paragraph 399") and the reload were inside the timed parts.
- **Errors? (Q4)** none in the runs; first-paint timing was missing in 6 of 10 runs, so first paint is not reported.
- **Limiter (Q1):** the start is bound by **how many files load**, not their size: the first screen asks for **170–290 JavaScript files** (the number varies run to run with the idle pre-loader). That variation is the main source of noise above. **Finding for the real app:** fewer, larger start-up chunks would make the first screen steadier and faster on the iPad.
- **Tuned equally? (Q2)** yes, same build, same server, same flags (all off on localhost, so the new shell is not part of these numbers: a second measurement with the live switch set is the next step).

**Verdict:** the Obsidian layer costs 1.3% more first download and **no measurable slowdown** in typing, long pages or memory. The first-screen time is inconclusive (noise ≥ gap).
