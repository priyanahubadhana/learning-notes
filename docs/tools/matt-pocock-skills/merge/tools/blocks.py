#!/usr/bin/env python3
"""Split the frozen V3 tabs into numbered blocks (exact text, no rewording).
Usage: python3 -I tools/blocks.py v3-source build
Writes build/blocks.jsonl and build/numbered/<file> (each block preceded by its [[id]])."""
import json, os, re, sys
src, out = sys.argv[1], sys.argv[2]
os.makedirs(os.path.join(out, "numbered"), exist_ok=True)
LIST = re.compile(r"^(\s*)([-*+]|\d+[.)])\s")
def split(lines):
    blocks, i, n = [], 0, len(lines)
    while i < n:
        l = lines[i]
        if not l.strip(): i += 1; continue
        if l.lstrip().startswith("```"):
            j = i + 1
            while j < n and not lines[j].lstrip().startswith("```"): j += 1
            blocks.append(("code", lines[i:j+1])); i = j + 1; continue
        if l.startswith("#"):
            blocks.append(("heading", [l])); i += 1; continue
        if l.lstrip().startswith("|"):
            j = i
            while j < n and lines[j].lstrip().startswith("|"): j += 1
            blocks.append(("table", lines[i:j])); i = j; continue
        m = LIST.match(l)
        if m and not m.group(1):
            j = i + 1
            while j < n:
                if not lines[j].strip():
                    # blank line: continue only if next non-blank is indented (same item)
                    k = j
                    while k < n and not lines[k].strip(): k += 1
                    if k < n and lines[k].startswith((" ", "\t")): j = k; continue
                    break
                if LIST.match(lines[j]) and not LIST.match(lines[j]).group(1): break
                if not lines[j].startswith((" ", "\t")) and not LIST.match(lines[j]): break
                j += 1
            blocks.append(("item", lines[i:j])); i = j; continue
        j = i + 1
        while j < n and lines[j].strip() and not lines[j].startswith("#") and not lines[j].lstrip().startswith(("|", "```")) and not (LIST.match(lines[j]) and not LIST.match(lines[j]).group(1)):
            j += 1
        blocks.append(("para", lines[i:j])); i = j
    return blocks
allb = []
for f in sorted(os.listdir(src)):
    if not f.endswith(".md"): continue
    pre = f[:2]
    lines = open(os.path.join(src, f), encoding="utf-8").read().split("\n")
    path, num = [], []
    for k, (kind, ls) in enumerate(split(lines), 1):
        text = "\n".join(ls).rstrip("\n")
        if kind == "heading":
            lvl = len(text) - len(text.lstrip("#")); path = path[:lvl-1] + [text.lstrip("#").strip()]
        b = {"id": f"{pre}-{k:04d}", "file": f, "kind": kind, "path": " › ".join(path), "text": text}
        allb.append(b); num.append(f"[[{b['id']}]]\n{text}\n")
    open(os.path.join(out, "numbered", f), "w", encoding="utf-8").write("\n".join(num))
with open(os.path.join(out, "blocks.jsonl"), "w", encoding="utf-8") as o:
    for b in allb: o.write(json.dumps(b, ensure_ascii=False) + "\n")
# self-check: every non-blank source line is inside exactly one block, in order
for f in sorted(os.listdir(src)):
    if not f.endswith(".md"): continue
    want = [l for l in open(os.path.join(src, f), encoding="utf-8").read().split("\n") if l.strip()]
    got = [l for b in allb if b["file"] == f for l in b["text"].split("\n") if l.strip()]
    assert want == got, f
print(len(allb), "blocks;", {k: sum(1 for b in allb if b["kind"] == k) for k in ("heading","para","item","table","code")})
