# /mp-code-review of round 2 (eebcb8b..HEAD, src + e2e, 36 files)

## Standards: hard 1, judgement 12
Hard: no screenshot test for the visible changes (rules/quality.md §4). Judgement: graph sidebar `run` duplicates openGraph(); --fs-* tokens duplicate t-* utilities; swatch hex copied (kept equal by a test); unnamed `{kind}` route type in two places; two highlight mechanisms in one sidebar list; pageIdOfHash belongs in app/router; readStores<T> generic ignored by callers; setFlag/resetFlags inside test bodies, not afterEach; graph test branches on random ids; new e2e tests carry no scenario ids; self-declared px exemption in fileTreeGraphite.css; resetCameFrom test-only export.
Clean: no UI db reads; no new feature-to-feature imports; RTL + 44 px rows; comments match.

## Spec: missing 2, creep 2, wrong 1, still open 5
Missing: no "before" picture for tab clipping; token substitutions not listed. Creep: new --fs-* tokens; `when` on commands (small, justified). Wrong: token swaps changed the look (14→15 px text, 2→4 px gaps) without a picture. Still open from round 1: Graphite not default (logged as owner decision), all behind foundation.shell, missing pictures of home/page/tree/graph, builtins→boards/graph imports, two hand-made pref stores.
