#!/usr/bin/env python3
"""Build docs/combined-workflow/ from build/blocks.jsonl, assign/*.tsv and notes/*.md.
Run from merge/: python3 -I tools/assemble.py"""
import json, os, re, glob
ROOT = os.path.abspath("../../../..")
OUT = os.path.join(ROOT, "docs", "combined-workflow")
blocks = [json.loads(l) for l in open("build/blocks.jsonl", encoding="utf-8")]
byid = {b["id"]: b for b in blocks}
order = {b["id"]: i for i, b in enumerate(blocks)}
TABS = {"01":"Workflow","02":"Skills","03":"Principles","04":"Principles › Management","05":"Principles › Spec",
 "06":"Principles › Spec › App behaviour","07":"Principles › Design","08":"Design › 1. Principles","09":"Design › 2. Theme",
 "10":"Design › 3. App screens","11":"Design › 4. Visuals","12":"Design › 5. Versions and approved mock-ups",
 "13":"Design › 6. How we work on design","14":"Design › 7. History and sources",
 "15":"Design › Design Rulebook Version 2 (original, kept as record)","16":"Principles › Personal preference"}
sections = []
for line in open("tools/sections.tsv", encoding="utf-8"):
    sid, names, title = line.rstrip("\n").split("\t"); sections.append((sid, names.split(","), title))
def expand(spec):
    if ".." not in spec: return [spec]
    a, b = spec.split(".."); return [x["id"] for x in blocks[order[a]:order[b]+1]]
place, why, errors = {}, {}, []
for f in sorted(glob.glob("assign/*.tsv")):
    for n, line in enumerate(open(f, encoding="utf-8"), 1):
        line = line.rstrip("\n")
        if not line.strip() or line.startswith("#"): continue
        parts = line.split("\t")
        if len(parts) < 2: errors.append(f"{f}:{n} bad line"); continue
        override = parts[0].startswith("!")
        try: ids = expand(parts[0].strip().lstrip("!"))
        except KeyError as e: errors.append(f"{f}:{n} unknown id {e}"); continue
        for i in ids:
            if i not in byid: errors.append(f"{f}:{n} unknown id {i}"); continue
            if i in place and not override: errors.append(f"{f}:{n} {i} placed twice ({place[i]} and {parts[1]})")
            place[i] = parts[1].strip(); why[i] = parts[2].strip() if len(parts) > 2 else ""
# Rule 8: a V2-record block (file 15) whose exact text repeats a block of a current tab follows that twin.
twins = {}
for b in blocks:
    if b["id"][:2] != "15" and b["kind"] != "heading" and len(b["text"]) >= 25: twins.setdefault(b["text"], b["id"])
aligned = 0
for b in blocks:
    if b["id"][:2] == "15" and b["text"] in twins and b["id"] in place and twins[b["text"]] in place:
        t = place[twins[b["text"]]]
        if place[b["id"]] != t: place[b["id"]] = t; why[b["id"]] = f"follows its twin {twins[b['text']]}"; aligned += 1
# Long sections are split into parts (tools/parts.tsv); the first page keeps the section's file name.
parts = {}
for line in open("tools/parts.tsv", encoding="utf-8"):
    if not line.strip() or line.startswith("#"): continue
    sid, slug, pre, rx, ptitle, summ = line.rstrip("\n").split("\t")
    parts.setdefault(sid, []).append(dict(slug=slug, pre=pre.split(","), rx=re.compile(rx), title=ptitle, summary=summ))
part_of = {}
for i, s in place.items():
    if s not in parts: continue
    hit = [q["slug"] for q in parts[s] if i[:2] in q["pre"] and q["rx"].search(byid[i]["path"])]
    if len(hit) != 1: errors.append(f"part rule: {i} ({byid[i]['path']}) matches {hit or 'no part'} of {s}")
    if hit: part_of[i] = hit[0]
