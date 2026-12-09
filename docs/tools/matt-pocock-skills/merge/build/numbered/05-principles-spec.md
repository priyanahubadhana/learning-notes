[[05-0001]]
# Spec

[[05-0002]]
How specs are written and when work counts as done.

[[05-0003]]
**Spec first.** No code is written until the specs and microspecs exist. Used in: Spec-first preparation.

[[05-0004]]
**Definitive on what, flexible on how.** A microspec is definitive about the behaviour, because it is small and the AI working on it can't see the whole picture. How to build it is left to the AI: if it finds a better approach than the one asked for, it can switch, and says so in its review. Hard "must not" rules in specs held the AI back in practice. Real dangers such as payments are already blocked in Claude's auto permissions, so specs don't need to repeat them. Used in: Spec-first preparation, Execute.

[[05-0005]]
**User-based tests.** Every spec has user-based tests next to its technical tests: the purpose, the goal and how a real person will use the feature. Passing bug tests is not the same as being useful. Used in: Spec-first preparation, Verification.

[[05-0006]]
**Done when proven.** A feature counts as done only when it is proven: it passes the AI's own technical tests, and the AI has used it the way a real person would and shows the proof. Used in: Spec-first preparation, Validation, Verification.

[[05-0007]]
**Separate test writer.** Opus writes the tests before the build. Sonnet builds and runs them, so the builder never marks its own exam. Used in: Verification.

[[05-0008]]
**Two layers of checks.** While a task is built, its own microspec tests (including the user-based ones) check the new piece works. Each time work is saved, the full set of checks runs in parallel bundles, so it finishes in minutes and catches anything old the change broke. Work joins the main project only when both pass. Used in: Verification.

[[05-0009]]
**Full checks every time work is saved.** In the learning notes app the full checks ran only at night, so problems piled up for days and 26 failures turned up at once. Now they run on every save, in parallel. Used in: Verification, and throughout.

[[05-0010]]
**Two labels.** "Built" is set by a program, once the work is merged and every check passes. "Passes" is set only by you, after your own test. Used in: Verification.

[[05-0011]]
**Your test at the end of each phase.** One big-picture test on the real device per phase, not per task. The user-based tests in each spec cover most of it before you get there. Used in: Verification, Feedback Loop.

[[05-0012]]
**Do not touch: limits where, not how.** Each task spec ends with a "Do not touch" line. The line names the files, screens or features that the task must not change. Example: "Do not touch: Home screen, settings file." Reason: one task must not break the work of another. This line limits where Claude works. It does not limit how Claude builds. If Claude cannot finish the task without a change to a listed item, Claude stops and asks the manager. Used in: Spec-first preparation, Execute.

[[05-0013]]
**Freedom matches risk.** Give Claude only as many limits as the task's risk needs. This rule comes from Anthropic's skill guide ("degrees of freedom"). Where many ways can work, give the goal and let Claude choose the way. Where a small mistake can break something, give the exact steps. Example: a new screen layout has many good answers, so the spec gives only the goal. A database change or an install has one safe way, so the spec gives the exact steps. Use this rule for specs, skills, plans and briefs. Used in: Spec-first preparation, Plan mode, Execute, Skill: how we build one.
