#!/usr/bin/env python3
"""Show which blocks of a range are not yet placed (or placed twice). Run from merge/:
python3 -I tools/coverage.py 15-0001 15-0520"""
import json, sys, glob, subprocess
subprocess.run([sys.executable, "-I", "tools/assemble.py"], check=True, capture_output=True)
blocks = [json.loads(l)["id"] for l in open("build/blocks.jsonl")]
a, b = sys.argv[1], sys.argv[2]; rng = blocks[blocks.index(a):blocks.index(b) + 1]
p = json.load(open("build/placement.json"))
miss = [i for i in rng if i not in p["place"]]
mine = [e for e in p["errors"] if any(i in e for i in rng)]
print(f"{len(rng)} blocks in range; {len(rng)-len(miss)} placed; {len(miss)} missing")
if miss: print("missing:", " ".join(miss[:60]))
for e in mine[:20]: print("error:", e)
