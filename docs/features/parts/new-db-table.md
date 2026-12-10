# Part card: adding a database table (sandbox, written from round 1)

Adding one Dexie table touched eight places in round 1 and five tests failed that the builder never ran. Do all of these in one go:

1. `src/core/db.ts`: new `this.version(n)` step; the table's type in `src/core/types.ts`.
2. `src/app/updateLevel.ts`: raise `UPDATE_LEVEL` and add `n: level` to `DB_LEVEL_PIN`. **Note: this makes the update must-have for every user; say so in the report.**
3. `src/share/restore.ts`: add `n` to `TABLE_ONLY_VERSIONS` when the step only adds tables.
4. `src/history/pageHistory.test.ts`: classify the table (Undo-tracked or `NOT_ACTIONS`).
5. `src/sync/tables.ts`: `'local'` unless the owner said the table syncs.
6. `src/core/migration.test.ts`: a step test from n-1 to n.
7. `src/share/fullFile.test.ts`: the version numbers it pins.
8. Run: `npx vitest run src/core src/share src/history src/sync src/app/updateLevel.test.ts src/app/updates.level.test.ts`.
