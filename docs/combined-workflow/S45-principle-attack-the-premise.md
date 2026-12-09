# S45 · Short working principles applied while building (pstack)

> **pstack's /principle-attack-the-premise:** Apply when two or more fixes that share one premise have failed the same gate. Write the premise down and test it directly before you write another fix that assumes it.  
> Skill file: [.claude/skills/principle-attack-the-premise/SKILL.md](../../.claude/skills/principle-attack-the-premise/SKILL.md)

> **pstack's /principle-boundary-discipline:** Apply when wiring validation, error handling, or framework adapters. Concentrate guards at system boundaries (CLI, config, network, external APIs); trust internal types and keep business logic in pure functions.  
> Skill file: [.claude/skills/principle-boundary-discipline/SKILL.md](../../.claude/skills/principle-boundary-discipline/SKILL.md)

> **pstack's /principle-build-the-lever:** Apply to any non-trivial work, not just bulk work: edits, migrations, analyses, checks. Build the tool that does it or proves it (codemod, script, generator, or a skill your subagents follow) instead of working by hand. The tool is the artifact a reviewer can rerun.  
> Skill file: [.claude/skills/principle-build-the-lever/SKILL.md](../../.claude/skills/principle-build-the-lever/SKILL.md)

> **pstack's /principle-encode-lessons-in-structure:** Apply when you catch yourself writing the same instruction a second time, or notice a recurring correction. Encode the rule as a lint, metadata flag, runtime check, or script instead of more text.  
> Skill file: [.claude/skills/principle-encode-lessons-in-structure/SKILL.md](../../.claude/skills/principle-encode-lessons-in-structure/SKILL.md)

> **pstack's /principle-exhaust-the-design-space:** Apply when facing a novel UI interaction or architectural decision with no precedent in the codebase. Build 2-3 competing prototypes and compare side by side before committing.  
> Skill file: [.claude/skills/principle-exhaust-the-design-space/SKILL.md](../../.claude/skills/principle-exhaust-the-design-space/SKILL.md)

> **pstack's /principle-experience-first:** Apply when product, UX, or feature-scope tradeoffs come up. Choose user delight over implementation convenience; ship fewer polished features over more rough ones.  
> Skill file: [.claude/skills/principle-experience-first/SKILL.md](../../.claude/skills/principle-experience-first/SKILL.md)

> **pstack's /principle-explain-the-number:** Apply before you measure, and before you trust, report, or act on a number you measured: a speedup, a regression, a throughput, a latency, or an eval result. Find what limits it, and rule out that it measured something other than the work you think.  
> Skill file: [.claude/skills/principle-explain-the-number/SKILL.md](../../.claude/skills/principle-explain-the-number/SKILL.md)

> **pstack's /principle-fix-root-causes:** Apply when debugging. Trace each symptom back to the first place the system went wrong and fix it there. A guard is a fix only when the state it handles is legitimate.  
> Skill file: [.claude/skills/principle-fix-root-causes/SKILL.md](../../.claude/skills/principle-fix-root-causes/SKILL.md)

> **pstack's /principle-foundational-thinking:** Apply before writing logic: choosing core types and data structures, sequencing scaffold-vs-feature work, asking what concurrent actors share. Get the data structures right so downstream code becomes obvious.  
> Skill file: [.claude/skills/principle-foundational-thinking/SKILL.md](../../.claude/skills/principle-foundational-thinking/SKILL.md)

> **pstack's /principle-guard-the-context-window:** Apply when context is filling up: large outputs, long files, repeated reads, fan-out planning. Route bulk to subagents; keep summaries in the main thread, not raw payloads.  
> Skill file: [.claude/skills/principle-guard-the-context-window/SKILL.md](../../.claude/skills/principle-guard-the-context-window/SKILL.md)

> **pstack's /principle-laziness-protocol:** Apply when refactoring, evaluating diff size, or tempted to add abstractions, layers, or signal threading. Bias toward deletion and the smallest change that solves the problem.  
> Skill file: [.claude/skills/principle-laziness-protocol/SKILL.md](../../.claude/skills/principle-laziness-protocol/SKILL.md)

> **pstack's /principle-make-operations-idempotent:** Apply when designing commands, lifecycle steps, or processing loops that run amid crashes, restarts, and retries. Converge to the same end state regardless of partial prior runs.  
> Skill file: [.claude/skills/principle-make-operations-idempotent/SKILL.md](../../.claude/skills/principle-make-operations-idempotent/SKILL.md)

> **pstack's /principle-minimize-reader-load:** Apply when reviewing or shaping code that's hard to trace. Count layers between question and answer, and hidden state in the reader's head; collapse one-caller wrappers and shrink mutable scope.  
> Skill file: [.claude/skills/principle-minimize-reader-load/SKILL.md](../../.claude/skills/principle-minimize-reader-load/SKILL.md)