notes = {}
for f in sorted(glob.glob("notes/*.md")):
    t = os.path.basename(f)[:-3]; cur = None
    for line in open(f, encoding="utf-8").read().split("\n"):
        m = re.match(r"^## (S\d\d)\b", line)
        if m: cur = m.group(1); notes.setdefault(cur, []).append((t, [])); continue
        if cur: notes[cur][-1][1].append(line)
os.makedirs(OUT, exist_ok=True)
def link_ids(line):
    def rep(m):
        i = m.group(1); s2 = place.get(i)
        if not s2: return m.group(0)
        return f"[{i}]({target(i)}#b{i})"
    return re.sub(r"`?\b(\d\d-\d{4})\b`?", rep, line)
def fmt_note(txt):
    out = []
    for line in txt.split("\n"):
        m = re.match(r"^\s*[-*]?\s*\**(Fit|Plain|Clash|Also|Reason)\**:\**\s*(.*)$", line)
        if m: out.append(f"- **{m.group(1)}:** {link_ids(m.group(2))}")
        elif line.strip(): out.append(link_ids(line))
        else: out.append(line)
    return "\n".join(out)
def render(b):
    if b["kind"] == "heading": return "#### " + b["text"].lstrip("#").strip()
    return b["text"]
PSTACK = set(open(os.path.join(ROOT, "docs/tools/pstack/SKILLS.txt"), encoding="utf-8").read().split())
who = lambda n: "pstack's" if n in PSTACK else "Matt's"
fname = lambda sid, names, title: f"{sid}-{'our-own' if names[0] == '(none)' else names[0]}.md"
def target(i):
    nm = [x for x in sections if x[0] == place[i]][0]; f = fname(*nm)
    return f"{f[:-3]}/{part_of[i]}.md" if i in part_of else f
def body_lines(ids, sid):
    L, last = [], None
    for i in ids:
        b = byid[i]; tab = TABS[i[:2]]; pth = b["path"].split(" › ") if b["path"] else []
        if pth and tab.split(" › ")[-1].startswith(pth[0].split(" (")[0]): pth = pth[1:]
        src = " › ".join([tab] + pth)
        if src != last:
            L += ["", f"<sub>From V3: {src}</sub>", ""]; last = src
        L += [f'<a id="b{i}"></a>', "", render(b), ""]
    return L
