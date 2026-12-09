# Spec: combine "My Claude development workflow Version 3" with Matt Pocock's skills

Status: Building (owner's go, 9 Dec 2026, "full permission"; owner asleep). Made with Matt's flow: /to-spec → /to-tickets → /implement-spec → /mp-code-review → /retro.
Extends: none in specs (checked 9 Dec 2026). Source: the owner's Claude Doc "My Claude development workflow Version 3", version `1796811781-3ae6`, 16 tabs.

## Goal

One new document set, `docs/combined-workflow/`, built on the structure of Matt's skill pack. Every word of V3 is in it, word for word, at the place where it fits in Matt's map. Every one of Matt's 40 skills has its own section.

In plain words: Matt's skill pack is the house; every room is one of his skills. We carry every piece of our V3 furniture into the room where it belongs. Nothing is thrown away, nothing is repainted.

## Rules (must hold)

1. **V3 is never changed.** The Claude Doc is only read. The frozen copy in `v3-source/` has checksums in `v3-source/SHA256SUMS`.
2. **Word for word.** V3 text is never retyped. Helpers only choose a place for each numbered block. `tools/assemble.py` copies the exact text. The only change allowed: a V3 heading gets a different number of `#` so it fits inside its new section.
3. **Every block placed exactly once.** 3,445 blocks (`build/blocks.jsonl`). A block that fits two places goes to its main place; the note for the other place names it.
4. **Every Matt skill used.** Each of the 36 sections in `tools/sections.tsv` (40 skills) has a "How our workflow fits here" note, even when no V3 block lands there (then the note says what V3 would use it for, or that V3 has no use for it yet, and why).
5. **Our rule wins on a clash.** When a V3 rule and a Matt skill disagree, the combined document follows V3, and a "Clash" line shows both sides for the owner to decide.
6. **S99 only with a reason.** A block goes to S99 ("Our own") only when no Matt skill is a fair home; the assign line says why.
7. **Notes follow V3's writing rules.** Two layers: a precise STE line for Claude, then a plain line for a beginner. Short sentences, one word for one thing.
8. **Record copies follow their twin (added in the fix round).** The V2 rulebook (tab 15) repeats much of the current design tabs. A rulebook block whose exact text (25 characters or more, not a heading) repeats a block of a current tab goes to the same section as that twin. The current tab is the authority. `assemble.py` applies this after the tickets and after `assign/zz-review-fixes.tsv`, whose `!` lines override earlier placements.
9. **Long sections in parts (added 9 Dec, owner picked B+C).** A section listed in `tools/parts.tsv` (S05, S12) keeps its first page (fit note and a contents table with a one-line summary per part); its V3 blocks go into `<section>/<NN-topic>.md`, one file per topic, in V3 order. Each block matches exactly one row, or `assemble.py` reports an error. Links to a block point at the part that holds it.

## Done when (proof)

- `python3 -I tools/check.py` passes: checksums match, every block placed once, every block's exact text is in the output, every block's anchor appears exactly once across all files, every link to a block lands on it, every section has a fit note, every S99 group has a reason.
- The live V3 doc still has version `1796811781-3ae6`.
- A fresh reviewer that did no placing checks both axes (Matt's /mp-code-review): **Standards** (rules 4–7) and **Spec** (placements are sensible). Its findings are fixed once.

## Out of scope

- Changing Matt's skill files or V3. Making the combined document the live method (that is a rule change; it waits for the owner's yes).
- Pictures: the export replaced V3's pictures with text placeholders. The placeholders are kept word for word; the pictures stay in V3.