> **pstack's /principle-model-the-domain:** Apply when writing stateful logic, or when code branches a lot or repeats a shape assumption across files.  
> Skill file: [.claude/skills/principle-model-the-domain/SKILL.md](../../.claude/skills/principle-model-the-domain/SKILL.md)

> **pstack's /principle-never-block-on-the-human:** Apply when tempted to ask 'should I do X?' on reversible work.  
> Skill file: [.claude/skills/principle-never-block-on-the-human/SKILL.md](../../.claude/skills/principle-never-block-on-the-human/SKILL.md)

> **pstack's /principle-prove-it-works:** Apply after completing a task, before declaring done. Verify against the real artifact (run the feature, read the actual value, inspect the diff), not a proxy, self-report, or 'it compiles.'  
> Skill file: [.claude/skills/principle-prove-it-works/SKILL.md](../../.claude/skills/principle-prove-it-works/SKILL.md)

> **pstack's /principle-redesign-from-first-principles:** Apply when integrating a new requirement into an existing design.  
> Skill file: [.claude/skills/principle-redesign-from-first-principles/SKILL.md](../../.claude/skills/principle-redesign-from-first-principles/SKILL.md)

> **pstack's /principle-separate-before-serializing-shared-state:** Apply when concurrent actors might write to the same file, branch, key, or state object. Eliminate the sharing first; serialize structurally only when one shared writer is a real invariant.  
> Skill file: [.claude/skills/principle-separate-before-serializing-shared-state/SKILL.md](../../.claude/skills/principle-separate-before-serializing-shared-state/SKILL.md)

> **pstack's /principle-sequence-verifiable-units:** Apply to multi-step work (sweeps, migrations, runs of similar edits) and to how you stack commits and PRs. Break work into small units that each end in a verifiable state, check each before the next, and order delivery so the sequence proves itself to a reviewer.  
> Skill file: [.claude/skills/principle-sequence-verifiable-units/SKILL.md](../../.claude/skills/principle-sequence-verifiable-units/SKILL.md)

> **pstack's /principle-subtract-before-you-add:** Apply when sequencing an addition, refactor, or rewrite. Remove dead code, redundant validators, and stub references first, then build on the simpler base.  
> Skill file: [.claude/skills/principle-subtract-before-you-add/SKILL.md](../../.claude/skills/principle-subtract-before-you-add/SKILL.md)

> **pstack's /principle-test-behavior-not-implementation:** Apply when you write, change, or keep a test. Assert what the code's users can observe, so that the test fails when that behavior breaks and keeps passing when only the internals change.  
> Skill file: [.claude/skills/principle-test-behavior-not-implementation/SKILL.md](../../.claude/skills/principle-test-behavior-not-implementation/SKILL.md)

> **pstack's /principle-type-system-discipline:** Apply when designing types, reviewing a function signature, or writing code in any statically-typed language. Make illegal states unrepresentable, brand semantic primitives, parse external data at boundaries, exhaust variants, derive from authoritative schemas.  
> Skill file: [.claude/skills/principle-type-system-discipline/SKILL.md](../../.claude/skills/principle-type-system-discipline/SKILL.md)


## How our workflow fits here

- **Fit:** Short principles that load by themselves when they apply: /principle-attack-the-premise, /principle-boundary-discipline, /principle-build-the-lever, /principle-encode-lessons-in-structure, /principle-exhaust-the-design-space, /principle-experience-first, /principle-explain-the-number, /principle-fix-root-causes, /principle-foundational-thinking, /principle-guard-the-context-window, /principle-laziness-protocol, /principle-make-operations-idempotent, /principle-minimize-reader-load, /principle-model-the-domain, /principle-never-block-on-the-human, /principle-prove-it-works, /principle-redesign-from-first-principles, /principle-separate-before-serializing-shared-state, /principle-sequence-verifiable-units, /principle-subtract-before-you-add, /principle-test-behavior-not-implementation, /principle-type-system-discipline. Many already match V3: prove it works ([01-0054](S12-mp-code-review/01-review-steps.md#b01-0054)), fix root causes ([01-0013](S02-grill-with-docs.md#b01-0013)), one change at a time.
- **Plain:** A card of shop-floor rules pinned above the bench.
- **Clash:** [04-0048](S01-ask-matt.md#b04-0048) V3 hard rules / some principles push deleting old tests, shipping less or asking less → two principles left out (migrate-callers-then-delete-legacy-apis, outcome-oriented-execution); six got a local line that defers to CLAUDE.md; owner decides.

<sub>Note from ticket P1.</sub>

## Our workflow, word for word (V3) · 0 blocks

_No V3 block has this as its main place._
