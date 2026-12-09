#!/usr/bin/env python3
"""The tests for the combined document. Run from merge/: python3 -I tools/check.py"""
import json, os, re, hashlib, glob, sys
ROOT = os.path.abspath("../../../.."); OUT = os.path.join(ROOT, "docs", "combined-workflow")
fail = []
for line in open("v3-source/SHA256SUMS"):
    h, f = line.split(); 
    if hashlib.sha256(open("v3-source/" + f, "rb").read()).hexdigest() != h: fail.append(f"V3 copy changed: {f}")
blocks = [json.loads(l) for l in open("build/blocks.jsonl", encoding="utf-8")]
p = json.load(open("build/placement.json")); place = p["place"]
fail += [f"assign error: {e}" for e in p["errors"]]
missing = [b["id"] for b in blocks if b["id"] not in place]
if missing: fail.append(f"{len(missing)} blocks not placed, e.g. {missing[:8]}")
secs = [l.split("\t") for l in open("tools/sections.tsv", encoding="utf-8").read().strip().split("\n")]
valid = {s[0] for s in secs}
bad = sorted({s for s in place.values() if s not in valid})
if bad: fail.append(f"unknown sections: {bad}")
text = {}
for sid, names, title in secs:
    f = os.path.join(OUT, f"{sid}-{names.split(',')[0]}.md")
    if not os.path.exists(f): fail.append(f"missing file {f}"); continue
    t = open(f, encoding="utf-8").read(); text[sid] = t
    fit = t.split("## How our workflow fits here", 1)[1].split("\n## Our workflow", 1)[0]
    if "_No note yet._" in fit or len(fit.strip()) < 40: fail.append(f"{sid}: no fit note")
    for n in names.split(","):
        if n != "(none)" and f"/{n}" not in t: fail.append(f"{sid}: skill /{n} not named")
norm = lambda b: ("#### " + b["text"].lstrip("#").strip()) if b["kind"] == "heading" else b["text"]
for b in blocks:
    s = place.get(b["id"])
    if s and s in text and f"<!-- {b['id']} -->\n{norm(b)}\n" not in text[s]:
        fail.append(f"text of {b['id']} not found word for word in {s}")
s99 = [i for i, s in place.items() if s == "S99"]
nowhy = [i for i in s99 if "## Why these have no Matt home" not in text.get("S99", "")]
if s99 and nowhy: fail.append("S99 blocks without a reason")
skills = {os.path.basename(os.path.dirname(f)) for f in glob.glob(os.path.join(ROOT, ".claude/skills/*/SKILL.md"))} - {d for d in os.listdir(os.path.join(ROOT, ".claude/skills")) if d.startswith("speckit")}
named = {n for s in secs for n in s[1].split(",")} - {"(none)"}
if skills != named: fail.append(f"skills not mapped: {sorted(skills - named)}; extra: {sorted(named - skills)}")
print(f"blocks {len(blocks)}, placed {len(place)}, sections {len(secs)}, skills {len(named)}")
print("PASS" if not fail else "FAIL\n" + "\n".join(fail[:40]) + (f"\n... {len(fail)} problems" if len(fail) > 40 else ""))
sys.exit(1 if fail else 0)
