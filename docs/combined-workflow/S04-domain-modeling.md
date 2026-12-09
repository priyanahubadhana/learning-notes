# S04 · Shared words (glossary) and decision records (ADRs)

> **Matt's /domain-modeling:** Build and sharpen a project's domain model. Use when discussing codebase terminology, writing or editing a GLOSSARY.md, or recording or editing an ADR.  
> Skill file: [.claude/skills/domain-modeling/SKILL.md](../../.claude/skills/domain-modeling/SKILL.md) · his guide: [domain-modeling.md](../tools/matt-pocock-skills/docs/engineering/domain-modeling.md)


## How our workflow fits here

Fit: The V2 record holds two kinds of shared words: plain-word naming rules and "Decided" picks with reasons. Treat each pick as a decision record; use one name per thing.
Plain: These are the agreed words and the choices we made, with why.

<sub>Placed by ticket T6.</sub>

## Our workflow, word for word (V3) · 44 blocks


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 1. Principles › The core principles</sub>

<!-- 15-0102 -->
**10. Plain words, the same everywhere.**

<!-- 15-0103 -->
- One-line explanations in everyday language.

<!-- 15-0104 -->
- Sentence case: "Time range", not "Time Range".

<!-- 15-0105 -->
- A rule is about twelve words.

<!-- 15-0106 -->
- Specific names: "Fountain pen", not "Pen"; "Time range", not "Period".

<!-- 15-0107 -->
- Plain words for hard words: a "Words" pop-up explains Database, View, Chart, Formula, Rollup and Block in everyday words.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 2. Theme › Colours</sub>

<!-- 15-0296 -->
**Picks behind the palette** (merged into one final palette)

<!-- 15-0297 -->
- Night paper: Hokusai indigo's warm dark paper ("I liked only Night paper").

<!-- 15-0298 -->
- Day paper: Moonlit's light day paper ("I liked only Day paper, not the side bar").

<!-- 15-0299 -->
- Side bar: Sunset's side bar; by day the side bar is Mist #e3e7eb.

<!-- 15-0300 -->
- Database tab: Moonlit night and Sunset day both liked; database colours unchanged.

<!-- 15-0301 -->
- Open-page highlight: hand-drawn ink outline by day; the old night highlight #2d3441 at night.

<!-- 15-0302 -->
- Accent: not yellow, violet or area-only; derived from my picture references (indigo wave, moonlit blues, sunset teal-peach). The accent (blue) is for main buttons and focus only.

<!-- 15-0303 -->
- Danger: one wine red with an icon and a word, for Delete, "Again" and problems. The Personal red is never a danger colour.

<!-- 15-0304 -->
- Selection: quiet ink grey.

<!-- 15-0305 -->
- Area colours (Personal, Knowledge, Projects) keep their meaning in both themes.

<!-- 15-0306 -->
- Control edges (line-strong, 3:1 or more): day #7c818a, night #77736c.

<!-- 15-0307 -->
- First draft of area colours (partly superseded by the final palette): Personal red #e2574c, Knowledge blue #3fa9e0, Projects purple #8a5cc9, Archive yellow #f2b632, Done green #7fb342, Due orange #f08a3c. Ink #1d1b18, paper #fbf8f1, muted #6d665b.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 2. Theme › Letters and fonts</sub>

<!-- 15-0334 -->
&#91;image: Reference: Nunito against Atkinson Hyperlegible, side by side\]

<!-- 15-0335 -->
Reading letters: Nunito (left) against Atkinson Hyperlegible (right). Picked: Atkinson, "easy to read".

<!-- 15-0337 -->
&#91;image: Reference: which three quick fonts are offered first\]

<!-- 15-0338 -->
Quick fonts. Decided: A, Easy to read, Classic, Handwritten.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 2. Theme › Icons</sub>

<!-- 15-0349 -->
&#91;image: Reference: icon stroke 1.6 or 1.75\]

<!-- 15-0350 -->
Icon stroke. Decided: B, 1.75 (the picture won over the newer document).

<!-- 15-0351 -->
&#91;image: Reference: rail icons for Notebooks and Review\]

<!-- 15-0352 -->
Rail icons. Decided: A, ruled notebook and repeat arrows around a card.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 2. Theme › Spacing, corners and layers</sub>

<!-- 15-0359 -->
&#91;image: Reference: how round are menus, cards, panels and toasts\]

<!-- 15-0360 -->
Radii. Decided: mixed; menus take B ("this one looks better"), everything else A (cards 20, inputs 8, sheets 24).


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 2. Theme › Motion</sub>

<!-- 15-0368 -->
&#91;image: Reference: one set of motion times or a loose 150 ms\]

<!-- 15-0369 -->
Motion scale. Decided: A, one motion scale.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 2. Theme › Density</sub>

<!-- 15-0386 -->
&#91;image: Reference: can Compact mode shrink targets\]

<!-- 15-0387 -->
Compact density. Decided: A, targets stay 44; only spacing tightens.


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › The frame</sub>

<!-- 15-0408 -->
&#91;image: Reference: top bar controls, Back and Forward or Undo and Redo\]

<!-- 15-0409 -->
Top bar controls. Decided: A, Undo and Redo at the top left, no Back and Forward. Later replaced by Undo and Redo per device (above).

<!-- 15-0415 -->
&#91;image: Reference: side list width 288 or 264\]

<!-- 15-0416 -->
Side list width. Decided: A, 288 ("a bit bigger, easier to tap").


<sub>From V3: Design › Design Rulebook Version 2 (original, kept as record) › Design Rulebook Version 2 › 3. App screens › Bars</sub>

<!-- 15-0446 -->
&#91;image: Reference: one set of names for bars\]

<!-- 15-0447 -->
Names. Decided: A, one set of names everywhere.

<!-- 15-0448 -->
&#91;image: Reference: does a held button show its name\]

<!-- 15-0449 -->
Names on hold. Decided: A, hover shows the name with a pen or mouse; a held finger shows nothing for now.

<!-- 15-0468 -->
&#91;image: Reference: tool bar height 64 or 52\]

<!-- 15-0469 -->
Tool bar height. Decided: A, 64.

<!-- 15-0502 -->
&#91;image: Picture: which bottom corner holds the circle, right or left\]

<!-- 15-0503 -->
Circle corner. Decided: A, the right corner (the right thumb reaches it; most iPhone apps put a round button there).
