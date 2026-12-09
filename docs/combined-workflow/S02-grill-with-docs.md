# S02 · Grilling with a paper trail (glossary, decision records)

> **Matt's /grill-with-docs:** A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go.  
> Skill file: [.claude/skills/grill-with-docs/SKILL.md](../../.claude/skills/grill-with-docs/SKILL.md) · his guide: [grill-with-docs.md](../tools/matt-pocock-skills/docs/engineering/grill-with-docs.md)


## How our workflow fits here

- **Fit:** V3 Explore finds ideas; V3 Grill runs /grill-with-docs on finished, validated specs.
- **Plain:** First brainstorm, then a strict quiz on the finished plan.
- **Clash:** [01-0033](S02-grill-with-docs.md#b01-0033) V3 says Grill runs after Validation, on finished specs / Matt's /ask-matt says "/grill-with-docs sharpens the idea" first, before /to-spec (ask-matt/SKILL.md) → the combined workflow follows V3; owner decides.

<sub>Note from ticket T1.</sub>

## Our workflow, word for word (V3) · 12 blocks


<sub>From V3: Workflow › 1. Explore</sub>

<a id="b01-0008"></a>

#### 1. Explore

<a id="b01-0009"></a>

- Start with /in-your-own-words so the AI restates the goal before generating ideas.

<a id="b01-0010"></a>

- Find ideas.

<a id="b01-0011"></a>

- Turn them into reference images, specs and documents.

<a id="b01-0012"></a>

- Done when everything related to planning has been explored.

<a id="b01-0013"></a>

- When changes come back from the Feedback Loop, start by finding the root cause of each bug before exploring fixes.

<a id="b01-0014"></a>

Skill: /in-your-own-words. Principles: Change in batches; Planning rules.


<sub>From V3: Workflow › 4. Grill</sub>

<a id="b01-0030"></a>

#### 4. Grill

<a id="b01-0031"></a>

- Stress-test the ideas and documents with a "grill me with docs" style skill.

<a id="b01-0032"></a>

- Done when the questions it raises have answers.

<a id="b01-0033"></a>

- Runs after Validation, on the finished specs. If grilling turns up changes, loop back through Explore, Spec-first prep and Validation until everything is final. Only then does Plan mode start.

<a id="b01-0034"></a>

Skill: /grill-with-docs.