index = []
for sid, names, title in sections:
    mine = sorted([i for i, s in place.items() if s == sid], key=order.get)
    L = [f"# {sid} · {title}", ""]
    for n in names:
        if n == "(none)": L.append("> No Matt skill covers this. V3 material that has no fair home in his pack."); continue
        sk = open(os.path.join(ROOT, ".claude/skills", n, "SKILL.md"), encoding="utf-8").read()
        d = re.search(r"^description:\s*(.*)$", sk, re.M).group(1).strip().strip('"')
        guide = [g for g in glob.glob(os.path.join(ROOT, "docs/tools/matt-pocock-skills/docs/*", n + ".md"))]
        gl = f" · his guide: [{n}.md](../tools/matt-pocock-skills/docs/{os.path.basename(os.path.dirname(guide[0]))}/{n}.md)" if guide else ""
        L.append(f"> **{who(n)} /{n}:** {d}  \n> Skill file: [.claude/skills/{n}/SKILL.md](../../.claude/skills/{n}/SKILL.md){gl}")
        L.append("")
    L += ["", "## How our workflow fits here", ""]
    body = []
    for t, ls in notes.get(sid, []):
        txt = "\n".join(ls).strip()
        if txt: body.append(f"{fmt_note(txt)}\n\n<sub>Note from ticket {t}.</sub>")
    L.append("\n\n".join(body) if body else "_No note yet._")
    L += ["", f"## Our workflow, word for word (V3) · {len(mine)} block{'s' if len(mine) != 1 else ''}", ""]
    if not mine: L.append("_No V3 block has this as its main place._")
    if sid in parts:
        stem = fname(sid, names, title)[:-3]; os.makedirs(os.path.join(OUT, stem), exist_ok=True)
        for old in glob.glob(os.path.join(OUT, stem, "*.md")): os.remove(old)
        ps = parts[sid]; nwords = 0
        L += [f"This section is long, so its V3 text is split into {len(ps)} parts by topic. Every block keeps its anchor (`#bNN-NNNN`); a link to a block goes to the part that holds it.", "",
              "| Part | What it holds | V3 blocks |", "| --- | --- | --- |"]
        for k, q in enumerate(ps):
            ids = [i for i in mine if part_of.get(i) == q["slug"]]
            L.append(f"| [{k+1}. {q['title']}]({stem}/{q['slug']}.md) | {q['summary']} | {len(ids)} |")
            P = [f"# {sid} · part {k+1} of {len(ps)} · {q['title']}", "",
                 f"Part of [{sid} · {title}](../{stem}.md) (contents, and how our workflow fits {who(names[0])} /{names[0]}). {q['summary']}", "",
                 f"## Our workflow, word for word (V3) · {len(ids)} block{'s' if len(ids) != 1 else ''}"]
            P += body_lines(ids, sid)
            nav = [f"[← {k}. {ps[k-1]['title']}]({ps[k-1]['slug']}.md)" if k else None, f"[Contents](../{stem}.md)",
                   f"[{k+2}. {ps[k+1]['title']}]({ps[k+1]['slug']}.md) →" if k + 1 < len(ps) else None]
            P += ["", "---", "", " · ".join(x for x in nav if x)]
            open(os.path.join(OUT, stem, q["slug"] + ".md"), "w", encoding="utf-8").write("\n".join(P).rstrip() + "\n")
    else:
        L += body_lines(mine, sid)
    if sid == "S99":
        rs = sorted({why[i] for i in mine if why.get(i)})
        if rs: L += ["", "## Why these have no Matt home", ""] + [f"- {r}" for r in rs]
    open(os.path.join(OUT, fname(sid, names, title)), "w", encoding="utf-8").write("\n".join(L).rstrip() + "\n")
    index.append((sid, names, title, len(mine)))
R = ["# My Claude development workflow, combined with Matt Pocock's skills and Lauren Tan's pstack", "",
     "Draft, built 9 Dec 2026. Not the live method until the owner says yes. Source: V3 version `1796811781-3ae6` (unchanged); Matt's skills commit `1fffdf0c`; pstack (Claude Code port by Michael Denyer) commit `83e5ca3d`.", "",
     f"Every word of V3 is here, word for word, inside the Matt skill it fits. Every one of Matt's 40 skills has a section, and so does every pstack skill we kept ({len(PSTACK)}; sections S37 to S45, plus /ketchup in S06 and /bro in S25; what was kept and left out: [pstack/LOCAL-CHANGES.md](../tools/pstack/LOCAL-CHANGES.md)). How it was built: [merge/SPEC.md](../tools/matt-pocock-skills/merge/SPEC.md).", "",
     "In plain words: Matt's skills are the rooms of a house; our V3 rules are the furniture, each carried into the room where it is used.", "",
     "| Section | Skill(s) (Matt's, or pstack's in S37 to S45) | What it is | V3 blocks |", "| --- | --- | --- | --- |"]
for sid, names, title, k in index:
    sp = f" (in {len(parts[sid])} parts)" if sid in parts else ""
    R.append(f"| [{sid}]({fname(sid, names, title)}) | {', '.join('/'+n for n in names if n != '(none)') or '—'} | {title}{sp} | {k} |")
open(os.path.join(OUT, "README.md"), "w", encoding="utf-8").write("\n".join(R) + "\n")
json.dump({"place": place, "errors": errors}, open("build/placement.json", "w"), indent=0)
print(f"placed {len(place)}/{len(blocks)}; errors {len(errors)}; record blocks moved to follow their twin: {aligned}")
for e in errors[:30]: print(" ", e)
