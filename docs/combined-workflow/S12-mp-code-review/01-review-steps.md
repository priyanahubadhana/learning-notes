# S12 · part 1 of 7 · Review steps in the workflow

Part of [S12 · Two-axis review: standards and spec](../S12-mp-code-review.md) (contents, and how our workflow fits Matt's /mp-code-review). Spec-first preparation, verification, the final audit check, UI lessons, and the test steps.

## Our workflow, word for word (V3) · 28 blocks

<sub>From V3: Workflow › 2. Spec-first preparation</sub>

<a id="b01-0023"></a>

**Done when proven.** A feature counts as done only when it is proven: it passes the AI's own technical tests, and the AI has used it the way a real person would. For the book reader, the AI opens a PDF or EPUB, reads through it and confirms reading is smooth. The proof is planned here, alongside the tests.


<sub>From V3: Workflow › 7. Verification</sub>

<a id="b01-0048"></a>

#### 7. Verification

<a id="b01-0049"></a>

A separate loop right after Execute. Nothing is called done without proof.

<a id="b01-0050"></a>

- **Spec checks:** each spec feature works as the spec says.

<a id="b01-0051"></a>

- **The AI's own tests:** the technical tests the AI decides on all pass.

<a id="b01-0052"></a>

- **User testing:** the AI uses the build the way a real person would, such as opening a book and reading through it.

<a id="b01-0053"></a>

- Anything that fails goes back to Execute.

<a id="b01-0054"></a>

- Skill: /verify, which makes the AI run the checks and show proof before saying "done".

<a id="b01-0057"></a>

- **Two labels.** "Built" is set by a program, once the work is merged and every check passes. "Passes" is set only by you, after your own test.

<a id="b01-0058"></a>

- **Your test at the end of each phase.** One big-picture test on the real device per phase, not per task. The user-based tests in each spec cover most of it before you get there.

<a id="b01-0059"></a>

Skill: /verify. Principles: User-based tests; Done when proven.


<sub>From V3: Workflow › 9. Final Audit Check</sub>

<a id="b01-0067"></a>

#### 9. Final Audit Check

<a id="b01-0068"></a>

The last check once the feedback loops are finished. It checks the finished build as a whole, in a fresh chat that didn't build it, so the AI isn't marking its own homework. Ten checks, run by the AI in one fresh chat. It ends with a short report, pass or fail for each check with proof, and you decide whether to install.

<a id="b01-0069"></a>

1. **Every test together.** Re-run all spec, technical and user tests on the finished build, to catch anything a later ticket broke.

<a id="b01-0070"></a>

2. **Against the goal.** Compare the result with the original goal and reference images, not only the specs.

<a id="b01-0071"></a>

3. **Security.** Look for hardcoded passwords and API keys, scan outside packages for known problems, and confirm every screen or action that needs a login checks for one.

<a id="b01-0072"></a>

4. **Privacy.** List what data the app stores and which permissions it asks for. For mobile apps, use the OWASP MASVS checklist. Privacy by default, secure inputs (from the notes app's quality standard, added 9 Dec 2026).

<a id="b01-0073"></a>

5. **Speed and stability.** Check speed, memory over a long session and crashes, with no slowdown against the last version. Book reader example: leave the app for five minutes, come back and check it kept your page.

<a id="b01-0074"></a>

6. **Accessibility.** Screen readers, larger text and good contrast.

<a id="b01-0075"></a>

7. **Polish.** The UI lessons are applied everywhere.

<a id="b01-0076"></a>

8. **A way back.** Know exactly how to return to the last working version before installing.

<a id="b01-0077"></a>

9. **Fresh eyes.** Run the audit in a new chat that didn't build the app.

<a id="b01-0078"></a>

10. **Lessons.** Add anything new to this workflow doc.

<a id="b01-0079"></a>

Skills: /code-review, /security-review, /design-check (checks screens against a DESIGN.md holding the UI lessons; the existing /design makes new designs and doesn't do this). Each tool adds its own checks: for the video tool, export quality and file formats replace app store rules. The Polish check covers every Design principle.


<sub>From V3: Workflow › UI lessons for the app</sub>

<a id="b01-0092"></a>

#### UI lessons for the app

<a id="b01-0093"></a>

Empty states tell the user what to do next; labels are short and in sentence case; don't rely on browser pop-ups for confirmations. These are the Design principles (full text below).


<sub>From V3: Principles › Personal preference › Test steps</sub>

<a id="b16-0036"></a>

#### Test steps

<a id="b16-0037"></a>

When I need to test something, Claude gives at most three short lines, each with a gesture icon, and says where in the app to look. Used in: Verification, Feedback Loop.


---

[Contents](../S12-mp-code-review.md) · [2. Design principles](02-design-principles.md) →
